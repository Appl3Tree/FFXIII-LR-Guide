export interface ForgeUpgradeTierRule {
  tier: 1 | 2 | 3;
  gilCost: string;
  weaponMaterial: string;
  shieldMaterial: string;
  strMagIncrement: string;
  hpIncrement: string;
  staggerIncrement: string;
  atbSpeedIncrement: string;
  guardOrResistIncrement: string;
  sourceNote: string;
}

export interface LrForgeUpgradeRules {
  unlockRequirement: string;
  finiteBudgetCaveat: string;
  downgradeRule: string;
  accessoryUpgradeRule: string;
  tierTable: ForgeUpgradeTierRule[];
  adventuringEssentialsNgPlusPrices: { item: string; price: string }[];
  sixNgPlusAchievements: {
    achievementId: string;
    name: string;
    requirement: string;
    fastestEasyTip: string;
  }[];
  pcDlcClaimProcedure: string;
  platformSummary: {
    consoleTotalGarbs: number;
    stockPcTotalGarbs: number;
    tombRaiderOnPc: boolean;
    pcOmittedGarbs: string[];
  };
}

export interface HardModeShopGarbEntry {
  garbId: string;
  vendor: string;
  region: string;
  garb: string;
  price: string;
  note?: string;
}

export const HARD_MODE_SHOP_GARBS: readonly HardModeShopGarbEntry[] = [
  { garbId: 'garb-63', vendor: 'Rare Forge / Red Dragon Outfitters', region: 'Global', garb: 'Astral Lord', price: '500,000 Gil', note: 'Locks Tornado, Surge, Flare & Chill Lv.3' },
  { garbId: 'garb-24', vendor: 'Fine Outfitters (Cathedral Plaza)', region: 'Final Day', garb: 'Lilitu', price: '200,000 Gil', note: 'Only before the 4 Sentries' },
  { garbId: 'garb-16', vendor: 'Divine Protection Outfitters (North Station)', region: 'Luxerion', garb: 'Stone and Sand', price: '200,000 Gil', note: 'Locks Guard Lv.★' },
  { garbId: 'garb-21', vendor: 'Outfitters Rouge (Clock Tower / 2nd Ave)', region: 'Luxerion', garb: 'Duelist', price: '100,000 Gil' },
  { garbId: 'garb-27', vendor: 'Outfitters Marionette (Hawker’s Row)', region: 'Yusnaan', garb: 'Crimson Bloom', price: '200,000 Gil' },
  { garbId: 'garb-28', vendor: 'Outfitters Marionette (Hawker’s Row)', region: 'Yusnaan', garb: 'Violet Twilight', price: '200,000 Gil' },
  { garbId: 'garb-36', vendor: 'Hero’s Song Outfitters (Armor Alley)', region: 'Yusnaan', garb: 'Black Rose', price: '200,000 Gil' },
  { garbId: 'garb-37', vendor: 'Hero’s Song Outfitters (Armor Alley)', region: 'Yusnaan', garb: 'Icy White', price: '200,000 Gil' },
  { garbId: 'garb-32', vendor: 'Arty Outfitters (Augur’s Quarter)', region: 'Yusnaan', garb: 'Dark Orchid', price: '100,000 Gil' },
  { garbId: 'garb-54', vendor: 'One Star Outfitters (Station)', region: 'Dead Dunes', garb: 'Sun and Bloom', price: '100,000 Gil' },
  { garbId: 'garb-59', vendor: 'Bandit’s Best Outfitters (Ruffian)', region: 'Dead Dunes', garb: 'La Fouldre', price: '100,000 Gil' },
  { garbId: 'garb-50', vendor: 'Mognay’s Fine Fancies (Moogle Village)', region: 'Wildlands', garb: "School's Out", price: '200,000 Gil', note: 'After Peace and Quiet, Kupo (19:00–07:00)' },
  { garbId: 'garb-47', vendor: 'Bellweather Outfitters (Aryas Village)', region: 'Wildlands', garb: 'Helter Skelter', price: '100,000 Gil' },
];

export const PALLAS_ATHENA_REWARD = {
  garbId: 'garb-90',
  garb: 'Pallas Athena',
  source: 'Rewards Barter Shop — Trophy Rewards submenu',
  requirement: 'Unlock Eternal Light (PS3 Platinum) or all 42 Steam / Xbox / Windows Store Achievements',
} as const;

