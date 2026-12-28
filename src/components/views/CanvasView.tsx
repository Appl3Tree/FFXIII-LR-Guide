import { AlertTriangle, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { CANVAS_OF_PRAYERS } from '../../data/canvasOfPrayers';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollElementIntoView } from '../../lib/spoiler';
import type { LrRegion } from '../../types/guide';
import { LrCheckbox } from '../ui/LrCheckbox';
import type { SimpleJumpRequest } from './SideQuestsView';

interface CanvasViewProps {
  jumpRequest: SimpleJumpRequest | null;
}

const REGION_TABS: readonly ('All' | LrRegion)[] = [
  'All',
  'Luxerion',
  'Yusnaan',
  'Wildlands',
  'Dead Dunes',
  'Global',
];

const ETHER_QUEST_IDS = [
  { id: 'cop-04', label: 'Trapped (Luxerion)' },
  { id: 'cop-27', label: 'Ultimate Craving (Yusnaan)' },
  { id: 'cop-50', label: "What's in a Brew (Wildlands)" },
  { id: 'cop-56', label: 'Desert Cleanup (Dead Dunes)' },
] as const;

const ROADWORKS_IDS = [
  { id: 'cop-81', label: 'Roadworks I' },
  { id: 'cop-82', label: 'Roadworks II' },
  { id: 'cop-83', label: 'Roadworks III' },
] as const;

const REGION_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = { All: CANVAS_OF_PRAYERS.length };
  for (const cop of CANVAS_OF_PRAYERS) {
    counts[cop.region] = (counts[cop.region] ?? 0) + 1;
  }
  return counts;
})();

const CANVAS_INDEXED = CANVAS_OF_PRAYERS.map((cop) => {
  const raw = `${cop.name} ${cop.region} ${cop.requirements} ${cop.specialReward ?? ''} ${cop.prerequisite ?? ''} ${cop.extinctionWarning ?? ''}`;
  return {
    entry: cop,
    rawHaystack: raw.toLowerCase(),
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
  };
});

