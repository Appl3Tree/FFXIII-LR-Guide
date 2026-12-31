// Check IDs are shared with the Gear checklist where the walkthrough obtains a catalog garb.
// Quest turn-ins that already prove collection keep their existing quest ID instead.
const CHECKS_BY_BLOCK: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  'day00-01': {
    'pick-prologue-potions': '6 free Potions — Black Market Dealer on the palace balcony',
  },
  'day00-02': {
    'garb-03': 'Mist Wizard — Ark cube',
    'wpn-devils-daughter': 'Devil’s Daughter — Ark cube',
    'shd-prytwen': 'Prytwen — Ark cube',
    'pick-ark-blizzard': 'Blizzard Lv.1 — Ark cube',
    'pick-ark-light-guard': 'Light Guard Lv.1 — Ark cube',
    'pick-ark-escape': 'Escape EP ability — Ark cube',
  },
  'day02-01': {
    'garb-04': 'Red Mage — Day 2 Ark cube',
    'wpn-liberator': 'Liberator — Day 2 Ark cube',
    'shd-juno-sospita': 'Juno Sospita — Day 2 Ark cube',
  },
  'day02-02': {
    'pick-canopus-feeds': 'Starter feeds — Sarala’s Gysahl Greens, innkeeper’s Fuzzy Sheep Milk, Hunter Chief’s Chocobull',
  },
  'day02-03': {
    'acc-guard-glove': 'Guard Glove sphere — Pilgrim’s Passage, in the alley east of South Station by Gem',
    'acc-runic-ring': 'Runic Ring sphere — Old Theater, on the ledge northeast of the hotel',
  },
  'day02-04': {
    'acc-zirconia-brooch': 'Zirconia Brooch sphere — Forsaken Graveyard',
    'acc-stormbane-choker': 'Stormbane Choker sphere — Forsaken Graveyard',
  },
  'day03-01': {
    'pick-ark-arise': 'Arise — Day 3 Ark cube',
  },
  'day03-02': {
    'pick-crimm-mushroom': 'Crimm Mushroom — Moogle Village',
    'pick-luminous-mushrooms': '4 Luminous Mushrooms — Jagd Woods at night',
  },
  'day03-03': {
    'pick-hunter-weapon': 'Pick up Shadow Hunter (or Endless Paradox from the scaled boss) after the battle',
  },
  'day04-01': {
    'garb-05': 'Black Mage — Day 4 Ark cube',
    'garb-06': 'White Mage — Day 4 Ark cube',
  },
  'day04-02': {
    'pick-industrial-id-card': 'ID Card — Warehouse District, past the two Skeletons',
    'acc-soldiers-tie': 'Soldier’s Tie sphere — Supply Line',
    'acc-fencers-earrings': 'Fencer’s Earrings sphere — Industrial Area (2 EP)',
    'pick-jade-comb': 'Jade Hair Comb — Industrial Area route (Revenge & Reconciliation)',
    'pick-bronze-watch': 'Bronze Pocket Watch — Industrial Area route (Revenge & Reconciliation)',
  },
  'day04-03': {
    'route-fireworks-delivered': 'Turn in at least 10 Fireworks to the Pyrotechnician Boss before 00:30',
    'pick-blitz-yusnaan': 'Blitz Lv.2 chest — wall south of Yusnaan Station',
    'pick-chocobo-password': 'Chocobo Girls poster — behind the Blitz Lv.2 chest',
    'pick-chocobo-phone': 'Chocobo Girl’s Phone No. — back-alley poster',
    'garb-72': 'Miqo’te Dress — collect the rewards from all four Chocobo Girls',
  },
  'day04-04': {
    'wpn-femme-fatale': 'Femme Fatale — stage reward at the 02:45–03:00 handoff (also sold at Ruffian)',
    'pick-statue-fragments': '2 Statue Fragments — behind the Hero’s Garden drop-in point',
    'pick-thorn-courage': 'Thorn of Courage — southwest corner of Hero’s Garden',
    'pick-palace-flamestrike': 'Flamestrike Lv.2 — after palace Switch Room #1, up the left ladder',
    'pick-palace-heavy-guard': 'Heavy Guard Lv.2 — after palace Switch Room #2, turn right',
    'acc-frostbane-choker': 'Frostbane Choker sphere — palace Switch Room #3',
    'pick-prophecy-aspiration': 'Prophecy of Aspiration — east of the Ice Door',
    'pick-serahs-pendant': 'Serah’s Pendant — unlock the ice-corridor cell and defeat its two guards',
    'acc-ghostly-hood': 'Ghostly Hood — red drop on the floor after the Yusnaan patron battle',
  },
  'day05-01': {
    'pick-ark-esunada': 'Esunada — Day 5 Ark cube',
    'route-free-will-check-in': 'Speak to Diviner II the day after Diviner I (06:00–17:59)',
    'shd-hesperides': 'Hesperides — Research Camp Forge early stock (36,000 Gil; other vendors may still stock it)',
    'shd-double-cross': 'Double Cross — Jagd Forge, Days 1–5 (500 Gil)',
    'shd-infidel': 'Infidel — Jagd Forge, Days 1–5 (2,600 Gil)',
    'shd-renegade': 'Renegade — Jagd Forge, Days 1–5 (36,000 Gil)',
  },
  'day05-03': {
    'acc-white-strap': 'White Strap sphere — Temple Ruins Chamber of Plenilune: Lower Level (east timed-door room north of Earth Eater)',
  },
  'day06-01': {
    'pick-ark-bronze-malistones': '5 Bronze Malistones — Day 6 Ark cube',
    'pick-tablet-colossi': 'Shrine Tablet — Grave of the Colossi',
    'pick-tablet-atomos': 'Shrine Tablet — Atomos’s Sands',
    'pick-tablet-floodlands': 'Shrine Tablet — Dry Floodlands',
    'acc-pretty-orb': 'Pretty Orb sphere — Atomos’s Sands shrine antechamber',
    'acc-pain-dampener': 'Pain Dampener sphere — Dry Floodlands shrine main chamber',
    'pick-cruxes-sacred-grove': 'Pilgrim’s Cruxes — side rooms off Sacred Grove',
    'acc-collector-catalog': 'Collector Catalog sphere — upper Golden Chamber entrance past the Walk of Peace Gurangatch',
  },
  'day06-02': {
    'acc-preta-hood': 'Preta Hood — claim after the Dead Dunes shrine battle',
  },
  'day06-03': {
    'pick-broken-gyroscope': 'Broken Gyroscope sphere — behind the Wrecked Airship',
    'pick-fragment-mischief': 'Fragment of Mischief sphere — follow the chocobo chick outside the airship',
    'pick-fragment-radiance': 'Fragment of Radiance — trade the Moogle Fragment to a Seedhunter',
  },
  'day07-01': {
    'garb-07': 'Amazon Warrior — Day 7 Ark cube',
    'acc-tri-point-coronet': 'Tri-Point Coronet sphere — Temple of the Goddess',
    'wpn-chaoss-revenge': 'Chaos’s Revenge — claim after the temple battle',
  },
  'day07-02': {
    'pick-beloveds-gift': 'Beloved’s Gift sphere — southwest end of the Wildlands road past Aryas Village',
  },
  'day08-01': {
    'pick-ark-army-of-one': 'Army of One — Day 8 Ark cube',
  },
  'day08-03': {
    'pick-proof-courage': 'Proof of Courage sphere — Cathedral Plaza at midnight',
  },
  'day09-01': {
    'garb-08': 'Heartstealer — Day 9 Ark cube',
    'pick-green-gate-key': 'Key to Green Gate — Aryas Hill',
    'pick-sand-gate-key': 'Key to Sand Gate — Oasis Lighthouse',
    'pick-merchant-oath': 'Oath of Merchant’s Guild — Yusnaan Underground Route',
    'pick-bandit-bloodseal': 'Bandit’s Bloodseal — Grave of the Colossi',
    'wpn-salvation': 'Salvation — Research Camp Forge, through Day 9 (72,000 Gil; other vendors may still stock it)',
    'wpn-wyvern-lance': 'Wyvern Lance — Ruffian Forge, through Day 9 (4,000 Gil)',
    'shd-pendragon': 'Pendragon — Ruffian or Luxerion Forge, through Day 9 (2,600 Gil), or Born from Chaos reward',
  },
  'day09-02': {
    'route-journal-choice': 'Choose a journal branch; read Ranulph’s Journal for To Save the Sinless and Dark Knight',
    'pick-gift-glasses': 'Gift Glasses — buy for 4,000 Gil in Reveler’s Quarter, 15:00–16:59',
  },
  'day09-03': {
    'pick-lapis-lazuli': 'Lapis Lazuli — Yusnaan, 19:00–04:00',
  },
  'day10-01': {
    'pick-ark-decoy': 'Decoy — Day 10 Ark cube',
    'wpn-demon-claw': 'Demon Claw spear — Ruffian Forge, Day 10+ (88,000 Gil)',
  },
  'day10-02': {
    'route-seed-elixir': 'Claim the Seedhunter’s Elixir (100 Soul Seeds sold in NG1 / 80 in NG+)',
  },
  'day11-01': {
    'garb-09': 'Martial Monk — Day 11 Ark cube',
    'pick-quill-pen': 'Quill Pen — smash the breakable boxes in the stall beside the Old Town Marketplace Sorcery Shop',
  },
  'day12-01': {
    'pick-ark-quake': 'Quake — Day 12 Ark cube',
  },
  'day12-02': {
    'acc-falcon-charm': 'Falcon Charm (or its NG+ upgrade) — claim after the flying superboss battle',
  },
  'day13-01': {
    'garb-10': 'Equilibrium+ — Extra Day Ark cube',
    'garb-11': 'Dark Muse+ — Extra Day Ark cube',
    'garb-12': 'Mist Wizard+ — Extra Day Ark cube',
  },
  'day13-02': {
    'pick-lair-omega-drops': 'Claim the red Last One drops before warping; field kills count if you already took the drop',
    'pick-lair-floor-29': 'Floor 29 treasure sphere — X-Potion',
    'pick-lair-floor-30': 'Floor 30 treasure sphere — Refresher',
    'pick-lair-floor-31': 'Floor 31 treasure sphere — Phoenix Down',
    'pick-lair-floor-32': 'Floor 32 treasure sphere — Ether',
  },
  'day13-03': {
    'garb-73': 'Ultimatus — Ultimate Lair Floor 33 reward',
    'acc-diamond-matinee-necklace': 'Diamond Matinee Necklace (or its NG+ upgrade) — Ultimate Lair Floor 33 reward',
  },
  'day14-01': {
    'pick-ark-silver-malistones': '5 Silver Malistones — Final Day Ark cube',
  },
  'day14-02': {
    'acc-warriors-plume': 'Warrior’s Plume sphere — Temple of Light, north at split #1',
    'pick-holy-revelations': 'Holy Revelations (Key Item / Notes) sphere — Temple of Light, south at split #1 (past east branch)',
    'acc-samurais-comb': 'Samurai’s Comb sphere — Temple of Light, south at split #2 before the scripted Chimera',
  },
  'day14-05': {
    'ngplus-hard-finale': 'Defeat Bhunivelze+ on Hard (Clear-Save NG+ with the Extra Day unlocked)',
  },
};

const NO_CHECKS: Readonly<Record<string, string>> = {};

export function getRouteChecks(blockId: string): Readonly<Record<string, string>> {
  return CHECKS_BY_BLOCK[blockId] ?? NO_CHECKS;
}

export const ROUTE_CHECK_LABELS: Readonly<Record<string, string>> = Object.assign(
  {}, ...Object.values(CHECKS_BY_BLOCK),
);

// Garb pickups already contribute to the garb catalog counter.
export const NON_GARB_ROUTE_CHECK_IDS = Object.keys(ROUTE_CHECK_LABELS).filter((id) => !id.startsWith('garb-'));
