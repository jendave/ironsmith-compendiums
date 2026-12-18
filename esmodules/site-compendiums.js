/**
 * Offers the Ironsmith Site Themes and Site Domains compendiums on the Delve site sheet, beside the system's own: an
 * empty theme or domain slot gets an "Open Ironsmith Site Themes" or "Open Ironsmith Site Domains" button.
 *
 * Uses the system's `ironswornSiteCompendiums` hook; a system version without it shows nothing new.
 */

import { MODULE_ID } from "./constants.js";

/** The Ironsmith compendium for each kind of site slot, with the label key of its button. */
export const SITE_COMPENDIUMS = {
    "delve-theme": { pack: `${MODULE_ID}.ironsmithsitethemes`, label: "IRONSMITH.SITE.OpenThemes" },
    "delve-domain": { pack: `${MODULE_ID}.ironsmithsitedomains`, label: "IRONSMITH.SITE.OpenDomains" }
};

/**
 * Add the Ironsmith compendium of a site slot's kind to the compendiums the slot offers.
 * @param {object} data
 * @param {string} data.itemType                              The slot's item type, `delve-theme` or `delve-domain`.
 * @param {{pack: string, label: string}[]} data.compendiums  The extra compendiums; changed in place.
 */
export function addIronsmithSiteCompendiums({ itemType, compendiums }) {
    const compendium = SITE_COMPENDIUMS[itemType];
    if (!compendium) return;
    compendiums.push({ pack: compendium.pack, label: game.i18n.localize(compendium.label) });
}

/** Register the hook. Called from "init" under the system. */
export function initSiteCompendiums() {
    Hooks.on("ironswornSiteCompendiums", addIronsmithSiteCompendiums);
}
