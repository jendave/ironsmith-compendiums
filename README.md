# Ironsmith Compendiums for Ironsworn

![GitHub all releases](https://img.shields.io/github/downloads/jendave/ironsmith-compendiums/total)
[![Latest Version](https://img.shields.io/github/v/release/jendave/ironsmith-compendiums?display_name=tag&sort=semver&label=Latest%20Version)](https://github.com/jendave/ironsmith-compendiums/releases/latest)
![Foundry Version](https://img.shields.io/endpoint?url=https://foundryshields.com/version?url=https%3A%2F%2Fraw.githubusercontent.com%2Fjendave%2Fironsmith-compendiums%2Fmain%2Fmodule.json)
[![License](https://img.shields.io/github/license/jendave/ironsmith-compendiums)](LICENSE)

## About

A FoundryVTT module including compendiums for the Ironsmith supplements by [Eric Bright](https://preview.drivethrurpg.com/en/browse?keyword=eric%20bright) and other custom assets and oracles for [Ironsworn](https://tomkinpress.com/).

## Features and Notes

* Oracles, Assets, Moves, Site/Delve Themes, Domains and Foes from the PDFs are included.
  * [Ironsmith](https://preview.drivethrurpg.com/en/product/351813/ironsmith)
  * [Ironsmith Expanded Oracles](https://preview.drivethrurpg.com/en/product/333665/Ironsmith-Expanded-Oracles)
  * [Ironsmith Japanese Flavor Pack](https://preview.drivethrurpg.com/en/product/372140/ironsmith-japanese-mythology-flavor-pack-softcover)
  * [Ironsmith Indian Flavor Pack](https://preview.drivethrurpg.com/en/product/374967/ironsmith-indian-hindu-mythology-flavor-pack-softcover)
  * [Ironsmith African Flavor Pack](https://preview.drivethrurpg.com/en/product/374198/ironsmith-african-mythology-flavor-pack-softcover)
  * [Ironsmith South American Flavor Pack](https://preview.drivethrurpg.com/en/product/374202/ironsmith-south-american-mythology-flavor-pack-softcover)
  * [Ironsmith Norse Flavor Pack](https://preview.drivethrurpg.com/en/product/372161/ironsmith-norse-mythology-flavor-pack-softcover)
  * Ironsworn resources from [Shawn Tomkin](https://tomkinpress.com/pages/ironsworn)
    * [Character Backgrounds for Ironsworn](https://www.ironswornrpg.com/post/character-backgrounds-for-ironsworn?cid=8868bea5-3c91-40b5-b1bc-d6d026f45cc3&postId=63598074-ff4c-4bda-beb1-80317d09f4f7&utm_campaign=7067f655-69ec-4c0b-823c-134124256896&utm_content=491cd93c-b314-4fa4-8e46-721ee00ee645&utm_medium=mail&utm_source=so)
    * [Stone Lizard companion asset](https://discord.com/channels/437120373436186625/470610624842301441/1490029172280660048) by Shawn Tomkin and korokage.
* Tables that are copies of the Ironsworn official tables are included if they are part of Ironsmith 1-2, 3-4, 5-6 array.
* Tables that are simply copies of official Ironsworn tables without the array are not included since they would be redundant with the standard Ironsworn System tables.
* The Oracle/Rolltable compendiums are system-agnostic. The other compendiums are only available for the [Ironsworn & Starforged](https://foundryvtt.com/packages/foundry-ironsworn).

## Module Installation

To install the module, search for `Ironsmith` or `Ironsworn` in the `Add-On Modules` tab of the Foundry VTT game setup screen. Then click on `Install`.

Or use this URL and click on `Install`:

```bash
https://github.com/jendave/ironsmith-compendiums/releases/latest/download/module.json
```

## Tabletop Integration

### Oracles

By default, the Ironsmith Oracles will be integrated into the Oracle Tree in the Character Sheet. The Ironsworn Classic and/or Ironsworn Delve rulesets must be enabled. Each Ironsmith oracle that expands a rulebook oracle, such as `Action (Ironsmith)`, is listed right after it, and the Ironsmith-only oracles (`Corruption`, `Monster Hunting`, `Vows and Milestones`, the `Flavor Pack Oracles` and the Delve `Undead Uprising` threat) get their own folders.

![Character Sheet - Oracles Tree](https://github.com/jendave/ironsmith-compendiums/blob/main/docs/oracle-tree-character-sheet.jpg?raw=true)

If this is not desired, then uncheck the `Enable Oracles in Default Tree` in `Configure Settings` game settings.

![Module Game Settings](https://github.com/jendave/ironsmith-compendiums/blob/main/docs/module-game-settings.jpg?raw=true)

The Oracles can also be added to the character sheet by using the `Custom Folders` method below.

Macros for Dice rolling can be found in the `Ironsmith Expanded Oracles Macros` compendium. Drag and drop any you need into the macro toolbar. Macros use the current `Roll Mode` when executed.

### Ironsmith Oracles on Moves and Character Names

Two more game settings bring the Ironsmith tables into the Ironsworn & Starforged dialogs. Both need a version of the system with the move oracle and character name extensions, and both change nothing until you turn them on.

* `Add Ironsmith oracles to moves`: Pay the Price offers `Pay the Price (Ironsmith)` beside its own oracle, and the Delve Reveal a Danger offers the Ironsmith `Danger Result (Ironsmith)`. They show on the move sheet, the move's chat card, its roll result and the menu of a link to the move. Pay the Price (Ironsmith) is split across three tables, (1 - 2), (3 - 4) and (5 - 6), and one of them is rolled at random. The Starforged Pay the Price is left alone.
* `Names for new Ironsworn characters`: the table the `Create Actor` dialog rolls a new Ironsworn character's name on. Choose the rulebook's Ironlander Names (the default), the Ironsmith Ironlander or Elf Names, or the names of one of the flavor packs: Grasslander, Tigerlander, Firelander, Icelander or Junglelander. Tables in several parts, or kept apart by gender, roll one of them at random. Starforged characters keep their own names.

### Optional Installation - Use Custom Folders to add Character Sheet Oracles

* If integrating the Ironsmith Oracles directly into the default Oracle Tree is not desired, then use this method to add the Ironsmith Oracles.
* If it does not already exist, create a `Custom Oracles` folder in `Rollable Tables` tab called:
  * `Custom Oracles` - EN
  * `Oráculos personalizados` - ES
  * `Oracles personnalisés` - FR
  * `Własne Wyrocznie` - PL
  * `Свои оракулы` - RU

Open the `Ironsmith Expanded Oracles` or `Pack Oracles` compendiums and copy the folders into the `Rollable Tables` `Custom Oracles` folder.

![Rollable Tables - Custom Oracles](https://github.com/jendave/ironsmith-compendiums/blob/main/docs/custom-oracles-rollable-tables.jpg?raw=true)

The Oracles will be available in the Character sheet under `Custom Oracles`.

![Character Sheet - Custom Oracles](https://github.com/jendave/ironsmith-compendiums/blob/main/docs/custom-oracles-character-sheet.jpg?raw=true)

### Site Themes and Domains

An empty theme or domain slot on a Delve site sheet has `Open Ironsmith Site Themes` or `Open Ironsmith Site Domains` buttons beside the system's `Open Compendium`. Drag a theme or domain from the compendium onto the slot. This needs a version of the Ironsworn & Starforged system with site compendium extensions; without it, open the Ironsmith Site compendiums from the `Compendium Packs` tab instead.

Themes and domains can also be copied from the Ironsmith Site compendiums into the `Items` tab in FoundryVTT.

Each Ironsmith theme and domain has its own icon, from [game-icons.net](https://game-icons.net/), which shows on the site sheet and in the compendium.

### Foes

Copy the desired foes from the `Ironsmith Foes` or `Pack Foes` compendiums into the `Actors` tab in FoundryVTT.

### Assets, Foes and Moves in the Character Sheet

Turn on the `Add Ironsmith assets, foes and moves to the character sheet` game setting (off by default) to list them without copying anything:

* The Ironsmith assets appear in the character sheet's asset browser, in the Ironsworn section. The flavor pack assets join them only if the `Include the flavor pack assets` setting (off by default) is on too.
* The Ironsmith and flavor pack foes appear in the foe browser.
* The Ironsmith Corruption and Darkness moves appear in the character sheet's move list.

Each compendium folder becomes a category, such as `Ironsmith: Ritual`, `Ironsmith: Corruption` or `Ironsmith Japanese: Firstborn`. This needs a version of the Ironsworn & Starforged system with compendium browser extensions. The Custom Assets and Custom Moves folders below still work, whether the setting is on or off; leave the setting off if you already copy the Ironsmith items there, or they will be listed twice.

### Assets and Moves

* Use the following method to integrate the `Ironsmith Assets` into the character sheet.
  * Create a `Custom Assets` folder in the `Items` tab called:
    * `Custom Assets` - EN
    * `Recursos Personalizados` - ES
    * `Ressources personnalisées` - FR
    * `Własne Aspekty` - PL
  * Open the `Ironsmith Assets` or `Pack Assets` compendiums and copy the Items into the `Items` `Custom Assets` folder.
    * ![Items - Custom Assets](https://github.com/jendave/ironsmith-compendiums/blob/main/docs/custom-assets-items.jpg?raw=true)
  * The Assets will be available in the Character sheet under `Custom Assets`.
    * ![Character Sheet - Custom Assets](https://github.com/jendave/ironsmith-compendiums/blob/main/docs/custom-assets-character-sheet.jpg?raw=true)
* Use the following method to integrate the `Ironsmith Moves` into the character sheet.
  * Create a `Custom Moves` folder in the `Items` tab called:
    * `Custom Moves` - EN
    * `Movimientos personalizados` - ES
    * `Actions personnalisées` - FR
    * `Własne Ruchy` - PL
  * Open the `Ironsmith Moves` compendium and copy the Items into the `Items` `Custom Moves` folder.
    * ![Items - Custom Moves](https://github.com/jendave/ironsmith-compendiums/blob/main/docs/custom-moves-items.jpg?raw=true)
  * The Moves will be available in the Character sheet under `Custom Moves`.
    * ![Character Sheet - Custom Moves](https://github.com/jendave/ironsmith-compendiums/blob/main/docs/custom-moves-character-sheet.jpg?raw=true)

## Development

* `npm test` runs the unit tests (Vitest).
* `npm run validate` checks the manifest, the compendium sources, roll table ranges (paired self-link "Roll twice" copies allowed), links, images (each one exists, and everything in `assets/` is used), exported user ids and the macros (they parse, assign no undeclared globals and call no deprecated v13/v14 APIs). It also checks the oracle trees in `esmodules/oracle-data.js`: each table is in the compendium it is looked up in, and each node the system lacks has a label in `lang/en.json`, as does every `IRONSMITH.` key the code names. Links into foundry-ironsworn, and the system's own Ironsworn and Delve oracles, are checked when that project is checked out alongside this one.
* `npm run build` validates, then assembles the module under `dist/` and compiles `json-packs/` into `dist/packs/`. Close Foundry first if it has the packs open.
* `npm run check` runs the tests and the build, as CI does.
* One-off scripts are in `script/migrations/`.

## Troubleshooting

* Due to changes in version `2.0.0`, uninstalling and re-installing the module may be needed.

## Contact

* [Ironsworn/Starforged Discord Server - FoundryVTT Channel](https://discord.com/channels/437120373436186625/867434336201605160) (jendave)
* [FoundryVTT Discord Server - Module Discussion Channel](https://discord.com/channels/170995199584108546/513918036919713802) (jendave)
* [VOID Affiliate Network Discord Server - Game Hacks Channel](https://discord.com/channels/1222986351272787990/1222986351792619687) (jendave)
* [GitHub Repository](https://github.com/jendave/ironsmith-compendiums)
* [Itch.io](https://jendave.itch.io/)

## Credits

The [Ironsmith](https://preview.drivethrurpg.com/en/product/351813/ironsmith) supplements by Eric Bright are licensed for use under the [Creative Commons Attribution 4.0 International License (CC-BY)](https://creativecommons.org/licenses/by/4.0/).

Oracles by Shawn Tomkin from [Ironsworn](https://tomkinpress.com/pages/ironsworn) and [Ironsworn: Delve](https://tomkinpress.com/pages/ironsworn-delve) are used under the [Creative Commons Attribution 4.0 International License (CC-BY)](https://creativecommons.org/licenses/by/4.0/).

Module by David Hudson and licensed for use under the [MIT license](https://opensource.org/license/mit/).

Ask the Oracle macros were contributed by Ben Straub.

## Acknowledgements

Created for the incredible [Ironsworn and Ironsworn: Starforged](https://tomkinpress.com/) family of games.

Ironsmith Expanded Oracles were created using [Eric Bright's Ironsworn JSON files](https://github.com/ericbright2002/Forged_in_Obsidian).

Many thanks to Ben Straub for his fantastic [Ironsworn & Starforged Game System](https://foundryvtt.com/packages/foundry-ironsworn).

[game-icons.net](https://game-icons.net/) are licensed under the [Creative Commons Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/).

### Modules

The following modules were used in the development process

* [foundryvtt-importer module](https://github.com/EthanJWright/foundryvtt-importer)
* [DF Manual Rolls](https://foundryvtt.com/packages/df-manual-rolls)

## FoundryVTT Modules and Other Resources

Please check out my other modules and resources for Ironsworn, Ironsworn: Starforged and other systems.

### [FoundryVTT](https://foundryvtt.com/community/david-hudson/packages) Modules

* [Starforged Custom Compendiums](https://foundryvtt.com/packages/starforged-custom-oracles)
* [Starsmith Compendiums for Ironsworn: Starforged](https://foundryvtt.com/packages/starsmith-expanded-oracles)
* [Ironsmith Expanded Oracles for Ironsworn](https://foundryvtt.com/packages/ironsmith-expanded-oracles)
* [Augmented Reality Cyberpunk City Kit](https://foundryvtt.com/packages/augmented-reality-foundry)
* [Token Note Hover](https://github.com/jendave/token-note-hover)
* [Token Action HUD Ironsworn](https://foundryvtt.com/packages/token-action-hud-ironsworn)
* [VOID 1680 AM for FoundryVTT](https://foundryvtt.com/packages/void-1680-am)
* [Ancient Wonders](https://foundryvtt.com/packages/ancient-wonders)
* [Starforged Adventures](https://foundryvtt.com/packages/rise-and-shining-star)
* [Roll Table Importer](https://foundryvtt.com/packages/roll-table-importer)
* [Ironsworn Impacts](https://foundryvtt.com/packages/ironsworn-impacts)

### [Itch.io](https://jendave.itch.io/) Resources

* [The City on the Breeze - Cyberpunk-inspired Oracle arrays](https://jendave.itch.io/the-city-on-the-breeze)
* [I'll Be Home for Life Day! - Star Wars Life Day Oracle](https://jendave.itch.io/ill-be-home-for-life-day)
* [Critical Success Oracles](https://jendave.itch.io/critical-success-oracles)
* [I Owe My Soul to the Company Planet Oracles](https://jendave.itch.io/i-owe-my-soul-to-the-company-planet)
* [Creature Rank Generator](https://jendave.itch.io/creature-rank-generator)
