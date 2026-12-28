import { AlertTriangle, Clock, Search, X } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { SIDE_QUESTS } from '../../data/sideQuests';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollElementIntoView } from '../../lib/spoiler';
import type { LrRegion } from '../../types/guide';
import { LrCheckbox } from '../ui/LrCheckbox';

export interface SimpleJumpRequest {
  anchorId: string;
  nonce: number;
}

interface SideQuestsViewProps {
  jumpRequest: SimpleJumpRequest | null;
}

const REGION_TABS: readonly ('All' | LrRegion)[] = [
  'All',
  'Luxerion',
  'Yusnaan',
  'Wildlands',
  'Dead Dunes',
];

const REGION_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = { All: SIDE_QUESTS.length };
  for (const sq of SIDE_QUESTS) {
    counts[sq.region] = (counts[sq.region] ?? 0) + 1;
  }
  return counts;
})();

const SIDE_QUESTS_INDEXED = SIDE_QUESTS.map((sq) => {
  const raw = `${sq.number} ${sq.name} ${sq.region} ${sq.giver} ${sq.timeWindow} ${sq.availableDays} ${sq.summary} ${sq.missableNote ?? ''}`;
  return {
    entry: sq,
    rawHaystack: raw.toLowerCase(),
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
  };
});

export function SideQuestsView({ jumpRequest }: SideQuestsViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [region, setRegion] = useState<'All' | LrRegion>('All');
  const [query, setQuery] = useState('');
  const [missableOnly, setMissableOnly] = useState(false);
  const [uncheckedOnly, setUncheckedOnly] = useState(false);
  const handledNonceRef = useRef<number | null>(null);
  const searchId = useId();
  const spoilerSafe = state.preferences.spoilerSafe;

  const doneCount = useMemo(
    () => SIDE_QUESTS.filter((sq) => isChecked(sq.id)).length,
    [isChecked],
  );

  useEffect(() => {
    if (!jumpRequest?.anchorId || handledNonceRef.current === jumpRequest.nonce) return;
    handledNonceRef.current = jumpRequest.nonce;
    setRegion('All');
    setQuery('');
    setMissableOnly(false);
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
    for (const item of SIDE_QUESTS_INDEXED) {
      const sq = item.entry;
      if (region !== 'All' && sq.region !== region) continue;
      if (missableOnly && !sq.missableNote && !sq.tags.includes('missable')) continue;
      if (checkedForFilter && Object.prototype.hasOwnProperty.call(checkedForFilter, sq.id)) {
        continue;
      }
      if (q) {
        const hay = spoilerSafe ? item.safeHaystack : item.rawHaystack;
        if (!hay.includes(q)) continue;
      }
      out.push(sq);
    }
    return out;
  }, [region, query, missableOnly, checkedForFilter, spoilerSafe]);

  const jumpDirect = (id: string) => {
    setRegion('All');
    setQuery('');
    setMissableOnly(false);
    setUncheckedOnly(false);
    window.requestAnimationFrame(() => {
      scrollElementIntoView(document.getElementById(id));
    });
  };

  return (
    <div className="space-y-5">
      {/* Header Plate */}
      <section className="lr-plate lr-boss-bar p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
              Eradia &amp; Extra Day Tracker
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)] mt-0.5">
              All 66 Side Quests
            </h2>
          </div>
          <span className="font-clock text-base font-bold text-[var(--accent-brass-strong)]">
            {doneCount} / {SIDE_QUESTS.length} complete
          </span>
        </div>

        {/* Explicit Mutual Exclusion & NG+ Callout */}
        <div className="callout-crimson p-3.5 space-y-2 text-xs text-[var(--text-secondary)]">
          <div className="flex items-center gap-2 font-clock font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Single-Playthrough Cap: 64 on NG1 · 65 on NG+</span>
          </div>
          <p className="text-[var(--text-primary)] leading-relaxed">
            <strong>The Avid Reader (#13)</strong> and <strong>To Save the Sinless (#14)</strong>{' '}
            are mutually exclusive: you must intentionally read the journal and fail{' '}
            <em>The Avid Reader</em> to unlock <em>To Save the Sinless</em>.{' '}
            <strong>Last One Standing (#59)</strong> requires all 31 Ω Last Ones (including 3 Final
            Day exclusives) plus Cactair, so it can only be turned in on <strong>New Game+</strong>.
          </p>
          <div className="flex flex-wrap gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => jumpDirect('sq-13')}
              className="lr-touch-target px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              Jump: #13 The Avid Reader
            </button>
            <button
              type="button"
              onClick={() => jumpDirect('sq-14')}
              className="lr-touch-target px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              Jump: #14 To Save the Sinless
            </button>
            <button
              type="button"
              onClick={() => jumpDirect('sq-59')}
              className="lr-touch-target px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              Jump: #59 Last One Standing (NG+)
            </button>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="lr-plate-subtle p-3.5 space-y-3">
        <search className="relative flex items-center">
          <label htmlFor={searchId} className="sr-only">
            Filter side quests by name, giver, or reward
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
            placeholder="Filter by quest name, NPC giver, time window, or reward..."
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
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by region">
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
              aria-pressed={missableOnly}
              onClick={() => setMissableOnly((prev) => !prev)}
              className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                missableOnly ? 'lr-btn-active' : 'lr-btn-ghost'
              }`}
            >
              Missable / Failable Only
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
          Showing {filtered.length} of {SIDE_QUESTS.length} Side Quests
        </div>
      </section>

      {/* Quest Cards */}
      {filtered.length === 0 ? (
        <div className="lr-plate-inset p-6 text-center text-sm text-[var(--text-secondary)]">
          No Side Quests match your current filters.
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((sq) => {
            const checked = isChecked(sq.id);
            const isMissable = Boolean(sq.missableNote) || sq.tags.includes('missable');
            return (
              <li
                key={sq.id}
                id={sq.id}
                className={`lr-anchor lr-plate-subtle p-4 space-y-2.5 ${checked ? 'opacity-80' : ''}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-clock text-xs font-bold px-2 py-0.5 bg-[var(--bg-elevated)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                      #{String(sq.number).padStart(2, '0')}
                    </span>
                    <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                      {sq.region}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-clock font-semibold bg-[var(--accent-brass-soft)] text-[var(--accent-brass-strong)]">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span>{sq.timeWindow}</span>
                    </span>
                    <span className="px-2 py-0.5 text-[11px] font-clock font-bold text-[var(--text-primary)] bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                      {sq.eradiaReward}
                    </span>
                    {isMissable && (
                      <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                        Missable
                      </span>
                    )}
                    {sq.ngPlusOnly && (
                      <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                        NG+ Turn-In
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-clock text-[var(--text-muted)]">
                    {sq.availableDays}
                  </span>
                </div>

                <LrCheckbox
                  id={`chk-${sq.id}`}
                  checked={checked}
                  onChange={() => toggleChecked(sq.id)}
                  label={
                    <span className="text-base font-bold text-[var(--text-primary)]">
                      {cleanSpoilerText(sq.name, spoilerSafe)}
                    </span>
                  }
                />

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed pl-7">
                  {cleanSpoilerText(sq.summary, spoilerSafe)}
                </p>

                <dl className="pl-7 grid sm:grid-cols-3 gap-2 text-xs">
                  <div className="lr-plate-inset px-2.5 py-1.5">
                    <dt className="font-clock text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Quest Giver
                    </dt>
                    <dd className="text-[var(--text-primary)] font-medium mt-0.5">
                      {cleanSpoilerText(sq.giver, spoilerSafe)}
                    </dd>
                  </div>
                  <div className="lr-plate-inset px-2.5 py-1.5">
                    <dt className="font-clock text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Stat Bonus
                    </dt>
                    <dd className="text-[var(--text-primary)] font-medium mt-0.5">
                      {sq.statReward}
                    </dd>
                  </div>
                  <div className="lr-plate-inset px-2.5 py-1.5">
                    <dt className="font-clock text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Gil Reward
                    </dt>
                    <dd className="text-[var(--text-primary)] font-medium mt-0.5">
                      {sq.gilReward}
                    </dd>
                  </div>
                </dl>

                {sq.missableNote && (
                  <div className="ml-7 callout-crimson px-3 py-2 text-xs text-[var(--text-primary)]">
                    <strong>Cutoff / Fail Risk:</strong> {cleanSpoilerText(sq.missableNote, spoilerSafe)}
                  </div>
                )}

                {sq.mutuallyExclusiveWith && (
                  <div className="ml-7 callout-brass px-3 py-2 text-xs text-[var(--text-primary)]">
                    <strong>Mutually Exclusive With:</strong> {sq.mutuallyExclusiveWith}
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
