import fs from "node:fs";
import path from "node:path";

import { describe, expect, it, vi } from "vitest";

import { ORACLE_DATA } from "../esmodules/oracle-data.js";
import { ironsmithOracleDsid, labelKey, mergeOracleTrees, tableUuid } from "../esmodules/oracle-tree.js";
import { treeNodes } from "../script/validate.mjs";

const PREFIX = "Compendium.ironsmith-expanded-oracles";
const identity = (key) => key;

/** A node of the system's tree, as `getOracleTree` returns it. */
const node = (dsIdentifier, children = []) => ({ dsIdentifier, displayName: dsIdentifier, tables: [], children });

describe("ironsmithOracleDsid", () => {
    it("follows the system's Datasworn ids, for each ruleset", () => {
        expect(ironsmithOracleDsid("IRONSMITH.classic.place.", "location_ironsmith", true)).toBe(
            "oracle_rollable:classic/place/location_ironsmith"
        );
        expect(ironsmithOracleDsid("IRONSMITH.delve.", "threat", false)).toBe("oracle_collection:delve/threat");
    });
});

describe("labelKey", () => {
    it("shares the rulebook oracle's key", () => {
        const key = labelKey("IRONSMITH.classic.place.", "location_ironsmith");
        expect(key).toBe("IRONSMITH.classic.place.location_label");
    });
});

describe("tableUuid", () => {
    it("looks flavor pack oracles up in their own compendium", () => {
        expect(tableUuid("IRONSMITH.classic.flavor_packs.south_american.", "x")).toBe(
            `${PREFIX}.ironsmithsouthamericanoracles.RollTable.x`
        );
        expect(tableUuid("IRONSMITH.classic.place.", "x")).toBe(`${PREFIX}.ironsmithexpandedoracles.RollTable.x`);
    });
});

describe("mergeOracleTrees", () => {
    it("places an Ironsmith oracle right after the rulebook oracle it expands", () => {
        const tree = [node("place", [node("region"), node("location"), node("descriptor")])];
        mergeOracleTrees(tree, { place: { location_ironsmith: ["a", "b"] } }, "IRONSMITH.classic.", identity);

        const place = tree[0].children;
        expect(place.map((n) => n.dsIdentifier)).toEqual(["region", "location", "location_ironsmith", "descriptor"]);
        expect(place[2]).toEqual({
            dsIdentifier: "location_ironsmith",
            displayName: "IRONSMITH.classic.place.location_label",
            children: [],
            tables: ["a", "b"].map((id) => `${PREFIX}.ironsmithexpandedoracles.RollTable.${id}`),
            dataswornNode: { _id: "oracle_rollable:classic/place/location_ironsmith" }
        });
    });

    it("adds a collection the system lacks at the end, named from lang/en.json", () => {
        const tree = [node("place")];
        const localize = vi.fn((key) => `name of ${key}`);
        mergeOracleTrees(tree, { corruption: { fear: ["x"] } }, "IRONSMITH.classic.", localize);
        expect(tree[1].displayName).toBe("name of IRONSMITH.classic.corruption_label");
        expect(tree[1].dataswornNode._id).toBe("oracle_collection:classic/corruption");
        expect(tree[1].children[0].dataswornNode._id).toBe("oracle_rollable:classic/corruption/fear");
    });

    it("merges each ruleset's data into an empty tree without failing", () => {
        const count = (nodes) => nodes.reduce((sum, n) => sum + n.tables.length + count(n.children), 0);
        let total = 0;
        for (const [ruleset, data] of Object.entries(ORACLE_DATA)) {
            const tree = [];
            mergeOracleTrees(tree, data, `IRONSMITH.${ruleset}.`, identity);
            total += count(tree);
        }
        expect(total).toBe(treeNodes().reduce((sum, n) => sum + (n.ids?.length ?? 0), 0));
    });
});

describe("ORACLE_DATA", () => {
    it("lists each table once, for the Ironsworn and Delve trees", () => {
        expect(Object.keys(ORACLE_DATA)).toEqual(["classic", "delve"]);
        const ids = treeNodes().flatMap((n) => n.ids ?? []);
        expect(new Set(ids).size).toBe(ids.length);
    });
});

describe("oracles.js", () => {
    /** Load the entry point under a system, with the given setting values. */
    async function load(systemId, settings = {}) {
        vi.resetModules();
        const once = {};
        const on = {};
        const registered = [];
        const trees = {
            classic: { children: [node("place", [node("location")])] },
            delve: { children: [node("trap", [node("event")])] }
        };
        vi.stubGlobal("Hooks", {
            once: (name, fn) => (once[name] = fn),
            on: (name, fn) => (on[name] = fn)
        });
        vi.stubGlobal("game", {
            system: { id: systemId },
            settings: {
                register: (namespace, key, config) => registered.push({ namespace, key, ...config }),
                get: (_namespace, key) => settings[key]
            },
            i18n: { localize: identity }
        });
        vi.stubGlobal("CONFIG", {
            IRONSWORN: { getOracleTree: vi.fn((ruleset) => trees[ruleset]), registerOracleTree: vi.fn() }
        });
        await import("../esmodules/oracles.js");
        once.init?.();
        return { on, registered, trees };
    }

    it("registers the tree setting, localized from lang/en.json, and follows every tree rebuild", async () => {
        const { on, registered } = await load("foundry-ironsworn");
        expect(registered[0]).toEqual({
            namespace: "ironsmith-expanded-oracles",
            key: "enableOraclesInTree",
            name: "IRONSMITH.SETTINGS.OracleTree.Name",
            hint: "IRONSMITH.SETTINGS.OracleTree.Hint",
            scope: "world",
            config: true,
            type: Boolean,
            default: true,
            requiresReload: true
        });
        expect(on.ironswornOracleTreesReady).toBeTypeOf("function");
        const lang = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, "../lang/en.json"), "utf8"));
        expect(lang.IRONSMITH.SETTINGS.OracleTree.Name).toBe("Enable Oracles in Default Tree");
    });

    it("merges into each tree whose ruleset is on", async () => {
        const settings = { enableOraclesInTree: true, "ruleset-classic": true, "ruleset-delve": false };
        const { on, trees } = await load("foundry-ironsworn", settings);
        on.ironswornOracleTreesReady();
        expect(CONFIG.IRONSWORN.registerOracleTree).toHaveBeenCalledTimes(1);
        expect(CONFIG.IRONSWORN.registerOracleTree).toHaveBeenCalledWith("classic", trees.classic);
        expect(trees.classic.children[0].children.map((n) => n.dsIdentifier)).toEqual([
            "location",
            "location_ironsmith",
            "coastal_waters_location_ironsmith",
            "descriptor_ironsmith"
        ]);
        expect(trees.delve.children[0].children).toHaveLength(1);
    });

    it("leaves the trees alone with the tree setting off", async () => {
        const settings = { enableOraclesInTree: false, "ruleset-classic": true, "ruleset-delve": true };
        const { on } = await load("foundry-ironsworn", settings);
        on.ironswornOracleTreesReady();
        expect(CONFIG.IRONSWORN.registerOracleTree).not.toHaveBeenCalled();
    });

    it("registers nothing under another system, and logs nothing", async () => {
        const log = vi.spyOn(console, "log");
        const { on, registered } = await load("dnd5e");
        expect(registered).toEqual([]);
        expect(on).toEqual({});
        expect(log).not.toHaveBeenCalled();
    });
});
