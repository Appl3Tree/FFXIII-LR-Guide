import { Search, X } from 'lucide-react';
import { lazy, Suspense, useEffect, useId, useMemo, useRef, useState } from 'react';

const TreasureSpheresPanel = lazy(() =>
  import('./TreasureSpheresPanel').then((m) => ({ default: m.TreasureSpheresPanel })),
);
import { LR_FORGE_UPGRADE_RULES } from '../../data/forgeRules';
import {
  LR_ABILITIES_GUIDE,
  LR_ACCESSORIES,
  LR_GARBS,
  LR_ITEMS,
  LR_SHIELDS,
  LR_SHOPS,
  LR_WEAPONS,
} from '../../data/gearAndShops';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollElementIntoView } from '../../lib/spoiler';
import type {
  LrAbilityGuideEntry,
  LrAccessoryEntry,
  LrDropLink,
  LrGarbEntry,
  LrGearAvailability,
  LrItemEntry,
  LrShieldEntry,
  LrShopEntry,
  LrWeaponEntry,
} from '../../types/guide';
import {
  ArkChestIcon,
  ChronostasisBoltIcon,
  LibraEyeIcon,
  SchemaGarbIcon,
} from '../ui/GameIcons';
import { LrCheckbox } from '../ui/LrCheckbox';
import { RecoveryBadges } from '../ui/RecoveryBadges';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import type { SimpleJumpRequest } from './SideQuestsView';
import { handleTabListKeyDown } from './tabListNav';

interface GarbsGearViewProps {
  jumpRequest: SimpleJumpRequest | null;
  onJumpToBestiary: (enemyId: string) => void;
}

type GearTab =
  | 'garbs'
  | 'weapons'
  | 'shields'
  | 'accessories'
  | 'items'
  | 'shops'
  | 'abilities'
  | 'spheres';
type PcFilter = 'all' | 'pc' | 'omitted';
type AccSlotFilter = 'All' | 'Head' | 'Arm';

const TREASURE_SPHERES_COUNT = 123;

type ActiveCatalogResult =
  | { tab: 'garbs'; items: LrGarbEntry[] }
  | { tab: 'weapons'; items: LrWeaponEntry[] }
  | { tab: 'shields'; items: LrShieldEntry[] }
  | { tab: 'accessories'; items: LrAccessoryEntry[] }
  | { tab: 'items'; items: LrItemEntry[] }
  | { tab: 'shops'; items: LrShopEntry[] }
  | { tab: 'abilities'; items: LrAbilityGuideEntry[] }
  | { tab: 'spheres'; items: [] };

const PAGE_SIZE = 60;

const AVAILABILITY_LABELS: Record<LrGearAvailability, string> = {
  base: 'Base Game',
  'dlc-pc-included': 'DLC (PC Included)',
  'console-only': 'Console Only (Omitted on PC)',
  'save-bonus': 'Save Bonus (Auto on PC)',
  'ng-plus': 'NG+ Exclusive',
  'hard-mode': 'Hard Mode Stock',
};

const GEAR_TABS: readonly { id: GearTab; label: string; count: number }[] = [
  { id: 'garbs', label: 'Garbs', count: LR_GARBS.length },
  { id: 'weapons', label: 'Weapons', count: LR_WEAPONS.length },
  { id: 'shields', label: 'Shields', count: LR_SHIELDS.length },
  { id: 'accessories', label: 'Accessories', count: LR_ACCESSORIES.length },
  { id: 'items', label: 'Items & Materials', count: LR_ITEMS.length },
  { id: 'shops', label: 'Shops & NG+ Forge', count: LR_SHOPS.length },
  { id: 'abilities', label: 'Abilities & Synthesis', count: LR_ABILITIES_GUIDE.length },
  { id: 'spheres', label: 'Treasure Spheres', count: TREASURE_SPHERES_COUNT },
];

const BESTIARY_LABEL_OVERRIDES: Record<string, string> = {
  'enemy-skatane': "Skata'ne",
  'enemy-schrodinger': 'Schrödinger',
  'enemy-bhunivelze-plus': 'Bhunivelze+',
};

