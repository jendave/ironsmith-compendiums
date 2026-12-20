import fs from "node:fs";
import path from "node:path";

import { describe, expect, it, vi } from "vitest";

import {
    addIronsmithCompendiums,
    BROWSER_COMPENDIUMS,
    initBrowserCompendiums,
    shortFolderLabel
} from "../esmodules/browser-compendiums.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const LANG = JSON.parse(fs.readFileSync(path.join(ROOT, "lang/en.json"), "utf8"));
const translate = (key) => key.split(".").reduce((node, part) => node?.[part], LANG);
const MANIFEST = JSON.parse(fs.readFileSync(path.join(ROOT, "module.json"), "utf8"));
const TYPES = { asset: "asset", foe: "foe", move: "sfmove" };

describe("BROWSER_COMPENDIUMS", () => {
    const listed = Object.values(BROWSER_COMPENDIUMS).flatMap((kinds) =>
        Object.entries(kinds).flatMap(([kind, packs]) => packs.map((p) => ({ kind, ...p })))
    );

    it.each(listed)("$name is a manifest pack of $kind entries with a title", ({ kind, name, title }) => {
        const entry = MANIFEST.packs.find((p) => p.name === name);
        expect(entry, name).toBeDefined();
        const dir = path.join(ROOT, "json-packs", path.basename(entry.path));
        const types = fs
            .readdirSync(dir)
            .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")))
            .filter((doc) => !doc._key.startsWith("!folders!"))
            .map((doc) => doc.type);
        expect(new Set(types)).toEqual(new Set([TYPES[kind]]));
        expect(typeof translate(title), title).toBe("string");
    });

    it("lists every Ironsmith asset, foe and move pack", () => {
        const browsable = MANIFEST.packs.filter((p) => /assets|foe-actors|moves/.test(p.path)).map((p) => p.name);
        expect(listed.map((p) => p.name).sort()).toEqual(browsable.sort());
    });
});

describe("addIronsmithCompendiums", () => {
    const stub = (settings = {}) =>
        vi.stubGlobal("game", {
            i18n: { localize: (key) => translate(key) ?? key },
            settings: { get: (_ns, key) => settings[key] ?? false }
        });

    it("adds the Ironsworn section's compendiums of the browser's kind, and nothing to other rulesets", () => {
        stub();
        const packs = [];
        addIronsmithCompendiums({ kind: "move", rulesetKey: "classic", packs });
        addIronsmithCompendiums({ kind: "asset", rulesetKey: "starforged", packs });
        expect(packs).toEqual([
            { pack: "ironsmith-expanded-oracles.ironsmithmoves", title: "Ironsmith", folderLabel: shortFolderLabel }
        ]);
    });

    it("lists only the base assets until the flavor pack assets setting is on", () => {
        stub();
        let packs = [];
        addIronsmithCompendiums({ kind: "asset", rulesetKey: "classic", packs });
        expect(packs.map((p) => p.title)).toEqual(["Ironsmith", "Ironsworn Custom"]);

        stub({ flavorPackAssets: true });
        packs = [];
        addIronsmithCompendiums({ kind: "asset", rulesetKey: "classic", packs });
        expect(packs.map((p) => p.title)).toEqual([
            "Ironsmith",
            "Ironsmith African",
            "Ironsmith Indian",
            "Ironsmith Japanese",
            "Ironsmith Norse",
            "Ironsmith South American",
            "Ironsworn Custom"
        ]);
    });

    it("always lists the flavor pack foes", () => {
        stub();
        const packs = [];
        addIronsmithCompendiums({ kind: "foe", rulesetKey: "classic", packs });
        expect(packs).toHaveLength(6);
    });
});

describe("initBrowserCompendiums", () => {
    it("registers both settings, off by default and localized, and the hook only while the browser one is on", () => {
        const on = vi.fn();
        vi.stubGlobal("Hooks", { on });
        for (const value of [false, true]) {
            const registered = [];
            vi.stubGlobal("game", {
                settings: { register: (_ns, key, config) => registered.push({ key, ...config }), get: () => value }
            });
            initBrowserCompendiums();
            expect(registered.map(({ key, default: value }) => [key, value])).toEqual([
                ["browserCompendiums", false],
                ["flavorPackAssets", false]
            ]);
            for (const { name, hint, requiresReload } of registered) {
                expect(typeof translate(name), name).toBe("string");
                expect(typeof translate(hint), hint).toBe("string");
                expect(requiresReload).toBe(true);
            }
        }
        expect(on).toHaveBeenCalledTimes(1);
        expect(on).toHaveBeenCalledWith("ironswornCompendiums", addIronsmithCompendiums);
    });
});

describe("shortFolderLabel", () => {
    it.each([
        ["Assets by Iceyman / Path Assets", "Iceyman / Path"],
        ["Assets by cdoghusk / Path Assets / Species", "cdoghusk / Path / Species"],
        ["Moves by Iceyman / Legacy Moves", "Iceyman / Legacy"],
        ["Moves by GrimsonGrudgebringer", "GrimsonGrudgebringer"],
        ["Companion Assets", "Companion"],
        ["Corruption Moves", "Corruption"],
        ["Combat Talent", "Combat Talent"]
    ])("%s becomes %s", (path, label) => {
        expect(shortFolderLabel(path)).toBe(label);
    });
});

describe("move categories", () => {
    it("gives every move a colored border: its folder has a color, or the compendium does", () => {
        const moves = Object.values(BROWSER_COMPENDIUMS)
            .flatMap((kinds) => kinds.move ?? [])
            .map((entry) => (typeof entry === "string" ? { name: entry } : entry));
        for (const { name, color } of moves) {
            const entry = MANIFEST.packs.find((p) => p.name === name);
            const dir = path.join(ROOT, "json-packs", path.basename(entry.path));
            const docs = fs
                .readdirSync(dir)
                .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")));
            const folderDocs = docs.filter((doc) => doc._key.startsWith("!folders!"));
            const folders = new Map(folderDocs.map((doc) => [doc._id, doc]));
            for (const move of docs.filter((doc) => doc.type === "sfmove")) {
                const folderColor = folders.get(move.folder)?.color;
                expect(folderColor ?? color, `${name}: ${move.name}`).toMatch(/^#[0-9a-f]{6}$/i);
            }
        }
    });
});
