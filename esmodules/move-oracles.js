/**
 * Offers the Ironsmith oracles where the Ironsworn & Starforged system offers a move's oracles, and the Ironsmith name
 * tables where it rolls a new Ironsworn character's name.
 *
 * With the "Add Ironsmith oracles to moves" setting on, Pay the Price offers "Pay the Price (Ironsmith)" beside its own
 * oracle, and the Delve Reveal a Danger offers the Ironsmith Danger Result: on the move sheet, on the move's chat card,
 * on its roll result and in the context menu of a link to it. An oracle split across three tables, (1 - 2), (3 - 4)
 * and (5 - 6), rolls one of them at random.
 *
 * The "Names for new Ironsworn characters" setting picks the table the Create Actor dialog rolls a new Ironsworn
 * character's name on: the rulebook's, or an Ironsmith one. Tables in several parts, or kept apart by gender, roll one
 * of them at random.
 *
 * Uses the system's `ironswornMoveOracles` and `ironswornCharacterNameTables` hooks; a system version without them
 * shows nothing new. Both settings leave the system as it is by default.
 */

import { CHARACTER_NAMES_SETTING, MODULE_ID, MOVE_ORACLES_SETTING } from "./constants.js";
import { ORACLE_DATA } from "./oracle-data.js";
import { tableUuid } from "./oracle-tree.js";

/**
 * The UUIDs of the tables of one node of the oracle data.
 * @param {string} dotted   The node's path in ORACLE_DATA, as `classic.moves.pay_the_price_ironsmith`.
 * @returns {string[]}
 */
export function nodeUuids(dotted) {
    const parts = dotted.split(".");
    const ids = parts.reduce((node, part) => node?.[part], ORACLE_DATA);
    if (!Array.isArray(ids)) throw new Error(`${dotted} is not an oracle in ORACLE_DATA`);
    return ids.map((id) => tableUuid(`IRONSMITH.${parts.slice(0, -1).join(".")}.`, id));
}

/**
 * The Ironsmith oracles expanding a move's oracle, by the move's Datasworn id, with the label key of their title.
 * @type {Record<string, {label: string, uuids: string[]}>}
 */
export const MOVE_ORACLES = {
    "move:classic/fate/pay_the_price": {
        label: "IRONSMITH.classic.moves.pay_the_price_label",
        uuids: nodeUuids("classic.moves.pay_the_price_ironsmith")
    },
    "move:delve/delve/reveal_a_danger": {
        label: "IRONSMITH.delve.site_nature.danger_result_label",
        uuids: nodeUuids("delve.site_nature.danger_result")
    }
};

/** The name tables the "Names for new Ironsworn characters" setting offers, as RollTable UUIDs; `rulebook` is none. */
export const NAME_TABLES = {
    rulebook: [],
    ironlander: nodeUuids("classic.name.ironlander_ironsmith"),
    elf: nodeUuids("classic.name.elf_ironsmith"),
    grassland: nodeUuids("classic.flavor_packs.african.grasslander_names"),
    tigerland: [
        ...nodeUuids("classic.flavor_packs.indian.tigerlander_names_traditional_female"),
        ...nodeUuids("classic.flavor_packs.indian.tigerlander_names_traditional_male")
    ],
    fireland: [
        ...nodeUuids("classic.flavor_packs.japanese.firelander_names_traditional_female"),
        ...nodeUuids("classic.flavor_packs.japanese.firelander_names_traditional_male")
    ],
    iceland: [
        ...nodeUuids("classic.flavor_packs.norse.icelander_names_traditional_female"),
        ...nodeUuids("classic.flavor_packs.norse.icelander_names_traditional_male")
    ],
    jungleland: nodeUuids("classic.flavor_packs.south_american.junglelander_names")
};

/**
 * Add the Ironsmith oracle to a move that Ironsmith expands, right after the move's own oracles.
 * @param {object} data
 * @param {object} data.move                                The move Item.
 * @param {{name: string, uuids: string[]}[]} data.oracles  The move's oracles; changed in place.
 */
export function addIronsmithMoveOracles({ move, oracles }) {
    const oracle = MOVE_ORACLES[move?.flags?.["foundry-ironsworn"]?.dsid];
    if (!oracle) return;
    const title = game.i18n.localize(oracle.label).replace(/ \(Ironsmith\)$/, "");
    oracles.push({ name: game.i18n.format("IRONSMITH.MOVE.Title", { title }), uuids: oracle.uuids });
}

/**
 * Roll a new Ironsworn character's name from the chosen Ironsmith table, one of its tables at random. A Starforged
 * character's name is left alone.
 * @param {{ruleset?: string, name?: string}} data   The table to roll; changed in place.
 * @param {string} choice                            The setting's value, a key of {@link NAME_TABLES}.
 * @param {() => number} [random]
 */
export function useIronsmithNameTable(data, choice, random = Math.random) {
    if (data.ruleset !== "classic") return;
    const uuids = NAME_TABLES[choice] ?? [];
    if (uuids.length) data.name = uuids[Math.floor(random() * uuids.length)];
}

/** Register both settings, and the hooks of those that change anything. Called from "init" under the system. */
export function initMoveOracles() {
    game.settings.register(MODULE_ID, MOVE_ORACLES_SETTING, {
        name: "IRONSMITH.SETTINGS.MoveOracles.Name",
        hint: "IRONSMITH.SETTINGS.MoveOracles.Hint",
        scope: "world",
        config: true,
        type: Boolean,
        default: false,
        requiresReload: true
    });
    game.settings.register(MODULE_ID, CHARACTER_NAMES_SETTING, {
        name: "IRONSMITH.SETTINGS.CharacterNames.Name",
        hint: "IRONSMITH.SETTINGS.CharacterNames.Hint",
        scope: "world",
        config: true,
        type: String,
        choices: Object.fromEntries(
            Object.keys(NAME_TABLES).map((key) => [key, `IRONSMITH.SETTINGS.CharacterNames.Choices.${key}`])
        ),
        default: "rulebook",
        requiresReload: true
    });

    if (game.settings.get(MODULE_ID, MOVE_ORACLES_SETTING)) {
        Hooks.on("ironswornMoveOracles", addIronsmithMoveOracles);
    }
    const choice = game.settings.get(MODULE_ID, CHARACTER_NAMES_SETTING);
    if (NAME_TABLES[choice]?.length) {
        Hooks.on("ironswornCharacterNameTables", (data) => useIronsmithNameTable(data, choice));
    }
}