function formatBestiaryIdLabel(enemyId: string, spoilerSafe: boolean): string {
  const raw =
    BESTIARY_LABEL_OVERRIDES[enemyId] ??
    enemyId
      .replace(/^enemy-/, '')
      .split('-')
      .map((part) => (part ? part[0]!.toUpperCase() + part.slice(1) : ''))
      .join(' ');
  return cleanSpoilerText(raw, spoilerSafe);
}

interface IndexedEntry<T> {
  entry: T;
  rawHaystack: string;
  safeHaystack: string;
}

function buildIndex<T>(items: T[], toRaw: (item: T) => string): IndexedEntry<T>[] {
  return items.map((entry) => {
    const raw = toRaw(entry);
    return {
      entry,
      rawHaystack: raw.toLowerCase(),
      safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
    };
  });
}

const GARBS_INDEXED = buildIndex(
  LR_GARBS,
  (g) =>
    `${g.name} ${g.lockedAbilities.join(' ')} ${g.autoAbilities.join(' ')} ${g.source} ${g.region ?? ''} ${g.price ?? ''} ${g.notes ?? ''}`,
);

const WEAPONS_INDEXED = buildIndex(LR_WEAPONS, (w) => {
  const drops = (w.droppedBy ?? []).map((d) => d.enemyName).join(' ');
  return `${w.name} ${w.autoAbility} ${w.source} ${w.region ?? ''} ${w.ngPlusUpgradeCap ?? ''} ${drops} ${w.notes ?? ''}`;
});

const SHIELDS_INDEXED = buildIndex(LR_SHIELDS, (s) => {
  const drops = (s.droppedBy ?? []).map((d) => d.enemyName).join(' ');
  return `${s.name} ${s.autoAbility} ${s.source} ${s.region ?? ''} ${s.ngPlusUpgradeCap ?? ''} ${drops} ${s.notes ?? ''}`;
});

const ACCESSORIES_INDEXED = buildIndex(LR_ACCESSORIES, (a) => {
  const drops = (a.droppedBy ?? []).map((d) => d.enemyName).join(' ');
  return `${a.name} ${a.slot} ${a.effect} ${a.upgradedEffect ?? ''} ${a.source} ${a.region ?? ''} ${drops} ${a.notes ?? ''}`;
});

const ITEMS_INDEXED = buildIndex(LR_ITEMS, (it) => {
  const drops = (it.droppedBy ?? []).map((d) => d.enemyName).join(' ');
  return `${it.name} ${it.category} ${it.effect} ${it.source} ${drops} ${it.notes ?? ''}`;
});

const SHOPS_INDEXED = buildIndex(
  LR_SHOPS,
  (sh) =>
    `${sh.name} ${sh.kind} ${sh.region} ${sh.location} ${sh.dayScalingNote} ${sh.notableStock.join(' ')} ${sh.ngPlusNote ?? ''}`,
);

const ABILITIES_INDEXED = buildIndex(LR_ABILITIES_GUIDE, (abl) => {
  const linked = (abl.linkedBestiaryIds ?? [])
    .map((id) => formatBestiaryIdLabel(id, false))
    .join(' ');
  return `${abl.name} ${abl.category} ${abl.rankCapNote} ${abl.dropSources} ${abl.synthesisPassives} ${abl.tacticalUse} ${linked}`;
});

function filterIndexed<T>(
  indexed: IndexedEntry<T>[],
  q: string,
  spoilerSafe: boolean,
  predicate?: (entry: T) => boolean,
): T[] {
  const out: T[] = [];
  for (const item of indexed) {
    if (predicate && !predicate(item.entry)) continue;
    if (q) {
      const hay = spoilerSafe ? item.safeHaystack : item.rawHaystack;
      if (!hay.includes(q)) continue;
    }
    out.push(item.entry);
  }
  return out;
}

