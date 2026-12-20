/** Shared identifiers for the code side of this module. */

export const MODULE_ID = "ironsmith-expanded-oracles";

export const SYSTEM_ID = "foundry-ironsworn";

/** The system's oracle trees Ironsmith adds to, each shown while the system's setting for that ruleset is on. */
export const RULESETS = { classic: "ruleset-classic", delve: "ruleset-delve" };

/** The world setting that adds the Ironsmith oracles to the character sheet's oracle trees. */
export const ORACLE_TREE_SETTING = "enableOraclesInTree";

/** The world setting that offers the Ironsmith oracles beside the oracles of the moves Ironsmith expands. */
export const MOVE_ORACLES_SETTING = "moveOracles";

/** The world setting choosing the name table a new Ironsworn character's random name is rolled on. */
export const CHARACTER_NAMES_SETTING = "characterNames";

/** The world setting that adds the Ironsmith assets, foes and moves to the character sheet's browsers. */
export const BROWSER_COMPENDIUMS_SETTING = "browserCompendiums";

/** The world setting that adds the flavor packs' assets to the asset browser too. */
export const FLAVOR_PACK_ASSETS_SETTING = "flavorPackAssets";

/** The compendium holding the Ironsmith Expanded Oracles, which hold every oracle outside the flavor packs. */
export const EXPANDED_PACK = "ironsmithexpandedoracles";

/** The compendium of each flavor pack's oracles, by its key under `classic.flavor_packs` in oracle-data.js. */
export const FLAVOR_PACKS = {
    african: "ironsmithafricanoracles",
    indian: "ironsmithindianoracles",
    japanese: "ironsmithjapaneseoracles",
    norse: "ironsmithnorseoracles",
    south_american: "ironsmithsouthamericanoracles"
};