export const LR_FORGE_UPGRADE_RULES: LrForgeUpgradeRules = {
  unlockRequirement:
    'Weapon and Shield upgrading/downgrading at Forges unlocks exclusively from Playthrough 2 (New Game+) onward using a Game Clear save after defeating the Final Day Boss. Works on Easy, Normal, or Hard — ZERO achievements require Hard Mode.',
  finiteBudgetCaveat:
    'Every weapon and shield has a finite total-upgrade count (listed as theoretical parameter ceilings below). Multi-stat items cannot simultaneously cap every parameter; prioritize your build’s primary damage/defense stat and signature passive.',
  downgradeRule:
    'Downgrading at a Forge refunds consumed total-upgrade slots so you can re-spec an item, but does NOT fully refund spent materials or Gil.',
  accessoryUpgradeRule:
    'Head Accessories NEVER upgrade at Forges — instead, re-acquiring the same Head Accessory treasure or drop in NG+ upgrades it (Base → + → renamed Tier-3 final form; 4th pickup pays 2,500 Gil). Armband Accessories never upgrade (duplicate pickups pay 1,500 Gil).',
  tierTable: [
    {
      tier: 1,
      gilCost: '20 Gil',
      weaponMaterial: 'Mighty Material',
      shieldMaterial: 'Mighty Material',
      strMagIncrement: '+10',
      hpIncrement: '+100',
      staggerIncrement: '+1%',
      atbSpeedIncrement: '+1',
      guardOrResistIncrement: '+5 / +1%',
      sourceNote: 'Buyable at Adventuring Essentials in NG+ (300 Gil) or common enemy drops.',
    },
    {
      tier: 2,
      gilCost: '50 Gil',
      weaponMaterial: 'Sword Polisher',
      shieldMaterial: 'Shield Polisher',
      strMagIncrement: '+25',
      hpIncrement: '+100',
      staggerIncrement: '+1%',
      atbSpeedIncrement: '+1',
      guardOrResistIncrement: '+5 / +1%',
      sourceNote: 'Buyable at Adventuring Essentials in NG+ (3,000 Gil) or Hard Mode enemy drops.',
    },
    {
      tier: 3,
      gilCost: '100 Gil',
      weaponMaterial: 'Holy Forgefire or Demonic Forgefire',
      shieldMaterial: 'Life Smeltwater or Soul Smeltwater',
      strMagIncrement: '+50',
      hpIncrement: '+200',
      staggerIncrement: '+1%',
      atbSpeedIncrement: '+1',
      guardOrResistIncrement: '+5 / +1%',
      sourceNote: 'Enemy-drop-only (Hard Mode Large monsters, Last Ones, and bosses). Holy = physical/balanced; Demonic = magic/status; Life = HP/balanced; Soul = guard/status.',
    },
  ],
  adventuringEssentialsNgPlusPrices: [
    { item: 'Mighty Material', price: '300 Gil' },
    { item: 'Bronze Malistone', price: '600 Gil' },
    { item: 'Silver Malistone', price: '1,500 Gil' },
    { item: 'Sword Polisher / Shield Polisher', price: '3,000 Gil' },
    { item: 'Gold Malistone', price: '3,200 Gil' },
    { item: 'Platinum Malistone', price: '6,800 Gil' },
  ],
  sixNgPlusAchievements: [
    {
      achievementId: 'ach-lr-20',
      name: 'Novice Swordsmith',
      requirement: 'Upgrade a weapon 1 time at a Forge (Clear-Save NG+).',
      fastestEasyTip: 'Spend 1 Mighty Material + 20 Gil on Crimson Blitz at Luxerion Old Town Forge on NG+ Easy.',
    },
    {
      achievementId: 'ach-lr-21',
      name: 'Novice Shieldsmith',
      requirement: 'Upgrade a shield 1 time at a Forge (Clear-Save NG+).',
      fastestEasyTip: 'Spend 1 Mighty Material + 20 Gil on Night Lotus at any Forge on NG+ Easy.',
    },
    {
      achievementId: 'ach-lr-26',
      name: 'Expert Swordsmith',
      requirement: 'Modify/upgrade weapons 30 times at Forges (Clear-Save NG+).',
      fastestEasyTip: 'Buy 30 Mighty Materials (9,000 Gil total) + Bronze Malistones on NG+ Easy and perform 30 cheap upgrades on starter swords.',
    },
    {
      achievementId: 'ach-lr-27',
      name: 'Expert Shieldsmith',
      requirement: 'Modify/upgrade shields 30 times at Forges (Clear-Save NG+).',
      fastestEasyTip: 'Perform 30 cheap Tier-1 shield upgrades at any Forge on NG+ Easy (save & reload after popping if conserving Gil).',
    },
    {
      achievementId: 'ach-lr-23',
      name: 'Novice Craftsman',
      requirement: 'Upgrade 1 Head Accessory by collecting a duplicate in NG+.',
      fastestEasyTip: 'Open any already-owned Head Accessory treasure sphere in Luxerion on Day 1 of NG+.',
    },
    {
      achievementId: 'ach-lr-29',
      name: 'Expert Craftsman',
      requirement: 'Upgrade Head Accessories 30 times by re-collecting duplicates in NG+.',
      fastestEasyTip: 'Collect 30 or more different Head Accessories during your first playthrough, then re-open their spheres or repeat boss drops on New Game+ (Armbands give 1,500 Gil and do NOT count).',
    },
  ],
  pcDlcClaimProcedure:
    'On Steam and Windows Store PC, ensure "Enable DLC Content = Yes" in Settings before starting or continuing. After clearing the Day 0 Prologue, opening the outer Ark cubes, and finishing the Schemata tutorial, claim all bundled Schemata at Main Menu → Rewards Barter Shop → Downloadable Content.',
  platformSummary: {
    consoleTotalGarbs: 92,
    stockPcTotalGarbs: 90,
    tombRaiderOnPc: true,
    pcOmittedGarbs: ["Midgar's Flower Girl", 'Siegfried'],
  },
};
