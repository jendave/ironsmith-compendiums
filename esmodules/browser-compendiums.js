/**
 * Adds the Ironsmith asset, foe and move compendiums to the Ironsworn & Starforged character sheet's asset browser,
 * foe browser and move list, in the Ironsworn section, one category per compendium folder ("Ironsmith: Ritual").
 *
 * The flavor packs' assets are left out unless the "Include the flavor pack assets" setting is on too; their foes are
 * always included. With the "Add Ironsmith assets, foes and moves to the character sheet" setting off (the default),
 * they can still be added by copying them into the system's Custom Assets and Custom Moves folders. Uses the system's
 * `ironswornCompendiums` hook; a system version without it shows nothing new.
 */

import { BROWSER_COMPENDIUMS_SETTING, FLAVOR_PACK_ASSETS_SETTING, MODULE_ID } from "./constants.js";

/** A flavor pack's asset compendium, offered only while the flavor pack assets setting is on. */
const flavorPack = (name, title) => ({ name, title, setting: FLAVOR_PACK_ASSETS_SETTING });

/**
 * The compendiums each browser offers, by ruleset, with the label key of each one's title. A compendium with a
 * `setting` is only offered while that world setting is on.
 */
export const BROWSER_COMPENDIUMS = {
    classic: {
        asset: [
            { name: "ironsmithassets", title: "IRONSMITH.BROWSER.Ironsmith" },
            flavorPack("ironsmithafricanassets", "IRONSMITH.BROWSER.African"),
            flavorPack("ironsmithindianassets", "IRONSMITH.BROWSER.Indian"),
            flavorPack("ironsmithjapaneseassets", "IRONSMITH.BROWSER.Japanese"),
            flavorPack("ironsmithnorseassets", "IRONSMITH.BROWSER.Norse"),
            flavorPack("ironsmithsouthamericanassets", "IRONSMITH.BROWSER.SouthAmerican"),
            { name: "ironsworncustomassets", title: "IRONSMITH.BROWSER.IronswornCustom" }
        ],
        foe: [
            { name: "ironsmithfoeactors", title: "IRONSMITH.BROWSER.Ironsmith" },
            { name: "ironsmithafricanfoeactors", title: "IRONSMITH.BROWSER.African" },
            { name: "ironsmithindianfoeactors", title: "IRONSMITH.BROWSER.Indian" },
            { name: "ironsmithjapanesefoeactors", title: "IRONSMITH.BROWSER.Japanese" },
            { name: "ironsmithnorsefoeactors", title: "IRONSMITH.BROWSER.Norse" },
            { name: "ironsmithsouthamericanfoeactors", title: "IRONSMITH.BROWSER.SouthAmerican" }
        ],
        move: [{ name: "ironsmithmoves", title: "IRONSMITH.BROWSER.Ironsmith" }]
    }
};

/**
 * Shorten a folder path for a browser category's title: "Assets by Iceyman / Path Assets" becomes "Iceyman / Path",
 * and "Corruption Moves" becomes "Corruption". The compendium keeps the full folder names.
 * @param {string} path   Folder names, outermost first, joined by " / ".
 * @returns {string}
 */
export function shortFolderLabel(path) {
    return path
        .split(" / ")
        .map((part) => part.replace(/^(Assets|Moves) by /, "").replace(/ (Assets|Moves)$/, ""))
        .join(" / ");
}

/**
 * Add the Ironsmith compendiums of a browser's kind to the ruleset section being built.
 * @param {object} data
 * @param {string} data.kind                              `asset`, `foe` or `move`.
 * @param {string} data.rulesetKey                        The ruleset section, such as `classic`.
 * @param {object[]} data.packs                          The compendiums to add; changed in place.
 */
export function addIronsmithCompendiums({ kind, rulesetKey, packs }) {
    for (const { name, title, setting } of BROWSER_COMPENDIUMS[rulesetKey]?.[kind] ?? []) {
        if (setting && !game.settings.get(MODULE_ID, setting)) continue;
        packs.push({ pack: `${MODULE_ID}.${name}`, title: game.i18n.localize(title), folderLabel: shortFolderLabel });
    }
}

/** Register the settings, and the hook while the browser setting is on. Called from "init" under the system. */
export function initBrowserCompendiums() {
    for (const [key, label] of [
        [BROWSER_COMPENDIUMS_SETTING, "BrowserCompendiums"],
        [FLAVOR_PACK_ASSETS_SETTING, "FlavorPackAssets"]
    ]) {
        game.settings.register(MODULE_ID, key, {
            name: `IRONSMITH.SETTINGS.${label}.Name`,
            hint: `IRONSMITH.SETTINGS.${label}.Hint`,
            scope: "world",
            config: true,
            type: Boolean,
            default: false,
            requiresReload: true
        });
    }
    if (game.settings.get(MODULE_ID, BROWSER_COMPENDIUMS_SETTING)) {
        Hooks.on("ironswornCompendiums", addIronsmithCompendiums);
    }
}
