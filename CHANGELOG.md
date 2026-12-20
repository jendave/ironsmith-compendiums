# Changelog

[Ironsmith Compendiums for Ironsworn](https://foundryvtt.com/packages/ironsmith-expanded-oracles)

## [3.0.0](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2026-12-19)

* Rewrote the module's code. The oracle trees are now data (`esmodules/oracle-data.js`) merged into the system's Ironsworn and Delve trees by Datasworn id, instead of a long script that looked folders up by their displayed names.
  * Each Ironsmith oracle that expands a rulebook oracle, such as `Action (Ironsmith)`, is listed right after it instead of at the end of its folder. The tree holds the same oracles and tables as before.
  * The trees are rebuilt whenever the system's rulesets change, instead of only once.
  * Nothing is logged at startup, and nothing is registered under other systems.
* Add the `Add Ironsmith oracles to moves` game setting, off by default: Pay the Price offers `Pay the Price (Ironsmith)` and the Delve Reveal a Danger offers the Ironsmith `Danger Result`. Requires a version of the Ironsworn & Starforged system with move oracle extensions.
* Add the `Names for new Ironsworn characters` game setting: the Create Actor dialog can roll a new Ironsworn character's name on the Ironsmith Ironlander or Elf Names, or a flavor pack's names, instead of the rulebook's. Requires a version of the Ironsworn & Starforged system with character name extensions.
* The Delve site sheet's empty theme and domain slots offer the Ironsmith Site Themes and Site Domains compendiums beside the system's own. Requires a version of the Ironsworn & Starforged system with site compendium extensions.
* Add the `Add Ironsmith assets, foes and moves to the character sheet` game setting, off by default: the Ironsmith and flavor pack assets, foes and moves are listed in the character sheet's asset browser, foe browser and move list, one category per compendium folder, without copying them into the Custom Assets and Custom Moves folders (which still work). The flavor pack assets are only listed with the `Include the flavor pack assets` setting on as well, also off by default. Requires a version of the Ironsworn & Starforged system with compendium browser extensions.
* Gave each Ironsmith Site Theme and Site Domain its own icon, from [game-icons.net](https://game-icons.net/).
* Updated the Action Roll and Progress Roll macros so they no longer log deprecation warnings in Foundry v13 and v14. Closing their dialog without confirming now rolls nothing. Fixed the Action Roll's chat heading.
* The Ask the Oracle macros no longer leave a global variable behind.
* Gave `Danger Result`, `Difficulty Level`, `Primary Ability`, `Primary Characteristic`, `Primary Form` and `Size` their missing `1d100` formula.
* Fixed ranges in `Primary Form` (Mammal is 21 - 50) and `Elder Futhark (Runes as Oracles)` (Tiwaz is 65 - 68).
* Removed the exporting user's id from the ownership and last-modified fields of every compendium entry.
* Added validation of the compendium sources, images, macros and oracle trees to the build, unit tests (Vitest) and CI.
* Moved the one-off migration script to `script/migrations/`.
* Gave the Corruption and Darkness move folders colors, so their move list categories have colored borders like the rulebook's.

## [2.4.0](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2026-08-09)

* Reorganize Folders and Names.

## [2.3.1](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2026-08-07)

* Add "Roll twice" and "Roll three times" functionality to tables.

## [2.3.0](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2026-07-10)

* Create build process.
* Create compendiums from JSON.
* Fixed names of original "Expanded" compendiums to match naming convention.

## [2.2.4](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2026-04-30)

* Added [Stone Lizard companion asset](https://discord.com/channels/437120373436186625/470610624842301441/1490029172280660048) by Shawn Tomkin and korokage.

## [2.2.3](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2026-02-26)

* Verified for Foundry v14.

## [2.2.2](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2025-11-28)

* Added icons from [game-icons.net](https://game-icons.net/) to Ironsmith Flavor pack assets.
* Fix icon for Runic Warrior.

## [2.2.1](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2025-11-28)

* Added icons from [game-icons.net](https://game-icons.net/) to base Ironsmith assets.

## [2.2.0](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2025-11-19)

* Requires v13.

## [2.1.7](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2025-03-23)

* The Oracles/Rolltables are now system-agnostic.

## [2.1.6](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2025-03-07)

* Revamped all of the foes in the Ironsmith Flavor Packs.
  * Fixed the names of some foes and their prototype tokens.
  * Updated text formatting to match that of the Ironsworn foes.
  * Text notes work better with [Token Note Hover](https://foundryvtt.com/packages/token-note-hover).
  * Put foes into folders by category.

## [2.1.5](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2025-03-05)

* Revamped all of the foes in the main Ironsmith Compendium.
  * Used better icon images for each foe and made them consistent with the prototype tokens.
  * Ensured the names of the foes and their prototype tokens were consistent.
  * Updated text formatting to match that of the Ironsworn foes.
  * Text notes work better with [Token Note Hover](https://foundryvtt.com/packages/token-note-hover).
  * Put foes into folders by category.
  * TODO: Update foes in all flavor packs.

## [2.1.4](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2025-02-25)

* Verified for Foundry v13.

## [2.1.3](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-11-10)

* Added helper macros for Ask the Oracle by benstraub.

## [2.1.2](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-08-30)

* Integrate Flavor Pack oracles into Character Sheet Oracle Tree.

## [2.1.1](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-08-29)

* Fixed errors during oracle load.

## [2.1.0](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-08-28)

* Updated for Datasworn 2 content.
* Ironsworn/Starforged system 1.24 and above is required.

## [2.0.7](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-08-26)

* Added [Character Backgrounds for Ironsworn](https://www.ironswornrpg.com/post/character-backgrounds-for-ironsworn?cid=8868bea5-3c91-40b5-b1bc-d6d026f45cc3&postId=63598074-ff4c-4bda-beb1-80317d09f4f7&utm_campaign=7067f655-69ec-4c0b-823c-134124256896&utm_content=491cd93c-b314-4fa4-8e46-721ee00ee645&utm_medium=mail&utm_source=so) into a new compendium called "Ironsworn Custom Compendium".

## [2.0.6](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-07-19)

* Macros now use the current `Roll Mode` instead of always being `Public Rolls`.

## [2.0.5](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-06-01)

* Verified for FoundryVTT v12.

## [2.0.4](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-03-05)

* Added oracles, foes and assets from [Ironsmith Norse Flavor Pack](https://preview.drivethrurpg.com/en/product/372161/ironsmith-norse-mythology-flavor-pack-softcover) supplement.
* Fixed many issues with all of the Foe Actors Compendiums.

## [2.0.3](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-03-04)

* Added oracles, foes and assets from [Ironsmith South American Flavor Pack](https://preview.drivethrurpg.com/en/product/374202/ironsmith-south-american-mythology-flavor-pack-softcover) supplement.

## [2.0.2](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-03-02)

* Added oracles, foes and assets from [Ironsmith African Flavor Pack](https://preview.drivethrurpg.com/en/product/374198/ironsmith-african-mythology-flavor-pack-softcover) supplement.

## [2.0.1](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-03-01)

* Added oracles, foes and assets from [Ironsmith Indian Flavor Pack](https://preview.drivethrurpg.com/en/product/374967/ironsmith-indian-hindu-mythology-flavor-pack-softcover) supplement.

## [2.0.0](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-02-27)

* Added oracles, foes and assets from [Ironsmith Japanese Flavor Pack](https://preview.drivethrurpg.com/en/product/372140/ironsmith-japanese-mythology-flavor-pack-softcover) supplement.
  * New compendiums and folder structure.
  * Name of module has changed and may require uninstalling/reinstalling the module.

## [1.2.4](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-02-24)

* Added Foes from the [Ironsmith](https://preview.drivethrurpg.com/en/product/351813/ironsmith) supplement.
  * That should complete the resources from the main Ironsmith supplement.
  * Feel free to contact me if there are any items missing.

## [1.2.3](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-02-23)

* Added Moves from the [Ironsmith](https://preview.drivethrurpg.com/en/product/351813/ironsmith) supplement.

## [1.2.2](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2024-02-22)

* Added Assets from the [Ironsmith](https://preview.drivethrurpg.com/en/product/351813/ironsmith) supplement.
  * The Ironsmith assets that have text after the abilities look a bit strange since that is a non-standard asset card format. e.g. `Dweller in the Dark`.

## [1.2.1](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2023-12-26)

* Added Site Themes and Domains from the [Ironsmith](https://preview.drivethrurpg.com/en/product/351813/ironsmith) supplement.

## [1.2.0](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2023-12-18)

* Revamp organization to follow the [Ironsmith](https://preview.drivethrurpg.com/en/product/351813/ironsmith) supplement.
* Add some missing tables (thanks to Sander for pointing out that tables were missing).
* Update table titles.
* Add descriptions to tables.

## [1.1.1](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2023-11-05)

* Small updates to macros.

## [1.1.0](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2023-10-09)

* Integrated into the Character Sheet Oracles tab.
* Added Game Setting to toggle Oracle tree integration.
* Fixed typos.

## [1.0.0](https://github.com/jendave/ironsmith-compendiums/blob/main/CHANGELOG.md) (2023-09-30)

* Initial release.