export function CanvasView({ jumpRequest }: CanvasViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [region, setRegion] = useState<'All' | LrRegion>('All');
  const [query, setQuery] = useState('');
  const [extinctionOnly, setExtinctionOnly] = useState(false);
  const [uncheckedOnly, setUncheckedOnly] = useState(false);
  const handledNonceRef = useRef<number | null>(null);
  const searchId = useId();
  const spoilerSafe = state.preferences.spoilerSafe;

  const doneCount = useMemo(
    () => CANVAS_OF_PRAYERS.filter((c) => isChecked(c.id)).length,
    [isChecked],
  );

  useEffect(() => {
    if (!jumpRequest?.anchorId || handledNonceRef.current === jumpRequest.nonce) return;
    handledNonceRef.current = jumpRequest.nonce;
    setRegion('All');
    setQuery('');
    setExtinctionOnly(false);
    setUncheckedOnly(false);
    const id = jumpRequest.anchorId;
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

  const checkedForFilter = uncheckedOnly ? state.checked : null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = [];
    for (const item of CANVAS_INDEXED) {
      const cop = item.entry;
      if (region !== 'All' && cop.region !== region) continue;
      if (extinctionOnly && !cop.extinctionWarning) continue;
      if (checkedForFilter && Object.prototype.hasOwnProperty.call(checkedForFilter, cop.id)) {
        continue;
      }
      if (q) {
        const hay = spoilerSafe ? item.safeHaystack : item.rawHaystack;
        if (!hay.includes(q)) continue;
      }
      out.push(cop);
    }
    return out;
  }, [region, query, extinctionOnly, checkedForFilter, spoilerSafe]);

  const jumpDirect = (id: string) => {
    setRegion('All');
    setQuery('');
    setExtinctionOnly(false);
    setUncheckedOnly(false);
    window.requestAnimationFrame(() => {
      scrollElementIntoView(document.getElementById(id));
    });
  };

  return (
    <div className="space-y-5">
      {/* Header & Priority Highlights */}
      <section className="lr-plate lr-boss-bar p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
              Chocolina Noticeboard Tasks
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)] mt-0.5">
              All 83 Canvas of Prayers
            </h2>
          </div>
          <span className="font-clock text-base font-bold text-[var(--accent-brass-strong)]">
            {doneCount} / {CANVAS_OF_PRAYERS.length} complete
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          Canvas tasks never grant Eradia and do not count toward the Day 13 Extra Day threshold
          (except <em>Key to Her Heart</em> for MQ 5-3), but they provide vital stat growth,
          adornments, FFXIV gear, and 4 one-time Ethers. Always finish monster-drop tasks before
          driving a species extinct!
        </p>

        {/* Highlight Strip: 4 Ether Quests & Roadworks I–III */}
        <div className="grid md:grid-cols-2 gap-3">
          <div className="callout-brass p-3 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>4 One-Time Ether Quests (EP Recovery)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ETHER_QUEST_IDS.map((eq) => {
                const done = isChecked(eq.id);
                return (
                  <button
                    key={eq.id}
                    type="button"
                    onClick={() => jumpDirect(eq.id)}
                    className={`lr-touch-target px-2.5 py-1 text-[11px] font-clock font-bold ${
                      done ? 'lr-btn-active' : 'lr-btn-ghost'
                    }`}
                  >
                    {done ? '✓ ' : ''}
                    {eq.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="callout-slate p-3 space-y-2">
            <div className="text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              Day 9+ Roadworks I–III (FFXIV Gear &amp; Major Routes)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ROADWORKS_IDS.map((rw) => {
                const done = isChecked(rw.id);
                return (
                  <button
                    key={rw.id}
                    type="button"
                    onClick={() => jumpDirect(rw.id)}
                    className={`lr-touch-target px-2.5 py-1 text-[11px] font-clock font-bold ${
                      done ? 'lr-btn-active' : 'lr-btn-ghost'
                    }`}
                  >
                    {done ? '✓ ' : ''}
                    {rw.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="lr-plate-subtle p-3.5 space-y-3">
        <search className="relative flex items-center">
          <label htmlFor={searchId} className="sr-only">
            Filter Canvas of Prayers quests
          </label>
          <Search
            className="w-4 h-4 text-[var(--text-muted)] absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by quest name, drop item, monster, Ether, or FFXIV reward..."
            className="w-full pl-9 pr-20 py-2.5 text-base sm:text-sm lr-control placeholder:text-[var(--text-muted)]"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="lr-touch-target absolute right-1.5 inline-flex items-center gap-1 px-2 py-1 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              <X className="w-3 h-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </search>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter Canvas region">
            {REGION_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={region === tab}
                onClick={() => setRegion(tab)}
                className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                  region === tab ? 'lr-btn-active' : 'lr-btn-ghost'
                }`}
              >
                {tab} ({REGION_COUNTS[tab] ?? 0})
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={extinctionOnly}
              onClick={() => setExtinctionOnly((prev) => !prev)}
              className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                extinctionOnly ? 'lr-btn-active' : 'lr-btn-ghost'
              }`}
            >
              Extinction Risk Only
            </button>
            <button
              type="button"
              aria-pressed={uncheckedOnly}
              onClick={() => setUncheckedOnly((prev) => !prev)}
              className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                uncheckedOnly ? 'lr-btn-active' : 'lr-btn-ghost'
              }`}
            >
              Unchecked Only
            </button>
          </div>
        </div>

        <div className="text-xs font-clock text-[var(--text-muted)]">
          Showing {filtered.length} of {CANVAS_OF_PRAYERS.length} Canvas tasks
        </div>
      </section>

      {/* Canvas List */}
      {filtered.length === 0 ? (
        <div className="lr-plate-inset p-6 text-center text-sm text-[var(--text-secondary)]">
          No Canvas of Prayers tasks match your current filters.
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((cop) => {
            const checked = isChecked(cop.id);
            const isEther = ETHER_QUEST_IDS.some((e) => e.id === cop.id);
            const isRoadworks = ROADWORKS_IDS.some((r) => r.id === cop.id);

            return (
              <li
                key={cop.id}
                id={cop.id}
                className={`lr-anchor lr-plate-subtle p-4 space-y-2.5 ${checked ? 'opacity-80' : ''}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                      {cop.region}
                    </span>
                    {isEther && (
                      <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                        Ether Reward
                      </span>
                    )}
                    {isRoadworks && (
                      <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                        FFXIV Gear &amp; Route
                      </span>
                    )}
                    {cop.extinctionWarning && (
                      <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                        Extinction Risk
                      </span>
                    )}
                  </div>
                  {cop.prerequisite && (
                    <span className="text-xs font-clock text-[var(--text-muted)]">
                      Unlock: {cleanSpoilerText(cop.prerequisite, spoilerSafe)}
                    </span>
                  )}
                </div>

                <LrCheckbox
                  id={`chk-${cop.id}`}
                  checked={checked}
                  onChange={() => toggleChecked(cop.id)}
                  label={
                    <span className="text-base font-bold text-[var(--text-primary)]">
                      {cleanSpoilerText(cop.name, spoilerSafe)}
                    </span>
                  }
                />

                <dl className="pl-7 grid sm:grid-cols-3 gap-2 text-xs">
                  <div className="lr-plate-inset px-2.5 py-1.5 sm:col-span-2">
                    <dt className="font-clock text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Required Items / Action
                    </dt>
                    <dd className="text-[var(--text-primary)] font-medium mt-0.5">
                      {cleanSpoilerText(cop.requirements, spoilerSafe)}
                    </dd>
                  </div>
                  <div className="lr-plate-inset px-2.5 py-1.5">
                    <dt className="font-clock text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Stats &amp; Gil
                    </dt>
                    <dd className="text-[var(--text-primary)] font-medium mt-0.5">
                      {cop.statReward} · {cop.gilReward}
                    </dd>
                  </div>
                </dl>

                {cop.specialReward && (
                  <p className="pl-7 text-xs text-[var(--accent-brass-strong)] font-medium">
                    <strong>Special Reward:</strong> {cleanSpoilerText(cop.specialReward, spoilerSafe)}
                  </p>
                )}

                {cop.extinctionWarning && (
                  <div className="ml-7 callout-crimson px-3 py-2 text-xs text-[var(--text-primary)] flex items-start gap-2">
                    <AlertTriangle
                      className="w-3.5 h-3.5 text-[var(--accent-crimson-strong)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{cleanSpoilerText(cop.extinctionWarning, spoilerSafe)}</span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
