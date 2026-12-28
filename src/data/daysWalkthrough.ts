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
          'Collect every Ark treasure cube (Mist Wizard garb, Devil’s Daughter weapon, Prytwen shield, Blizzard Lv.1, Light Guard Lv.1, Escape EP ability). On PC (or console with DLC/save bonuses), claim enabled Schemata from the Rewards Barter Shop once the Schemata tutorial finishes. On NG+, grab Proof of Overcoming Limits here.',
        tactics: [
          'Customize one Schema and recolor any Garb right away to knock out Novice Stylist and Novice Artist effortlessly.',
          'Save early Gil for Passion Rouge (Dead Dunes Station) or early Luxerion garbs on Day 1–2.',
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
          'Approach Thornton inside North Station right after turning in Whither Faith, locate Holmes by the NW hotel gate in the plaza, and walk him back to Thornton before 06:00. Also check Luxerion’s Canvas of Prayers board (accept Revenge Is Sweet, Gift of Gratitude, Inventive Seamstress).',
        checkIds: ['sq-02', 'cop-01', 'cop-02', 'cop-03'],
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
          'Grab the Green Carbuncle Doll atop Old Town boxes (NEVER give Dolce the Red Doll!) for The Things She’s Lost (sq-03). Speak with Baird in the Arcade for Soul Seeds (sq-08), buy Starlit Spice in the Warren for Stuck in a Gem (sq-17), and accept Born from Chaos (sq-07; save the Zomok fight for later). Optional: take a quick monorail trip to Dead Dunes Station for Passion Rouge garb (Deprotect/Deshell Lv.2) and early Cactuar Gil.',
        tactics: [
          'Collect Soul Seeds whenever you spot a Chaos Infusion — they count toward the 50/100 milestones and fund early Gil.',
          'Hold Niblet Hairballs and Tattered Leather for Luxerion Canvas quests.',
        ],
        checkIds: ['sq-03', 'sq-08', 'sq-17'],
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
          'Visit Canopus Farms, defeat the weakened Chocobo Eater in the City of Ruins (MQ 3-1), and feed the Angel of Valhalla to unlock Riding (Saving an Angel, sq-44). Immediately start A Father’s Request (sq-37) and plant Gysahl Greens (6h grow time), clear The Right Stuff (sq-50), Fuzzy Search (sq-40, 06:00–18:00), Chocobo Cheer (sq-42), and Round ’Em Up (sq-41, 3h after Fuzzy Search).',
        tactics: [
          'Harvest Dayring Blossoms and Chocoborels while running daytime errands for Wildlands Canvas quests.',
          'Use Chronostasis when chasing sheep or running between Canopus, Jagd, and Aryas to keep plenty of daylight.',
        ],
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
          'Return to Luxerion between 16:00 and 21:00 to buy Luka’s first bottle (10 Gil) for The Angel’s Tears (sq-11 — Visit 1 of 4). Read the 3 daytime wall cipher numbers for MQ 1-3 (North Station, Commercial District, South Station) and grab Talbot’s rooftop ball for Treasured Ball (sq-10, 10:00–20:00) once MQ 1-4 opens.',
        checkIds: ['sq-10'],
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
          'Enter The Warren at 00:00 to read the 4th cipher digit, input the full 4-digit code at the Forsaken Graveyard phone box, and push through the Graveyard to the northwest ritual site to complete MQ 1-4 and obtain the Crest of Etro.',
        tactics: [
          'Pick up the Graveyard treasure spheres while avoiding or staggering Dreadnoughts with Ice spells.',
        ],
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
      'Claim Arise in the Ark, knock out Wildlands village quests and Moogle Village (for +1 Recovery Item Slot and Moogle Fragment), then defeat the Luxerion main boss after midnight well before Day 7/8 scaling.',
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
        checkIds: ['sq-39', 'sq-49', 'sq-58', 'sq-48'],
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
          'Return to Luxerion’s Warren after midnight with the Crest of Etro, chase the Shadow Hunter across the rooftops, and defeat Noel Kreiss (320,000 HP Normal on Days 1–6). Grants +1 Max EP, Shadow Hunter weapon on the ground, and The Hope of a Promise.',
        tactics: [
          'Weak to Lightning (150%); resists Wind (50%). Bring Thunder/Thundara + Deprotect/Imperil.',
          'Perfect Guard his combos and especially Meteor Javelin (below 50% HP after Blessing of Shadows) — getting launched locks out guarding.',
          'Stagger via Perfect Guards or counter-hits right after his attacks, then unleash physical Overclock burst.',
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
          'Grab White Mage & Black Mage in the Ark. Answer the SE North Station ringing phone to start The Girl Who Cried Wolf (sq-16; 24h fail timer!). Clear Suspicious Spheres (sq-06, 08:00–17:00), Like Clockwork (sq-04, 08:00–18:00), Faster Than Lightning (sq-09, 10:00–15:00 — save before racing!), Buried Passion Visit 1/3 (sq-15, 10:00–19:00), and Dying Wish (sq-05, Emporium 11:00–17:00). Start The Avid Reader (sq-13 — talk to Ranulph, then Mitka in the Commercial District 05:00–01:00) & Voices from the Grave (sq-20), and complete The Angel’s Tears Visit 2/4 (sq-11, 16:00–21:00, 50 Gil).',
        checkIds: ['sq-16', 'sq-06', 'sq-04', 'sq-09', 'sq-05'],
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
          'Arrive in Yusnaan and talk to Diviner I in Fountain Square to start Free Will (sq-28 — mark your calendar to return tomorrow between 06:00–17:59!). Buy the Sneaking-In Ticket (2,000 Gil) and enter the Industrial Area tour gate strictly at 18:00. Clear the Cyclops, grab the Jade Hair Comb & Bronze Pocket Watch (cop-17), and sneak into Augur’s Quarter.',
        checkIds: ['cop-17'],
        missable: true,
        linkedQuestId: 'sq-28',
      },
      {
        timeWindow: '19:00–00:30',
        region: 'Yusnaan',
        id: 'day04-03',
        title: 'MQ 2-2: Fireworks Missables (00:30 Cutoff) & Fighting Actress',
        safeTitle: 'MQ 2-2: Fireworks Missables (00:30 Cutoff) & Fighting Actress',
        kind: 'cutoff',
        details:
          'During MQ 2-2 ONLY: immediately clear Fireworks in a Bottle (sq-21, 19:00–23:00 — fails at 00:00!) and Fireworks for a Steal (sq-25) for 11 total Fireworks. Turn in 10+ Fireworks to the Director BEFORE 00:30! Also win The Fighting Actress (sq-22, Slaughterhouse 19:00–03:00) for the Midnight Mauve garb and check the Chocobo Girl poster (cop-18).',
        tactics: [
          'Use Chronostasis heavily between 19:00 and 00:30 so you never miss the 23:00 bottle or 00:30 fireworks cutoffs.',
          'At 00:00, Teleport to Luxerion Warren to finish the final phone call for The Girl Who Cried Wolf (sq-16), then Teleport right back to Yusnaan before 03:00!',
        ],
        checkIds: ['sq-21', 'sq-25', 'sq-22', 'cop-18'],
        missable: true,
        linkedQuestId: 'sq-21',
      },
      {
        timeWindow: '02:00–06:00',
        region: 'Yusnaan',
        id: 'day04-04',
        title: 'MQ 2-3: A Solitary Patron (Snow Villiers)',
        safeTitle: 'MQ 2-3: A Solitary Patron (Yusnaan Patron Boss)',
        kind: 'boss',
        details:
          'Speak to the Director wearing Midnight Mauve before 03:00 to trigger the Song of the Savior show, infiltrate Patron’s Palace, and defeat Snow Villiers (400,000 HP Normal on Days 1–5; scales to Snow+ 700,000 HP on Day 6 and Snow++ 1,000,000 HP on Day 10!). Grants +1 Max EP, Ghostly Hood, and Hope at the Edge of Despair.',
        tactics: [
          'Weak to Fire (150%); resists Ice (10%). Equip Fira / Flamestrike and Black Mage or Midnight Mauve.',
          'READ HIS STANCES: Chaos Charge = attack aggressively for double stagger; Recast = counters magic (use PHYSICAL only); Riposte = counters physical (use MAGIC only).',
          'Grab palace Statue Fragments (cop-20) along the halls on your way out or on Day 5.',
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
          'Enter the Temple Ruins near Giant’s Hand with Fang and navigate down to the Sacred Gate. Remember that Temple Ruins timed doors swap every in-game hour (Red doors open on ODD hours, Blue doors open on EVEN hours).',
        tactics: [
          'Slash Skeletons on the field to start stockpiling Yellowed Skulls (28 needed for Pride and Greed I–III) and collect 25 Dead Man’s Teeth.',
        ],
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
      'Beat the Dead Dunes Temple Ruins boss today before Day 7/8 scaling turns it into Parandus (480,000 HP) and before Fang departs. Then return to the Wildlands to unlock Chocobo Glide and start Main Quest 5.',
    cutoffWarning: 'BOSS SCALING & PARTY CUTOFF: Clear MQ 4-5 by Day 6 (before Parandus replaces Grendel on Day 7/8). Fang leaves permanently once you finish 4-5 — decide now whether to hunt Skeleton Ω with her help!',
    blocks: [
      {
        timeWindow: '06:00–14:00',
        region: 'Dead Dunes',
        id: 'day06-01',
        title: 'MQ 4-4 Murals of the Gods, Bhakti & Pre-Gate Prep',
        safeTitle: 'MQ 4-4 Murals of the Gods, Bhakti & Pre-Gate Prep',
        kind: 'main',
        details:
          'Grab Bronze Malistone ×5 in the Ark and check Day 6 shop upgrades (Hi-Potions, Sorcery Level Boost, Rare Merchant Vigilance garb). Collect the 3 Desert Shrine Tablets (using Pilgrim’s Cruxes), view all 3 Murals in the Temple Ruins to assemble the Saint’s Crux (MQ 4-4), and immediately finish The Life of a Machine (sq-60; 3× Bhakti’s Oil). Accept What Rough Beast Slouches (sq-65) and Last One Standing (sq-59).',
        tactics: [
          'If doing Skeletons in the Closet (sq-66) with Fang before opening the Sacred Gate, make sure you ALREADY hold 25 Dead Man’s Teeth and 28 Yellowed Skulls (otherwise leave Skeleton Ω for Ultimate Lair Floor 20!).',
        ],
        checkIds: ['sq-60', 'sq-66'],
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
          'Open the Sacred Gate with the Saint’s Crux and defeat Grendel (380,000 HP Normal on Days 1–6; scales to Parandus 480,000 HP on Day 7/8+). Grants +1 Recovery Item Slot, Preta Hood, and The Mystery of the Holy Clavis.',
        tactics: [
          'Weak to Wind (150%); resists Lightning (50%). Bring Aero / Aerora / Galestrike.',
          'Break Protective Circle by attacking aggressively during Séance, then stagger again once barriers shatter.',
          'Perfect Guard Breath of Rancor and Shadow Clan so Pain/Fog does not lock out your Schemata.',
        ],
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
          'Feed the Angel of Valhalla to 250 points to unlock full Glide (Stage 2/3; maxing him unlocks The Chocobo’s Savior). Glide into NW Eremite Plains to reach Sazh’s Crash Site (MQ 5-1), follow the chick outside for Fragment of Mischief (MQ 5-2), and turn in the Moogle Fragment + Soul Seeds to any Seedhunter for Fragment of Radiance (MQ 5-4). Plant Tantal Greens (12h) for The Old Man and the Field (sq-46), and clear The Secret Lives of Sheep (sq-51, 18:00–05:59) and Matchmaker (sq-57).',
        checkIds: ['sq-46', 'sq-51', 'sq-57', 'ach-lr-12'],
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
          'Grab Amazon Warrior in the Ark. Glide from Jagd Village across Rocky Crag to Poltae, speak with the Waiting Man (Killing Time, sq-56) and Professor Lathom (The Grail of Valhalla, sq-54), then enter the Temple of the Goddess (HP drains continuously inside; Chronostasis freezes disappearing platforms!). Defeat Caius Ballad (fixed 230,000 HP — never day-scales). Grants +1 Recovery Slot (+1 Max EP on NG+), Chaos’s Revenge weapon, and An Appetite for Chaos.',
        tactics: [
          'Commando Mode: Perfect Guard Megaflare opener and build stagger with PHYSICAL attacks.',
          'Ravager Mode: Build stagger with ELEMENTAL MAGIC. Watch for "Readying..." → "Gathering energy..." → "Ready!" before 3–4 top-tier spells.',
          'Ailments rarely stick through Veil; burst him during Overclock immediately after each stagger before he heals at 33% HP.',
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
          'Finish The Grail of Valhalla (sq-54, Sacred Knight garb) and Mercy of a Goddess (sq-53 — use Chronostasis + Chocobo Glide to deliver Cardesia’s Cure from Jagd to Poltae inside 45 in-game minutes). Clear To Live in Chaos (sq-55, Chaos Chocobo Eater → Gagnrad weapon), Land of Our Forebears (sq-47, 09:00–22:00), Omega Point (sq-45), and pick up Beloved’s Gift past Aryas Village to complete Key to Her Heart (cop-75 / MQ 5-3, Fragment of Smiles).',
        checkIds: ['sq-54', 'sq-53', 'sq-55', 'sq-47', 'sq-45', 'cop-75'],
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
          'Claim Heartstealer in the Ark and buy Carnaval Crusher (NulAll Guard Lv.3) at the Rare Forge. Accept Roadworks I, II, and III (cop-81..83) at Chocolina, collect the route keys/seals across Aryas Hill, Oasis Lighthouse, Yusnaan Underground, and Grave of the Colossi, and unlock all 3 Major Routes for the Ul’dahn, Gridanian, and Lominsan FFXIV Weapon/Shield sets plus Globetrotter.',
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
        checkIds: ['sq-27', 'sq-33', 'sq-34', 'sq-31', 'sq-26', 'cop-74', 'ach-lr-15'],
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
          'Claim Decoy in the Ark and browse Day 10 Forges for top Normal Mode weapons and shields (e.g., Bone/Heavy/Katana/Staff upgrades and high-guard shields). Return to Sazh’s Crash Site with all 5 Soul Fragments to finish Main Quest 5-1 (+1 Max EP, +1 Recovery Item Slot, and A Father, a Son, and a Chocobo). All 5 Main Quests are now safely completed!',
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
          'Grab Martial Monk in the Ark and buy X-Potions (new Day 11 General Store stock). Between 10:00 and 19:00, talk to Armand, climb the Warehouse District crates for the Quill Pen, and finish Buried Passion (sq-15 — unlocks To Save the Sinless tomorrow!). Between 16:00 and 21:00, pay Luka 1,200 Gil for Visit 4/4 to finish The Angel’s Tears (sq-11) and receive a full refund + 2,400 Gil.',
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
          'MUST chain 4 consecutive Staggers (~3 minutes per stagger limit) or it casts Fed Up and flees at full HP.',
          'Bring a magic stagger Schema (Aero+/Thundara+/Ruin + White Strap vs Fogga), a debuffer (Debrave/Defaith/Deprotect/Imperil — needs 2 casts), and a physical burst Schema (Soldier of Peace Artemis’s Arrows or Heavy Slash + Bravery/En-element).',
          'Guard both hits of Megaton Break (physical impact + magical Quake). In Staggers 2–3, PERFECT GUARD Hellflare right as the breath fires (normal guard/resistances fail!).',
          'At Stagger 4 (500% vulnerability), apply Deprotect + Imperil, pop Bravery + Overclock, and melt its entire HP bar.',
        ],
        checkIds: ['sq-65', 'ach-lr-34', 'ach-lr-38'],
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
          'Defeat Ereshkigal on Floor 33 (6.0M HP Easy / 7.5M HP Normal / 26.25M HP Hard). Awards the Ultimatus garb (Ultima Lv.★), Diamond Matinee Necklace (HP +10,000), +10 Max ATB, and both Monster Bane & Holy Garb of Destruction!',
        tactics: [
          'Starts with 2 barriers (Walled Heart + Spirit Barrier); debuffs need 2 casts until Stagger 3.',
          'Stagger 1 applies Foggy (disables its magic — it spams floor-wide Grand Impulse; stay airborne with spells/Light Slash to dodge while building massive stagger).',
          'Stagger 2 removes Fog (Unshelled); Stagger 3 breaks all barriers (Unprotected, 60s) — immediately apply POISON (~0.5% max HP/sec!), Deprotect, and Imperil, then burst in Overclock.',
          'ALWAYS keep Defaith active when Meteor countdown ("Meteor unleashed" → "Invoking Meteor...") or post-50% Awakening Super Nova fires — both ignore normal resistances!',
        ],
        checkIds: ['ach-lr-32', 'ach-lr-33'],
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
        checkIds: ['ach-lr-30'],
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
      'The clock is permanently stopped (0 Escape penalty). Buy Final Day garbs, extinguish the 3 Final Day exclusive Last Ones for NG+ Last One Standing, complete all Four Trials for Ultima Weapon & Ultima Shield, and cross the Door of Creation for the finale.',
    cutoffWarning: 'FINAL CUTOFF: Stepping through the Door of Creation locks the Temple treasures, the Four Trials (Crimson Rebirth), and the 3 Final Day Last Ones!',
    blocks: [
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-01',
        title: 'Final Ark Cube, Mog’s Prep Room & Final Day Outfitter Stock',
        safeTitle: 'Final Ark Cube, Mog’s Prep Room & Final Day Outfitter Stock',
        kind: 'prep',
        details:
          'Open the Final Day Ark cube (Silver Malistone ×5) and speak with Mog. Browse the Final Day Outfitter stock before entering the halls: Champagne Gold (100,000 Gil), Nightmare (200,000 Gil), and Hard-only Lilitu (200,000 Gil), plus Innocence, Candy Raver, Sand Fox, and Urban Outlaw if missed earlier.',
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-02',
        title: 'Final Day Exclusive Last Ones (Arcangeli Ω, Chimera Ω, Sugriva Ω)',
        safeTitle: 'Final Day Exclusive Last Ones (Arcangeli Ω, Chimera Ω, Sugriva Ω)',
        kind: 'side',
        details:
          'Before crossing the Door of Creation, extinguish all three Final Day exclusive species so you can immediately complete Last One Standing (sq-59) on NG+: Arcangeli Ω (30 kills → Forsaken Tie), Sugriva Ω (30 shared kills across Neela/Wendigo/Sugriva → Coldflame Droplet), and Chimera Ω (15 kills inside the Four Trials chamber → Thunderstorm Droplet). Also loot Warrior’s Plume, Holy Revelations (Adornment), and Samurai’s Comb.',
        checkIds: ['lo-29', 'lo-30', 'lo-31'],
        missable: true,
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-03',
        title: 'The Four Trials of God’s Sanctum (Ultima Weapon & Ultima Shield)',
        safeTitle: 'The Four Trials of the Sanctuary (Ultima Weapon & Ultima Shield)',
        kind: 'main',
        details:
          'Clear all four elemental trial corridors (Chill, Flare, Surge, Tornado) inside the sanctuary chamber. Completing all four restores the Ultima Weapon and Ultima Shield and unlocks Crimson Rebirth (do not skip these — they dramatically simplify the final battle!).',
        tactics: [
          'Take advantage of the Four Trials room to reach 15 Chimera kills and spawn Chimera Ω while clearing the trials.',
        ],
        checkIds: ['ach-lr-14'],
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
          'Form 2: Destroy Monad mines before Wings of Destruction detonates them; stagger aggressively during Genethliac Hymn to downgrade Dancing Mad into weaker Falling Star.',
          'Form 3: Guard long scythe strings and keep HP topped for Hypernova (locks menu briefly); exploit Dazed stagger with Heavy Slash/Overclock.',
          'Form 4 (and NG+ Phase 2): Takes 1% damage until staggered (2,000 stagger pts)! Use Heartless Angel’s long idle cast as a massive Overclock stagger window (guard once camera zooms to Lightning), then unleash Deprotect + Deshell + Imperil into 500% vulnerability!',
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
          'Load your Game Clear save into NG+ (Easy is fastest for cleanup; Hard for exclusive garbs/Rank 4–5 drops). Visit Dead Dunes Oasis Lighthouse to immediately turn in Last One Standing (sq-59 → Bladed Lance), perform 30 weapon & 30 shield Forge upgrades (4 Swordsmith/Shieldsmith achievements), and re-collect 30 duplicate Head Accessories for Novice & Expert Craftsman to complete all 43 PS3 Trophies / 42 Steam-Xbox Achievements!',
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
