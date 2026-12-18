import fs from "node:fs";
import path from "node:path";

import { describe, expect, it, vi } from "vitest";

import { addIronsmithSiteCompendiums, initSiteCompendiums, SITE_COMPENDIUMS } from "../esmodules/site-compendiums.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const LANG = JSON.parse(fs.readFileSync(path.join(ROOT, "lang/en.json"), "utf8"));
const translate = (key) => key.split(".").reduce((node, part) => node?.[part], LANG);

describe("SITE_COMPENDIUMS", () => {
    it("names the manifest's site packs, each holding items of its slot's type", () => {
        const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "module.json"), "utf8"));
        for (const [itemType, { pack, label }] of Object.entries(SITE_COMPENDIUMS)) {
            const [moduleId, name] = pack.split(".");
            expect(moduleId).toBe(manifest.id);
            const entry = manifest.packs.find((p) => p.name === name);
            expect(entry, name).toBeDefined();
            const dir = path.join(ROOT, "json-packs", path.basename(entry.path));
            const types = fs
                .readdirSync(dir)
                .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")).type)
                .filter((type) => type !== "Item");
            expect(new Set(types)).toEqual(new Set([itemType]));
            expect(typeof translate(label), label).toBe("string");
        }
    });
});

describe("addIronsmithSiteCompendiums", () => {
    it("offers the Ironsmith compendium for a theme or domain slot, and nothing for other slots", () => {
        vi.stubGlobal("game", { i18n: { localize: (key) => translate(key) ?? key } });
        const compendiums = [];
        addIronsmithSiteCompendiums({ itemType: "delve-theme", compendiums });
        addIronsmithSiteCompendiums({ itemType: "delve-domain", compendiums });
        addIronsmithSiteCompendiums({ itemType: "asset", compendiums });
        expect(compendiums).toEqual([
            { pack: "ironsmith-expanded-oracles.ironsmithsitethemes", label: "Open Ironsmith Site Themes" },
            { pack: "ironsmith-expanded-oracles.ironsmithsitedomains", label: "Open Ironsmith Site Domains" }
        ]);
    });
});

describe("initSiteCompendiums", () => {
    it("registers the hook", () => {
        const on = vi.fn();
        vi.stubGlobal("Hooks", { on });
        initSiteCompendiums();
        expect(on).toHaveBeenCalledWith("ironswornSiteCompendiums", addIronsmithSiteCompendiums);
    });
});
