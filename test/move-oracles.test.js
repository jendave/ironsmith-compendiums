import fs from "node:fs";
import path from "node:path";

import { beforeEach, describe, expect, it, vi } from "vitest";

import {
    addIronsmithMoveOracles,
    initMoveOracles,
    MOVE_ORACLES,
    NAME_TABLES,
    nodeUuids,
    useIronsmithNameTable
} from "../esmodules/move-oracles.js";

const LANG = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, "../lang/en.json"), "utf8"));
const translate = (key) => key.split(".").reduce((node, part) => node?.[part], LANG);
const PREFIX = "Compendium.ironsmith-expanded-oracles";

function stubGame(settings = {}) {
    const registered = [];
    vi.stubGlobal("game", {
        i18n: {
            localize: (key) => translate(key) ?? key,
            format: (key, data) => (translate(key) ?? key).replace(/\{(\w+)}/g, (_m, name) => data[name])
        },
        settings: {
            register: (namespace, key, config) => registered.push({ namespace, key, ...config }),
            get: (_namespace, key) => settings[key]
        }
    });
    return registered;
}

const move = (dsid) => ({ flags: { "foundry-ironsworn": { dsid } } });

beforeEach(() => stubGame());

describe("nodeUuids", () => {
    it("turns a node's ids into UUIDs in the right compendium", () => {
        expect(nodeUuids("classic.flavor_packs.norse.regions_of_the_icelands")).toEqual([
            `${PREFIX}.ironsmithnorseoracles.RollTable.Yu5T9pKKdmg7CJmu`
        ]);
        expect(() => nodeUuids("classic.place")).toThrow(/not an oracle/);
    });
});

describe("addIronsmithMoveOracles", () => {
    it("adds Pay the Price (Ironsmith) to the Ironsworn Pay the Price, with its three tables", () => {
        const oracles = [{ name: "Pay the Price", uuids: ["rulebook"] }];
        addIronsmithMoveOracles({ move: move("move:classic/fate/pay_the_price"), oracles });
        expect(oracles).toEqual([
            { name: "Pay the Price", uuids: ["rulebook"] },
            { name: "Pay the Price (Ironsmith)", uuids: MOVE_ORACLES["move:classic/fate/pay_the_price"].uuids }
        ]);
        expect(oracles[1].uuids).toHaveLength(3);
    });

    it("adds the Danger Result to the Delve Reveal a Danger", () => {
        const oracles = [];
        addIronsmithMoveOracles({ move: move("move:delve/delve/reveal_a_danger"), oracles });
        const uuids = [`${PREFIX}.ironsmithexpandedoracles.RollTable.573pKijUJwXRG7zC`];
        expect(oracles).toEqual([{ name: "Danger Result (Ironsmith)", uuids }]);
    });

    it("leaves the Starforged Pay the Price and other moves alone", () => {
        const oracles = [];
        addIronsmithMoveOracles({ move: move("move:starforged/fate/pay_the_price"), oracles });
        addIronsmithMoveOracles({ move: {}, oracles });
        expect(oracles).toEqual([]);
    });
});

describe("useIronsmithNameTable", () => {
    const classic = () => ({ ruleset: "classic", name: "oracle_rollable:classic/name/ironlander" });

    it.each(Object.keys(NAME_TABLES).filter((key) => key !== "rulebook"))("rolls a %s name table", (choice) => {
        const data = classic();
        useIronsmithNameTable(data, choice, () => 0.99);
        expect(data.name).toBe(NAME_TABLES[choice].at(-1));
    });

    it("rolls a gendered flavor pack's female or male table", () => {
        expect(NAME_TABLES.tigerland).toHaveLength(2);
        const data = classic();
        useIronsmithNameTable(data, "tigerland", () => 0);
        expect(data.name).toBe(nodeUuids("classic.flavor_packs.indian.tigerlander_names_traditional_female")[0]);
    });

    it("keeps the rulebook table, and leaves Starforged names alone", () => {
        const data = classic();
        useIronsmithNameTable(data, "rulebook");
        expect(data).toEqual(classic());
        const starforged = { ruleset: "starforged", given: "g", family: "f" };
        useIronsmithNameTable(starforged, "ironlander");
        expect(starforged).toEqual({ ruleset: "starforged", given: "g", family: "f" });
    });
});

describe("initMoveOracles", () => {
    it("registers both settings, changing nothing by default, localized, with a name for every choice", () => {
        const on = vi.fn();
        vi.stubGlobal("Hooks", { on });
        const registered = stubGame({ characterNames: "rulebook" });
        initMoveOracles();
        expect(registered.map(({ key, default: value, scope, requiresReload }) => [key, value, scope, requiresReload]))
            .toEqual([
                ["moveOracles", false, "world", true],
                ["characterNames", "rulebook", "world", true]
            ]);
        for (const { name, hint } of registered) {
            expect(typeof translate(name), name).toBe("string");
            expect(typeof translate(hint), hint).toBe("string");
        }
        for (const label of Object.values(registered[1].choices)) expect(typeof translate(label), label).toBe("string");
        expect(on).not.toHaveBeenCalled();
    });

    it("registers only the hooks of the settings that change something", () => {
        const on = vi.fn();
        vi.stubGlobal("Hooks", { on });
        stubGame({ moveOracles: true, characterNames: "rulebook" });
        initMoveOracles();
        expect(on.mock.calls.map(([name]) => name)).toEqual(["ironswornMoveOracles"]);

        on.mockClear();
        stubGame({ moveOracles: false, characterNames: "iceland" });
        initMoveOracles();
        expect(on.mock.calls.map(([name]) => name)).toEqual(["ironswornCharacterNameTables"]);
        const data = { ruleset: "classic", name: "x" };
        on.mock.calls[0][1](data);
        expect(NAME_TABLES.iceland).toContain(data.name);
    });
});
