import { ChevronDown, ChevronUp } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  TREASURE_SPHERES,
  TREASURE_SPHERE_NG_PLUS_RULES,
  TREASURE_SPHERE_REGION_META,
  TREASURE_SPHERE_REGION_ORDER,
  type TreasureSphereEntry,
  type TreasureSphereKind,
  type TreasureSphereRegion,
} from '../../data/treasureSpheres';
import { cleanSpoilerText, scrollElementIntoView } from '../../lib/spoiler';
import { ArkChestIcon } from '../ui/GameIcons';
import type { SimpleJumpRequest } from './SideQuestsView';

interface TreasureSpheresPanelProps {
  query: string;
  spoilerSafe: boolean;
  focusRequest?: SimpleJumpRequest | null;
}

type KindFilter = 'all' | 'head-accessory' | 'arm-accessory' | 'ability' | 'locked' | 'key-notes';

const KIND_LABELS: Record<TreasureSphereKind, string> = {
  'head-accessory': 'Head Accessory',
  'arm-accessory': 'Armband',
  ability: 'Ability Card',
  weapon: 'Weapon',
  'key-item': 'Key Item',
  notes: 'Libra Notes',
  'consumable-gil': 'Recovery / Gil',
};

const KIND_FILTERS: readonly { id: KindFilter; label: string }[] = [
  { id: 'all', label: 'All Types' },
  { id: 'head-accessory', label: 'Head (NG+ Upgrade)' },
  { id: 'arm-accessory', label: 'Armbands' },
  { id: 'ability', label: 'Ability Cards' },
  { id: 'locked', label: 'EP / Crux / Locked' },
  { id: 'key-notes', label: 'Keys & Notes' },
];

const INITIAL_OPEN_REGIONS: Record<TreasureSphereRegion, boolean> = {
  Luxerion: true,
  Yusnaan: false,
  Wildlands: false,
  'Dead Dunes': false,
  'Ultimate Lair': false,
  'Final Day': false,
};

const ALL_OPEN_REGIONS: Record<TreasureSphereRegion, boolean> = {
  Luxerion: true,
  Yusnaan: true,
  Wildlands: true,
  'Dead Dunes': true,
  'Ultimate Lair': true,
  'Final Day': true,
};

const ALL_CLOSED_REGIONS: Record<TreasureSphereRegion, boolean> = {
  Luxerion: false,
  Yusnaan: false,
  Wildlands: false,
  'Dead Dunes': false,
  'Ultimate Lair': false,
  'Final Day': false,
};

const SPHERES_INDEXED = TREASURE_SPHERES.map((sphere) => {
  const raw = `${sphere.region} ${sphere.subArea} ${sphere.locationDetail} ${sphere.itemName} ${sphere.itemEffect ?? ''} ${sphere.ngPlusOutcome} ${sphere.lockOrCost ?? ''} ${sphere.accessAndCutoff}`;
  return {
    sphere,
    rawHaystack: raw.toLowerCase(),
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
  };
});

function matchesKindFilter(sphere: TreasureSphereEntry, filter: KindFilter): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'head-accessory':
      return sphere.kind === 'head-accessory';
    case 'arm-accessory':
      return sphere.kind === 'arm-accessory';
    case 'ability':
      return sphere.kind === 'ability';
    case 'locked':
      return Boolean(sphere.lockOrCost);
    case 'key-notes':
      return sphere.kind === 'key-item' || sphere.kind === 'notes';
  }
}

