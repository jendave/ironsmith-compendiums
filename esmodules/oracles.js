/**
 * Adds the Ironsmith oracles to the Ironsworn & Starforged character sheet's Ironsworn and Delve oracle trees, and (see
 * move-oracles.js) to moves and new Ironsworn characters' names, and (see site-compendiums.js) its Site Themes and
 * Domains compendiums to the Delve site sheet, and (see browser-compendiums.js) its assets, foes and moves to the
 * character sheet's browsers.
 *
 * A tree gets them while the "Enable Oracles in Default Tree" setting and the system's ruleset for that tree are both
 * on. On other systems nothing is registered, and nothing is logged anywhere.
 */

import { MODULE_ID, ORACLE_TREE_SETTING, RULESETS, SYSTEM_ID } from "./constants.js";
import { initBrowserCompendiums } from "./browser-compendiums.js";
import { initMoveOracles } from "./move-oracles.js";
import { ORACLE_DATA } from "./oracle-data.js";
import { mergeOracleTrees } from "./oracle-tree.js";
import { initSiteCompendiums } from "./site-compendiums.js";

/** Register the "Enable Oracles in Default Tree" setting. Changing it reloads the world to rebuild the trees. */
export function registerSettings() {
    game.settings.register(MODULE_ID, ORACLE_TREE_SETTING, {
        name: "IRONSMITH.SETTINGS.OracleTree.Name",
        hint: "IRONSMITH.SETTINGS.OracleTree.Hint",
        scope: "world",
        config: true,
        type: Boolean,
        default: true,
        requiresReload: true
    });
}

/** Merge the Ironsmith oracles into each of the system's Ironsworn and Delve trees the world has turned on. */
export function addIronsmithOracles() {
    if (!game.settings.get(MODULE_ID, ORACLE_TREE_SETTING)) return;
    const localize = (key) => game.i18n.localize(key);
    for (const [ruleset, setting] of Object.entries(RULESETS)) {
        if (!game.settings.get(SYSTEM_ID, setting)) continue;
        const tree = CONFIG.IRONSWORN.getOracleTree(ruleset);
        mergeOracleTrees(tree.children, ORACLE_DATA[ruleset], `IRONSMITH.${ruleset}.`, localize);
        CONFIG.IRONSWORN.registerOracleTree(ruleset, tree);
    }
}

// The system is only known once Foundry starts, after module scripts load, so the check waits for "init".
if (globalThis.Hooks) {
    Hooks.once("init", () => {
        if (game.system?.id !== SYSTEM_ID) return;
        registerSettings();
        initMoveOracles();
        initSiteCompendiums();
        initBrowserCompendiums();
        // The system rebuilds its trees from scratch whenever its rulesets change, so the merge follows each rebuild.
        Hooks.on("ironswornOracleTreesReady", addIronsmithOracles);
    });
}
