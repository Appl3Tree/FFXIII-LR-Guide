export type ScopeTag =
  | 'base'
  | 'missable'
  | 'postgame'
  | 'dlc'
  | 'ng-plus'
  | 'platform-specific';

export type GuidePlatform = 'steam' | 'win-store' | 'ps3' | 'xbox';

export type ActiveView =
  | 'hub'
  | 'schedule'
  | 'sidequests'
  | 'canvas'
  | 'lastones'
  | 'bestiary'
  | 'gear'
  | 'trophies';

export type LrRegion =
  | 'Luxerion'
  | 'Yusnaan'
  | 'Wildlands'
  | 'Dead Dunes'
  | 'Global'
  | 'The Ark'
  | 'Final Day';

export type ScheduleBlockKind = 'main' | 'side' | 'prep' | 'boss' | 'cutoff' | 'lair';

export interface WalkthroughGuideSection {
  heading?: string;
  ordered?: boolean;
  steps: string[];
}

export interface WalkthroughRouteGuide {
  title: string;
  badge?: string;
  summary?: string;
  sections: WalkthroughGuideSection[];
}

export interface BossQuickCard {
  weakness: string;
  resistances: string;
  reward: string;
  stagger: string;
  warning: string;
}

export interface ScheduleBlock {
  timeWindow: string;
  region: LrRegion;
  id: string;
  title: string;
  safeTitle?: string;
  kind: ScheduleBlockKind;
  details: string;
  tactics?: string[];
  routeGuides?: WalkthroughRouteGuide[];
  bossQuickCard?: BossQuickCard;
  checkIds?: string[];
  missable?: boolean;
  isNgPlus?: boolean;
  linkedQuestId?: string;
  linkedEnemyId?: string;
}

export interface DayScheduleEntry {
  day: number;
  dayCode: string;
  safeTitle: string;
  realTitle: string;
  regions: string;
  summary: string;
  cutoffWarning?: string;
  blocks: ScheduleBlock[];
}

export interface SideQuestEntry {
  id: string;
  number: number;
  name: string;
  region: LrRegion;
  giver: string;
  timeWindow: string;
  availableDays: string;
  eradiaReward: string;
  statReward: string;
  gilReward: string;
  summary: string;
  missableNote?: string;
  mutuallyExclusiveWith?: string;
  ngPlusOnly?: boolean;
  routeGuides?: WalkthroughRouteGuide[];
  tags: ScopeTag[];
}

export interface CanvasQuestEntry {
  id: string;
  name: string;
  region: LrRegion;
  requirements: string;
  statReward: string;
  gilReward: string;
  specialReward?: string;
  prerequisite?: string;
  extinctionWarning?: string;
  tags: ScopeTag[];
}

export interface LastOneEntry {
  id: string;
  species: string;
  omegaName: string;
  region: LrRegion;
  extinctionCount: number;
  lairFloor: number | null;
  finalDayOnly?: boolean;
  normalHp: string;
  omegaHp: string;
  omegaDrop: string;
  notes: string;
  spoilerSafeName?: string;
  bestiaryId?: string;
}

export type LrBestiaryCategory =
  | 'Chaos Beast'
  | 'Wild Monster'
  | 'Mechanical'
  | 'Main Boss'
  | 'Superboss';

export type LrAffinityElement =
  | 'Fire'
  | 'Ice'
  | 'Lightning'
  | 'Wind'
  | 'Physical'
  | 'Magic';

export interface LrBestiaryEntry {
  id: string;
  name: string;
  spoilerSafeName?: string;
  category: LrBestiaryCategory;
  region: LrRegion;
  baseHp: string;
  extinctionCount: number | null;
  affinities: Record<LrAffinityElement, string>;
  staggerCondition: string;
  normalDrops: string;
  hardDrops?: string;
  omegaDrop?: string;
  bossTelegraphs?: string[];
  dayScalingNote?: string;
  isBoss?: boolean;
  isSuperboss?: boolean;
  isNgPlusHard?: boolean;
}

export type LrGearAvailability =
  | 'base'
  | 'dlc-pc-included'
  | 'console-only'
  | 'save-bonus'
  | 'ng-plus'
  | 'hard-mode';

export interface LrDropLink {
  enemyId: string;
  enemyName: string;
  condition?: string;
}

export interface LrGarbEntry {
  id: string;
  name: string;
  maxAtb: number;
  initialAtbPct: number;
  lockedAbilities: string[];
  autoAbilities: string[];
  source: string;
  region?: LrRegion;
  price?: string;
  availability: LrGearAvailability;
  pcIncluded: boolean;
  ngPlusOrHard?: boolean;
  notes?: string;
  tags: ScopeTag[];
}