function tabForAnchorId(anchorId: string): GearTab {
  if (anchorId.startsWith('wpn-')) return 'weapons';
  if (anchorId.startsWith('shd-')) return 'shields';
  if (anchorId.startsWith('acc-')) return 'accessories';
  if (anchorId.startsWith('item-')) return 'items';
  if (anchorId.startsWith('shop-')) return 'shops';
  if (anchorId.startsWith('abl-')) return 'abilities';
  if (anchorId.startsWith('sph-')) return 'spheres';
  return 'garbs';
}

function indexInTab(tab: GearTab, anchorId: string): number {
  switch (tab) {
    case 'garbs':
      return LR_GARBS.findIndex((x) => x.id === anchorId);
    case 'weapons':
      return LR_WEAPONS.findIndex((x) => x.id === anchorId);
    case 'shields':
      return LR_SHIELDS.findIndex((x) => x.id === anchorId);
    case 'accessories':
      return LR_ACCESSORIES.findIndex((x) => x.id === anchorId);
    case 'items':
      return LR_ITEMS.findIndex((x) => x.id === anchorId);
    case 'shops':
      return LR_SHOPS.findIndex((x) => x.id === anchorId);
    case 'abilities':
      return LR_ABILITIES_GUIDE.findIndex((x) => x.id === anchorId);
    case 'spheres':
      return 0;
  }
}

