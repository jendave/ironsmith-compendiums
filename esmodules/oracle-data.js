/**
 * The Ironsmith oracles, laid out as the Ironsworn & Starforged system lays out its Ironsworn (`classic`) and Delve
 * oracle trees.
 *
 * Keys follow the system's Datasworn ids, so each branch lands beside the rulebook's own: `classic.place` is the
 * Place Oracles collection. A key ending in `_ironsmith` is an Ironsmith oracle, listed right after the rulebook oracle
 * of the same name; other keys the system lacks (`corruption`, `monster_hunting`) are new branches. A leaf is a list
 * of RollTable ids: most Ironsmith oracles are split across three tables, (1 - 2), (3 - 4) and (5 - 6), which the sheet
 * offers together. Tables under `classic.flavor_packs` are in each flavor pack's compendium (see constants.js), all
 * others in the Ironsmith Oracles compendium.
 *
 * Every node the system's tree lacks is named by an `IRONSMITH.<path>_label` key in lang/en.json. The validator checks
 * the ids, the compendiums and the labels.
 */

export const ORACLE_DATA = {
    classic: {
        action_and_theme: {
            action_ironsmith: ["jooAXdTKCabTkolP", "ioGurG7gA7GtaVsM", "LX6sfa9q1T7ObbLu"],
            theme_ironsmith: ["95cJ5CUzfFDpwWRx", "7y536g7HrwnyBelG", "GrMFlQ1LAbPwpaQh"]
        },
        character: {
            role_ironsmith: ["THyqvtvnpMAmghzY", "vVIwIneKy2NoNOQg", "KZJjCsHBHbejeiUe"],
            goal_ironsmith: ["yFfQTBg7tyc72s4m", "T6g89mwSUrONdy9Q", "HVcyCucZYQlq0vyS"],
            descriptor_ironsmith: ["PHizkEMpEbuqf8hu", "aH2sdteUcR31gAwA", "6XVC7djd7VbPXc4Z"]
        },
        name: {
            other: {
                giants_ironsmith: ["EasTpUDnAM31kppk", "AUGsgaVKXIDqJfFS", "r5wRlli3cZiK1IRt"],
                varou_ironsmith: ["Q3mlTJFiHve677Yi", "ZqxqShnZE1DT6Dbu", "DtSXLiHqaYXw9ToW"],
                trolls_ironsmith: ["YVB9XrzSH23E1ovW", "4vGEd9VVi9D4hNNh", "e6yU3tDaOcTxOnQJ"]
            },
            ironlander_ironsmith: [
                "LSzwTeXOlkD4gcVQ", "XUwc7RnBYd1P2N7a", "xBtTZG2MrbV3cTDm",
                "ljs00zet8pjD7L2v", "YZKNVYhwZ83phfOs", "4N7heVltOaujzsTw"
            ],
            elf_ironsmith: ["07G5YDSICG6bzvZh", "oFDnPxngEFi3qizJ", "SR8tFMNinEZd6cST"]
        },
        place: {
            location_ironsmith: ["0SMbpiwJm9DVdAt3", "HQtRLJQiwZxWdwVe", "WdXJXroTleYqGCB9"],
            coastal_waters_location_ironsmith: ["uS3xYNahiV8c1IvM", "NnYeEA7e3W2VNPRX", "GevfByTd4FIrfGpb"],
            descriptor_ironsmith: ["OanBZ1XU4wBasNTq", "Vgvk7NlpFRX6MqeB", "j2WjbFYOk2lAxTlH"]
        },
        settlement: {
            quick_name: {
                prefix_ironsmith: ["FCgTE2Sf347vIaDH", "4EKgKcoP8X39ZeCf", "7Ead251QYGsRgiDW"],
                suffix_ironsmith: ["e4LpLkGUpbkjqyUf", "TvEDIwozXApM4OdH", "KBLFiYJ2c0JdAvaK"]
            },
            trouble_ironsmith: ["65PrMkMABgeLp38A", "Ox77HXdyqrgusrgF", "KNPxDJkiX6910Isy"]
        },
        turning_point: {
            combat_action_ironsmith: ["QDA1hAtUCI1fcccc", "fdT87NOrMKvqGdTe", "OB9V3EZcGmrv5CTO"],
            mystic_backlash_ironsmith: ["blvtGNeP5C6Fniqx", "BuIjwttl9aypuw6u", "HMgzl0ZuL7mnzYzD"],
            major_plot_twist_ironsmith: ["joTd30CNcNw7ySbA", "tV0hmp97KlSC1OBo", "ZodIul2xQQp2haov"]
        },
        corruption: {
            compulsion: ["PDNDZDa5UqMeOCtp"],
            fear: ["14JyzXAjiiKFBPzP"],
            physical_sign: ["Fcove2nD0gY7dvXQ"],
            quirk: ["DjQqDqKIcmjv6dN0"],
            supernatural_sign: ["vNJjrFCJ4TlywKEs"],
            type_of_evidence_of_corruption: ["Ji5qZAxZoO2VIBKy"],
            typical_npc_reaction: ["9eNEhsDz3VGQe568"]
        },
        monster_hunting: {
            design_the_monster: {
                exploitable_weakness: ["T7lgfm3nB9LSdylF"],
                likelihood_of_correct_ability: ["WUl5yIYzgQn67MuK"],
                likelihood_of_correct_characteristic: ["BMneJw1hK4W7j2UO"],
                likelihood_of_correct_primary_form: ["qiHZKaoWHrkmdICM"],
                likelihood_of_correct_size: ["ZsvsjnJhGfphcFrE"],
                primary_ability: ["tV0fK39GFPSzbJnr"],
                primary_characteristic: ["WY9gYnCSYXPXPPmR"],
                primary_form: ["EH04r2O57lZEyqBb"],
                size: ["wRnuBbEPYHIfxRqz"]
            },
            ending_the_fight: {
                on_a_strong_hit_the_monster: ["cawiYHA3nGux8Vqu"],
                on_a_weak_hit_but: ["fkf5NivRTBPEBpAt"]
            },
            heed_the_call: {
                how_have_people_tried_to_stop_the_monster: ["PoWbQ8Uk0Atcv9Vu"],
                what_has_the_monster_done: ["1jSxbgVP1CWKB1TS"],
                what_is_the_dominant_attitude_of_the_people: ["QraukbOe9Pfzkc8A"]
            },
            milestones: {
                find_an_opposing_viewpoint: {
                    actor: ["qwauXBnovP6swUph"],
                    wants_to: ["ydnEI1BXu4voqkTr"],
                    why: ["Dfk5R2OodJgGdyrb"]
                },
                find_the_mounting_pressure: {
                    and_its_getting_worse_because: ["gU6PnSSv4FYOpHoF"],
                    but: ["tG9ntqjZ7telppCh"],
                    the_monster_wants_to: ["ZQifTar4YBtXBrVN"]
                },
                tracks: {
                    age: ["xOiRVGD39AUXmoiI"],
                    sign: ["4Z1xJ2bVOhvtcdup"]
                },
                uncover_a_secret: {
                    actor: ["SX6MdGYhmcpgwLcu"],
                    secretly_does: ["PF4xccosi4ygZoGZ"],
                    why: ["0FMRdoHhJnWuBb2M"]
                }
            }
        },
        moves: {
            pay_the_price_ironsmith: ["kBpArcUlL0MBiLSE", "5mbaAMTDSpyIBh9m", "j60qSt20b5Ra7qCg"]
        },
        vows_and_milestones: {
            active_opposition: ["0rwlyFID7qof1hrA"],
            difficulty_level: ["P2iBppnx0884EteE"],
            method_of_making_headway: ["h5rOpC6d10AhFmU1"],
            narrative_conflict: ["4DOOXzrcLbExZ12z"],
            obstacles_to_overcome: ["EGGHouKBVSTV9iYR"],
            challenges_to_noble_virtue: {
                loss_of: ["WuksvXuuPfyNvHAU"],
                challenging_the_virtue_of: ["a97NA6HOLVwX0Wq6"]
            },
            fantasy_quest: {
                alternate_fantasy_quests: ["yg7lzwTqrJhcYfaY"],
                archetype: ["ftSp0SlfBdaZaxNu"],
                modifier: ["3mYV6Lod9xLwAr8h"]
            },
            grim_quest: {
                burden: ["GX9dgD5KrcdxiRIY"],
                grim_quest: ["DPBG6Gm4kjTlbyI7"]
            },
            mystery_vow: {
                clue_relates_to: ["PsWvuiS2ivTsDwWC"],
                culprits_past_location: ["JrGtnc9GFa88OxiO"],
                item_of_narrative_significance: ["5gw54UqRJ4SY6YcS", "AU81rQndvWGiwS3z", "pDuUGjRBixDzDaQW"],
                obstacle: ["HmqfAcf8F2IAQnxD"],
                premise: ["bKGW8eRX551R1Dkz"],
                topic_of_info: ["EbBdlUOMz6KbUCe7"],
                type_of_info: ["SLF2vKM2ECnyEJOj"],
                who_committed_the_crime: ["tuoHH10URIXcc0x2"],
                why_the_crime_was_committed: ["R7xxod7I2649AfEO"]
            },
            one_shot: {
                added_pressure: ["HbHa69vRs2jVF8Hd"],
                inciting_incident: ["l3fPYm3lc5BZZZKx"],
                location: ["2hzG8oEmMbVVMJsZ"]
            }
        },
        flavor_packs: {
            african: {
                grassland_settlement_names: ["uoWNDhhwjN4Pjlbg"],
                grasslander_names: ["edCY4deafcqKWVPR"],
                regions_of_the_grasslands: ["e7j2RjjdNvkuqA00"]
            },
            indian: {
                tigerlander_names_traditional_female: ["Jy4oCU0kmKI5K6Mf"],
                tigerlander_names_traditional_male: ["EphNLFj2ET8Jf33q"],
                regions_of_the_tigerlands: ["nHbD2DjG4fOqVFaT"],
                tigerland_settlement_names: ["VuCCRL1FxblqHAg8"]
            },
            japanese: {
                firelander_names_traditional_male: ["PUmbwVMa2OxC8bJ8"],
                firelander_names_traditional_female: ["EzVjTXmbzIz1onv8"],
                fireland_coastal_location: ["0HbiFgV1UtUwEp4g"],
                fireland_location: ["AvytEAkubkXaAuho"],
                regions_of_the_firelands: ["6cwsoxKUzHWgoCAU"],
                settlement_name_prefix_meaning: ["43jnV8WTFSbqbJvj"],
                settlement_name_suffix_meaning: ["jGCHyZGWy0Zwm0i8"]
            },
            norse: {
                elder_futhark_runes_as_oracles: ["Bmuo471dLLuT5nZN"],
                icelander_names_traditional_female: ["LWAIaFtnsP9WipMt"],
                icelander_names_traditional_male: ["Dv6rHBPo4U0DXACt"],
                regions_of_the_icelands: ["Yu5T9pKKdmg7CJmu"]
            },
            south_american: {
                jungleland_settlement_names: ["4K42bi6RNTj93CAI"],
                junglelander_names: ["L7vTgre8R5UhczU4"],
                regions_of_the_junglelands: ["D4VtGkGiBXEuGhrC"]
            }
        }
    },
    delve: {
        character: {
            activity_ironsmith: ["z6cLE8xcEJrMsAxw", "BnJrpltTMViHnKij", "v0FEnJaeFlqIwWJK"],
            disposition_ironsmith: ["RhiwducU2pTCRDpO", "nQxUi6cxbs0anJuF", "YoyegDVPzdgZlfod"],
            npc_plot_knowledge_type_of_information: ["Pb44yFq76PYRCCRJ"],
            npc_plot_knowledge_topic_of_information: ["NStSbQ2gmzTDqo0L"],
            npc_random_conversation: ["HUR4ToDsdKdAGaPz", "vYA5T9SXEUW7H75S", "Wx0riTQFaJY4qkpT"]
        },
        combat_event: {
            method_ironsmith: ["xliEy6IezB6Bno7T", "6HUJFolkmKLBvzPH", "yvLw77aZig7EJJPx"],
            target_ironsmith: ["kucYoF4358jhz0Cz", "7FMrmLEQ4GFfaIdu", "LVErdQdZ6wJwgNYZ"]
        },
        feature: {
            aspect_ironsmith: ["hpoqnqHIaVXe6xJT", "dgIrmGVgKvcKYQff", "mnRmkA94Tij5BiQW"],
            focus_ironsmith: ["CM8P7j8n09FH2vOr", "HJvSyTKZOxE83Cay", "TOVkN9NX0L4WZSIR"]
        },
        monstrosity: {
            abilities_ironsmith: ["bI1vxrBufRBT4PRj", "vHLJvnArJTh9225H", "KrjbJ2tGREqy4OdA"],
            characteristics_ironsmith: ["O4dEGP4ikd9ocEQw", "AKYmmmlJcclQiZdU", "C3T2kwpfYIIBDdfM"]
        },
        site_name: {
            description_ironsmith: ["Lygijrdg2NzxgkQ1", "36B9sm7STm0QEYvB", "FajXAPiGGK8pqwco"],
            detail_ironsmith: ["fKLvNV5BMJOjo9uv", "NoQGq3pexEnM5tEf", "IUY5ENgMBCAVPZjt"],
            namesake_ironsmith: ["BSGn5DoO8ICY9izW", "0XtsRTioC8bORRLj", "tEfTWNSwL4yyaqyB"]
        },
        site_nature: {
            danger_result: ["573pKijUJwXRG7zC"]
        },
        threat: {
            undead_uprising: {
                accompanying_signs_or_portents: ["c0WAvr6LfO26h8KK"],
                the_undead: ["BP9WsByry6CtzdUl"]
            }
        },
        trap: {
            event_ironsmith: ["x2qnlYMpEzgFKvgQ", "pjF73BawRFEADf2L", "fm5KeFVhzwXnGeI4"],
            component_ironsmith: ["yCJvciPpUDzcaCFJ", "WSRH34rRo466Huhi", "YVI30QuI41hFScny"]
        }
    }
};