export interface LrWeaponEntry {
  id: string;
  name: string;
  strength: string;
  magic: string;
  atbSpeed?: string;
  autoAbility: string;
  source: string;
  region?: LrRegion;
  price?: string;
  availability: LrGearAvailability;
  ngPlusUpgradeCap?: string;
  droppedBy?: LrDropLink[];
  notes?: string;
  tags: ScopeTag[];
}

export interface LrShieldEntry {
  id: string;
  name: string;
  maxHp: string;
  atbSpeed: string;
  guardDefense: string;
  autoAbility: string;
  source: string;
  region?: LrRegion;
  price?: string;
  availability: LrGearAvailability;
  ngPlusUpgradeCap?: string;
  droppedBy?: LrDropLink[];
  notes?: string;
  tags: ScopeTag[];
}

export interface LrAccessoryEntry {
  id: string;
  name: string;
  slot: 'Head' | 'Arm';
  effect: string;
  upgradedEffect?: string;
  source: string;
  region?: LrRegion;
  price?: string;
  isNgPlusTier?: boolean;
  droppedBy?: LrDropLink[];
  notes?: string;
  tags: ScopeTag[];
}

export interface LrItemEntry {
  id: string;
  name: string;
  category: 'Recovery' | 'Key Item' | 'Canvas Material' | 'Upgrade Material' | 'EP & Utility';
  effect: string;
  source: string;
  price?: string;
  droppedBy?: LrDropLink[];
  notes?: string;
}

export interface LrAbilityGuideEntry {
  id: string;
  name: string;
  category: 'Attack' | 'Magic' | 'Guard' | 'Debuff' | 'Synthesis Passive';
  rankCapNote: string;
  dropSources: string;
  synthesisPassives: string;
  tacticalUse: string;
  linkedBestiaryIds?: string[];
}

export interface LrShopEntry {
  id: string;
  name: string;
  kind:
    | 'Outfitter'
    | 'Forge'
    | 'Sorcery'
    | 'General'
    | 'EP Shop'
    | 'Adventuring Essentials'
    | 'Restaurant';
  region: LrRegion;
  location: string;
  dayScalingNote: string;
  notableStock: string[];
  ngPlusNote?: string;
}

export interface LrAchievementEntry {
  id: string;
  name: string;
  grade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  xboxGamerscore?: number;
  platforms: ('PS3' | 'Xbox' | 'Steam' | 'WinStore')[];
  category:
    | 'Story & Days'
    | 'Quests & Eradia'
    | 'Combat & Bestiary'
    | 'Schemata & NG+ Forge';
  conditionSafe: string;
  conditionReal?: string;
  isMissable: boolean;
  requiresNgPlus?: boolean;
  guideTip: string;
  tags: ScopeTag[];
}

export interface GuidePreferences {
  spoilerSafe: boolean;
  theme: 'dark' | 'light';
  platform?: GuidePlatform;
  reviewedCutoffs?: string[];
  activeDay: number;
  routeBookmark?: string;
  hideCompleted: boolean;
  activeScopes: ScopeTag[];
}

export interface GuidePersistedState {
  checked: Record<string, true>;
  notes: Record<string, string>;
  preferences: GuidePreferences;
}

export type SyncStatus =
  | 'local-only'
  | 'signed-out'
  | 'loading-cloud'
  | 'saving'
  | 'saved'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  local: GuidePersistedState;
  cloud: GuidePersistedState;
  merged: GuidePersistedState;
  base?: GuidePersistedState | null;
  reason?: 'initial-load' | 'concurrent-write';
  localOnlyKeys: string[];
  cloudOnlyKeys: string[];
  differingNoteKeys: string[];
}

export type SearchResultKind =
  | 'day'
  | 'block'
  | 'sidequest'
  | 'canvas'
  | 'lastone'
  | 'enemy'
  | 'garb'
  | 'weapon'
  | 'shield'
  | 'accessory'
  | 'item'
  | 'shop'
  | 'sphere'
  | 'achievement';

export interface SearchResultItem {
  id: string;
  kind: SearchResultKind;
  title: string;
  titleLower: string;
  subtitle: string;
  region?: LrRegion;
  isMissable?: boolean;
  isNgPlus?: boolean;
  targetView: ActiveView;
  targetDay?: number;
  targetAnchorId?: string;
  keywords: string;
}