export function GarbsGearView({ jumpRequest, onJumpToBestiary }: GarbsGearViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [activeTab, setActiveTab] = useState<GearTab>('garbs');
  const [query, setQuery] = useState('');
  const [pcFilter, setPcFilter] = useState<PcFilter>('all');
  const [accSlot, setAccSlot] = useState<AccSlotFilter>('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [pendingSphereFocus, setPendingSphereFocus] = useState<SimpleJumpRequest | null>(null);

  const handledNonceRef = useRef<number | null>(null);
  const gearTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const gearTabBaseId = useId();
  const gearPanelId = useId();
  const searchId = useId();
  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (!jumpRequest?.anchorId || handledNonceRef.current === jumpRequest.nonce) return;
    handledNonceRef.current = jumpRequest.nonce;
    const id = jumpRequest.anchorId;
    const targetTab = tabForAnchorId(id);
    const idx = indexInTab(targetTab, id);
    setActiveTab(targetTab);
    setQuery('');
    setPcFilter('all');
    setAccSlot('All');
    if (targetTab === 'spheres') {
      setPendingSphereFocus({ anchorId: id, nonce: jumpRequest.nonce });
      return;
    }
    setPendingSphereFocus(null);
    setVisibleCount(
      idx >= PAGE_SIZE ? Math.ceil((idx + 1) / PAGE_SIZE) * PAGE_SIZE : PAGE_SIZE,
    );
    if (idx < 0) return;
    let innerRaf = 0;
    const outerRaf = window.requestAnimationFrame(() => {
      innerRaf = window.requestAnimationFrame(() => {
        scrollElementIntoView(document.getElementById(id));
      });
    });
    return () => {
      window.cancelAnimationFrame(outerRaf);
      if (innerRaf) window.cancelAnimationFrame(innerRaf);
    };
  }, [jumpRequest]);

  const switchTab = (next: GearTab) => {
    setActiveTab(next);
    setVisibleCount(PAGE_SIZE);
    setPendingSphereFocus(null);
  };

  const q = query.trim().toLowerCase();

  const activeCatalog = useMemo<ActiveCatalogResult>(() => {
    switch (activeTab) {
      case 'garbs':
        return {
          tab: 'garbs',
          items: filterIndexed(GARBS_INDEXED, q, spoilerSafe, (g) => {
            if (pcFilter === 'pc' && !g.pcIncluded) return false;
            if (pcFilter === 'omitted' && g.pcIncluded) return false;
            return true;
          }),
        };
      case 'weapons':
        return {
          tab: 'weapons',
          items: filterIndexed(WEAPONS_INDEXED, q, spoilerSafe),
        };
      case 'shields':
        return {
          tab: 'shields',
          items: filterIndexed(SHIELDS_INDEXED, q, spoilerSafe),
        };
      case 'accessories':
        return {
          tab: 'accessories',
          items: filterIndexed(ACCESSORIES_INDEXED, q, spoilerSafe, (a) =>
            accSlot === 'All' ? true : a.slot === accSlot,
          ),
        };
      case 'items':
        return {
          tab: 'items',
          items: filterIndexed(ITEMS_INDEXED, q, spoilerSafe),
        };
      case 'shops':
        return {
          tab: 'shops',
          items: filterIndexed(SHOPS_INDEXED, q, spoilerSafe),
        };
      case 'abilities':
        return {
          tab: 'abilities',
          items: filterIndexed(ABILITIES_INDEXED, q, spoilerSafe),
        };
      case 'spheres':
        return {
          tab: 'spheres',
          items: [],
        };
    }
  }, [activeTab, q, pcFilter, accSlot, spoilerSafe]);

  const activeTotal = activeCatalog.items.length;

  const renderDropChips = (drops?: LrDropLink[]) => {
    if (!drops || drops.length === 0) return null;
    return (
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-[11px] font-clock font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Dropped By:
        </span>
        {drops.map((d) => (
          <button
            key={`${d.enemyId}-${d.condition ?? ''}`}
            type="button"
            onClick={() => onJumpToBestiary(d.enemyId)}
            className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold lr-btn-ghost"
          >
            <LibraEyeIcon className="w-3.5 h-3.5 text-[var(--accent-brass-strong)] shrink-0" />
            <span>{cleanSpoilerText(d.enemyName, spoilerSafe)}</span>
            {d.condition && (
              <span className="text-[var(--text-muted)] font-normal">
                ({cleanSpoilerText(d.condition, spoilerSafe)})
              </span>
            )}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header Plate */}
      <section className="lr-plate p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
              <SchemaGarbIcon className="w-4 h-4 shrink-0" />
              <span>Complete Schemata Armory</span>
            </span>
            <h2 className="text-2xl sm:text-[1.75rem] font-display font-bold text-[var(--text-primary)] mt-0.5">
              Garbs, Weapons, Shields, Accessories &amp; Shops
            </h2>
          </div>
          <span className="font-clock text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {LR_GARBS.length} Garbs (90 Stock PC) · {LR_WEAPONS.length} Weapons · {LR_SHIELDS.length}{' '}
            Shields · {LR_ACCESSORIES.length} Accessories · {LR_ABILITIES_GUIDE.length} Abilities
          </span>
        </div>

        <div className="lr-divider" aria-hidden="true" />

        {/* 7 Encyclopedia Tabs */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Equipment categories">
          {GEAR_TABS.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  gearTabRefs.current[idx] = el;
                }}
                id={`${gearTabBaseId}-${tab.id}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={gearPanelId}
                onClick={() => switchTab(tab.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    idx,
                    GEAR_TABS.length,
                    (nextIdx) => switchTab(GEAR_TABS[nextIdx]!.id),
                    gearTabRefs,
                  )
                }
                className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                  isSelected ? 'lr-btn-active' : 'lr-btn-ghost'
                }`}
              >
                {tab.label} · {tab.count}
              </button>
            );
          })}
        </div>
      </section>

      <div
        id={gearPanelId}
        role="tabpanel"
        aria-labelledby={`${gearTabBaseId}-${activeTab}`}
        className="space-y-5"
      >
      {/* Search & Contextual Filters */}
      <section className="lr-plate-subtle p-3.5 space-y-3">
        <search className="relative flex items-center">
          <label htmlFor={searchId} className="sr-only">
            Filter active gear encyclopedia tab
          </label>
          <Search
            className="w-4 h-4 text-[var(--text-muted)] absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder={`Filter ${GEAR_TABS.find((t) => t.id === activeTab)?.label ?? 'items'} by name, ability, source, or enemy drop...`}
            className="w-full pl-9 pr-20 py-2.5 text-base sm:text-sm lr-control placeholder:text-[var(--text-muted)]"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setVisibleCount(PAGE_SIZE);
              }}
              className="lr-touch-target absolute right-1.5 inline-flex items-center gap-1 px-2 py-1 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              <X className="w-3 h-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </search>

        {activeTab === 'garbs' && (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="PC garb availability">
              {(
                [
                  { id: 'all', label: 'All 92 Garbs' },
                  { id: 'pc', label: 'Stock PC Included (90)' },
                  { id: 'omitted', label: 'PC-Omitted Console Only (2)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={pcFilter === opt.id}
                  onClick={() => {
                    setPcFilter(opt.id);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                    pcFilter === opt.id ? 'lr-btn-active' : 'lr-btn-ghost'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Stock Steam &amp; Windows Store PC includes 90 garbs (including <strong>Tomb Raider</strong>{' '}
              and both save-bonus outfits). Only <em>Midgar’s Flower Girl</em> and <em>Siegfried</em>{' '}
              are omitted on stock PC.
            </p>
          </div>
        )}

        {activeTab === 'accessories' && (
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Accessory slot filter">
            {(['All', 'Head', 'Arm'] as const).map((slot) => (
              <button
                key={slot}
                type="button"
                aria-pressed={accSlot === slot}
                onClick={() => {
                  setAccSlot(slot);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                  accSlot === slot ? 'lr-btn-active' : 'lr-btn-ghost'
                }`}
              >
                {slot === 'All'
                  ? 'All Accessories'
                  : slot === 'Head'
                    ? 'Head (NG+ Upgradable)'
                    : 'Arm (Armbands)'}
              </button>
            ))}
          </div>
        )}

        {activeTab !== 'spheres' && (
          <div className="text-xs font-clock text-[var(--text-muted)]">
            Showing {Math.min(visibleCount, activeTotal)} of {activeTotal} matching entries
          </div>
        )}
      </section>

      {/* Active Tab Content */}
      {activeTab === 'spheres' ? (
        <Suspense
          fallback={
            <div className="lr-plate-inset p-6 text-center text-sm text-[var(--text-secondary)]">
              Loading Regional Treasure Sphere Atlas…
            </div>
          }
        >
          <TreasureSpheresPanel
            query={query}
            spoilerSafe={spoilerSafe}
            focusRequest={pendingSphereFocus}
          />
        </Suspense>
      ) : activeTotal === 0 ? (
        <div className="lr-plate-inset p-6 text-center text-sm text-[var(--text-secondary)]">
          No entries match <strong className="text-[var(--text-primary)]">{query}</strong> in this
          tab. Try switching tabs or clearing your filter.
        </div>
      ) : (
        <>
          {activeCatalog.tab === 'garbs' && (
            <ul className="grid md:grid-cols-2 gap-3">
              {activeCatalog.items.slice(0, visibleCount).map((g) => {
                const owned = isChecked(g.id);
                return (
                <li key={g.id} id={g.id} className={`lr-anchor lr-plate-subtle p-4 space-y-2 ${owned ? 'opacity-85' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-1.5">
                    <div className="flex items-start gap-2">
                      <LrCheckbox
                        id={`chk-${g.id}`}
                        checked={owned}
                        onChange={() => toggleChecked(g.id)}
                        label={null}
                        ariaLabel={`Mark ${g.name} collected`}
                      />
                      <h3 className={`text-base font-bold text-[var(--text-primary)] leading-snug ${owned ? 'line-through opacity-75' : ''}`}>
                        {g.name}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-1">
                      {g.tags.includes('missable') && <RecoveryBadges />}
                      <span className={`lr-seal ${!g.pcIncluded ? 'lr-seal-brass' : ''}`}>
                        {AVAILABILITY_LABELS[g.availability]}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-clock font-bold text-[var(--accent-brass-strong)]">
                    <span>Max ATB +{g.maxAtb}</span>
                    <span>·</span>
                    <span>Initial ATB {g.initialAtbPct}%</span>
                    {g.price && (
                      <>
                        <span>·</span>
                        <span>{g.price}</span>
                      </>
                    )}
                  </div>
                  {g.lockedAbilities.length > 0 && (
                    <p className="text-xs text-[var(--text-primary)]">
                      <strong>Locked Abilities:</strong> {g.lockedAbilities.join(', ')}
                    </p>
                  )}
                  {g.autoAbilities.length > 0 && (
                    <p className="text-xs text-[var(--text-secondary)]">
                      <strong>Auto-Abilities:</strong> {g.autoAbilities.join(', ')}
                    </p>
                  )}
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong>Where to Get It:</strong> {cleanSpoilerText(g.source, spoilerSafe)}
                  </p>
                  {g.notes && (
                    <p className="text-xs text-[var(--text-muted)]">
                      {cleanSpoilerText(g.notes, spoilerSafe)}
                    </p>
                  )}
                </li>
                );
              })}
            </ul>
          )}

          {activeCatalog.tab === 'weapons' && (
            <ul className="grid md:grid-cols-2 gap-3">
              {activeCatalog.items.slice(0, visibleCount).map((w) => (
                <li key={w.id} id={w.id} className="lr-anchor lr-plate-subtle p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{w.name}</h3>
                    <span className="lr-seal">{AVAILABILITY_LABELS[w.availability]}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-clock font-bold text-[var(--accent-brass-strong)]">
                    <span>STR {w.strength}</span>
                    <span>·</span>
                    <span>MAG {w.magic}</span>
                    {w.atbSpeed && (
                      <>
                        <span>·</span>
                        <span>ATB {w.atbSpeed}</span>
                      </>
                    )}
                    {w.price && (
                      <>
                        <span>·</span>
                        <span>{w.price}</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-primary)]">
                    <strong>Passive:</strong> {cleanSpoilerText(w.autoAbility, spoilerSafe)}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong>Where to Get It:</strong> {cleanSpoilerText(w.source, spoilerSafe)}
                  </p>
                  {w.ngPlusUpgradeCap && (
                    <p className="text-xs font-clock text-[var(--text-muted)]">
                      <strong>NG+ Forge Cap:</strong> {w.ngPlusUpgradeCap}
                    </p>
                  )}
                  {renderDropChips(w.droppedBy)}
                </li>
              ))}
            </ul>
          )}

          {activeCatalog.tab === 'shields' && (
            <ul className="grid md:grid-cols-2 gap-3">
              {activeCatalog.items.slice(0, visibleCount).map((s) => (
                <li key={s.id} id={s.id} className="lr-anchor lr-plate-subtle p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{s.name}</h3>
                    <span className="lr-seal">{AVAILABILITY_LABELS[s.availability]}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-clock font-bold text-[var(--accent-brass-strong)]">
                    <span>HP {s.maxHp}</span>
                    <span>·</span>
                    <span>ATB {s.atbSpeed}</span>
                    <span>·</span>
                    <span>Guard {s.guardDefense}</span>
                    {s.price && (
                      <>
                        <span>·</span>
                        <span>{s.price}</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-primary)]">
                    <strong>Passive:</strong> {cleanSpoilerText(s.autoAbility, spoilerSafe)}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong>Where to Get It:</strong> {cleanSpoilerText(s.source, spoilerSafe)}
                  </p>
                  {s.ngPlusUpgradeCap && (
                    <p className="text-xs font-clock text-[var(--text-muted)]">
                      <strong>NG+ Forge Cap:</strong> {s.ngPlusUpgradeCap}
                    </p>
                  )}
                  {renderDropChips(s.droppedBy)}
                </li>
              ))}
            </ul>
          )}

          {activeCatalog.tab === 'accessories' && (
            <ul className="grid md:grid-cols-2 gap-3">
              {activeCatalog.items.slice(0, visibleCount).map((a) => (
                <li key={a.id} id={a.id} className="lr-anchor lr-plate-subtle p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{a.name}</h3>
                    <span className="lr-seal lr-seal-brass">{a.slot} Accessory</span>
                  </div>
                  <p className="text-xs text-[var(--text-primary)] font-medium">
                    {cleanSpoilerText(a.effect, spoilerSafe)}
                  </p>
                  {a.upgradedEffect && (
                    <p className="text-xs text-[var(--accent-brass-strong)]">
                      <strong>NG+ Upgrade Chain:</strong> {a.upgradedEffect}
                    </p>
                  )}
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong>Where to Get It:</strong> {cleanSpoilerText(a.source, spoilerSafe)}
                    {a.price ? ` (${a.price})` : ''}
                  </p>
                  {renderDropChips(a.droppedBy)}
                </li>
              ))}
            </ul>
          )}

          {activeCatalog.tab === 'items' && (
            <ul className="grid md:grid-cols-2 gap-3">
              {activeCatalog.items.slice(0, visibleCount).map((it) => (
                <li key={it.id} id={it.id} className="lr-anchor lr-plate-subtle p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{it.name}</h3>
                    <span className="lr-seal">{it.category}</span>
                  </div>
                  <p className="text-xs text-[var(--text-primary)]">
                    {cleanSpoilerText(it.effect, spoilerSafe)}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong>Where to Get It:</strong> {cleanSpoilerText(it.source, spoilerSafe)}
                    {it.price ? ` · ${it.price}` : ''}
                  </p>
                  {it.notes && (
                    <p className="text-xs text-[var(--text-muted)]">
                      {cleanSpoilerText(it.notes, spoilerSafe)}
                    </p>
                  )}
                  {renderDropChips(it.droppedBy)}
                </li>
              ))}
            </ul>
          )}

          {activeCatalog.tab === 'shops' && (
            <div className="space-y-5">
              {/* Shops Catalog */}
              <ul className="grid md:grid-cols-2 gap-3">
                {activeCatalog.items.slice(0, visibleCount).map((sh) => (
                  <li key={sh.id} id={sh.id} className="lr-anchor lr-plate-subtle p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h3 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <ArkChestIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
                        <span>{sh.name}</span>
                      </h3>
                      <span className="lr-seal">
                        {sh.region} · {sh.kind}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">{sh.location}</p>
                    <p className="text-xs text-[var(--accent-brass-strong)] font-medium">
                      {sh.dayScalingNote}
                    </p>
                    <ul className="text-xs text-[var(--text-secondary)] list-disc pl-4 space-y-0.5">
                      {sh.notableStock.map((item) => (
                        <li key={item}>{cleanSpoilerText(item, spoilerSafe)}</li>
                      ))}
                    </ul>
                    {sh.ngPlusNote && (
                      <p className="text-xs text-[var(--text-primary)] callout-slate px-2.5 py-1.5">
                        <strong>NG+ / Hard:</strong> {sh.ngPlusNote}
                      </p>
                    )}
                  </li>
                ))}
              </ul>

              {/* NG+ Forge Upgrading & PC DLC Rules */}
              <section className="lr-plate p-4 sm:p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <ArkChestIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
                  <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
                    NG+ Forge Upgrading &amp; PC DLC Claim Guide
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-3 text-xs text-[var(--text-secondary)]">
                  <div className="lr-plate-inset p-3 space-y-1.5">
                    <div className="font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                      Forge &amp; Accessory Rules
                    </div>
                    <p>{LR_FORGE_UPGRADE_RULES.unlockRequirement}</p>
                    <p>{LR_FORGE_UPGRADE_RULES.finiteBudgetCaveat}</p>
                    <p>{LR_FORGE_UPGRADE_RULES.accessoryUpgradeRule}</p>
                  </div>
                  <div className="lr-plate-inset p-3 space-y-1.5">
                    <div className="font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                      PC DLC Claim &amp; Adventuring Essentials (NG+)
                    </div>
                    <p>{LR_FORGE_UPGRADE_RULES.pcDlcClaimProcedure}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {LR_FORGE_UPGRADE_RULES.adventuringEssentialsNgPlusPrices.map((p) => (
                        <span
                          key={p.item}
                          className="px-2 py-0.5 text-[11px] font-clock bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                        >
                          {p.item}: {p.price}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className="overflow-x-auto border border-[var(--border-subtle)]"
                  tabIndex={0}
                  role="region"
                  aria-label="Scrollable shops and forge table"
                >
                  <table className="w-full text-left border-collapse text-xs min-w-[600px]">
                    <thead>
                      <tr className="bg-[var(--bg-elevated)] border-b border-[var(--border-brass)] font-clock uppercase tracking-wider text-[var(--accent-brass-strong)]">
                        <th className="py-2 px-3">Tier</th>
                        <th className="py-2 px-3">Gil</th>
                        <th className="py-2 px-3">Weapon / Shield Mat</th>
                        <th className="py-2 px-3">STR/MAG · HP</th>
                        <th className="py-2 px-3">Source</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
                      {LR_FORGE_UPGRADE_RULES.tierTable.map((row) => (
                        <tr key={row.tier}>
                          <td className="py-2 px-3 font-clock font-bold text-[var(--text-primary)]">
                            Tier {row.tier}
                          </td>
                          <td className="py-2 px-3 font-clock">{row.gilCost}</td>
                          <td className="py-2 px-3 text-[var(--text-primary)]">
                            {row.weaponMaterial} / {row.shieldMaterial}
                          </td>
                          <td className="py-2 px-3 font-clock">
                            {row.strMagIncrement} · {row.hpIncrement}
                          </td>
                          <td className="py-2 px-3">{row.sourceNote}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {activeCatalog.tab === 'abilities' && (
            <ul className="grid md:grid-cols-2 gap-3">
              {activeCatalog.items.slice(0, visibleCount).map((abl) => (
                <li key={abl.id} id={abl.id} className="lr-anchor lr-plate-subtle p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                      <ChronostasisBoltIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
                      <span>{cleanSpoilerText(abl.name, spoilerSafe)}</span>
                    </h3>
                    <span
                      className={`lr-seal ${
                        abl.category === 'Synthesis Passive' ? 'lr-seal-brass' : ''
                      }`}
                    >
                      {abl.category}
                    </span>
                  </div>

                  <p className="text-xs font-clock font-semibold text-[var(--accent-brass-strong)]">
                    <strong>Day-Tier Rank Cap:</strong>{' '}
                    {cleanSpoilerText(abl.rankCapNote, spoilerSafe)}
                  </p>

                  <p className="text-xs text-[var(--text-secondary)]">
                    <strong>Drop Sources:</strong>{' '}
                    {cleanSpoilerText(abl.dropSources, spoilerSafe)}
                  </p>

                  <p className="text-xs text-[var(--text-primary)]">
                    <strong>Sorcery Synthesis Passives:</strong>{' '}
                    {cleanSpoilerText(abl.synthesisPassives, spoilerSafe)}
                  </p>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    <strong>Tactical Use:</strong>{' '}
                    {cleanSpoilerText(abl.tacticalUse, spoilerSafe)}
                  </p>

                  {abl.linkedBestiaryIds && abl.linkedBestiaryIds.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[11px] font-clock font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        Bestiary:
                      </span>
                      {abl.linkedBestiaryIds.map((enemyId) => (
                        <button
                          key={enemyId}
                          type="button"
                          onClick={() => onJumpToBestiary(enemyId)}
                          className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold lr-btn-ghost"
                        >
                          <LibraEyeIcon className="w-3.5 h-3.5 text-[var(--accent-brass-strong)] shrink-0" />
                          <span>{formatBestiaryIdLabel(enemyId, spoilerSafe)}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}

          {/* Pagination Control at 60 */}
          {visibleCount < activeTotal && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="lr-touch-target lr-bevel-cta px-5 py-2.5 text-xs"
              >
                <SchemaGarbIcon className="w-4 h-4 shrink-0" />
                <span>Show More ({activeTotal - visibleCount} remaining)</span>
              </button>
            </div>
          )}
        </>
      )}
      </div>

      <ScratchpadBox
        noteKey="gear-notes"
        label="Garb, Gear & Synthesis Notes"
        placeholder="Track target synthesis passives, NG+ Forge materials, or missing accessories..."
      />
    </div>
  );
}