export function TreasureSpheresPanel({
  query,
  spoilerSafe,
  focusRequest,
}: TreasureSpheresPanelProps) {
  const [regionFilter, setRegionFilter] = useState<'All' | TreasureSphereRegion>('All');
  const [kindFilter, setKindFilter] = useState<KindFilter>('all');
  const [showNgRules, setShowNgRules] = useState(false);
  const [openRegions, setOpenRegions] =
    useState<Record<TreasureSphereRegion, boolean>>(INITIAL_OPEN_REGIONS);

  const handledNonceRef = useRef<number | null>(null);
  const wasFilteredRef = useRef(false);
  const regionBaseId = useId();

  const q = query.trim().toLowerCase();
  const isFiltered = Boolean(q || regionFilter !== 'All' || kindFilter !== 'all');

  // Auto-expand regions when entering a search/filter state without locking manual toggles.
  useEffect(() => {
    if (isFiltered) {
      setOpenRegions(ALL_OPEN_REGIONS);
    } else if (wasFilteredRef.current) {
      setOpenRegions(INITIAL_OPEN_REGIONS);
    }
    wasFilteredRef.current = isFiltered;
  }, [isFiltered, q, regionFilter, kindFilter]);

  useEffect(() => {
    const anchorId = focusRequest?.anchorId;
    if (!anchorId || !anchorId.startsWith('sph-') || handledNonceRef.current === focusRequest.nonce) {
      return;
    }
    const target = TREASURE_SPHERES.find((s) => s.id === anchorId);
    if (!target) return;
    handledNonceRef.current = focusRequest.nonce;
    setRegionFilter('All');
    setKindFilter('all');
    setOpenRegions((prev) => ({ ...prev, [target.region]: true }));
    let innerRaf = 0;
    const outerRaf = window.requestAnimationFrame(() => {
      innerRaf = window.requestAnimationFrame(() => {
        scrollElementIntoView(document.getElementById(anchorId));
      });
    });
    return () => {
      window.cancelAnimationFrame(outerRaf);
      if (innerRaf) window.cancelAnimationFrame(innerRaf);
    };
  }, [focusRequest]);

  const grouped = useMemo(() => {
    const byRegion = new Map<TreasureSphereRegion, TreasureSphereEntry[]>();
    for (const region of TREASURE_SPHERE_REGION_ORDER) {
      byRegion.set(region, []);
    }
    for (const row of SPHERES_INDEXED) {
      const s = row.sphere;
      if (regionFilter !== 'All' && s.region !== regionFilter) continue;
      if (!matchesKindFilter(s, kindFilter)) continue;
      if (q) {
        const hay = spoilerSafe ? row.safeHaystack : row.rawHaystack;
        if (!hay.includes(q)) continue;
      }
      byRegion.get(s.region)!.push(s);
    }
    return TREASURE_SPHERE_REGION_ORDER.map((region) => ({
      region,
      meta: TREASURE_SPHERE_REGION_META[region],
      items: byRegion.get(region) ?? [],
    })).filter((group) => group.items.length > 0);
  }, [regionFilter, kindFilter, q, spoilerSafe]);

  const totalMatching = useMemo(
    () => grouped.reduce((sum, g) => sum + g.items.length, 0),
    [grouped],
  );

  const allOpen = grouped.length > 0 && grouped.every((g) => openRegions[g.region]);

  const toggleAllRegions = () => {
    setOpenRegions(allOpen ? ALL_CLOSED_REGIONS : ALL_OPEN_REGIONS);
  };

  return (
    <div className="space-y-4">
      {/* Intro & Collapsible NG+ Upgrade Rules */}
      <section className="lr-plate-subtle p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-1.5 text-lg font-display font-bold text-[var(--text-primary)]">
              <ArkChestIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
              <span>Regional Field Treasure Spheres &amp; NG+ Upgrade Rules</span>
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              All {TREASURE_SPHERES.length} spheres across the four continents (112 field spheres) plus
              Ultimate Lair Floors 29–32 and Final Day sanctuaries.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-expanded={showNgRules}
              onClick={() => setShowNgRules((prev) => !prev)}
              className="lr-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              <span>{showNgRules ? 'Hide NG+ Sphere Rules' : 'NG+ Sphere & Ability Rules'}</span>
              {showNgRules ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
            {grouped.length > 0 && (
              <button
                type="button"
                onClick={toggleAllRegions}
                className="lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
              >
                {allOpen ? 'Collapse All Regions' : 'Expand All Regions'}
              </button>
            )}
          </div>
        </div>

        {showNgRules && (
          <div className="pt-3 border-t border-[var(--border-subtle)] grid md:grid-cols-2 gap-2.5 text-xs">
            {TREASURE_SPHERE_NG_PLUS_RULES.map((rule) => (
              <div key={rule.category} className="lr-plate-inset p-3 space-y-1">
                <h4 className="font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                  {rule.category}
                </h4>
                <p className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">First Run:</strong>{' '}
                  {cleanSpoilerText(rule.firstRun, spoilerSafe)}
                </p>
                <p className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">New Game+:</strong>{' '}
                  {cleanSpoilerText(rule.repeatRuns, spoilerSafe)}
                </p>
                <p className="text-[var(--text-muted)]">
                  {cleanSpoilerText(rule.tip, spoilerSafe)}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Region & Type Filters */}
        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter treasure spheres by region">
            {(['All', ...TREASURE_SPHERE_REGION_ORDER] as const).map((reg) => (
              <button
                key={reg}
                type="button"
                aria-pressed={regionFilter === reg}
                onClick={() => setRegionFilter(reg)}
                className={`lr-touch-target px-2.5 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                  regionFilter === reg ? 'lr-btn-active' : 'lr-btn-ghost'
                }`}
              >
                {reg === 'All' ? `All Regions (${TREASURE_SPHERES.length})` : reg}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter treasure spheres by content type">
            {KIND_FILTERS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={kindFilter === opt.id}
                onClick={() => setKindFilter(opt.id)}
                className={`lr-touch-target px-2.5 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                  kindFilter === opt.id ? 'lr-btn-active' : 'lr-btn-ghost'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <p role="status" className="text-xs font-clock text-[var(--text-muted)]">
          Showing {totalMatching} of {TREASURE_SPHERES.length} treasure spheres across {grouped.length}{' '}
          {grouped.length === 1 ? 'area' : 'areas'}
        </p>
      </section>

      {/* Accessible Collapsible Regional Sections */}
      {grouped.length === 0 ? (
        <div className="lr-plate-inset p-6 text-center text-sm text-[var(--text-secondary)]">
          No treasure spheres match your current search or filters.
        </div>
      ) : (
        <div className="space-y-3">
          {grouped.map((group) => {
            const isOpen = openRegions[group.region];
            const slug = group.region.toLowerCase().replace(/\s+/g, '-');
            const headingId = `${regionBaseId}-heading-${slug}`;
            const panelId = `${regionBaseId}-panel-${slug}`;

            return (
              <section
                key={group.region}
                aria-labelledby={headingId}
                className="lr-plate-subtle"
              >
                <h3 id={headingId} className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenRegions((prev) => ({ ...prev, [group.region]: !prev[group.region] }))
                    }
                    className="lr-touch-target w-full text-left px-4 py-3 flex flex-wrap items-center justify-between gap-2 hover:bg-[var(--bg-elevated)] transition-colors"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <span className="font-display text-lg font-bold text-[var(--text-primary)] block">
                        {group.region}
                      </span>
                      <span className="text-xs text-[var(--text-secondary)] font-normal block">
                        {cleanSpoilerText(group.meta.summary, spoilerSafe)}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 shrink-0">
                      <span className="lr-seal lr-seal-brass">
                        {group.items.length} {group.items.length === 1 ? 'Sphere' : 'Spheres'}
                      </span>
                      {isOpen ? (
                        <ChevronUp
                          className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <ChevronDown
                          className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-4 pb-4 pt-2 border-t border-[var(--border-subtle)]"
                  >
                    <ul className="grid md:grid-cols-2 gap-2.5">
                      {group.items.map((sphere) => (
                        <li
                          key={sphere.id}
                          id={sphere.id}
                          className="lr-anchor lr-plate-inset p-3 space-y-1.5 text-xs"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-1.5">
                            <h4 className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                              {cleanSpoilerText(sphere.itemName, spoilerSafe)}
                            </h4>
                            <div className="flex flex-wrap items-center gap-1">
                              <span
                                className={`lr-seal ${
                                  sphere.kind === 'head-accessory' ? 'lr-seal-brass' : ''
                                }`}
                              >
                                {KIND_LABELS[sphere.kind]}
                              </span>
                              {sphere.lockOrCost && (
                                <span className="lr-seal lr-seal-brass">
                                  {cleanSpoilerText(sphere.lockOrCost, spoilerSafe)}
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="font-clock text-[11px] font-bold text-[var(--accent-brass-strong)]">
                            {cleanSpoilerText(sphere.subArea, spoilerSafe)}
                          </p>

                          <p className="text-[var(--text-primary)] leading-relaxed">
                            {cleanSpoilerText(sphere.locationDetail, spoilerSafe)}
                          </p>

                          {sphere.itemEffect && (
                            <p className="text-[var(--text-secondary)]">
                              <strong>Effect:</strong>{' '}
                              {cleanSpoilerText(sphere.itemEffect, spoilerSafe)}
                            </p>
                          )}

                          <p className="text-[var(--text-secondary)]">
                            <strong>NG+ / Repeat:</strong>{' '}
                            {cleanSpoilerText(sphere.ngPlusOutcome, spoilerSafe)}
                          </p>

                          <p className="text-[var(--text-muted)]">
                            <strong>Access:</strong>{' '}
                            {cleanSpoilerText(sphere.accessAndCutoff, spoilerSafe)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
