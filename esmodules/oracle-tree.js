/**
 * Merging the Ironsmith oracles into the system's Ironsworn and Delve oracle trees.
 *
 * The system's tree is a list of nodes, each `{ dsIdentifier, displayName, dataswornNode, tables, children }`, where
 * `tables` holds RollTable UUIDs. An Ironsmith branch whose key the tree already has is merged into that node; a new
 * node is placed right after the rulebook node it expands (`action_ironsmith` after `action`), or at the end.
 */

import { EXPANDED_PACK, FLAVOR_PACKS, MODULE_ID } from "./constants.js";

const SUFFIX = "_ironsmith";

/**
 * The Datasworn id the system would give a node at this place in the tree.
 * @param {string} path         The node's parent path, as `IRONSMITH.classic.place.`, which starts with the ruleset.
 * @param {string} key          The node's key.
 * @param {boolean} isRollable  Whether the node is an oracle rather than a collection.
 * @returns {string}            Such as `oracle_rollable:classic/place/location_ironsmith`.
 */
export function ironsmithOracleDsid(path, key, isRollable) {
    const relativePath = (path + key).replace(/^IRONSMITH\./, "").replace(/\./g, "/");
    const [ruleset, ...rest] = relativePath.split("/");
    const type = isRollable ? "oracle_rollable" : "oracle_collection";
    return `${type}:${ruleset}/${rest.join("/")}`;
}

/**
 * The lang/en.json key naming a node, shared by an Ironsmith oracle and the rulebook oracle it expands.
 * @param {string} path   The node's parent path.
 * @param {string} key    The node's key.
 * @returns {string}      Such as `IRONSMITH.classic.place.location_label`.
 */
export function labelKey(path, key) {
    return `${(path + key).replace(SUFFIX, "")}_label`;
}

/**
 * The UUID of one Ironsmith oracle table.
 * @param {string} path   The parent path of the node listing it; flavor pack oracles sit under `flavor_packs`.
 * @param {string} id     The RollTable id.
 * @returns {string}
 */
export function tableUuid(path, id) {
    const flavor = /\.flavor_packs\.(\w+)\./.exec(path)?.[1];
    const pack = flavor ? FLAVOR_PACKS[flavor] : EXPANDED_PACK;
    return `Compendium.${MODULE_ID}.${pack}.RollTable.${id}`;
}

/**
 * Merge a branch of {@link import("./oracle-data.js").ORACLE_DATA} into a list of tree nodes, in place.
 * @param {object[]} target                   The nodes to merge into; changed in place.
 * @param {object} source                     The branch: nested objects for collections, id lists for oracles.
 * @param {string} path                       The branch's path, such as `IRONSMITH.classic.`
 * @param {(key: string) => string} localize  Turns a label key into the name shown for a new node.
 */
export function mergeOracleTrees(target, source, path, localize) {
    for (const [key, value] of Object.entries(source)) {
        const index = target.findIndex((node) => node.dsIdentifier === key);
        const node =
            index === -1
                ? { dsIdentifier: key, displayName: localize(labelKey(path, key)), children: [], tables: [] }
                : target[index];

        if (Array.isArray(value)) {
            node.tables.push(...value.map((id) => tableUuid(path, id)));
            node.dataswornNode = { _id: ironsmithOracleDsid(path, key, true) };
        } else {
            if (!node.dataswornNode?._id) node.dataswornNode = { _id: ironsmithOracleDsid(path, key, false) };
            mergeOracleTrees(node.children, value, `${path}${key}.`, localize);
        }

        if (index !== -1) continue;

        if (key.endsWith(SUFFIX)) {
            const rulebookIndex = target.findIndex((other) => other.dsIdentifier === key.slice(0, -SUFFIX.length));
            if (rulebookIndex !== -1) {
                target.splice(rulebookIndex + 1, 0, node);
                continue;
            }
        }
        target.push(node);
    }
}
