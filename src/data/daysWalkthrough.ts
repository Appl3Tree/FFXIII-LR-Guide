import type { DayScheduleEntry } from '../types/guide';
export {
  CHRONOSTASIS_AND_DIFFICULTY_GUIDE,
  type BonusDayThresholdRule,
  type ChronostasisDifficultyGuide,
  type DayScalingTier,
  type DifficultyTierRule,
  type EpAbilityCostRule,
  type NgPlusCarryOverRules,
} from './dayMeta';

/**
 * Complete 15-day (Day 0 Prologue through Day 14 Final Day) optimal 100% schedule.
 * Clears all day-scaling Main Quest bosses before their Day 6/7 upgrades, completes
 * all 64 Playthrough 1 Side Quests and 83 Canvas of Prayers with zero extinction locks,
 * conquers the Ultimate Lair on Day 13, and clears the Final Day cleanly on Day 14.
 */
export const DAYS_WALKTHROUGH: DayScheduleEntry[] = [
  // =========================================================================
  // DAY 0 — PROLOGUE
  // =========================================================================
  {
    day: 0,
    dayCode: 'Day 0',
    safeTitle: 'Prologue: Yusnaan Ballroom & The Ark',
    realTitle: 'Prologue: A Different Snow & The Ark',
    regions: 'Yusnaan (Prologue) → The Ark',
    summary:
      'Learn Schemata switching, Stagger, and Overclock in a clock-free tutorial through Yusnaan’s palace ballroom, defeat the tutorial Zaltys, then open every Ark cube before deploying to Luxerion.',
    blocks: [
      {
        timeWindow: 'No Clock',
        region: 'Yusnaan',
        id: 'day00-01',
        title: 'MQ 0-1: A Different Snow (Zaltys Tutorial)',
        safeTitle: 'MQ 0-1: Yusnaan Ballroom Prologue (Zaltys Tutorial)',
        kind: 'main',
        details:
          'Battle through Anubys guards in the grand ballroom, claim 6 free Potions from the Black Market Dealer along the balcony corridor before the boss door, and defeat the tutorial Zaltys. Unlocks The Savior’s Descent.',
        tactics: [
          'Cycle all three starter Schemata continuously so standby ATB bars recharge rapidly.',
          'Hit Zaltys with Blizzard/Ice spells during its attacks to stagger, then unload physical strikes during Overclock.',
        ],
        bossQuickCard: {
          weakness: 'Ice (Blizzard / Blizzara)',
          resistances: 'Immune Fire · Halves Physical',
          reward: 'The Savior’s Descent + Prologue completion',
          stagger: 'Deal Ice/magic damage while it attacks, or land physical head strikes',
          warning: 'Fire Breath & tail sweep — Perfect Guard or switch Schemata so ATB never stalls',
        },
        checkIds: ['ach-lr-02'],
        linkedEnemyId: 'enemy-zaltys',
      },
      {
        timeWindow: 'No Clock',
        region: 'The Ark',
        id: 'day00-02',
        title: 'Ark Setup, Treasure Cubes & PC DLC Claims',
        safeTitle: 'Ark Setup, Treasure Cubes & PC DLC Claims',
        kind: 'prep',
        details:
          'Collect every Ark treasure cube (Mist Wizard garb, Devil’s Daughter weapon, Prytwen shield, Blizzard Lv.1, Light Guard Lv.1, Escape EP ability). On PC (or console with DLC/save bonuses), claim enabled Schemata from the Rewards Barter Shop once the Schemata tutorial finishes. On NG+, grab Proof of Overcoming Limits here. From Day 1 onward, Hope also runs an Ark EP Item Shop before every morning deployment.',
        tactics: [
          'Customize one Schema and recolor any Garb right away to knock out Novice Stylist and Novice Artist effortlessly.',
          'Reserve early Gil for Nocturne (1,250 Gil, Luxerion North Station), Passion Rouge (1,250 Gil, Dead Dunes Station), and Quiet Guardian (1,250 Gil, Yusnaan Armor Alley).',
        ],
        routeGuides: [
          {
            title: 'Ark EP Item Shop — Hope, then Mog on the Final Day',
            badge: 'EP Shop',
            summary:
              'Speak with Hope in the Ark to trade EP for recovery items before beaming down. Mog takes over on the Final Day. Save EP for Chronostasis early; spend surplus when capped or preparing for a superboss.',
            sections: [
              {
                heading: 'Days 1–5 Opening Stock (1 EP Each)',
                steps: [
                  'X-Potion (1 EP, Days 1–14) & Mega Remedy (1 EP, Days 1–14) — cheapest early full-heal/cleanse sources.',
                  'Phoenix Down (1 EP, Days 1–5 ONLY — replaced on Day 6 by Phoenix Wing).',
                  'Warrior’s Potion (1 EP, Days 1–10) & Holy Water (1 EP, Days 1–10).',
                ],
              },
              {
                heading: 'Day 6+ & Day 11+ Stock Upgrades',
                steps: [
                  'Day 6+: Phoenix Wing (2 EP), Regen Potion (2 EP), and Reraise Potion (3 EP — lifesaver for Hard/Superboss runs).',
                  'Day 11+: Hero’s Potion (2 EP — Bravery, Faith, Vigilance, Haste) & Crusader’s Potion (2 EP — Protect, Shell, Veil, Regen), replacing Warrior’s Potion & Holy Water.',
                ],
              },
            ],
          },
        ],
        checkIds: ['ach-lr-24', 'ach-lr-25'],
      },
    ],
  },

  // =========================================================================
  // DAY 1 — LUXERION OPENING & HARD CUTOFFS
  // =========================================================================
  {
    day: 1,
    dayCode: 'Day 1',
    safeTitle: 'Luxerion Arrival & Day 1 Hard Cutoffs',
    realTitle: 'Luxerion Arrival: MQ 1-1, 1-2 & Day 1 Missables',
    regions: 'Luxerion (optional quick Dead Dunes Station stop)',
    summary:
      'Day 1 starts at 21:00 and lasts only 9 in-game hours. Immediately clear both Day 1 hard-fail Side Quests (Whither Faith before 23:45 and Where Are You, Holmes? before 06:00), unlock Chronostasis, and complete MQ 1-2 at midnight.',
    cutoffWarning: 'HARD FAIL: Whither Faith expires at 23:45 tonight, and Where Are You, Holmes? permanently expires at 06:00 when Day 1 ends!',
    blocks: [
      {
        timeWindow: '21:00–23:45',
        region: 'Luxerion',
        id: 'day01-01',
        title: 'MQ 1-1: An Evil Savior & Whither Faith (23:45 Cutoff)',
        safeTitle: 'MQ 1-1: North Station Investigation & Whither Faith (23:45 Cutoff)',
        kind: 'cutoff',
        details:
          'Speak with the Inquisitor in North Station Plaza to auto-start Whither Faith (sq-01). Question witnesses and inspect papers across the plaza and station until you have 7+ clues, then report back before 23:45. Completing MQ 1-1 unlocks Luxerion shops and Chronostasis!',
        tactics: [
          'Do not leave North Station Plaza until Whither Faith is turned in.',
          'Check the Innkeeper, Outfitter, papers on the central plaza ground, scaffold guards, and Holmes on the NW side for fast clues.',
          'While questioning the guards, climb the east scaffolding and jump north onto the ledge for Fighter’s Emblem (+15% STR).',
        ],
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Day 1 Luxerion Opening & Must-Buy Garbs',
            badge: 'Day 1 Shops',
            summary:
              'Finishing MQ 1-1 unlocks Luxerion’s Outfitters, Old Town Sorcery Shop, and monorail access to Dead Dunes & Yusnaan.',
            sections: [
              {
                heading: 'Must-Buy Day 1 Garbs (1,250 Gil Each)',
                steps: [
                  'Nocturne (1,250 Gil, North Station Divine Protection Outfitters) — premier Day 1 starter physical garb (HP +15%, STR +40, 100% Initial ATB, Attack Lv.2).',
                  'Passion Rouge (1,250 Gil, Dead Dunes Station Outfitter — optional quick monorail hop tonight) — locks Deprotect Lv.2 & Deshell Lv.2 for fast early staggers.',
                  'Quiet Guardian (1,250 Gil, Yusnaan Armor Alley / Champion’s Quarter Outfitter — grab via a quick monorail detour now or on Day 4!) — mandatory Physical & Magic Resistance +15% tank garb for 100% immunity builds against Aeronite, Ereshkigal, and Bhunivelze.',
                ],
              },
              {
                heading: 'Other Day 1 Luxerion Stock',
                steps: [
                  'North/South Station & Clock Tower Outfitters: Providence (1,250), L’Ange Noir (1,250), Cold Rebellion (1,250).',
                  'Old Town Sorcery Shop: Synthesize duplicate Lv.1 Deprotect, Deshell, Imperil, and Guard abilities here; the shop upgrades abilities rather than selling them. Skip Forge weapons until the Day 2 Ark cubes.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-01'],
        missable: true,
        linkedQuestId: 'sq-01',
      },
      {
        timeWindow: '21:00–06:00',
        region: 'Luxerion',
        id: 'day01-02',
        title: 'Where Are You, Holmes? (Day 1 Exclusive)',
        safeTitle: 'Where Are You, Holmes? (Day 1 Exclusive)',
        kind: 'cutoff',
        details:
          'After turning in Whither Faith, speak to Thornton outside in North Station Plaza, north of the scattered papers by the station ramp. Find Holmes near the gate northwest of the inn, walk slowly back to Thornton, and finish before 06:00. Check the Canvas of Prayers board for Revenge Is Sweet, Gift of Gratitude, and Inventive Seamstress.',
        checkIds: ['sq-02'],
        missable: true,
        linkedQuestId: 'sq-02',
      },
      {
        timeWindow: '00:00–00:30',
        region: 'Luxerion',
        id: 'day01-03',
        title: 'MQ 1-2: In the Shadow of the Heretics (Midnight Tail)',
        safeTitle: 'MQ 1-2: Tail the Cultists to the Graveyard (Midnight)',
        kind: 'main',
        details:
          'At 00:00, follow the robed cultists from the North Station monument without getting spotted (or fight them if caught) all the way to the Forsaken Graveyard gate to advance Luxerion’s main quest and open early city Side Quests.',
        tactics: [
          'Cast Chronostasis as soon as you unlock it if the clock approaches 00:00 while finishing Holmes, or right after MQ 1-2 to maximize Day 1 errands.',
        ],
      },
      {
        timeWindow: '00:30–06:00',
        region: 'Luxerion',
        id: 'day01-04',
        title: "The Things She's Lost, Soul Seeds & Early Luxerion Errands",
        safeTitle: "The Things She's Lost, Soul Seeds & Early Luxerion Errands",
        kind: 'side',
        details:
          'Buy Nocturne (1,250 Gil, North Station Outfitter), then grab the Green Carbuncle Doll atop Old Town boxes for The Things She’s Lost (sq-03). Never give Dolce the red doll. In the Marketplace, you can also smash the boxes in the stall beside the Sorcery Shop to pick up the Quill Pen early for Buried Passion. Speak with Baird in the Arcade for Soul Seeds (sq-08) and accept Born from Chaos (sq-07); save the Zomok fight for later.',
        tactics: [
          'Collect Soul Seeds whenever you spot a Chaos Infusion — they count toward the 50/100 milestones and fund early Gil.',
          'Save 2 Niblet Hairballs for tomorrow’s Stuck in a Gem, in addition to the Hairballs and Tattered Leather needed for the Canvas.',
        ],
        routeGuides: [{
          title: 'Recommended Buys — Day 1 Outfitter Detours',
          sections: [{
            steps: [
              'Nocturne (1,250 Gil, North Station Outfitter): your first local buy. Clear Whither Faith and escort Holmes before leaving the station.',
              'Passion Rouge (1,250 Gil, Dead Dunes Station): optional detour for immediate Lv.2 Deprotect and Deshell.',
              'Quiet Guardian (1,250 Gil, Yusnaan Armor Alley): buy on an optional rail detour or at the Day 4 Yusnaan stop. It is the core of the 100% resistance setups later.',
            ],
          }],
        }],
        checkIds: ['sq-03', 'sq-08'],
        missable: true,
        linkedQuestId: 'sq-03',
      },
    ],
  },

  // =========================================================================
  // DAY 2 — WILDLANDS INTRO & LUXERION CODE/GRAVEYARD
  // =========================================================================
  {
    day: 2,
    dayCode: 'Day 2',
    safeTitle: 'Wildlands Chocobo Rescue & Luxerion Code Hunt',
    realTitle: 'Wildlands MQ 3-1/3-2 & Luxerion MQ 1-3/1-4',
    regions: 'The Ark → Wildlands (Day) → Luxerion (Evening/Night)',
    summary:
      'Collect Day 2 Ark gear (Red Mage, Liberator, Juno Sospita), spend daylight in the Wildlands rescuing and riding the Angel of Valhalla while planting Gysahl Greens, then return to Luxerion for Luka Visit 1/4 and the midnight graveyard infiltration.',
    blocks: [
      {
        timeWindow: '06:00',
        region: 'The Ark',
        id: 'day02-01',
        title: 'Day 2 Ark Cubes & Wildlands Departure',
        safeTitle: 'Day 2 Ark Cubes & Wildlands Departure',
        kind: 'prep',
        details:
          'Claim Red Mage garb, Liberator weapon, and Juno Sospita shield in the Ark, then take the monorail from Luxerion to the Wildlands.',
      },
      {
        timeWindow: '06:30–15:30',
        region: 'Wildlands',
        id: 'day02-02',
        title: 'MQ 3-1 & 3-2: Rescue the White Chocobo & Daytime Wildlands Quests',
        safeTitle: 'MQ 3-1 & 3-2: Rescue the White Chocobo & Daytime Wildlands Quests',
        kind: 'main',
        details:
          'Visit Canopus Farms, defeat the weakened Chocobo Eater in the City of Ruins (MQ 3-1), and feed the Angel of Valhalla to 120 points to unlock Lv. 1 Riding (Saving an Angel, sq-44; free starter feeds in Canopus Farms + Mystical Meal from sq-50 clear it fast). Immediately start A Father’s Request (sq-37) and plant Gysahl Greens (6h grow time), clear The Right Stuff (sq-50), Fuzzy Search (sq-40, 06:00–18:00), Chocobo Cheer (sq-42 — unlocks wild Yeul’s Flowers), and Round ’Em Up (sq-41, 3h after Fuzzy Search).',
        tactics: [
          'Hop over the north fence of Canopus Farms to open the Imp’s Crest (+15% MAG) sphere before heading northeast to the City of Ruins.',
          'Harvest Dayring Blossoms and Chocoborels while running daytime errands for Wildlands Canvas quests.',
          'Use Chronostasis when chasing sheep or running between Canopus, Jagd, and Aryas to keep plenty of daylight.',
        ],
        routeGuides: [
          {
            title: 'Angel of Valhalla Healing Thresholds, All 8 Foods & 4 Yeul’s Flower Spawns',
            badge: 'MQ 3-2',
            summary:
              'Feed the white chocobo in Canopus Farms to raise its level; once Chocobo Cheer (sq-42) starts, 4 wild Yeul’s Flowers (+50 pts each, 24h respawn) let you reach max strength effortlessly (8 flowers = full 400 pts).',
            sections: [
              {
                heading: 'Healing Stage Thresholds',
                ordered: true,
                steps: [
                  'Lv. 1 — 120 pts: Unlocks Chocobo Riding + guest ally in Wildlands battles (completes Saving an Angel, sq-44).',
                  'Lv. 2 — 250 pts: Unlocks Chocobo Glide (required for Eremite Plains / MQ 5-1, Rocky Crag / Poltae / MQ 3-3, and Eremite hills flower).',
                  'Lv. 3 — 400 pts: Unlocks Extended Glide + maximum battle strength (awards The Chocobo’s Savior and unlocks To Live in Chaos, sq-55).',
                ],
              },
              {
                heading: 'All 8 Healing Foods & Sources (plus Yeul’s Flower)',
                steps: [
                  'Gysahl Greens (+25 pts): 1 free from Sarala (Canopus Farms); grow more after A Father’s Request (sq-37, 6h grow time).',
                  'Fuzzy Sheep Milk (+30 pts): 1 free from Canopus Farms Innkeeper; reward for Fuzzy Search (sq-40, Aryas Village 06:00–18:00).',
                  'Tantal Greens (+40 pts): Grow at Research Camp after The Old Man and the Field (sq-46, 12h grow time).',
                  'Sylkis Greens (+40 pts): Grow in Moogle Village after Peace and Quiet, Kupo (sq-43, 19:00–07:00).',
                  'Creamy Sheep Milk (+40 pts): Reward for Round ’Em Up (sq-41, Aryas Village 06:00–18:00).',
                  'Mystical Meal (+40 pts): 2 total from The Right Stuff (sq-50) & A Taste of the Past (sq-48); craft more at Chef Aryas (3× Vibrant Ooze, 6× Moonsoul Bloom).',
                  'Chocobull (+40 pts): 1 free from Canopus Farms Hunter Chief; craft more at Cardesia in Jagd Village (8× Chocoborel [06:00–18:00], 6× Slug Sweet).',
                  'Animal Potion (+50 pts): Reward for Dog, Doctor, and Assistant (sq-49); craft more at Tilda in Research Camp (4× Dayring Blossom, 2× Moonsoul Bloom, 5× Goopy Goo).',
                  'Yeul’s Flower (+50 pts): Unlocked after starting Chocobo Cheer (sq-42, Jagd Village); 4 wild spawns respawn every 24h.',
                ],
              },
              {
                heading: 'All 4 Yeul’s Flower Spawn Locations (Respawn Every 24h)',
                ordered: true,
                steps: [
                  'City of Ruins — northeast corner.',
                  'Aryas Village — small ravine west of the village.',
                  'Jagd Woods — fifth forest clearing (north section).',
                  'Eremite Plains — up in the hills (requires Lv. 2 Chocobo Glide).',
                ],
              },
            ],
          },
          {
            title: 'New Shop Stock & Recommended Buys — Wildlands Outfitters, En-Potions & Early Forges',
            badge: 'Day 2 Shops',
            summary:
              'Wildlands villages sell cheap 5-minute elemental buff potions and early outfitters stock; note early Forge rotation cutoffs if collecting every weapon/shield.',
            sections: [
              {
                heading: 'Recommended Buys',
                steps: [
                  'Enfire / Enfrost / Enthunder / Enaero Potions (640 Gil at Canopus Dawson Vendor & Mom-and-Pop Stores) — last a full 5 minutes and dramatically boost early boss damage.',
                  'Canopus Farms Expert Outfitters: Ignition, Watery Chorus, Electronica, Woodland Walker (1,250 Gil each) · Aryas: Rhapsody in Rose, Dragon’s Blood (5,000 Gil) · Jagd: Vengeance, Hunter of the Wild (5,000 Gil).',
                ],
              },
              {
                heading: 'Collector Warning — Day 5 & Day 7–9 Forge Stock Rotations',
                steps: [
                  'Early Forge pieces rotate out on later days: Research Camp Juno Sospita (2,600, free in Day 2 Ark!) & Hesperides (36k), Jagd Devil’s Daughter (900, free Day 0) & Double Cross/Infidel/Renegade, and Luxerion Prytwen leave after Day 5.',
                  'Liberator (4,900, free Day 2 Ark), Salvation (72k), Wyvern Lance, and Pendragon rotate out after Days 7–9 (not required for trophies; NG+ resets all shops).',
                ],
              },
            ],
          },
        ],
        bossQuickCard: {
          weakness: 'Neutral (physical or magic counter-hits right after its bite)',
          resistances: 'Halves Fire & Ice',
          reward: 'MQ 3-1 clear (Angel of Valhalla rescue) + Green Monster Moss',
          stagger: 'Strike right after its bite to trigger Stagger 1, then hit again while it attempts to swallow',
          warning: 'Bite & swallow lunge — Perfect Guard the bite to open the stagger window cleanly',
        },
        checkIds: ['sq-44', 'sq-37', 'sq-50', 'sq-40', 'sq-42', 'sq-41'],
        linkedQuestId: 'sq-44',
        linkedEnemyId: 'enemy-chocobo-eater',
      },
      {
        timeWindow: '16:00–21:00',
        region: 'Luxerion',
        id: 'day02-03',
        title: "The Angel's Tears (Visit 1/4) & Daytime Code Clues",
        safeTitle: "The Angel's Tears (Visit 1/4) & Daytime Code Clues",
        kind: 'side',
        details:
          'Return to Luxerion between 16:00 and 21:00 for Luka’s first bottle (10 Gil, sq-11). Read the three daytime wall ciphers, collect Guard Glove and Runic Ring on the way through town, and start Stuck in a Gem (sq-17) with Gem in the alley east of South Station. Bring two spare Niblet Hairballs to the midnight stop.',
        routeGuides: [
          {
            title: 'MQ 1-3: Find the Code — Exact 4-Digit Wall Cipher Locations',
            badge: '4 Walls',
            summary:
              'Digits are randomized every playthrough and auto-record in your log once inspected after 06:00 on Day 2 (there is NO digit at North Station).',
            sections: [
              {
                heading: '3 Daytime Walls + Midnight 4th Wall & Turn-In',
                ordered: true,
                steps: [
                  'Commercial District (Wharf of the Faithful / Warehouse District entry): Walk under the lower green gate marker into a dead end shaped like a reversed "L" and inspect the glowing digit on the wall.',
                  'Back Alleys (The Centrum): Go southwest from #1 into the Avenue, turn left through the arcade pass to the Back Alleys, climb the stairs, turn right between the houses, and inspect the glowing digit on the stairs at the end of the passage.',
                  'South Station: Inspect the west wall right beside the Canvas of Prayers notice board and public phone booth.',
                  'The Warren — Wall of Wealth (00:00–06:00): Enter through the Rusted Gate on the east side of Old Town’s Marketplace at midnight. Inspect the wall near Lumina and the Oracle Drive.',
                  'Turn-In (00:00–06:00): Answer the phone booth at the Forsaken Graveyard gate and enter the four digits to open the route to Sinner’s Corner (MQ 1-4).',
                ],
              },
            ],
          },
          {
            title: 'Luxerion field spheres before the graveyard',
            summary: 'These spheres are accessible after MQ 1-2. Pick them up on Day 2 while the Warren gate is still closed.',
            sections: [{
              steps: [
                'Gallery Steps: Jump onto the low platform near the steps for Magician’s Token (+15% MAG).',
                '2nd Avenue: Check the dead end behind the restaurant near South Station for Guard Lv.2.',
                'Pilgrim’s Passage: From the Clock Tower, go east, then south, and loop west toward South Station. Take the little south spur where Gem waits (15:00–03:00) and open the Guard Glove sphere (+10% physical resistance).',
                'Old Theater: From the hotel, go northeast and jump up to the elevated sphere for Runic Ring (+10% magic resistance).',
                'Old Town Marketplace: Check behind the counter of an empty stall for Sparkstrike Lv.2. If you missed the Quill Pen on Day 1, smash the boxes in the stall beside the Sorcery Shop now.',
              ],
            }],
          },
        ],
        missable: true,
        linkedQuestId: 'sq-11',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day02-04',
        title: 'MQ 1-3 Find the Code & MQ 1-4 Rites for a Goddess',
        safeTitle: 'MQ 1-3 Find the Code & MQ 1-4 Midnight Graveyard Rites',
        kind: 'main',
        details:
          'Enter The Warren at midnight for the last wall cipher and exchange the Hairballs with Rubrio for Starlit Spice while you’re there. Deliver it to Ronan on your way through the Marketplace. Enter the four digits at the graveyard phone booth before 06:00, cross Sinner’s Corner to the ceremony, and take the Crest of Etro by the monument.',
        routeGuides: [
          {
            title: 'MQ 1-3 / 1-4 — Rusted Gate → Sinner’s Corner → Monument',
            sections: [{
              ordered: true,
              steps: [
                'From Old Town Marketplace, enter the Rusted Gate at 00:00–06:00. Turn left immediately in Mangled Hill for Thundara Lv.2, then continue down the ramps and into the east alley at the Wall of Wealth to read the final digit.',
                'Return to the phone booth outside Forsaken Graveyard. Answer the call and enter all four digits. Take the open gate into Sinner’s Corner.',
                'Follow the path through Sinner’s Corner. Open the Stormbane Choker sphere (+50% Wind resistance), then the Zirconia Brooch sphere (+10% HP) further along. Avoid the Dreadnought and Zomok if you need to conserve items for the boss.',
                'Continue northwest to the ritual monument. After the scene, check to Lightning’s right at the base of the monument for the Crest of Etro. Exit back through the graveyard. Keep the crest for the locked gate in The Warren on Day 3.',
              ],
            }],
          },
          {
            title: 'Stuck in a Gem — midnight exchange and delivery',
            summary: 'Start with Gem in Pilgrim’s Passage before 03:00. Keep two Niblet Hairballs on hand.',
            sections: [{
              ordered: true,
              steps: [
                'In The Warren (00:00–06:00), head to the bottom of the zigzag ramps at the Wall of Joy. Give the seated man in the straw hat, Rubrio, 2× Niblet Hairball to receive Starlit Spice. No gil is needed.',
                'Save outside the gate, then find Ronan, the cat-eared boy at the Old Town Marketplace stalls. Approach from North Station, draw the cats away up the slope to the higher part of Old Town, then drop down next to Ronan and hand him the spice. Do not return to Gem.',
                'If a cat steals the spice, reload or go back to Rubrio for a replacement. A theft does not fail the quest.',
              ],
            }],
          },
        ],
        checkIds: ['sq-17'],
      },
    ],
  },

  // =========================================================================
  // DAY 3 — WILDLANDS MOOGLES & LUXERION MAIN BOSS (MQ 1-5)
  // =========================================================================
  {
    day: 3,
    dayCode: 'Day 3',
    safeTitle: 'Wildlands Mushrooms, Moogle Village & Luxerion Main Boss',
    realTitle: 'Wildlands Quests & MQ 1-5: Noel Kreiss Boss Clear',
    regions: 'The Ark → Wildlands (Day/Evening) → Luxerion (Midnight)',
    summary:
      'Claim Arise in the Ark, knock out Wildlands village quests and Moogle Village (for +1 Recovery Item Slot and Moogle Fragment), then defeat the Luxerion main boss after midnight well before Day 7 scaling.',
    cutoffWarning: 'Clear MQ 1-5 before Day 7 (when the boss upgrades from 320,000 HP to 860,000 HP).',
    blocks: [
      {
        timeWindow: '06:00–18:30',
        region: 'Wildlands',
        id: 'day03-01',
        title: 'Harvest Greens, A Final Cure & Research Camp Side Quests',
        safeTitle: 'Harvest Greens, A Final Cure & Research Camp Side Quests',
        kind: 'side',
        details:
          'Grab Arise from the Day 3 Ark cube, then harvest your Gysahl Greens at Canopus Farms (replant for Canvas Chow/Sylkis). Progress A Final Cure (sq-39: craft 1 Chocobull at Cardesia 08:00–22:00, gather 4 daytime Chocoborels), Dog, Doctor, and Assistant (sq-49), Mother and Daughter (sq-58), and start A Taste of the Past (sq-48, 09:00–22:00).',
        checkIds: ['sq-39', 'sq-49', 'sq-58'],
        linkedQuestId: 'sq-39',
      },
      {
        timeWindow: '19:00–23:30',
        region: 'Wildlands',
        id: 'day03-02',
        title: 'Moogle Village (19:00–07:00): Peace and Quiet, Kupo & Hunter Chief',
        safeTitle: 'Moogle Village (19:00–07:00): Peace and Quiet, Kupo & Hunter Chief',
        kind: 'side',
        details:
          'Enter Moogle Village deep in Jagd Woods after 19:00. Clear Peace and Quiet, Kupo (sq-43) for +1 Recovery Item Slot and the Moogle Fragment (MQ 5-4), pick up the Crimm Mushroom (sq-39) and Moogle Dust (cop-72), and rescue the 3 lost moogles for Where Are You, Moogle? (sq-52). Grab 4 Luminous Mushrooms at night, turn in A Final Cure before 22:00, and start The Hunter’s Challenge (sq-38, 20:00–08:00) for Soldier of Peace.',
        tactics: [
          'Fire spells shred Dryads in Moogle Village rapidly — finish all 3 waves in seconds.',
          'Remember to turn in Soldier of Peace prerequisites (3 Monster Mince + 1 AMP Chip from Rocky Crag Aster Protoflorian).',
        ],
        checkIds: ['sq-43', 'sq-52', 'sq-38', 'cop-72'],
        linkedQuestId: 'sq-43',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day03-03',
        title: 'MQ 1-5: Hunter in Light and Shadow (Noel Kreiss)',
        safeTitle: 'MQ 1-5: Hunter in Light and Shadow (Luxerion Hunter Boss)',
        kind: 'boss',
        details:
          'Return to The Warren after midnight with the Crest of Etro, cross the Trench rooftops, and defeat Noel Kreiss (320,000 HP Normal on Days 1–6). Pick up the red sparkle for Shadow Hunter before retracing the route out. This clears MQ 1-5, grants +1 Max EP, and unlocks Treasured Ball and the next-day phone chase.',
        tactics: [
          'Weak to Lightning (150%); resists Wind (50%). Bring Thunder/Thundara + Deprotect/Imperil.',
          'Perfect Guard his combos and especially Meteor Javelin (below 50% HP after Blessing of Shadows) — getting launched locks out guarding.',
          'Stagger via Perfect Guards or counter-hits right after his attacks, then unleash physical Overclock burst.',
        ],
        bossQuickCard: {
          weakness: 'Lightning (150%) · Deprotect & Imperil',
          resistances: 'Halves Wind (50%)',
          reward: 'Shadow Hunter weapon (Endless Paradox on Day 7+ Noel+) + 1 Max EP',
          stagger: 'Perfect Guard combos or counter-hit immediately after his attacks',
          warning: 'Meteor Javelin (<50% HP after Blessing of Shadows) — launches & locks out guarding if missed!',
        },
        routeGuides: [
          {
            title: 'MQ 1-5 — Wall of Joy gate and the Trench rooftops',
            sections: [{
              ordered: true,
              steps: [
                'Enter The Warren from 00:00–06:00. Walk to the hooded guard and locked gate at the north end of the Wall of Joy. Show the Crest of Etro to get into the Trench. If you missed the crest, return to the monument or fight the guard to recover one.',
                'After the scene, follow the rooftops and jump over the gaps. At the second ledge marked by a blinking red light, drop to the street; the west dead end by the bus contains Thorn of Protection.',
                'Climb back to the rooftops, cross the next gap, and drop by the truck to check the dead end behind it for Battleaxe of the Believer. The Fanatics here can also drop Sickle of the Faithful and Deprotect/Deshell; fight them before you finish the chapter if collecting their weapon.',
                'Climb back up and follow the last stretch to the boss marker. Save before approaching. After the fight, pick up the weapon from the red sparkle on the floor (Shadow Hunter, or Endless Paradox on Day 7+).',
              ],
            }],
          },
          {
            title: '3-Schema boss loadout — Noel',
            summary: 'Open with the debuffs, switch to Lightning spells, then use physical attacks to build the second Stagger. Keep the guard schema’s ATB for Meteor Javelin.',
            sections: [
              { heading: 'Stagger · Electronica', steps: ['Devil’s Daughter + Prytwen; Imp’s Crest (Canopus Farms) + Runic Ring.', 'Thunder+ (locked), Thundara, Imperil, Light Guard.'] },
              { heading: 'Guard & debuff · Passion Rouge', steps: ['Crimson Blitz + Night Lotus; Stormbane Choker + Guard Glove.', 'Deprotect and Deshell (locked), Guard Lv.2, Blizzard.'] },
              { heading: 'Burst · Nocturne', steps: ['Liberator + Juno Sospita; Fighter’s Emblem + Thorn of Protection.', 'Attack (locked), Sparkstrike, Light Slash, Blitz (or Beat Down if it has dropped). An Enthunder Potion from Canopus Farms boosts the physical follow-up.'] },
            ],
          },
        ],
        checkIds: ['ach-lr-03'],
        linkedEnemyId: 'enemy-noel',
      },
    ],
  },

  // =========================================================================
  // DAY 4 — LUXERION ERRANDS & YUSNAAN MAIN QUEST (MQ 2-1..2-3)
  // =========================================================================
  {
    day: 4,
    dayCode: 'Day 4',
    safeTitle: 'Luxerion Phone Chase & Yusnaan Night Infiltration',
    realTitle: 'Luxerion Missables & Yusnaan MQ 2-1..2-3 (Snow Villiers)',
    regions: 'The Ark → Luxerion (Day) → Yusnaan (Evening/Night) → Luxerion (00:00) → Yusnaan',
    summary:
      'Claim White Mage & Black Mage in the Ark, sweep daytime Luxerion Side Quests (including 24h phone chase and Luka Visit 2/4), then complete the entire Yusnaan Main Quest chain and defeat the Patron Boss before Day 6 scaling.',
    cutoffWarning: 'CRITICAL WINDOWS: Answer the ringing phone early (24h fail timer), finish Fireworks in a Bottle (19:00–23:00) & Fireworks for a Steal during MQ 2-2, hand in 10+ Fireworks by 00:30, and beat the Yusnaan Patron Boss before Day 6!',
    blocks: [
      {
        timeWindow: '06:00–17:00',
        region: 'Luxerion',
        id: 'day04-01',
        title: 'Daytime Luxerion Sweep, 24h Phone Chase & Multi-Day Visits',
        safeTitle: 'Daytime Luxerion Sweep, 24h Phone Chase & Multi-Day Visits',
        kind: 'side',
        details:
          'Grab White Mage & Black Mage in the Ark. Start The Girl Who Cried Wolf (sq-16) at the ringing North Station Plaza booth the day after MQ 1-5 and answer stops 1–4 before leaving for Yusnaan. After 10:00, see Talbot on 1st Avenue for Treasured Ball (sq-10), unlocked by last night’s MQ 1-5 clear. Clear Suspicious Spheres (sq-06, 08:00–17:00), Like Clockwork (sq-04, 08:00–18:00), Faster Than Lightning (sq-09, 10:00–15:00; save first), Buried Passion visit 1/3 (sq-15, 10:00–19:00), and Dying Wish (sq-05, Emporium 11:00–17:00). Start The Avid Reader (sq-13: Ranulph, then Mitka 05:00–01:00) and Voices from the Grave (sq-20; 00:00–04:00, done on Day 8), and see Luka for The Angel’s Tears visit 2/4 (sq-11, 16:00–21:00, 50 Gil).',
        tactics: [
          'Treasured Ball (10:00–20:00): From Talbot, head north up the steps and jump the low stone railing onto the raised platform. Pick up the glowing Rubber Ball and take it back to him.',
        ],
        routeGuides: [
          {
            title: 'The Girl Who Cried Wolf (sq-16) — Exact 5-Stop Phone Booth Order',
            badge: '24h / Step',
            summary:
              'Opens for the entire day (06:00–06:00) immediately after clearing MQ 1-5. Failing to start today permanently fails the quest; once started, answer each next call within 24 in-game hours of the previous call.',
            sections: [
              {
                heading: '5-Stop Ringing Booth Sequence',
                ordered: true,
                steps: [
                  'North Station Plaza phone booth (SE side): Answer the ringing phone for Louise’s initial call.',
                  'Forsaken Graveyard Gate phone booth: Answer the second ringing booth right outside the graveyard entrance.',
                  '1st Ave phone booth: Answer the third call along 1st Avenue (NW of South Station Plaza).',
                  'Old Theater phone booth (near South Station): Answer the fourth call, then IMMEDIATELY speak with the man standing beside the booth (he claims it is a prank — mandatory to advance!).',
                  'The Warren — Wall of Wealth (00:00–06:00): Enter after midnight and catch up with Louise at the same Wall of Wealth where you inspected the 4th cipher digit to complete the quest.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-16', 'sq-06', 'sq-04', 'sq-09', 'sq-10', 'sq-05'],
        missable: true,
        linkedQuestId: 'sq-16',
      },
      {
        timeWindow: '17:30–19:00',
        region: 'Yusnaan',
        id: 'day04-02',
        title: 'Start Free Will & MQ 2-1: The Great Break-In (18:00 Tour)',
        safeTitle: 'Start Free Will & MQ 2-1: The Great Break-In (18:00 Tour)',
        kind: 'main',
        details:
          'Arrive in Yusnaan and talk to Diviner I in Fountain Square to start Free Will (sq-28 — mark your calendar to return tomorrow between 06:00–17:59!). Try the Augur’s Quarter main gate, buy the Sneaking-In Ticket (2,000 Gil) from the pink-suited drumming Tour Guide, and enter the Industrial Area north gate between 18:00 and 19:00. Beat the Cyclops, loot the ID Card past 2 Skeletons, grab Jade Hair Comb & Bronze Pocket Watch (cop-17), and open Augur’s Quarter.',
        routeGuides: [
          {
            title: 'MQ 2-1: The Great Break-In — Exact ID Card & Industrial Tour Route',
            badge: '18:00–19:00',
            sections: [
              {
                heading: 'Step-by-Step Infiltration & Fallback',
                ordered: true,
                steps: [
                  'Augur’s Quarter Main Gate (south end): Inspect the gate console (denied entry) and speak with the Knowledgeable Tourist nearby.',
                  'Tour Guide (Pleasure Alley / Reveler’s Quarter): Head down and right to find the man in a pink/purple party suit playing a drum; buy the Sneaking-In Ticket for 2,000 Gil.',
                  'Industrial Area North Gate (18:00–19:00): Show the ticket to the gatekeeper between 18:00 and 19:00 (arriving early gives a wait prompt straight to 18:00).',
                  'Supply Line → Warehouse District: Follow the linear catwalks, defeat the Cyclops event boss at the end, and drop into the Warehouse District.',
                  'ID Card & Exit: Follow the blue marker past 2 Skeletons to pick up the glowing ID Card, unlock the Underground Route console gates, emerge into Pleasure Alley, and unlock Augur’s Quarter.',
                  'Fallback (if missed): If you end the day after beating Cyclops without looting the ID Card, the Tour Guide sells a replacement ID Card for 15,000 Gil.',
                ],
              },
            ],
          },
          {
            title: 'New Shop Stock & Mandatory Buy — Yusnaan Outfitters & Quiet Guardian',
            badge: 'Mandatory Buy',
            summary:
              'Before starting the night infiltration, stop by Yusnaan Armor Alley (Hero’s Song Outfitters) to buy Quiet Guardian if you did not already pick it up on Day 1.',
            sections: [
              {
                heading: 'Mandatory 100% Immunity Tank Core',
                steps: [
                  'Quiet Guardian (1,250 Gil, Yusnaan Armor Alley Outfitter) — Physical & Magic Resistance +15%, 100% Initial ATB, Heavy Guard Lv.2.',
                  '100% Physical Immunity Build: Quiet Guardian (+15%) + Ghostly Hood (+75% Phys from Snow Villiers tonight!) + Guard Glove (+10% Phys, Luxerion Pilgrim’s Passage) = 100% Physical Immunity!',
                  '100% Magic Immunity Build: Quiet Guardian (+15%) + Preta Hood (+75% Mag from Day 6 Grendel!) + Runic Ring (+10% Mag, Luxerion Old Theater) = 100% Magic Immunity!',
                ],
              },
              {
                heading: 'Other Day 4 Yusnaan Outfitter Stock (1,250 Gil)',
                steps: [
                  'Hawker’s Row / Glutton’s Quarter / Augur’s Quarter: Velvet Bouncer, Primavera, and Cyber Jumpsuit (1,250 Gil each).',
                ],
              },
            ],
          },
        ],
        checkIds: ['cop-17'],
        missable: true,
        linkedQuestId: 'sq-28',
      },
      {
        timeWindow: '19:00–02:45 (fireworks due 00:30)',
        region: 'Yusnaan',
        id: 'day04-03',
        title: 'MQ 2-2: Fireworks Missables (00:30 Cutoff) & Fighting Actress',
        safeTitle: 'MQ 2-2: Fireworks Missables (00:30 Cutoff) & Fighting Actress',
        kind: 'cutoff',
        details:
          'During MQ 2-2 ONLY: immediately clear Fireworks in a Bottle (sq-21, 19:00–23:00 — fails if not delivered before 23:00!) and Fireworks for a Steal (sq-25, return to Funicula — keeping them fails!) for 11 total Fireworks. Turn in 10+ Fireworks to the Pyrotechnician Boss BEFORE 00:30, grab the Chocobo Girls password ("meow-meow, choco-chow") for Miqo’te Dress & poster phone no. (cop-18), and clear The Fighting Actress (sq-22, Slaughterhouse 19:00–03:00) for Midnight Mauve.',
        tactics: [
          'Use Chronostasis heavily between 19:00 and 00:30 so you never miss the 23:00 bottle or 00:30 fireworks cutoffs.',
          'At 00:00, Teleport to Luxerion Warren (Wall of Wealth) to finish Stop #5 of The Girl Who Cried Wolf (sq-16), then Teleport right back to Yusnaan before 03:00!',
        ],
        routeGuides: [
          {
            title: 'MQ 2-2: Fastest 10+ Fireworks Route, Miqo’te Dress & Slaughterhouse Stage Cue',
            badge: '00:30 / 03:00',
            summary:
              'Complete sq-21 + sq-25 first for 11 Fireworks (zero wasted time, and both quests vanish forever once MQ 2-2 finishes). All alternative firework sources and the exact 02:45–03:00 stage cue are below.',
            sections: [
              {
                heading: 'Recommended 2-Quest Route (11 Fireworks Total)',
                ordered: true,
                steps: [
                  'Speak with Director Sarzhak (after 19:00) and the Pyrotechnician Boss under the Statue of God for Boss’s Note (10+ Fireworks due before 00:30).',
                  'Fireworks in a Bottle (sq-21, 19:00–23:00): Talk to the Drunk Pyrotechnician on Central Avenue, buy Bacchus’s Brew (1,000 Gil) from a waiter at Banquet of the Lord (east Glutton’s Quarter), and return BEFORE 23:00 for 4× Fireworks.',
                  'Fireworks for a Steal (sq-25, 19:00–03:00, MQ 2-2 only): Talk to Funicula (west Glutton’s Quarter near Road to War), defeat the Skata’ne on Road of War for 5× stolen Fireworks, return them to Funicula (keeping them FAILS the quest!), then follow him to his shop in Hawker’s Row and talk again for 7× Fireworks.',
                  'Return 10+ Fireworks to the Pyrotechnician Boss before 00:30, then talk to Director Sarzhak upstairs.',
                ],
              },
              {
                heading: 'Alternative Fireworks & Bonus Miqo’te Dress',
                steps: [
                  '4 Pyrotechnician Map Markers (Boss’s Note): Cactuar Statue in Reveler’s Quarter before 22:30 (3×) · Central Avenue via sq-21 before 23:00 (4×) · near Slaughterhouse before 23:30 (3×) · north toward Monorail Station before 00:00 (2×).',
                  'Chocobo Girls Password & Miqo’te Dress (17:00–03:00): Inspect the wall poster behind the Blitz Lv.2 chest south of the station (and the back alley poster for Chocobo Girl’s Phone No. / cop-18) for password "meow-meow, choco-chow". Talk to all 4 girls (2 in Glutton’s Quarter, 1 in Champion’s Quarter, 1 in Reveler’s Quarter) for 1× Firework each + the Miqo’te Dress garb.',
                  'Slaughterhouse Arena Fireworks (19:00–03:00): Two bouts 19:00–23:00 pay 4× each; 23:00–01:00 pays 2×; 01:00–03:00 pays 3× (too late for same night’s 00:30 deadline).',
                ],
              },
              {
                heading: 'Slaughterhouse Stage Sequence (sq-22) & 02:45–03:00 Cue',
                ordered: true,
                steps: [
                  'Talk to Slaughterhouse Zoe (Champion’s Quarter, 19:00–03:00) for The Fighting Actress and win 3 sequential bouts (Ice excels on all 3): 5× Gremlin → 1× Anubys → 1× Zaltys Brimstone to claim Midnight Mauve.',
                  'Equip Midnight Mauve as your DEFAULT Schema (so Lightning wears it in the field) and speak with Director Sarzhak during the 02:45–03:00 cue window (arriving 19:00–02:45 prompts a time-skip straight to 03:00). Grants Femme Fatale and launches MQ 2-3.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-21', 'sq-25', 'sq-22', 'cop-18'],
        missable: true,
        linkedQuestId: 'sq-21',
      },
      {
        timeWindow: '02:45–06:00',
        region: 'Yusnaan',
        id: 'day04-04',
        title: 'MQ 2-3: A Solitary Patron (Snow Villiers)',
        safeTitle: 'MQ 2-3: A Solitary Patron (Yusnaan Patron Boss)',
        kind: 'boss',
        details:
          'Speak to Director Sarzhak wearing Midnight Mauve as default Schema (02:45–03:00 cue or time-skip) to trigger the Song of the Savior show and receive Femme Fatale. Navigate the palace switches and ice corridor, then defeat Snow Villiers (320k Easy / 400k Normal / 1.4M Hard on Days 1–5; Snow+ on Day 6 and Snow++ on Day 10). After the fight and scene, pick up Ghostly Hood from the red sparkle on the floor of the Patron’s chamber before leaving. The accessory drops from every version of this boss.',
        tactics: [
          'Weak to Fire (150%); resists Ice (10%). Equip Fira / Flamestrike, Frostbane Choker (looted in Switch Room #3), and Black Mage or Midnight Mauve.',
          'READ HIS STANCES: Chaos Charge = attack aggressively for double stagger; Recast = counters magic (use PHYSICAL only); Riposte = counters physical (use MAGIC only).',
          'Grab 2× Statue Fragments (cop-20) right behind your drop-in spot in Hero’s Garden before entering the palace.',
          'Equip Snow’s guaranteed Ghostly Hood drop (+75% Phys Resist) with Quiet Guardian (+15%) + Guard Glove (+10%) whenever you want effortless 100% Physical Immunity!',
        ],
        bossQuickCard: {
          weakness: 'Fire (150%) · Deprotect & Deshell',
          resistances: 'Resists Ice (10% damage taken)',
          reward: 'Ghostly Hood (+75% Physical Resist!) + 1 Max EP',
          stagger: 'Unload hard during Chaos Charge (2× stagger); hit Physical into Recast and Magic into Riposte',
          warning: 'Counter stances (Recast counters Magic, Riposte counters Physical) & Chaos Geyser AoE',
        },
        routeGuides: [
          {
            title: 'MQ 2-3: Snow’s Palace Switch Rooms & Ice-Corridor Route',
            badge: 'Palace Route',
            summary:
              'Chain Chronostasis using the frequent Chaos Infusions inside the palace so this entire dungeon costs minimal clock time.',
            sections: [
              {
                heading: 'Hero’s Garden → 3 Switch Rooms → Ice Door & Serah’s Pendant',
                ordered: true,
                steps: [
                  'Hero’s Garden → Passageway: Check behind you for 2× Statue Fragment (cop-20) and SW corner for Thorn of Courage, enter the palace, retrace the Prologue Ballroom route upstairs, and unlock the Prologue locked door with your ID Card.',
                  'Switch Room #1: Hit the switch, pass south, climb the left ladder in the next room for Flamestrike Lv.2, drop down, and exit east.',
                  'Switch Room #2: Climb the stacked crates and loop the upper perimeter to press the switch; drop through the opened door and turn right for Heavy Guard Lv.2 before taking the left path.',
                  'Switch Room #3: Climb the stacked crates straight ahead (ignore the first ladder), loop around to the second ladder, hit the switch, and loot Frostbane Choker (equip now for Snow’s Ice attacks!).',
                  'Friendly Guard & Ice Door: Hop over the crates past the guard shop (restock Potions/Phoenix Downs if needed), climb upstairs to hit the sealed Ice Door, and grab Prophecy of Aspiration to the east.',
                  'Ice-Corridor Detour (Serah’s Pendant): Head west past the Ice Door and north up the ladder past the cage into the switch room → climb the center ladder and follow the upper perimeter to press the switch → drop down, defeat 2× Anubys guarding the door, claim Serah’s Pendant inside the cell, and drop down the nearby shaft.',
                  'Boss Door: Head east/south over the crates and back up the ladder past the guard shop to the Ice Door — save, equip Fire + Frostbane Choker, and open the door for Snow Villiers.',
                  'After victory, collect Ghostly Hood from the red sparkle on the floor. Combine it with Quiet Guardian and the Day 2 Guard Glove for 100% resistance to ordinary physical damage. Reserve this schema for defense; the basic hood reduces STR and MAG by 100%.',
                ],
              },
            ],
          },
          {
            title: '3-Schema boss loadout — Snow',
            summary: 'Use Fire during Chaos Charge and Riposte, physical strikes during Recast, and switch to Quiet Guardian to guard the attacks between openings.',
            sections: [
              { heading: 'Fire stagger · Black Mage', steps: ['Devil’s Daughter + Prytwen; Magician’s Token + Runic Ring.', 'Rapid Fire and Quick Freeze (locked; skip Freeze here), Fira or Fire, and Deshell.'] },
              { heading: 'Physical · Vengeance', steps: ['Shadow Hunter + Juno Sospita; Fighter’s Emblem + Thorn of Protection.', 'Beat Down (locked), Flamestrike Lv.2 from the palace, Light Slash, Blitz. Use the Beat Down finale to trigger the spear’s Jump on the ground.'] },
              { heading: 'Guard · Quiet Guardian', steps: ['Liberator + Night Lotus; Frostbane Choker + Guard Glove.', 'Heavy Guard (locked), Deprotect, Imperil, Defaith. Do not equip Ghostly Hood yet; it is the victory pickup.'] },
            ],
          },
        ],
        checkIds: ['ach-lr-04'],
        linkedEnemyId: 'enemy-snow',
      },
    ],
  },

  // =========================================================================
  // DAY 5 — YUSNAAN SIDE QUESTS & DEAD DUNES ARRIVAL (MQ 4-1..4-3)
  // =========================================================================
  {
    day: 5,
    dayCode: 'Day 5',
    safeTitle: 'Yusnaan Next-Day Turn-In & Dead Dunes Ruins Entry',
    realTitle: 'Yusnaan Free Will Cutoff & Dead Dunes MQ 4-1..4-3',
    regions: 'The Ark → Yusnaan (Day) → Dead Dunes (Afternoon/Night)',
    summary:
      'Claim Esunada in the Ark, hit the strict next-day 06:00–17:59 Free Will check-in in Yusnaan while clearing daytime city Side Quests, then head to the Dead Dunes to unlock every Cactuar waystone, recruit Fang, and reach the Sacred Gate.',
    cutoffWarning: 'HARD FAIL: You MUST report to Diviner II in Yusnaan between 06:00 and 17:59 today or Free Will fails permanently!',
    blocks: [
      {
        timeWindow: '06:00–16:00',
        region: 'Yusnaan',
        id: 'day05-01',
        title: 'Free Will Check-In (06:00–17:59) & Daytime Yusnaan Side Quests',
        safeTitle: 'Free Will Check-In (06:00–17:59) & Daytime Yusnaan Side Quests',
        kind: 'cutoff',
        details:
          'Grab Esunada from the Ark. Report to Diviner II in Yusnaan before 17:59 and turn in 3 Desert Flames (do NOT sell them to the Augur’s Quarter merchant; wait to kill Niblet Ω until after clearing Luxerion’s Trapped Canvas quest!). Clear Family Food (sq-30), Play It for Me (sq-32, 11:00–19:00), Songless Diva (sq-23, 11:00–19:00), Friends Forever (sq-29, 11:00–03:00), Stolen Things (sq-24, 12:00–03:00), and start A Testing Proposition (sq-26) plus grab Unfired Firework (cop-19) & Rebuilding (cop-20).',
        tactics: [
          'Optional: At Banquet of the Lord, take the stairs to the restaurant balcony and spend 6 EP on the Locket Pendant sphere. Its extra physical combo finale helps Beat Down / Jump, but it cuts maximum HP by 66%.',
        ],
        checkIds: ['sq-30', 'sq-32', 'sq-23', 'sq-29', 'sq-24', 'cop-19', 'cop-20'],
        missable: true,
        linkedQuestId: 'sq-28',
      },
      {
        timeWindow: '16:00–22:00',
        region: 'Dead Dunes',
        id: 'day05-02',
        title: 'MQ 4-1 & 4-2: Bandits of the Desert, Waystones & Ruffian Quests',
        safeTitle: 'MQ 4-1 & 4-2: Bandits of the Desert, Waystones & Ruffian Quests',
        kind: 'main',
        details:
          'Travel to Dead Dunes, circle through Grave of the Colossi to reach Ruffian (MQ 4-1), and activate every Cactuar fast-travel statue as you explore. Defeat the Gurangatch near God’s Wrath to dispel the sandstorm (MQ 4-2 / Adonis’s Audition, sq-64) so Fang joins as your guest partner. Clear Tool of the Trade (sq-63), Old Rivals (sq-61), and His Wife’s Dream (sq-62).',
        tactics: [
          'Slash desert lizards whenever you run across the dunes to work toward Lizard Lariat (30+ slashes) and Dead Dunes Canvas quests.',
          'Debuff Gurangatch with Poison/Deprotect/Deshell to stagger it rapidly.',
        ],
        bossQuickCard: {
          weakness: 'Debuffs (Poison / Deprotect / Deshell); all affinities turn Weak once staggered',
          resistances: 'Resistant Physical & Magic · Halves Fire, Ice & Lightning until staggered',
          reward: 'MQ 4-2 / Adonis’s Audition clear (Fang joins party!) + Organic Carapace / Mediguard',
          stagger: 'Inflict Poison/Deprotect/Deshell first, then chain physical/magic strikes',
          warning: 'Heavy shell ram while undebuffed — Guard the lunge before reapplying debuffs',
        },
        checkIds: ['sq-64', 'sq-63', 'sq-61', 'sq-62'],
        linkedQuestId: 'sq-64',
        linkedEnemyId: 'enemy-gurangatch',
      },
      {
        timeWindow: '22:00–06:00',
        region: 'Dead Dunes',
        id: 'day05-03',
        title: 'MQ 4-3: Where the Clavis Lies (Temple Ruins Timed Doors)',
        safeTitle: 'MQ 4-3: Where the Clavis Lies (Temple Ruins Timed Doors)',
        kind: 'main',
        details:
          'Enter the Temple Ruins at Giant’s Hand with Fang, pick up White Strap in the lower Chamber of Plenilune, then activate the Sacred Gate waystone and inspect the sealed gate to finish MQ 4-3. Timed gates swap which passages are open on the hour; a blue clock above a gate means it is open now, red means closed.',
        tactics: [
          'Slash Skeleton statues for Yellowed Skulls (28 for Pride and Greed I–III) and collect 25 Dead Man’s Teeth from the fights. Keep time moving until the gate you need opens; use Chronostasis once it does.',
        ],
        routeGuides: [{
          title: 'MQ 4-3 — Giant’s Hand to Sacred Gate, including timed-door loot',
          sections: [
            {
              heading: 'Path of Ashes → Chamber of Dusk → Path of Ruin',
              ordered: true,
              steps: [
                'From the east side of Giant’s Sandbox, descend to the beach and enter the ruins at Giant’s Hand. Speak to the bandit by the bars, follow Path of Ashes, and activate the Chamber of Dusk Cactuar waystone.',
                'Go south for Guard’s Cravat (+20% physical resistance) before descending the ladder or floor opening. On the lower level read the stone markers to add timed gates to the map. Take either the open south door or the east door that loops south; both meet at the east corridor to Path of Ruin.',
              ],
            },
            {
              heading: 'Plenilune — the clock affects side rooms, not the route to the switch',
              ordered: true,
              steps: [
                'Upper Level: At an even hour, enter the southwest side rooms for Deprotect Lv.2 and Slow Lv.2. Check the northwest room next to the down shaft for Nacre Cameo. If one side gate is red, use the opposite-hour opening rather than holding Chronostasis. Return to the northern shaft and drop or climb down.',
                'Lower Level: From the shaft take the central hallway south. On an odd hour, take the east timed door and turn north for White Strap (100% Fog resistance); the south end of this side passage has Warding Talisman beyond Earth Eater. On an even hour you can approach Warding Talisman from the other end without fighting Earth Eater, and the west timed side rooms lead back north to Deshell Lv.2.',
                'Earth Eater is optional. If fighting it for the detour, block its bites, work on the first Stagger before casting Imperil or Poison, then use physical hits to extend the opening.',
              ],
            },
            {
              heading: 'Path of Vicissitude → Chamber of Flame → Sentry Row',
              ordered: true,
              steps: [
                'Continue south in the main hall and turn west at the end. Examine the upright device marked with red glyphs to open the matching door. This is a switch, not an hourly gate.',
                'Pass through Path of Vicissitude into Chamber of Flame and follow Fang through Sentry Row. Go north and then east into Chamber of Floods, activate the Cactuar waystone, and examine the Sacred Gate on the north side. No Pilgrim’s Crux is needed on this first route. The Crux shortcuts and Golden Chamber treasures come during MQ 4-4.',
              ],
            },
          ],
        }],
      },
    ],
  },

  // =========================================================================
  // DAY 6 — DEAD DUNES BOSS (MQ 4-5) & WILDLANDS GLIDE / SAZH START
  // =========================================================================
  {
    day: 6,
    dayCode: 'Day 6',
    safeTitle: 'Dead Dunes Clavis Boss (Day 6 Cutoff) & Wildlands Glide',
    realTitle: 'Dead Dunes MQ 4-4/4-5 (Grendel) & Wildlands MQ 5-1/5-2/5-4',
    regions: 'The Ark → Dead Dunes (Day) → Wildlands (Evening/Night)',
    summary:
      'Beat the Dead Dunes Temple Ruins boss today before Day 7 scaling turns it into Parandus (480,000 HP on Days 7–9; 600,000 HP on Days 10–12) and before Fang departs. Then return to the Wildlands to unlock Chocobo Glide and start Main Quest 5.',
    cutoffWarning: 'BOSS SCALING & PARTY CUTOFF: Clear MQ 4-5 by Day 6 (before Parandus replaces Grendel strictly on Day 7). Fang leaves permanently once you finish 4-5 — decide now whether to hunt Skeleton Ω with her help!',
    blocks: [
      {
        timeWindow: '06:00–14:00',
        region: 'Dead Dunes',
        id: 'day06-01',
        title: 'MQ 4-4 Murals of the Gods, Bhakti & Pre-Gate Prep',
        safeTitle: 'MQ 4-4 Murals of the Gods, Bhakti & Pre-Gate Prep',
        kind: 'main',
        details:
          'Grab Bronze Malistone ×5 in the Ark and browse the major Day 6 shop & Forge restock (Research Camp Ghostly Bloom, Yusnaan Kikuichimonji/Kusanagi, Jagd Magician’s Wand/Astromancer’s Scepter, Ruffian Femme Fatale, Hi-Potions, Sorcery Level Boost, Hope’s Ark Phoenix Wing & Reraise Potion, and Rare Merchant Vigilance). Collect the 3 Desert Shrine Tablets (Grave of the Colossi, Atomos’s Sands, Dry Floodlands), assemble Crux Body → Crux Tip → Crux Base into the Saint’s Crux across the 3 Temple Ruins Murals (MQ 4-4), and finish The Life of a Machine (sq-60; 3× Bhakti’s Oil). Accept What Rough Beast Slouches (sq-65), Skeletons in the Closet (sq-66), and Last One Standing (sq-59).',
        tactics: [
          'Timed Temple Ruins doors swap hourly: a blue clock means open now, red means closed. Check nearby stone slabs for map markers. Use Chronostasis after the passage you need opens.',
          'If doing Skeletons in the Closet (sq-66) with Fang before opening the Sacred Gate, make sure you ALREADY hold 25 Dead Man’s Teeth and 28 Yellowed Skulls (otherwise leave Skeleton Ω for Ultimate Lair Floor 20!).',
        ],
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Day 6 Forges, General Stores, Ark EP & Rare Merchant',
            badge: 'Day 6 Restock',
            summary:
              'Day 6 unlocks midgame Forge weapons/shields, Hi-Potions & Mega Remedies at General Stores, Sorcery Level Boost, and Hope’s Ark Day 6 EP stock.',
            sections: [
              {
                heading: 'Must-Buy Regional Forge Upgrades (Day 6+)',
                steps: [
                  'Wildlands Research Camp Forge: Ghostly Bloom (4,000 Gil — premier midgame ATB-speed Rose shield!), Il Nome Della Rosa (42,000 Gil), Brass Falcon (6,800 Gil), Callais Hawk (65,000 Gil).',
                  'Yusnaan Champion’s Quarter Forge: Kikuichimonji (9,200 Gil, +530 STR) & Kusanagi (85,000 Gil, +800 STR) — strong physical Katana line (evolves to Demon Knife on Day 10).',
                  'Wildlands Jagd Forge: Magician’s Wand (9,200 Gil, +530 MAG) & Astromancer’s Scepter (85,000 Gil, +800 MAG) — top Magic Staves (evolves to Necromancer’s Cane on Day 10); plus Deirdre’s Tears (5,200) & Iseult’s Lament (26k).',
                  'Dead Dunes Ruffian Forge: Femme Fatale (4,000 Gil — free from MQ 2-2; Cursed Rapier line upgrades to Delilah’s Temptation 45k on Day 8+ and Carmen’s Dance 88k on Day 10+); Luxerion adds Hyperion (4k) & Asterion (45k).',
                ],
              },
              {
                heading: 'General Stores, Hope’s Ark EP Shop & Rare Merchant (Day 6+)',
                steps: [
                  'General Stores: Hi-Potion (480 Gil, replaces Potion) & Mega Remedy (980 Gil).',
                  'Hope’s Ark EP Shop: Adds Phoenix Wing (2 EP), Regen Potion (2 EP), and Reraise Potion (3 EP); Phoenix Down (1 EP) rotates out after Day 5.',
                  'Rare Merchant (Red Dragon Outfitters): Day 6 adds Vigilance (15,000 Gil) alongside Shadow Trooper (15,000 Gil). Try resting one hour at a time at Poltae Inn; the full list of search spots is at Day 9’s Roadworks stop.',
                  'Collector cutoff: Ruffian’s Liberator and Femme Fatale rotate out after Day 7; pick up the free Ark Liberator and the MQ 2-2 Femme Fatale instead. Research Camp’s Liberator / Salvation and the Wyvern Lance / Pendragon listings rotate out after Day 9. Other shops can carry different stock windows.',
                ],
              },
            ],
          },
          {
            title: 'Dead Dunes 3 Tablet Shrines, Sacred Grove Mural Order & Skeleton Ω Tip',
            badge: 'MQ 4-4',
            summary:
              'Visit the 3 desert Shrines of the Tablet in any order (extra Pilgrim’s Cruxes are sold inside Ruffian’s main building), then run the 3 Temple Ruins Murals from Sacred Grove to fuse the Saint’s Crux.',
            sections: [
              {
                heading: 'All 3 Desert Shrines of the Tablet (Any Order)',
                ordered: true,
                steps: [
                  'Grave of the Colossi Shrine: North of Ruffian near the Cactuar waystone; pass the Bandit’s Bloodseal and spend 1× Pilgrim’s Crux to enter. (Skeletons ambush you on the way back out.)',
                  'Atomos’s Sands Shrine: North of Ruffian, built into the base of fal’Cie Atomos’s resting place (Cactuar waystone outside). Loot Bhakti’s Oil down the entrance to the left and Pretty Orb in the antechamber.',
                  'Dry Floodlands Shrine: Southwest of Oasis Lighthouse against the left of two rock clumps (Cactuar waystone beside it). Loot Bhakti’s Oil and the Pain Dampener sphere in the main chamber on the way out.',
                ],
              },
              {
                heading: 'Sacred Grove → 3 Murals → Saint’s Crux Synthesis Order',
                ordered: true,
                steps: [
                  'Twilight Gallery → Crux Body: From Sacred Grove (where Bhakti stands north for sq-60), head south down the long hall (grab side-room Pilgrim’s Cruxes), hit the red device at the end to unlock the door you passed, then go north into Twilight Gallery and insert Tablet #1.',
                  'Gallery of Creation → Crux Tip: From Twilight Gallery, return south to Sacred Grove and take the door the red device opened. In Walk of Peace defeat the west-side Gurangatch. Open Collector Catalog just inside the upper Golden Chamber before dropping down. In the Golden Chamber use the east ladder and upper perimeter to circle behind the bars, then climb down into the side room with Demon Claw (the Arm Accessory, not the spear). Continue to the dead-tree room, then south and east, then north to the Golden Chamber waystone (Thorn of Speed is in the chamber to its east).',
                  'Golden Chamber → South Gate: Use the eastern red-glyph switch to reach Scorched Earth. On the Lower Level, step north through the timed door (odd hour) to spend 6 EP on the Dawn Gauntlets sphere (-20% EP cost — great for endgame bosses!). On the Upper Level find Nolan (What Rough Beast Slouches), the Golden Scarab, Sparrow Comb, and the passage to the South Gate shortcut. Spend one Pilgrim’s Crux to open the South Gate and activate its waystone, then follow Path of the Dead east and take the right branch to insert Tablet #2 for Crux Tip.',
                  'Gallery of Forgetfulness → Crux Base → Saint’s Crux: Warp back to Sacred Gate via the Cactuar waystone, enter the unlocked side door directly beside the sealed Sacred Gate, and insert Tablet #3 to automatically fuse Crux Body + Crux Tip + Crux Base into the Saint’s Crux.',
                ],
              },
              {
                heading: 'Skeleton Extinction Room Tip (sq-66)',
                steps: [
                  'Accept Skeletons in the Closet (sq-66) from Jamus at the south bar in Ruffian after activating at least one mural (Crux Body).',
                  '60 kills spawn Skeleton Ω: Slash Skeleton statues blocking Temple Ruins doorways (Sacred Grove / Golden Chamber hallways) for guaranteed spawns + Yellowed Skulls, and clear the Grave of the Colossi Shrine exit ambush — easiest while Fang fights alongside you before MQ 4-5! Alternatively, skip all field grinding and defeat Skeleton Ω on Ultimate Lair Floor 20 (Day 13).',
                  'HOLD 25× Dead Man’s Teeth (Climbing the Ranks I & II) and 28× Yellowed Skulls (Pride and Greed I–III) before killing Skeleton Ω!',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-60'],
        missable: true,
        linkedQuestId: 'sq-60',
      },
      {
        timeWindow: '14:00–18:00',
        region: 'Dead Dunes',
        id: 'day06-02',
        title: 'MQ 4-5: The Holy Clavis (Grendel — Pre-Day 7 Clear)',
        safeTitle: 'MQ 4-5: The Holy Clavis (Dead Dunes Shrine Boss)',
        kind: 'boss',
        details:
          'Open the Sacred Gate with the Saint’s Crux and defeat Grendel (304k Easy / 380k Normal / 1.33M Hard on Days 1–6; strictly replaced by Parandus on Day 7: 480,000 Normal on Days 7–9, scaling to 600,000 Normal on Days 10–12!). Grants +1 Recovery Item Slot, Preta Hood (2nd: Preta Hood+; 3rd: Preta Crown), and The Mystery of the Holy Clavis.',
        tactics: [
          'Weak to Wind (150%); resists Lightning (50%). Bring Aero / Aerora / Galestrike.',
          'Break Protective Circle by attacking aggressively during Séance, then stagger again once barriers shatter.',
          'Perfect Guard Breath of Rancor and Shadow Clan so Pain/Fog does not lock out your Schemata.',
          'Grendel’s guaranteed Preta Hood drop (+75% Magic Resist) pairs with Quiet Guardian (+15%) + Runic Ring (+10%) for effortless 100% Magic Immunity!',
        ],
        bossQuickCard: {
          weakness: 'Wind (150%) · Aero / Aerora / Galestrike',
          resistances: 'Halves Lightning (50%) · Protective Circle cuts Phys/Mag to 40% + status immune',
          reward: 'Preta Hood (+75% Magic Resist!) + 1 Recovery Item Slot (Day 7+ replaces with Parandus)',
          stagger: 'Attack aggressively during Séance to shatter Protective Circle, then stagger again',
          warning: 'Breath of Rancor & Séance → Shadow Clan (Pain/Fog lockout — Perfect Guard!)',
        },
        routeGuides: [{
          title: '3-Schema boss loadout — Grendel / Parandus',
          summary: 'Use Wind during Séance to break Protective Circle, then land debuffs and swap to physical burst. Preta Hood is on the floor after this fight, so use Runic Ring and guard for now.',
          sections: [
            { heading: 'Wind stagger · Woodland Walker', steps: ['Magician’s Wand + Ghostly Bloom (Day 6 Forges); Magician’s Token + White Strap from Plenilune.', 'Aero+ (locked), Aerora, Galestrike, Imperil. Use Imperil after the circle falls.'] },
            { heading: 'Burst · Vengeance', steps: ['Shadow Hunter + Juno Sospita; Fighter’s Emblem + Thorn of Protection.', 'Beat Down (locked), Attack, Light Slash, Deprotect. Beat Down’s Jump finale is strongest once the barrier drops.'] },
            { heading: 'Guard · Quiet Guardian', steps: ['Femme Fatale + Night Lotus; Spiritual Veil + Runic Ring.', 'Heavy Guard (locked), Defaith, Deshell, Mediguard. Guard Breath of Rancor and Shadow Clan through the full sequence.'] },
          ],
        }],
        checkIds: ['ach-lr-05'],
        linkedEnemyId: 'enemy-grendel',
      },
      {
        timeWindow: '18:00–06:00',
        region: 'Wildlands',
        id: 'day06-03',
        title: 'Unlock Chocobo Glide, Start MQ 5 & Night Wildlands Quests',
        safeTitle: 'Unlock Chocobo Glide, Start MQ 5 & Night Wildlands Quests',
        kind: 'main',
        details:
          'Feed the Angel of Valhalla to 250 points for Lv. 2 Glide (and 400 points for Lv. 3 Max + The Chocobo’s Savior using the 4 respawning Yeul’s Flowers). Glide from Research Camp west and north across NW Eremite Plains to Sazh’s Wrecked Airship (MQ 5-1), follow the chocobo chick outside for Fragment of Mischief (MQ 5-2), and deliver the Moogle Fragment + Soul Seeds to any Seedhunter for Fragment of Radiance (MQ 5-4). Plant Tantal Greens (12h) for The Old Man and the Field (sq-46), and clear The Secret Lives of Sheep (sq-51, 18:00–05:59) and Matchmaker (sq-57).',
        routeGuides: [
          {
            title: 'MQ 5-1 to 5-6: Exact Sources for All 5 of Sazh’s Soul Fragments',
            badge: '5 Fragments',
            summary:
              'Reach Sazh’s Wrecked Airship in NW Eremite Plains (from Research Camp → west → north across the plateau; loot Broken Gyroscope behind the ship) to start MQ 5-1. Gather all 5 Soul Fragments in any order, then return to Sazh for +1 Max EP and +1 Recovery Item Slot.',
            sections: [
              {
                heading: 'All 5 Soul Fragment Locations & Triggers',
                ordered: true,
                steps: [
                  'MQ 5-2 — Fragment of Mischief (Wrecked Airship / Chocobo Chick): Immediately after speaking with Sazh inside the airship, follow the chocobo chick outside and open the treasure sphere right beside the hull.',
                  'MQ 5-3 — Fragment of Smiles (Canvas of Prayers — Key to Her Heart, cop-75): Speak to Chocolina at any Canvas board to post Key to Her Heart, pick up Beloved’s Gift from the treasure sphere at the extreme southwest corner of the Wildlands (past Aryas Village where the road meets the Dead Dunes), and turn it in to Chocolina.',
                  'MQ 5-4 — Fragment of Radiance (Moogle Village + Soul Seed Trader): Join Seedhunters via Soul Seeds (sq-08, Baird in Luxerion Arcade) and clear Peace and Quiet, Kupo (sq-43, Moogle Village 19:00–07:00) for the Moogle Fragment; sell a Soul Seed and trade the Moogle Fragment to any Soul Seed trader.',
                  'MQ 5-5 — Fragment of Courage (Yusnaan Slaughterhouse Special Match): Enter the Slaughterhouse in Yusnaan’s Champion’s Quarter (19:00–03:00, after MQ 2-2) and defeat Zaltys Brimstone in the special match (weak to Ice).',
                  'MQ 5-6 — Fragment of Kindness (Dead Dunes Oasis Lighthouse — Cactair): Warp to Dry Floodlands Shrine, head NE toward Oasis Lighthouse, spend 1× Pilgrim’s Crux on the monument to dispel the sandstorm, and defeat Cactair (200 HP, takes 1 dmg/hit, absorbs Ice — spam fast multi-hit Light Attack/Blitz; first two 1,000 Needles casts fail, third hits hard).',
                ],
              },
            ],
          },
          {
            title: 'Chocobo Lv. 2 (250 pts) → Lv. 3 (400 pts) — All 4 Yeul’s Flower Spots',
            badge: '+50 pts / 24h',
            sections: [
              {
                heading: '24-Hour Respawning Yeul’s Flower Circuit (Unlocked via Chocobo Cheer, sq-42)',
                ordered: true,
                steps: [
                  'City of Ruins — northeast corner.',
                  'Aryas Village — small ravine west of the village.',
                  'Jagd Woods — fifth forest clearing (north section).',
                  'Eremite Plains — up in the hills (accessible as soon as Lv. 2 Glide unlocks at 250 pts).',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-51', 'sq-57', 'ach-lr-12'],
        linkedQuestId: 'sq-51',
      },
    ],
  },

  // =========================================================================
  // DAY 7 — WILDLANDS TEMPLE BOSS (MQ 3-3) & CACTAIR (MQ 5-6)
  // =========================================================================
  {
    day: 7,
    dayCode: 'Day 7',
    safeTitle: 'Enemy Tier 2, Wildlands Temple Boss & Sandstorm Bounty',
    realTitle: 'Day 7 Tier 2, Aeronite Spawn, MQ 3-3 (Caius) & MQ 5-6 (Cactair)',
    regions: 'The Ark → Wildlands (Day) → Dead Dunes (Evening)',
    summary:
      'Enemy Tier 2 begins (HP ×1.6, Ability Drops Lv.2) and the Dead Dunes Flying Superboss starts patrolling Giant’s Sandbox. Conquer the Temple of the Goddess (whose boss never scales by day), clear remaining Wildlands Side Quests, and defeat Cactair for MQ 5-6.',
    blocks: [
      {
        timeWindow: '06:00–12:00',
        region: 'Wildlands',
        id: 'day07-01',
        title: 'Poltae Arrival & MQ 3-3: Where Chaos Sleeps (Caius Ballad)',
        safeTitle: 'Poltae Arrival & MQ 3-3: Where Chaos Sleeps (Wildlands Temple Boss)',
        kind: 'boss',
        details:
          'Grab Amazon Warrior in the Ark. Glide from Jagd Village across Rocky Crag to Poltae, start Killing Time and The Grail of Valhalla, and glide across the chasm to enter the Temple of the Goddess. HP drains inside. Follow the platforms back up from the Lower Level to Caius Ballad (fixed 230,000 HP on Normal). Pick up Chaos’s Revenge from the red sparkle on the floor after victory.',
        tactics: [
          'Commando Mode: Perfect Guard Megaflare opener and build stagger with PHYSICAL attacks.',
          'Ravager Mode: Build stagger with ELEMENTAL MAGIC. Watch for "Readying..." → "Gathering energy..." → "Ready!" before 3–4 top-tier spells.',
          'Ailments rarely stick through Veil; burst him during Overclock immediately after each stagger before he heals at 33% HP.',
        ],
        bossQuickCard: {
          weakness: 'Neutral (fixed 230,000 HP — never day-scales!)',
          resistances: 'Veil blocks most status ailments',
          reward: 'Chaos’s Revenge (Quick Stagger 75%!) + 1 Recovery Item Slot (+1 Max EP on NG+)',
          stagger: 'Commando Mode: Physical hits · Ravager Mode: Elemental Magic',
          warning: 'Opening Megaflare (Perfect Guard!) & 33% HP Body and Soul — burst in Overclock',
        },
        routeGuides: [
          {
            title: 'MQ 3-3 — Poltae and Temple of the Goddess floor route',
            summary: 'Clear the chasm with Chocobo Glide (250 healing points). Inside, save before long jumps, use Chronostasis to keep summoned platforms from disappearing, and bring healing or Mediguard for the HP drain. Avoid Ectopudding pairs in connecting halls or bring Ice and fire resistance.',
            sections: [
              {
                heading: 'Poltae → Closed Hall → War’s Cage (Lower Level)',
                ordered: true,
                steps: [
                  'Speak to Professor Lathom for the Grail quest, then climb to the Waiting Man by the inn. Glide across the broken rooftops to complete Killing Time. Before climbing the ladder on the far side, check the dead end to its right for Beggar’s Beads. Climb up and cross the Bridge of Faith into the temple.',
                  'Go up the stairs in the Closed Hall to trigger the fall. At the bottom, look behind the rubble in the northeast corner for Ruinga Lv.2, then climb the southwest rubble into the Hall of Avarice.',
                  'Cross the first summoned platforms. Drop left to examine the north-wall plaque for the Goddess Glyphs, then climb back up to the Seeress. Ask her to summon the next platforms, cross west, and turn left for Firaga Lv.2 before taking the north passage.',
                ],
              },
              {
                heading: 'War’s Cage (Middle Level) → Hall of Rebirth',
                ordered: true,
                steps: [
                  'Climb the southwest rubble and speak to the Seeress. Cross three platforms, climb into the small room ahead, and speak to her again. Drop between the second and third platforms of this set to reach Blizzaga Lv.2. Use the gold pole and climb back to the same Seeress to resummon them, then cross all the way to the corridor.',
                  'Open Prophecy of Rebirth along the corridor. Fight or bypass the Aster Protoflorian in the next hall, climb the rubble behind it, and speak to the Seeress by the stone. Cross the short platform set to the west corridor and trigger the next scene. On the four-platform crossing, detour right for Thundaga Lv.2, then make for the east corridor.',
                ],
              },
              {
                heading: 'War’s Cage (Highest Level) → Hall of Memory → Altar',
                ordered: true,
                steps: [
                  'Examine the northeast plaque for Chaos Glyphs. Climb the rubble toward the next Seeress. Before talking to her, drop down the nearby pole to the upper alcoves for Elementa Lv.2 and Tri-Point Coronet. Do not drop farther back down the tower.',
                  'Backtrack to the Seeress and summon the platforms. Open Aeroga Lv.2 on the way to the west passage. This loops back into the Highest Level; speak to the next Seeress and cross three platforms to the pole and west corridor.',
                  'In the Hall of Memory, deal with or bypass the Reaver. Speak to the Seeress on the rubble, jump to the southeast passage, then speak to the last one and cross to the north corridor. At the final junction, detour southwest for Element Lv.2; take the northeast path to the boss at the altar.',
                  'Save and switch to your defensive schema before entering. After the fight, collect Chaos’s Revenge from the floor and retrace to Poltae; return both glyphs to Lathom for The Grail of Valhalla.',
                ],
              },
            ],
          },
          {
            title: '3-Schema boss loadout — Caius',
            summary: 'Start in Quiet Guardian for Megaflare. Use physical attacks in Commando, elemental magic in Ravager, and Overclock as soon as you stagger him. Do not spend the opening trying to land debuffs through Veil.',
            sections: [
              { heading: 'Magic stagger · Black Mage', steps: ['Magician’s Wand + Ghostly Bloom; Imp’s Crest + White Strap.', 'Rapid Fire and Quick Freeze (locked), Thundara, Aerora. Alternate elements for the Ravager stagger.'] },
              { heading: 'Physical burst · Soldier of Peace', steps: ['Shadow Hunter + Prytwen; Fighter’s Emblem + Thorn of Protection.', 'Shadowbind (locked), Heavy Slash (becomes Artemis’s Arrows), Light Slash, Galestrike. Vengeance with Beat Down also works if you have not finished The Hunter’s Challenge.'] },
              { heading: 'Guard · Quiet Guardian', steps: ['Femme Fatale + Night Lotus; Preta Hood + Runic Ring for 100% ordinary magic resistance.', 'Heavy Guard (locked), Light Guard for timed blocks, Defaith, and Deprotect. Switch to Ghostly Hood + Guard Glove if the physical combos are your main problem.'] },
            ],
          },
        ],
        checkIds: ['sq-56', 'ach-lr-06'],
        linkedEnemyId: 'enemy-caius',
      },
      {
        timeWindow: '12:00–18:00',
        region: 'Wildlands',
        id: 'day07-02',
        title: 'Grail of Valhalla, Mercy of a Goddess, Chaos Eater & MQ 5-3',
        safeTitle: 'Grail of Valhalla, Mercy of a Goddess, Chaos Eater & MQ 5-3',
        kind: 'side',
        details:
          'Finish The Grail of Valhalla (sq-54, Sacred Knight garb) and Mercy of a Goddess (sq-53 — use Chronostasis + Chocobo Glide to deliver Cardesia’s Cure from Jagd to Poltae inside 45 in-game minutes). Harvest yesterday’s Tantal Greens for The Old Man and the Field (sq-46); glide around Rocky Crag for A Taste of the Past (sq-48). Clear To Live in Chaos (sq-55, Chaos Chocobo Eater → Gagnrad weapon), Land of Our Forebears (sq-47, 09:00–22:00), Omega Point (sq-45), and pick up Beloved’s Gift past Aryas Village to complete Key to Her Heart (cop-75 / MQ 5-3, Fragment of Smiles).',
        checkIds: ['sq-54', 'sq-53', 'sq-55', 'sq-46', 'sq-47', 'sq-48', 'sq-45', 'cop-75'],
        linkedQuestId: 'sq-54',
      },
      {
        timeWindow: '18:00–06:00',
        region: 'Dead Dunes',
        id: 'day07-03',
        title: 'MQ 5-6: Beyond the Sandstorm (Cactair) & Aeronite Patrol Note',
        safeTitle: 'MQ 5-6: Beyond the Sandstorm (Cactair) & Flying Superboss Patrol Note',
        kind: 'side',
        details:
          'Dispel the sandstorm beside the Oasis Lighthouse with a Pilgrim’s Crux and defeat the unique Cactair (200 HP, takes 1 damage per hit — use fast multi-hit attacks/Blitz/Elementa) for Fragment of Kindness. Note: Aeronite now roams Giant’s Sandbox from Day 7 onward; wait until Day 12 once your stats and Lv.3 abilities are maxed unless running a dedicated early-kill setup.',
        checkIds: ['uq-cactair'],
        linkedEnemyId: 'enemy-cactair',
      },
    ],
  },

  // =========================================================================
  // DAY 8 — LUXERION RESTOCK, TRAPPED CANVAS & WARREN CLEANUP
  // =========================================================================
  {
    day: 8,
    dayCode: 'Day 8',
    safeTitle: 'Day 8 Garb Restock, Trapped Canvas & Warren Quests',
    realTitle: 'Day 8 Garb Restock, Trapped Canvas & Luxerion Warren Cleanup',
    regions: 'The Ark → Luxerion (Full Day + Midnight Warren)',
    summary:
      'Claim Army of One in the Ark and shop the major Day 8 Outfitter restocks. Clear Trapped before touching Niblet Ω tomorrow, complete multi-day visits, defeat the Arcade Zomok, and finish all midnight Warren quests.',
    cutoffWarning: 'EXTINCTION TRAP: Turn in Luxerion’s Trapped Canvas quest (60 Niblet Hairballs + 80 Tattered Leather) BEFORE killing Niblet Ω during Free Will tomorrow!',
    blocks: [
      {
        timeWindow: '06:00–16:00',
        region: 'Luxerion',
        id: 'day08-01',
        title: 'Army of One, Day 8 Outfitters, Buried Passion 2/3 & Born from Chaos',
        safeTitle: 'Army of One, Day 8 Outfitters, Buried Passion 2/3 & Born from Chaos',
        kind: 'side',
        details:
          'Claim Army of One in the Ark and pick up key Day 8 Outfitters garbs across regions (Innocence, Loyal Servant, Intruder, Splendid Admiral, Urban Outlaw, L’Automne, Déjà Vu, Sand Fox). Visit Armand for Buried Passion Visit 2/3 (sq-15, 10:00–19:00), and slay the Chaos Infusion Zomok for Born from Chaos (sq-07 → Pendragon shield).',
        tactics: [
          'Zomok is weak to Lightning while attacking, then physical head strikes to stagger. Army of One shreds it during Overclock.',
        ],
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Day 8 Outfitters & Ruffian Forge',
            badge: 'Day 8 Restock',
            summary:
              'All four continents expand their Outfitter inventories on Day 8, and Dead Dunes Ruffian Forge unlocks its mid-to-late Cursed Rapier & Spear tier.',
            sections: [
              {
                heading: 'Recommended Day 8 Outfitter Buys',
                steps: [
                  'Splendid Admiral (5,000 Gil, Yusnaan Glutton’s / Champion’s Quarter) — locks Bravery Lv.2 for physical burst.',
                  'Innocence (5,000 Gil, Luxerion North Station) — Transform Protect for safer schema swaps.',
                  'Other Day 8 Garbs: Loyal Servant (Luxerion 5k), Candy Raver & Intruder (Yusnaan 5k), Urban Outlaw & L’Automne (Wildlands 5k), Divergence & Sand Fox (Dead Dunes 5k), and Déjà Vu (Dead Dunes Station, verified 8,000 Gil).',
                ],
              },
              {
                heading: 'Dead Dunes Ruffian Forge (Day 8+)',
                steps: [
                  'Delilah’s Temptation (45,000 Gil) — mid-tier Cursed Rapier (+50% Ailment Damage / +20% Duration; upgrades to Carmen’s Dance on Day 10).',
                  'Seagod’s Spear (45,000 Gil) & Aquamarine Waltz / Amethyst Anthem (4,000 Gil Elemental Guard shields).',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-07'],
        linkedQuestId: 'sq-07',
        linkedEnemyId: 'enemy-zomok',
      },
      {
        timeWindow: '16:00–23:30',
        region: 'Luxerion',
        id: 'day08-02',
        title: "The Angel's Tears (Visit 3/4), Trapped (Ether) & The Saint's Stone",
        safeTitle: "The Angel's Tears (Visit 3/4), Trapped (Ether) & The Saint's Stone",
        kind: 'cutoff',
        details:
          'Buy Luka’s third bottle (300 Gil, 16:00–21:00) for The Angel’s Tears (sq-11). Verify you have turned in Trapped (cop-04: 60 Niblet Hairballs, 80 Tattered Leather → Ether) before Niblets go extinct! After 22:00, complete The Saint’s Stone (sq-12) for the Paladin garb and Service Entrance Key (use the key on the side door for an optional scene).',
        checkIds: ['cop-04', 'sq-12'],
        missable: true,
        linkedQuestId: 'cop-04',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day08-03',
        title: 'Midnight Warren: Get the Girl, Avid Reader, Voices & Phantom Rose',
        safeTitle: 'Midnight Warren: Get the Girl, Avid Reader, Voices & Phantom Rose',
        kind: 'side',
        details:
          'At midnight, pick up Proof of Courage in Cathedral Plaza (cop-78), visit the 3 ghosts around Luxerion (00:00–04:00) to finish Voices from the Grave (sq-20) and claim the Phantom Rose, then enter the Warren to start Get the Girl (sq-18), question Reddick for The Avid Reader (sq-13; after speaking with Mitka in the Commercial District 05:00–01:00), and turn in the Phantom Rose to Alrick for A Rose by Any Other Name (sq-19 → Purple Lightning garb).',
        checkIds: ['cop-78', 'sq-20', 'sq-19'],
        linkedQuestId: 'sq-19',
      },
    ],
  },

  // =========================================================================
  // DAY 9 — ROADWORKS I–III, YUSNAAN CLEANUP & DEATH GAME SETUP
  // =========================================================================
  {
    day: 9,
    dayCode: 'Day 9',
    safeTitle: 'Roadworks I–III, Yusnaan Missable Date & Arena Quests',
    realTitle: 'Day 9 Roadworks I–III, Avid Reader Fail & Yusnaan Full Cleanup',
    regions: 'The Ark → Global Routes → Yusnaan (Full Day & Night)',
    summary:
      'Unlock all three Major Routes via Roadworks I–III for FFXIV weapons/shields and Globetrotter, deliberately read Ranulph’s Journal to unlock To Save the Sinless, finish Free Will and Last Date, and clear Slaughterhouse battles.',
    cutoffWarning: 'TWO IRREVERSIBLE CHOICES: (1) Choose "Yes" to READ Ranulph’s Journal at Banquet of the Lord to fail The Avid Reader and unlock To Save the Sinless + Dark Knight garb! (2) Attend Last Date (19:00–23:00) wearing Midnight Mauve the same evening!',
    blocks: [
      {
        timeWindow: '06:00–12:00',
        region: 'Global',
        id: 'day09-01',
        title: 'Heartstealer, Carnaval Crusher & Roadworks I–III (FFXIV Gear)',
        safeTitle: 'Heartstealer, Carnaval Crusher & Roadworks I–III (FFXIV Gear)',
        kind: 'side',
        details:
          'Claim Heartstealer in the Ark and hunt the Rare Merchant (Red Dragon Outfitters) for Carnaval Crusher (15,000 Gil, NulAll Guard Lv.3). Accept Roadworks I, II, and III (cop-81..83) at Chocolina, collect the route keys/seals across Aryas Hill, Oasis Lighthouse, Yusnaan Underground, and Grave of the Colossi, and unlock all 3 Major Routes for the Ul’dahn, Gridanian, and Lominsan FFXIV Weapon/Shield sets, the 3 Roadworks Outfitter garbs (Witching Hour, Hidden Justice, Danse Macabre), and Globetrotter.',
        routeGuides: [
          {
            title: 'New Shop Stock & Rare Merchant Mechanics — Roadworks I–III & Red Dragon Outfitters',
            badge: 'Day 9 Shops',
            summary:
              'Completing Roadworks I–III unlocks 3 regional Outfitter garbs permanently, while Day 9 also opens the final Normal-mode Rare Merchant garb.',
            sections: [
              {
                heading: 'Roadworks I–III Outfitter Unlocks',
                steps: [
                  'Witching Hour (8,000 Gil, Luxerion South Station / Clock Tower after Roadworks I) — top Normal Magic garb (MAG +250, Icestorm Lv.3)!',
                  'Hidden Justice (8,000 Gil, Wildlands Canopus Farms after Roadworks II).',
                  'Danse Macabre (10,000 Gil, Yusnaan Hawker’s Row / Glutton’s Quarter after Roadworks III).',
                ],
              },
              {
                heading: 'Rare Merchant (Red Dragon Outfitters) Hourly Spawn Rule & Full Stock',
                steps: [
                  'Look for the merchant with a checkered hat and a backpack, labeled Forge (Rare) in the field. After you visit an Outfitter and reach Day 3, the hourly check cycles 25% → 50% → 75% → 100% until a spawn. Save, use Chronostasis, and walk or Teleport between nearby spots rather than taking the train. Or wait one hour at a time at Poltae Inn.',
                  'Stock: Hidden Justice and Witching Hour (8,000 Gil each), Danse Macabre (10,000), Shadow Trooper (15,000), Vigilance (Day 6+, 15,000), Carnaval Crusher (Day 9+, 15,000), Lightning’s Shades (3,200), and Astral Lord (Hard only, 500,000).',
                ],
              },
              {
                heading: '19 mapped stops, plus the Moogle Village entrance',
                steps: [
                  'Luxerion (5): North Station Plaza statue; Arcade’s six pillars near Baird; south end of Pilgrim’s Causeway; Marketplace west of the Old Town Forge; Warren’s Wall of Wealth by the Oracle Drive (check the gate hours).',
                  'Yusnaan (5): Hawker’s Row restaurant cluster; Cactuar Plaza statue; east end of Side Alley in the Reveler’s Quarter; Pleasure Alley near Adventuring Essentials; Augur’s Quarter by the palace entrance.',
                  'Wildlands (4): southern Grasslands wreckage; northwest of the ruin at Aryas Hill near the Dead Dunes highroad; western Eremite Plains; Poltae Inn. Also check the Moogle Village entrance during its 19:00–07:00 access window.',
                  'Dead Dunes (5): Giant’s Head lookout; northwest Dry Floodlands near the General Store; southern Dry Floodlands below the Pilgrim’s Crux ledge; southeast of the Holy Sanctuary arch in Grave of the Colossi; the pass from Grave of the Colossi toward Ruffian.',
                ],
              },
            ],
          },
        ],
        checkIds: ['cop-81', 'cop-82', 'cop-83', 'ach-lr-18'],
        linkedQuestId: 'cop-83',
      },
      {
        timeWindow: '12:00–18:58',
        region: 'Yusnaan',
        id: 'day09-02',
        title: 'Banquet Journal Choice, Death Safari, Free Will Ω & Gift Glasses',
        safeTitle: 'Banquet Journal Choice, Death Safari, Free Will Ω & Gift Glasses',
        kind: 'cutoff',
        details:
          'At Banquet of the Lord: speak to the waiter for Get the Girl (sq-18) and inspect Ranulph’s Journal — CHOOSE "YES" TO READ IT so The Avid Reader fails (skipping its unread Dull Grudge Knife adornment so you can return the read journal to Ranulph on a day after Buried Passion to trigger To Save the Sinless!). Accept Last Date (sq-27) from Lennet before 18:58. Complete Death Safari (sq-35, 30 Niblet emblems) and finish Free Will (sq-28, defeat Niblet Ω → Blue Mage garb). Strictly between 15:00 and 16:59, buy Gift Glasses (4,000 Gil) in Reveler’s Quarter.',
        checkIds: ['sq-35', 'sq-28'],
        missable: true,
        linkedQuestId: 'sq-13',
      },
      {
        timeWindow: '19:00–03:00',
        region: 'Yusnaan',
        id: 'day09-03',
        title: "Last Date, Adoring Candice, MQ 5-5 Arena & Tanbam's Taboo",
        safeTitle: "Last Date, Adoring Candice, MQ 5-5 Arena & Tanbam's Taboo",
        kind: 'side',
        details:
          'Equip Midnight Mauve and meet Lennet at Banquet of the Lord (19:00–23:00) for Last Date (sq-27). Turn in Adoring Adornments (sq-33, 50 adornments) and Adoring Candice (sq-34, Gift Glasses). At the Slaughterhouse (19:00–03:00): win MQ 5-5 Battle’s Bounty (Zaltys → Fragment of Courage), slay Desmond for Tanbam’s Taboo (sq-31), finish the final Arena step of A Testing Proposition (sq-26), and reach 10 arena wins for Queen of the Arena. Also grab Lapis Lazuli (cop-74, 19:00–04:00).',
        tactics: [
          'Start Death Game (sq-36) after clearing Death Safari, or save your Death Game farming loops for Day 10 when Tier 3 Heavy Slash Lv.3 drops begin!',
        ],
        checkIds: ['sq-27', 'sq-33', 'sq-34', 'sq-31', 'sq-26', 'cop-74', 'ach-lr-15', 'uq-desmond'],
        missable: true,
        linkedQuestId: 'sq-27',
        linkedEnemyId: 'enemy-desmond',
      },
    ],
  },

  // =========================================================================
  // DAY 10 — ALL 5 MAIN QUESTS COMPLETE & TIER 3 ABILITY/SOUL SEED FARM
  // =========================================================================
  {
    day: 10,
    dayCode: 'Day 10',
    safeTitle: 'All 5 Main Quests Complete, Tier 3 Forges & Soul Seed Farm',
    realTitle: 'Day 10: MQ 5-1 Complete, Tier 3 Gear & Death Game Farming',
    regions: 'The Ark → Wildlands → Yusnaan → Dead Dunes',
    summary:
      'Enemy Tier 3 (HP ×2.0, Lv.3 Ability drops) and top Normal Mode Forge stock unlock. Deliver all 5 Soul Fragments to Sazh to complete all 5 Main Quests, then exploit Death Game to farm Heavy Slash Lv.3 and 100 Soul Seeds for an Elixir.',
    blocks: [
      {
        timeWindow: '06:00–10:00',
        region: 'Wildlands',
        id: 'day10-01',
        title: 'Decoy, Top Forge Gear & MQ 5-1: Father and Son Complete',
        safeTitle: 'Decoy, Top Forge Gear & MQ 5-1: Father and Son Complete',
        kind: 'main',
        details:
          'Claim Decoy in the Ark and shop the Day 10 top Normal Mode Forge tier (Research Camp Noblesse Veronique, Yusnaan Demon Knife, Jagd Necromancer’s Cane / Hades’ Pride, Ruffian Carmen’s Dance). Return to Sazh’s Crash Site with all 5 Soul Fragments to finish Main Quest 5-1 (+1 Max EP, +1 Recovery Item Slot, and A Father, a Son, and a Chocobo). All 5 Main Quests are now safely completed!',
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Day 10 Top Normal Forges',
            badge: 'Day 10 Forges',
            summary:
              'Day 10 opens the strongest Normal-mode pre-Cathedral weapons and shields across all five regional Forges — gear up here before Aeronite and the Ultimate Lair.',
            sections: [
              {
                heading: 'Premier Must-Buys by Regional Forge',
                steps: [
                  'Wildlands Research Camp Forge: Noblesse Veronique (180,000 Gil — premier Normal ATB-speed shield; budget option: Il Nome Della Rosa 42k) & Vulture (126,000 Gil).',
                  'Yusnaan Champion’s Quarter Forge: Demon Knife (220,000 Gil, +1,050 STR) & Blasphemy (165,000 Gil).',
                  'Wildlands Jagd Forge: Necromancer’s Cane (220,000 Gil, +1,050 MAG), Hades’ Pride (360,000 Gil), and Kore Soteira (155,000 Gil).',
                  'Dead Dunes Ruffian Forge: Carmen’s Dance (88,000 Gil; +100% status ailment damage, +25% duration) for the Lair superboss, and Demon Claw spear (88,000 Gil) for Beat Down → Jump. The Golden Chamber’s Demon Claw is a separate Arm Accessory.',
                  'Luxerion Old Town Forge: Pygmalion (88,000 Gil), Stigma (360,000 Gil), Guard of Avalon (165,000 Gil), and Megalesia (165,000 Gil).',
                ],
              },
            ],
          },
        ],
        checkIds: ['ach-lr-09'],
      },
      {
        timeWindow: '10:00–22:00',
        region: 'Yusnaan',
        id: 'day10-02',
        title: 'Death Game (Soul Seed & Heavy Slash Lv.3 Farm) → Dragoon Garb',
        safeTitle: 'Death Game (Soul Seed & Heavy Slash Lv.3 Farm) → Dragoon Garb',
        kind: 'side',
        details:
          'Enter Biggs’s Death Game (sq-36) in the Warehouse District. Because the sealed zone is one giant Chaos Infusion full of Anubys/Gorgonopsids, you can farm Heavy Slash Lv.3 drops and up to 100 Soul Seeds (aborting/retrying freely before hitting 30 points) to earn an Elixir (Unearthly Apothecary & Seed Collector), then earn 30 points to finish Death Game for the Dragoon garb.',
        tactics: [
          'Remember: Soul Seeds and your sold count reset on NG+, so claim the 100-seed Elixir now in Playthrough 1!',
          'WARNING: Finishing Death Game (30 points) permanently closes this infinite Chaos Infusion farm for the rest of the playthrough!',
        ],
        routeGuides: [
          {
            title: 'Soul Seed Trader Milestones & Death Game Cutoff Warning',
            badge: '100 Seeds',
            summary:
              'Abort or let the timer expire before reaching 30 Death Game points to repeat the Chaos Infusion loop indefinitely until you hit 100 Soul Seeds and Lv.3 Heavy Slash copies.',
            sections: [
              {
                heading: 'Exact Seedhunter Rewards',
                steps: [
                  '40 Soul Seeds sold → Ether (1st bonus EP recovery item).',
                  '50 Soul Seeds collected → Seed Collector achievement (ach-lr-16).',
                  '60 Soul Seeds sold → Ether (2nd bonus EP recovery item).',
                  '100 Soul Seeds sold on NG1 (80 on NG+) → Elixir + Unearthly Apothecary achievement (ach-lr-31)! (100 on NG+ also awards Turbo Ether.)',
                  'Cutoff: Turning in 30 Death Game points completes sq-36 for the Dragoon garb and permanently seals the Warehouse Chaos zone for this run.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-36', 'ach-lr-16', 'ach-lr-31'],
        linkedQuestId: 'sq-36',
      },
      {
        timeWindow: '22:00–06:00',
        region: 'Global',
        id: 'day10-03',
        title: 'High-Tier Canvas of Prayers Sweep (Ethers & Monster Drops)',
        safeTitle: 'High-Tier Canvas of Prayers Sweep (Ethers & Monster Drops)',
        kind: 'prep',
        details:
          'Knock out remaining high-tier Canvas quests — especially the three remaining Ether quests: Ultimate Craving (cop-27), What’s in a Brew (cop-50), and Desert Cleanup (cop-56), plus Pride and Greed III (cop-69) and Staying Sharp (cop-76, 11:00–16:00). Do NOT enter the Ultimate Lair on Day 13 until all Canvas monster drops are turned in!',
        checkIds: ['cop-27', 'cop-50', 'cop-56', 'cop-69', 'cop-76', 'ach-lr-19'],
      },
    ],
  },

  // =========================================================================
  // DAY 11 — MULTI-DAY FINALES & ACHIEVEMENT CLEANUP
  // =========================================================================
  {
    day: 11,
    dayCode: 'Day 11',
    safeTitle: 'Luxerion Multi-Day Finales, X-Potions & Misc Achievements',
    realTitle: 'Day 11: Buried Passion 3/3, Luka 4/4 & World Cleanup',
    regions: 'The Ark → Luxerion → Global',
    summary:
      'Claim Martial Monk in the Ark, stock X-Potions at General Stores, finish Luxerion’s multi-day quests (Buried Passion 3/3, Luka 4/4, Get the Girl), and polish off miscellaneous achievements like Perfect Passenger and Lizard Lariat.',
    blocks: [
      {
        timeWindow: '06:00–21:00',
        region: 'Luxerion',
        id: 'day11-01',
        title: "Martial Monk, Buried Passion 3/3 & The Angel's Tears 4/4",
        safeTitle: "Martial Monk, Buried Passion 3/3 & The Angel's Tears 4/4",
        kind: 'side',
        details:
          'Grab Martial Monk in the Ark, check Hope’s EP shop for Hero’s Potion and Crusader’s Potion (2 EP each), and restock X-Potions (640 Gil). Between 10:00 and 19:00, hear Armand’s final story. If you did not pick up the Quill Pen earlier, smash the boxes in the stall beside the Sorcery Shop in the Old Town Marketplace, pick up the shiny, and return to Armand. Finish Buried Passion today so To Save the Sinless can open tomorrow. Between 16:00 and 21:00, pay Luka 1,200 Gil for her fourth visit and receive the refund plus 2,400 Gil.',
        routeGuides: [
          {
            title: "New Shop Stock & Recommended Buys — Day 11 X-Potions & Hope's Ark EP Tier 3",
            badge: 'Day 11 Stock',
            sections: [
              {
                heading: 'Superboss Recovery & Buff Restock',
                steps: [
                  'General Stores (all regions): Replace every Hi-Potion with X-Potions (640 Gil each).',
                  'Hope’s Ark EP Shop (Day 11+): Grab Hero’s Potion (2 EP — Bravery, Faith, Vigilance, Haste) or Crusader’s Potion (2 EP — Protect, Shell, Veil, Regen) for the superbosses; Warrior’s Potion and Holy Water rotate out.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-15', 'sq-11'],
        linkedQuestId: 'sq-15',
      },
      {
        timeWindow: '21:00–00:00',
        region: 'Global',
        id: 'day11-02',
        title: 'Perfect Passenger, Lizard Lariat & Final Canvas Drop Check',
        safeTitle: 'Perfect Passenger, Lizard Lariat & Final Canvas Drop Check',
        kind: 'prep',
        details:
          'Ride every monorail route in BOTH directions (8 total rides across all 4 region links) for Perfect Passenger. Slash 30+ desert lizards in Dead Dunes for Lizard Lariat and turn in Unappraised Items to Elmer (10 = Ether, 50 = Turbo Ether). Synthesize abilities to Lv.3+ (30 total syntheses for Expert Synthesist) and verify all 83 Canvas of Prayers quests are completed.',
        checkIds: ['ach-lr-17', 'ach-lr-13', 'ach-lr-22', 'ach-lr-28'],
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day11-03',
        title: 'Finish Get the Girl (Forsaken Graveyard & Warren)',
        safeTitle: 'Finish Get the Girl (Forsaken Graveyard & Warren)',
        kind: 'side',
        details:
          'Inspect Philiana’s monument in the Forsaken Graveyard and report back to Lackley in The Warren (00:00–06:00) to finish Get the Girl (sq-18). Collect any remaining Luxerion Head Accessories (aim for 30+ unique Head Accessories in Playthrough 1 to simplify NG+ Expert Craftsman!).',
        checkIds: ['sq-18'],
        linkedQuestId: 'sq-18',
      },
    ],
  },

  // =========================================================================
  // DAY 12 — TO SAVE THE SINLESS, DEAD DUNES SUPERBOSS & EXTRA DAY CHECK
  // =========================================================================
  {
    day: 12,
    dayCode: 'Day 12',
    safeTitle: 'To Save the Sinless, Dead Dunes Flying Superboss & Day 12 Check',
    realTitle: 'Day 12: To Save the Sinless, Aeronite Superboss & Beyond Thirteen Check',
    regions: 'The Ark → Luxerion → Dead Dunes → Luxerion (00:00–06:00)',
    summary:
      'Claim Quake in the Ark, complete To Save the Sinless for the Dark Knight garb, slay the Dead Dunes Flying Superboss (What Rough Beast Slouches), and return to the Ark at 06:00 to trigger the 7th Yggdrasil bloom and unlock Day 13 Extra Day!',
    cutoffWarning: 'HARD CHECK AT 06:00: Returning to the Ark at the end of Day 12 verifies all 5 Main Quests (otherwise Game Over) and checks Side Quest Eradia (45–50+ Side Quests safely unlocks Day 13 Extra Day & Beyond Thirteen!).',
    blocks: [
      {
        timeWindow: '06:00–13:00',
        region: 'Luxerion',
        id: 'day12-01',
        title: 'Quake & Start To Save the Sinless (Armand Step)',
        safeTitle: 'Quake & Start To Save the Sinless (Armand Step)',
        kind: 'side',
        details:
          'Claim Quake from the Day 12 Ark cube. Return the read journal to Ranulph near the Clock Tower (05:00–23:00) — now that you are on a day after completing Buried Passion — to trigger To Save the Sinless (sq-14; also requires Born from Chaos or Fuzzy Search), then visit Armand in The Residences (10:00–19:00). You will finish the midnight Warren step after hunting in Dead Dunes.',
        linkedQuestId: 'sq-14',
      },
      {
        timeWindow: '13:00–23:30',
        region: 'Dead Dunes',
        id: 'day12-02',
        title: 'What Rough Beast Slouches: Defeat Aeronite (Superboss)',
        safeTitle: 'What Rough Beast Slouches: Dead Dunes Flying Superboss',
        kind: 'boss',
        details:
          'Hunt down Aeronite patrolling Giant’s Sandbox (8.8M HP Easy / 11M HP Normal / 38.5M HP Hard). Turn in its Monster Flesh to Nolan (sq-65) for 8,200 Gil and Pro’s Beret. Unlocks Desert Dragonslayer and awards Falcon Charm.',
        tactics: [
          'MUST chain 4 consecutive 1,600-SP Staggers (178 seconds per tier: S1 Unprotected → S2 +Unshelled → S3 +Broken → S4 500% collapse) or it casts Fed Up and flees at full HP!',
          'Status resistances: 67% → 60% resist to Debrave/Defaith/Deprotect/Deshell/Imperil (needs 2 casts to stick); 100% immune to Slow, Poison, Curse, Daze, Dispel, and Quake. Strike for a GOOD start (never GREAT!).',
          'Guard both phases of Megaton Break (physical slam + 4-hit magical Quake). In Staggers 2–3, PERFECT GUARD Hellflare right as the breath fires (bypasses ordinary resistances!).',
          'Tank Tip: Quiet Guardian (+15%) + Preta Hood (+75% Mag) + Runic Ring (+10%) gives 100% Magic Immunity against Tier-4 spells (swap to Ghostly Hood + Guard Glove for 100% Physical Immunity).',
          'At Stagger 4 (500% vulnerability), apply Deprotect + Imperil, pop Bravery + En-element/Hero’s Potion, and melt it with Artemis’s Arrows in Overclock.',
        ],
        bossQuickCard: {
          weakness: 'Neutral; 500% vulnerability on Stagger 4',
          resistances: 'Resistant P/M until S1–4 · 67%→60% debuffs (2 casts) · Immune Slow/Poison/Curse/Daze/Dispel/Quake',
          reward: 'Falcon Charm (ATB Recovery +70) + Monster Flesh (sq-65) + Desert Dragonslayer',
          stagger: 'Four consecutive 1,600-SP Staggers (178s each: Unprotected → +Unshelled → +Broken → 500% collapse)',
          warning: 'Fed Up flee on timer · Megaton Break (Phys + Mag) · Staggers 2–3 Hellflare (MUST Perfect Guard!)',
        },
        routeGuides: [
          {
            title: 'Giant’s Sandbox — 6-spot counter-clockwise patrol clock (Day 7+)',
            badge: '4h Rotation',
            summary: 'On your very first Day 7+ visit to Giant’s Sandbox, check Spawn Zero near Tobias’s East Branch Store. After spawning, Aeronite rotates counter-clockwise every 4 hours (if you Escape, it respawns ~2 hours later at a clock spot; 22:00–23:59 is reliable).',
            sections: [
              {
                ordered: true,
                steps: [
                  'Spawn Zero (first entry): East Giant’s Sandbox right beside Tobias’s Branch Store.',
                  '00:00–03:59: Southeast Giant’s Sandbox (south of the East Branch Store).',
                  '04:00–07:59: Northeast Giant’s Sandbox (directly west of Temple Ruins East Gate).',
                  '08:00–11:59: North Giant’s Sandbox.',
                  '12:00–15:59: Northwest Giant’s Sandbox (near the ruins wall).',
                  '16:00–19:59: Southwest Giant’s Sandbox (directly in front of Dead Dunes Station).',
                  '20:00–23:59: South Giant’s Sandbox.',
                ],
              },
            ],
          },
          {
            title: '3-Schema boss loadout — Aeronite',
            summary: 'Build stagger at range with Thunder and Aero. Use Ruin or Light Slash to keep the wave from fading. Switch to the tank for dangerous spells, then debuff and use Artemis’s Arrows after the fourth stagger.',
            sections: [
              { heading: 'Magic tank & debuffer · Quiet Guardian', steps: ['Femme Fatale + Pendragon (or Juno Sospita); Preta Hood + Runic Ring.', 'Heavy Guard (locked), Defaith, Deprotect, Imperil. Switch here for -ga spells and equip the Runic Ring rather than White Strap on this schema.'] },
              { heading: 'Ranged stagger · Woodland Walker', steps: ['Chaos’s Revenge + Il Nome Della Rosa (or Ghostly Bloom); Magician’s Token + White Strap from Plenilune.', 'Aero+ (locked), Thundara, Aerora, Ruin. White Strap protects against Fogga while this schema is active.'] },
              { heading: 'Stagger 4 burst · Soldier of Peace', steps: ['Demon Knife (or Gagnrad) + Prytwen; Fighter’s Emblem + Thorn of Speed.', 'Shadowbind (locked), Heavy Slash (Artemis’s Arrows), Light Slash, Thunder. Use this schema’s low-cost attacks while the caster recharges.'] },
            ],
          },
        ],
        checkIds: ['sq-65', 'ach-lr-34', 'ach-lr-38', 'uq-aeronite'],
        linkedQuestId: 'sq-65',
        linkedEnemyId: 'enemy-aeronite',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day12-03',
        title: 'Finish To Save the Sinless & 06:00 Extra Day Unlock Check',
        safeTitle: 'Finish To Save the Sinless & 06:00 Extra Day Unlock Check',
        kind: 'cutoff',
        details:
          'Confront Reddick inside The Warren (00:00–06:00), then turn in to Ranulph at the Clock Tower between 05:00 and 06:00 to complete To Save the Sinless (sq-14 → Dark Knight garb, bringing Playthrough 1 to 64/66 Side Quests!). Restock X-Potions, Phoenix Downs, and Ethers before 06:00 pulls you back to the Ark and blooms the 7th Yggdrasil flower (Beyond Thirteen).',
        checkIds: ['sq-14', 'ach-lr-08', 'ach-lr-10', 'ach-lr-11'],
        missable: true,
        linkedQuestId: 'sq-14',
      },
    ],
  },

  // =========================================================================
  // DAY 13 — EXTRA DAY: ULTIMATE LAIR (33 FLOORS) & FINAL WORLD PONR
  // =========================================================================
  {
    day: 13,
    dayCode: 'Day 13',
    safeTitle: 'Extra Day: Ultimate Lair Descent & World Point of No Return',
    realTitle: 'Day 13 Extra Day: Ultimate Lair (33 Floors) & Ereshkigal',
    regions: 'The Ark → Dead Dunes (Ultimate Lair) → Final World Cleanup',
    summary:
      'Collect the upgraded + starter garbs in the Ark, conquer the 33-floor Ultimate Lair in Dead Dunes (do NOT skip Floor 16 Meonekton Ω!), defeat the Floor 33 Superboss for Ultimatus, and complete any last world errands before the permanent 06:00 Point of No Return.',
    cutoffWarning: 'FINAL POINT OF NO RETURN AT 06:00: All 4 continents, Side Quests, Canvas of Prayers, and the Ultimate Lair close permanently when Day 13 ends!',
    blocks: [
      {
        timeWindow: '06:00–07:00',
        region: 'The Ark',
        id: 'day13-01',
        title: 'Day 13 Ark Upgrades & Ultimate Lair Loadout Prep',
        safeTitle: 'Day 13 Ark Upgrades & Ultimate Lair Loadout Prep',
        kind: 'prep',
        details:
          'Open the Ark cubes for Equilibrium+, Dark Muse+, and Mist Wizard+. Verify all 83 Canvas of Prayers quests are finished before descending (killing Last Ones in the Lair extinguishes them worldwide). Stock X-Potions, Phoenix Downs, Ethers, Poison, Defaith, Deprotect, and Imperil, then warp to the red Cactuar statue in NE Giant’s Sandbox.',
      },
      {
        timeWindow: '07:00–18:00',
        region: 'Dead Dunes',
        id: 'day13-02',
        title: 'Ultimate Lair Floors 1–32 (28 Last Ones + 4 Treasure Floors)',
        safeTitle: 'Ultimate Lair Floors 1–32 (28 Last Ones + 4 Treasure Floors)',
        kind: 'lair',
        details:
          'Descend Floors 1–28 (Last Ones) and loot Floors 29–32 (X-Potion, Refresher, Phoenix Down, Ether). Chronostasis is disabled and time ticks during battle! High Battle Scores let you warp 1, 2, or 3 floors forward — ALWAYS pick up the red-sparkling Last One drop before warping, and NEVER skip Floor 16 (Meonekton Ω), since field extinction requires 65,535 kills! Defeat every Lair Last One if working toward NG+ Last One Standing.',
        tactics: [
          'Already extinguished a species in the field? Its Lair floor will be empty for a free warp.',
          'Tough skip candidates if only rushing Floor 33: F6 Dreadnought Ω, F12 Aster Protoflorian Ω, F22 Earth Eater Ω, F28 Chocobo Eater Ω.',
          'Skeleton Ω on Floor 20 satisfies Skeletons in the Closet (sq-66) if you skipped farming 60 Skeletons earlier.',
        ],
        checkIds: ['lo-16', 'ach-lr-42', 'ach-lr-43'],
      },
      {
        timeWindow: '18:00–22:00',
        region: 'Dead Dunes',
        id: 'day13-03',
        title: 'Ultimate Lair Floor 33: Ereshkigal (Superboss)',
        safeTitle: 'Ultimate Lair Floor 33: Superboss Showdown',
        kind: 'boss',
        details:
          'On Floor 33, circle the edge of the room and strike Ereshkigal from behind for a GREAT! opener (-25% starting HP). Defeat it (6.0M Easy / 7.5M Normal / 26.25M Hard) for Ultimatus, Diamond Matinee Necklace (+10,000 HP), +10 Max ATB, and Monster Bane and Holy Garb of Destruction.',
        tactics: [
          'Starts with 2 barriers (Walled Heart + Spirit Barrier); Dispel is immune, Poison resistance escalates across phases (80% → 90% → 95%), and other debuffs escalate 60% → 70% → 80%.',
          'Stagger 1 applies Foggy (blocks its spells; it loops floor-wide Grand Impulse — stay airborne with Thundara/Aerora + Light Slash to dodge cleanly). Stagger 2 removes Fog (Unshelled); Stagger 3 (Unprotected, 60s) breaks all barriers — land Poison (~0.5% max HP/sec; pair Carmen’s Dance for +100% ailment dmg / +25% duration!), Deprotect, and Imperil, then burst in Overclock.',
          'At <50% HP, Awakening stops barrier deployment, doubles STR/MAG, upgrades Judgment → Final Judgment (3-hit) and Trine → Hexine (6 orbs), and unlocks Super Nova.',
          'Meteor escalates through Mega, Giga, Tera, and Exa Meteor (3,000 damage per hit, 1/2/4/8/16 hits before mitigation). When “Meteor unleashed” starts the countdown, refresh Defaith. Meteor and Super Nova bypass ordinary resistance.',
        ],
        bossQuickCard: {
          weakness: 'Back-attack GREAT! (-25% HP) · Poison (80%→90%→95% resist!) · Deprotect & Imperil',
          resistances: 'Walled Heart + Spirit Barrier until S3 · Dispel immune · Debuffs 60%→70%→80% (Poison 80%→90%→95%)',
          reward: 'Ultimatus garb + Diamond Matinee Necklace (+10k HP) + 10 Max ATB',
          stagger: 'S1 Foggy (stay airborne vs Grand Impulse) → S2 Unshelled → S3 Unprotected 60s (Poison + Overclock!)',
          warning: '<50% Awakening (2× STR/MAG) · Meteor → Exa Meteor (3,000 × 1–16) & Super Nova (keep Defaith up!)',
        },
        routeGuides: [
          {
            title: '3-Schema boss loadout — Ereshkigal',
            summary: 'Open with the sneak-behind GREAT! strike, apply Slow/Defaith, stay airborne switching between Thundara/Aerora (no finales) through Staggers 1–2, then stick Poison (Carmen’s Dance boosts damage/duration, NOT infliction chance — cast repeatedly against 80→90→95% resist!) and unleash Overclock burst on Stagger 3.',
            sections: [
              { heading: 'Tank & Poison · Quiet Guardian', steps: ['Carmen’s Dance (88,000 Gil, Ruffian) + Ghostly Bloom; Preta Hood + Runic Ring (or Ghostly Hood + Guard Glove for Grand Impulse).', 'Heavy Guard (locked), Poison, Defaith, Slow.'] },
              { heading: 'Airborne stagger · Equilibrium+', steps: ['Chaos’s Revenge + Noblesse Veronique; Sparrow Comb (or Silk Scarf) + Thorn of Speed.', 'Attack (locked), Thundara, Aerora, Imperil. Switch after one or two casts to stay airborne without finales.'] },
              { heading: 'Stagger 3 burst · Miqo’te Dress', steps: ['Demon Knife (or Gagnrad) + Juno Sospita; Fighter’s Emblem + Enlister’s Gloves (or Thorn of Protection).', 'Mediguard+ and Magic Slash (locked), Fira, Deprotect. Switch here to cast Fira while the other caster recharges. After Stagger 3, apply Deprotect and use Magic Slash in Overclock alongside Poison.'] },
            ],
          },
        ],
        checkIds: ['ach-lr-32', 'ach-lr-33', 'uq-ereshkigal'],
        linkedEnemyId: 'enemy-ereshkigal',
      },
      {
        timeWindow: '22:00–06:00',
        region: 'Global',
        id: 'day13-04',
        title: 'Final World Cleanup Before 06:00 Point of No Return',
        safeTitle: 'Final World Cleanup Before 06:00 Point of No Return',
        kind: 'cutoff',
        details:
          'Turn in Skeletons in the Closet (sq-66) if you cleared Skeleton Ω on Floor 20, buy any missing Normal Mode garbs (30+ Garbs for Expert Stylist) and Head Accessories (30+ unique for NG+ Expert Craftsman), synthesize final abilities, and top off recovery items before 06:00.',
        checkIds: ['sq-66', 'ach-lr-30'],
        missable: true,
      },
    ],
  },

  // =========================================================================
  // DAY 14 — FINAL DAY: SANCTUARY, FOUR TRIALS & FINAL BOSS
  // =========================================================================
  {
    day: 14,
    dayCode: 'Day 14',
    safeTitle: 'Final Day: Sanctuary, Four Trials & Final Boss',
    realTitle: 'Day 14 Final Day: Luxerion Cathedral, God’s Sanctum & Bhunivelze',
    regions: 'The Ark → Final Day Sanctuary',
    summary:
      'The clock stops and Escape has no time penalty. Shop in Cathedral Plaza, loot the Temple of Light, and complete the Four Trials for Ultima Weapon and Ultima Shield. Defeat the three Final Day Last Ones for NG+ Last One Standing before crossing the Door of Creation.',
    cutoffWarning: 'FINAL CUTOFF: Stepping through the Door of Creation locks the Temple treasures, the Four Trials (Crimson Rebirth), and the 3 Final Day Last Ones!',
    blocks: [
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-01',
        title: 'Final Ark Cube, Mog’s EP Shop & Cathedral Plaza',
        safeTitle: 'Final Ark Cube, Mog’s EP Shop & Cathedral Plaza',
        kind: 'prep',
        details:
          'Open the Final Day Ark cube for 5 Silver Malistones. Mog replaces Hope as the Ark’s EP vendor. Beam down to Luxerion’s Cathedral Plaza for all five Gil shops before fighting the four Cathedral Sentries. Mog reappears by the Door of Creation for synthesis and basic recovery items; he does not carry the Plaza’s Outfitter or Forge stock.',
        routeGuides: [
          {
            title: 'Cathedral Plaza — All 5 Final Day Shops (Before the 4 Sentries)',
            badge: 'Final Day',
            summary:
              'These 5 vendors are in Luxerion — Cathedral Plaza immediately after beaming down from the Ark and permanently lock once you defeat the 4 Sentries and enter the Cathedral!',
            sections: [
              {
                heading: 'Plod’s Potent Potions, Fine Outfitters & The Forge and Smelt',
                steps: [
                  'Fine Outfitters: Champagne Gold (100,000 Gil), Nightmare (200,000 Gil), Hard-only Lilitu (200,000 Gil), plus catch-up Innocence, Candy Raver, Sand Fox, and Urban Outlaw (5,000 Gil each).',
                  'The Forge and Smelt: Masamune (450,000 Gil, +1,700 STR) & Asteria’s Staff (450,000 Gil, +1,700 MAG), Stigma/Morgenstern/Hades’ Pride (360k), and shields Guard of Avalon, Megalesia & Blasphemy (165k). Hard Mode adds Ultimate-tier Heaven’s Cloud, Philosopher’s Rod, Immortal Order, Szczerbiec & Izanami.',
                  'Plod’s Potent Potions (General Store): Hi-Potion, X-Potion (640), Phoenix Down (1,280), Warrior’s Potion & Holy Water (840).',
                  'Sorcery Shop: Synthesize last-minute ability upgrades before entering the Cathedral.',
                  'A to Zed Resources (Adventuring Essentials — climb the ladder past the General Store): Buy Set, Arcangeli, Chimera, Neela, Wendigo, and Sugriva Notes (plus NG+ Forge materials).',
                ],
              },
              {
                heading: 'Leave the Plaza once you are stocked',
                steps: [
                  'Defeat the four Cathedral Sentries at the gate. Staggering one confuses it into shooting its allies. Continue through the Hall of Devotion to the Temple of Light.',
                ],
              },
            ],
          },
        ],
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-02',
        title: 'Temple of Light Loot & Fang’s Last One Prep',
        safeTitle: 'Temple of Light Loot & Last One Prep',
        kind: 'side',
        details:
          'Pick up Warrior’s Plume, Holy Revelations, and Samurai’s Comb on the way to the scripted Chimera. With Fang in the party afterward, farm Arcangeli and the shared Sugriva pool down to Rare. Neither Ω can appear with Fang present, and there are no random Chimeras to farm here. Finish the hunts after the Four Trials.',
        routeGuides: [
          {
            title: 'Temple of Light — three spheres, Chimera, and Fang’s departure',
            sections: [
              {
                heading: '3 Temple of Light Spheres (Ordered Path)',
                ordered: true,
                steps: [
                  'At the first junction, take the north branch to Warrior’s Plume (+15% physical and magic resistance). Return to the junction.',
                  'Follow the south passage to its end for Holy Revelations, passing the east turn. Backtrack to that turn and go east.',
                  'Follow the winding passage to the next east turn. Continue south past it for Samurai’s Comb (+10% STR and MAG), then double back and go east to the story marker.',
                ],
              },
              {
                heading: 'Scripted encounters and the Rare grind',
                ordered: true,
                steps: [
                  'At the east marker, help Fang fight the first scripted Chimera (900,000 HP on Normal Day 14). Use Imperil and Ice or physical attacks to stagger while it attacks. Do not cast Lightning or Wind against an intact head of that element; it absorbs them. Guard Storm of Steel and Helldriver.',
                  'Fang stays after the fight. Before examining the far door, use her help to bring Arcangeli (30 kills) and Neela/Wendigo/Sugriva (30 combined kills) down to Rare in the Bestiary. This is optional prep; both Last Ones are blocked while she is with you.',
                  'Examine the door when ready and defeat the two Set. Fang leaves after the event. Descend the stairs into God’s Sanctum and speak with Mog by the Door of Creation for synthesis and recovery items. Do not go through the door yet.',
                ],
              },
            ],
          },
        ],
        missable: true,
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-03',
        title: 'The Four Trials of God’s Sanctum & Final Day Last Ones',
        safeTitle: 'The Four Trials of the Sanctuary & Final Day Last Ones',
        kind: 'main',
        details:
          'Clear the four altar corridors, take their spell spheres, then claim Ultima Weapon and Ultima Shield at the central pedestal for Crimson Rebirth. Before crossing the Door of Creation, finish the three Last One hunts. The scripted Temple of Light and Salvation fights are the first two Chimeras; farm random Chimeras after all four trials are clear.',
        tactics: [
          'Only one trial can be active at a time. Take the exit past each reward sphere back to the Sanctum. Mog can synthesize abilities and restock recovery items, and Set never goes extinct if you need to refill EP.',
          'An extinct species can leave its fixed room empty. An Ω will not replace a fixed trial wave; look for it as a roaming encounter instead.',
        ],
        routeGuides: [
          {
            title: 'God’s Sanctum — All 4 Altars, Scripted Waves & Spell Rewards',
            badge: '4 Altars',
            summary:
              'Enter each marked door from the Sanctum. Fight the fixed encounters at three successive doors, open the fourth room’s sphere, then take the door behind it to return to the hub. The altars can be cleared in any order.',
            sections: [
              {
                heading: '1. NW Door — Altar of Salvation (Hanging Edge · Flare Lv.1)',
                ordered: true,
                steps: [
                  'Wave 1: 2× Meonekton (weak to all elements; stagger during Eerie Shockwave).',
                  'Wave 2: 8× Gremlin (AoE/Elementa clears rapidly).',
                  'Wave 3: 1× Chimera (900k HP D14; absorbs Lightning/Wind — Imperil + Curse + Blizzaga, guard Storm of Steel & Helldriver) → Flare Lv.1.',
                ],
              },
              {
                heading: '2. NE Door — Altar of Judgment (Oerba · Chill Lv.1)',
                ordered: true,
                steps: [
                  'Wave 1: 2× Arcangeli (100k HP D14 each — hardest Trial wave! Equip Preta Hood + Runic Ring on Quiet Guardian, strip Faith via Brave Thief or Defaith, and guard Wings of Judgment + Elementa spam once one falls).',
                  'Wave 2: 5× Goblin. Use area attacks to control the group, or focus one down at a time.',
                  'Wave 3: 1× Zomok (Lightning stagger while attacking; cut tail after Tail Swipe) → Chill Lv.1.',
                ],
              },
              {
                heading: '3. SW Door — Altar of Atonement (Eden · Surge Lv.1)',
                ordered: true,
                steps: [
                  'Wave 1: 1× Sugriva + 3× Wendigo + 3× Neela (focus Sugriva first; Fire hits Wendigo, Ice hits Neela; Aeroga interrupts the pack).',
                  'Wave 2: 2× Ectopudding (bring Ice + Preta Hood against Fira spam).',
                  'Wave 3: 1× Earth Eater. Guard the bite and counter with physical attacks; use Imperil and Beat Down / Jump after the first stagger. Loot Surge Lv.1 beyond the door.',
                ],
              },
              {
                heading: '4. SE Door — Altar of Birth (Valhalla · Tornado Lv.1)',
                ordered: true,
                steps: [
                  'Wave 1: 2× Set (180k HP D14 each; strip Bravery with Brave Thief/Debrave, stagger with physical during attacks).',
                  'Wave 2: 10× Niblet. Use Fire or a wide spell such as Elementa, especially during Glutton.',
                  'Wave 3: 1× Cyclops. Perfect Guard club swings and burst during Rage, when all affinities turn weak. Pick up Tornado Lv.1.',
                ],
              },
            ],
          },
          {
            title: 'After the Trials — Ultima gear and the three Last Ones',
            summary: 'The HP below is Normal difficulty. Day 14 is ×5.0 with the Extra Day; when Day 13 is the Final Day, use ×3.0. The unscaled base is not a live Final Day value.',
            sections: [{
              ordered: true,
              steps: [
                'After the fourth altar, drop into the central room with the statues and climb the steps to the pedestal. Interact there to turn Crimson Blitz and Night Lotus into Ultima Weapon and Ultima Shield.',
                'Arcangeli (30 kills): After Fang leaves and Judgment is complete, return to Judgment’s first encounter room. Hunt the Ω and claim Forsaken Tie. Regular / Ω HP: Day 14 100,000 / 225,000; Day 13 60,000 / 135,000; base 20,000 / 45,000.',
                'Sugriva (30 shared kills with Neela and Wendigo): After Fang leaves and Atonement is complete, return to Atonement’s first encounter room. Hunt the Ω and claim Coldflame Droplet. Regular / Ω HP: Day 14 175,000 / 525,000; Day 13 105,000 / 315,000; base 35,000 / 105,000.',
                'Chimera (15 kills): After all four trials, return to the last large room of Salvation for roaming Chimeras. Kill them until Chimera Ω appears and take Thunderstorm Droplet. Regular / Ω HP: Day 14 900,000 / 4,500,000; Day 13 540,000 / 2,700,000; base 180,000 / 900,000.',
                'Revisit Mog, restore EP and items as needed, and save outside the Door of Creation. Check your three red drops before leaving.',
              ],
            }],
          },
        ],
        checkIds: ['ach-lr-14', 'lo-29', 'lo-30', 'lo-31'],
        missable: true,
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-04',
        title: 'Door of Creation & Final Boss: Bhunivelze (4 Forms / NG+ Bhunivelze+)',
        safeTitle: 'Door of Creation Cutoff & Final Boss Showdown',
        kind: 'boss',
        details:
          'Save outside the Door of Creation (Crystal of Atonement stands nearby if you ever want to jump straight to NG+), then step through to face Bhunivelze (Normal HP: 600k / 700k / 900k / 1.05M across 4 forms). On Clear-Save NG+ (any difficulty — Easy, Normal, or Hard), unlocking the Extra Day so the Final Day occurs on Day 14 automatically upgrades the encounter to 2-phase Bhunivelze+ (4.0M + 5.0M Normal / 14M + 17.5M Hard) regardless of whether you enter the Ultimate Lair; reaching the Final Day on Day 13 keeps standard 4-form Bhunivelze. Victory unlocks A Legend from Times Past, the secret epilogue (with Day 13 cleared), and Clear-Save NG+ / Hard Mode / Forge Upgrading!',
        tactics: [
          'Form 1: Begins with Doom — stagger rapidly with physical + magic right after his attacks, apply Deprotect/Imperil, and burst.',
          'Form 2: Destroy the three Monad mines before Wings of Destruction detonates them. The Spirit absorbs its own element; use the opposite one. During Genethliac Hymn, switch from Jump to airborne spells and stagger him to force Falling Star instead of Dancing Mad.',
          'Form 3: Guard long scythe strings and keep HP topped for Hypernova (locks menu briefly); exploit Dazed stagger with Heavy Slash/Overclock.',
          'Form 4 and NG+ Phase 2: Guard when he covers his eyes for Divine Efflux (up to three beams). Block the initial beams of Damnatio Memoriae or the launch leaves you open to the homing Ruin volley. Use Heartless Angel’s roughly 15-second cast to Overclock and push for the 2,000-point stagger, then guard when the camera zooms in on Lightning. Debuff and burst only once he staggers.',
        ],
        bossQuickCard: {
          weakness: 'F1–3: Deprotect & Imperil · F4: 500% vulnerability once Staggered',
          resistances: 'F2: Spirit wheel absorbs active element · F4: 99% damage reduction until Staggered',
          reward: 'Double Deity (5% base; also 5% base on NG+ Bhunivelze+ — boostable w/ Beggar’s Beads!) + Clear Save NG+',
          stagger: 'F2: Kill Monads + stagger during Genethliac Hymn · F4: 2,000-pt Stagger during Heartless Angel',
          warning: 'F1 Doom · F2 Dancing Mad (stagger → Falling Star) · F3 Hypernova (locks menu) · F4 Heartless Angel (1 HP) & Elementaga',
        },
        routeGuides: [
          {
            title: '3-Schema boss loadout — Bhunivelze (4 forms)',
            summary: 'Refill EP by fighting Set or bring Ether. Beggar’s Beads improve the rare Double Deity roll. Use Beat Down → Jump against grounded forms, then Light Slash into alternating -ra spells during Genethliac Hymn and Form 4. If you skipped the Extra Day and lack Equilibrium+, use the original Equilibrium.',
            sections: [
              { heading: 'Guard / debuff & stagger · Splendid Admiral', steps: ['Chaos’s Revenge + Ultima Shield; Falcon Charm (or Silk Scarf) + Dawn Gauntlets (or Beggar’s Beads for Double Deity).', 'Guard (locked), Blizzara (or Thundara), Deprotect, Imperil.'] },
              { heading: 'Jump stagger / burst · Dragoon', steps: ['Demon Claw spear (88k Ruffian) + Noblesse Veronique; Locket Pendant (or Warrior Hunter’s Mask — avoid -66% HP if still learning blocks) + Enlister’s Gloves.', 'Lancet (locked), Aerora, Beat Down (triggers Jump on ground!), Deshell.'] },
              { heading: 'Finisher & airborne stagger · Equilibrium+', steps: ['Ultima Weapon + Il Nome Della Rosa; Samurai’s Comb + Firewyrm Bracelet.', 'Attack (locked), Light Slash, Heavy Slash, Fira. Launch yourself with Light Slash, then switch between casters before their finales to stay above ground.'] },
            ],
          },
          {
            title: '3-Schema boss loadout — Bhunivelze+ (2 phases)',
            summary: 'Phase 1 (4.0M Normal / 14M Hard) freely switches between Form: Hymn (45k-HP Monads + 750-SP Genethliac Hymn stagger) and Form: Blade (Holy Blade adds Vigilance → Faith → Bravery, plus Hypernova). Phase 2 (5.0M Normal / 17.5M Hard) casts Doom (300s initial, 150s recasts — staggering clears Doom and opens 124.5s Unprotected/Unshelled/Infected!).',
            sections: [
              { heading: 'Magic tank & debuff · Quiet Guardian', steps: ['Femme Fatale + Ultima Shield; Preta Hood + Runic Ring (100% ordinary magic resistance).', 'Heavy Guard (locked), Imperil, Deprotect, Deshell. Guard the physical parts of mixed attacks even when the spells do no damage.'] },
              { heading: 'Airborne stagger · Equilibrium+', steps: ['Chaos’s Revenge + Noblesse Veronique; Falcon Charm (or Silk Scarf) + Dawn Gauntlets.', 'Attack (locked), Aerora, Thundara, Light Slash. Save EP for the Phase 2 Heartless Angel window.'] },
              { heading: 'Burst & Monad cleanup · Soldier of Peace', steps: ['Ultima Weapon + Il Nome Della Rosa; Samurai’s Comb + Enlister’s Gloves (or Beggar’s Beads for loot).', 'Shadowbind (locked), Heavy Slash (Artemis’s Arrows), Blitz, Fira. Use Blitz to clear the 45,000-HP Monads; reserve Artemis’s Arrows for the stagger window.'] },
            ],
          },
        ],
        checkIds: ['ach-lr-07'],
        linkedEnemyId: 'enemy-bhunivelze',
      },
      {
        timeWindow: 'Post-Clear',
        region: 'The Ark',
        id: 'day14-05',
        title: 'NG+ Clear-Save Victory Lap (6 Forge/Craftsman Achievements & Last One Standing)',
        safeTitle: 'NG+ Clear-Save Victory Lap (6 Forge/Craftsman Achievements & Last One Standing)',
        kind: 'prep',
        details:
          'Load your Game Clear save into NG+ (Easy is fastest for cleanup; Hard Mode unlocks 13 exclusive shop garbs incl. Astral Lord & Lilitu, tracked in the NG+ & Trophies tab alongside Platinum/all-achievement reward Pallas Athena!). Visit Dead Dunes Oasis Lighthouse to immediately turn in Last One Standing (sq-59 → Bladed Lance), perform 30 weapon & 30 shield Forge upgrades (4 Swordsmith/Shieldsmith achievements), and re-collect 30 duplicate Head Accessories for Novice & Expert Craftsman to complete all 43 PS3 Trophies / 42 Steam-Xbox Achievements!',
        checkIds: [
          'sq-59',
          'ach-lr-20',
          'ach-lr-21',
          'ach-lr-23',
          'ach-lr-26',
          'ach-lr-27',
          'ach-lr-29',
          'ach-lr-01',
        ],
        isNgPlus: true,
        linkedQuestId: 'sq-59',
      },
    ],
  },
];
