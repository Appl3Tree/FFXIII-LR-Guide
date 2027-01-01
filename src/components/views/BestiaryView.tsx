import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  BESTIARY_SCALING_NOTES,
  LR_BESTIARY,
  SLAUGHTERHOUSE_ARENA_VARIANTS,
  STORY_SCRIPTED_VARIANTS,
} from '../../data/bestiary';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollElementIntoView } from '../../lib/spoiler';
import type { LrAffinityElement, LrBestiaryCategory, LrRegion } from '../../types/guide';
import { ChronostasisBoltIcon, LibraEyeIcon } from '../ui/GameIcons';
import { SpoilerText } from '../ui/SpoilerText';
import type { SimpleJumpRequest } from './SideQuestsView';

interface BestiaryViewProps {
  jumpRequest: SimpleJumpRequest | null;
}

const CATEGORIES: readonly ('All' | LrBestiaryCategory)[] = [
  'All',
  'Chaos Beast',
  'Wild Monster',
  'Mechanical',
  'Main Boss',
  'Superboss',
];

const ELEMENTS: readonly LrAffinityElement[] = [
  'Fire',
  'Ice',
  'Lightning',
  'Wind',
  'Physical',
  'Magic',
];

const REGIONS: readonly ('All' | LrRegion)[] = [
  'All',
  'Luxerion',
  'Yusnaan',
  'Wildlands',
  'Dead Dunes',
  'Global',
  'Final Day',
];

const NUMBER_FMT = new Intl.NumberFormat('en-US');

const CATEGORY_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = { All: LR_BESTIARY.length };
  for (const enemy of LR_BESTIARY) {
    counts[enemy.category] = (counts[enemy.category] ?? 0) + 1;
  }
  return counts;
})();

const BESTIARY_INDEXED = LR_BESTIARY.map((enemy) => {
  const affText = ELEMENTS.map((el) => `${el} ${enemy.affinities[el]}`).join(' ');
  const tail = `${enemy.category} ${enemy.region} ${affText} ${enemy.staggerCondition} ${enemy.normalDrops} ${enemy.hardDrops ?? ''} ${enemy.omegaDrop ?? ''} ${enemy.dayScalingNote ?? ''}`;
  const safeName = enemy.spoilerSafeName ?? cleanSpoilerText(enemy.name, true);
  return {
    entry: enemy,
    rawHaystack: `${enemy.name} ${tail}`.toLowerCase(),
    safeHaystack: `${safeName} ${cleanSpoilerText(tail, true)}`.toLowerCase(),
  };
});

const ENEMY_CATEGORY_BY_ID = new Map(LR_BESTIARY.map((e) => [e.id, e.category]));

const ARENA_INDEXED = SLAUGHTERHOUSE_ARENA_VARIANTS.map((v) => {
  const raw = `${v.arenaName} ${v.scheduleLabel ?? ''} ${v.baseSpecies} ${v.scheduleAndQuests} ${v.reward} ${v.note ?? ''}`;
  return {
    entry: v,
    rawHaystack: raw.toLowerCase(),
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
  };
});

const STORY_INDEXED = STORY_SCRIPTED_VARIANTS.map((v) => {
  const raw = `${v.name} ${v.baseSpecies} ${v.encounter} ${v.differences}`;
  return {
    entry: v,
    rawHaystack: raw.toLowerCase(),
    safeHaystack: cleanSpoilerText(raw, true).toLowerCase(),
  };
});

function affinityChipClass(val: string): string {
  const lower = val.toLowerCase();
  if (lower.includes('weak')) {
    return 'bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald)] text-[var(--accent-emerald)]';
  }
  if (lower.includes('absorb') || lower.includes('immune')) {
    return 'bg-[var(--accent-crimson-soft)] border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]';
  }
  if (lower.includes('halv') || lower.includes('resist') || lower.includes('guard')) {
    return 'bg-[var(--accent-slate-soft)] border-[var(--border-subtle)] text-[var(--text-secondary)]';
  }
  if (lower.includes('varies') || lower.includes('phase') || lower.includes('shift')) {
    return 'bg-[var(--accent-brass-soft)] border-[var(--border-brass)] text-[var(--accent-brass-strong)]';
  }
  return 'bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)]';
}

export function BestiaryView({ jumpRequest }: BestiaryViewProps) {
  const { state } = useGuideProgress();
  const [category, setCategory] = useState<'All' | LrBestiaryCategory>('All');
  const [region, setRegion] = useState<'All' | LrRegion>('All');
  const [query, setQuery] = useState('');
  const [showScaling, setShowScaling] = useState(false);
  const [showArenaVariants, setShowArenaVariants] = useState(false);
  const [expandedTelegraphId, setExpandedTelegraphId] = useState<string | null>(null);

  const handledNonceRef = useRef<number | null>(null);
  const jumpRafRef = useRef<{ outer: number; inner: number }>({ outer: 0, inner: 0 });
  const searchId = useId();
  const regionId = useId();
  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (!jumpRequest?.anchorId || handledNonceRef.current === jumpRequest.nonce) return;
    handledNonceRef.current = jumpRequest.nonce;
    setCategory('All');
    setRegion('All');
    setQuery('');
    setExpandedTelegraphId(jumpRequest.anchorId);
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

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    const out = [];
    for (const item of BESTIARY_INDEXED) {
      const enemy = item.entry;
      if (category !== 'All' && enemy.category !== category) continue;
      if (region !== 'All' && enemy.region !== region) continue;
      if (q) {
        const hay = spoilerSafe ? item.safeHaystack : item.rawHaystack;
        if (!hay.includes(q)) continue;
      }
      out.push(enemy);
    }
    return out;
  }, [category, region, q, spoilerSafe]);

  useEffect(() => {
    const rafs = jumpRafRef.current;
    return () => {
      if (rafs.outer) window.cancelAnimationFrame(rafs.outer);
      if (rafs.inner) window.cancelAnimationFrame(rafs.inner);
    };
  }, []);

  const filteredArena = useMemo(() => {
    if (region !== 'All' && region !== 'Yusnaan') return [];
    return ARENA_INDEXED.filter((row) => {
      if (category !== 'All' && ENEMY_CATEGORY_BY_ID.get(row.entry.baseEnemyId) !== category) {
        return false;
      }
      if (!q) return true;
      return (spoilerSafe ? row.safeHaystack : row.rawHaystack).includes(q);
    }).map((row) => row.entry);
  }, [category, region, q, spoilerSafe]);

  const filteredStory = useMemo(() => {
    return STORY_INDEXED.filter((row) => {
      if (region !== 'All' && row.entry.region !== region) return false;
      if (category !== 'All' && ENEMY_CATEGORY_BY_ID.get(row.entry.baseEnemyId) !== category) {
        return false;
      }
      if (!q) return true;
      return (spoilerSafe ? row.safeHaystack : row.rawHaystack).includes(q);
    }).map((row) => row.entry);
  }, [category, region, q, spoilerSafe]);

  const variantMatchCount = filteredArena.length + filteredStory.length;
  const variantSectionTitle =
    filteredArena.length > 0 && filteredStory.length > 0
      ? 'Slaughterhouse Arena & Story Encounter Variants'
      : filteredArena.length > 0
        ? 'Slaughterhouse Arena Variants'
        : 'Story Encounter Variants';

  const jumpToBaseSpecies = (baseEnemyId: string) => {
    setCategory('All');
    setRegion('All');
    setQuery('');
    if (jumpRafRef.current.outer) window.cancelAnimationFrame(jumpRafRef.current.outer);
    if (jumpRafRef.current.inner) window.cancelAnimationFrame(jumpRafRef.current.inner);
    jumpRafRef.current.outer = window.requestAnimationFrame(() => {
      jumpRafRef.current.outer = 0;
      jumpRafRef.current.inner = window.requestAnimationFrame(() => {
        jumpRafRef.current.inner = 0;
        scrollElementIntoView(document.getElementById(baseEnemyId));
      });
    });
  };

  return (
    <div className="space-y-5">
      {/* Header & Collapsible HP Scaling Reference */}
      <section className="lr-plate p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
              <LibraEyeIcon className="w-4 h-4 shrink-0" />
              <span>Enemy Stats and Battle Tips</span>
            </span>
            <h2 className="text-2xl sm:text-[1.75rem] font-display font-bold text-[var(--text-primary)] mt-0.5">
              Complete Bestiary ({LR_BESTIARY.length} Foes)
            </h2>
          </div>
          <button
            type="button"
            aria-expanded={showScaling}
            onClick={() => setShowScaling((prev) => !prev)}
            className="lr-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
          >
            <LibraEyeIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
            <span>{showScaling ? 'Hide Day/Difficulty Scaling' : 'Day & Difficulty HP Scaling'}</span>
            {showScaling ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="lr-divider" aria-hidden="true" />

        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          Unless noted, HP is for Normal difficulty on Days 1–6. Each entry shows how the enemy takes
          all six types of damage, how to stagger it, and what it drops on Normal, on Hard, and as a Last One.
        </p>

        {showScaling && (
          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-3 text-xs">
            <div className="grid md:grid-cols-2 gap-3">
              <div className="lr-plate-inset p-3 space-y-2">
                <h3 className="font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                  Day HP Multipliers
                </h3>
                <ul className="space-y-1.5 text-[var(--text-secondary)]">
                  {BESTIARY_SCALING_NOTES.dayMultipliers.map((d) => (
                    <li key={d.days}>
                      <strong className="text-[var(--text-primary)]">{d.days}:</strong>{' '}
                      <span className="font-clock font-bold text-[var(--accent-brass-strong)]">
                        {d.hpMultiplier}
                      </span>{' '}
                      ({d.abilityDropRank}) — {cleanSpoilerText(d.note, spoilerSafe)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lr-plate-inset p-3 space-y-2">
                <h3 className="font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                  Difficulty Multipliers &amp; Stagger Wave
                </h3>
                <ul className="space-y-1.5 text-[var(--text-secondary)]">
                  {BESTIARY_SCALING_NOTES.difficultyMultipliers.map((m) => (
                    <li key={m.difficulty}>
                      <strong className="text-[var(--text-primary)]">{m.difficulty}:</strong>{' '}
                      <span className="font-clock font-bold text-[var(--accent-brass-strong)]">
                        {m.hpMultiplier}
                      </span>{' '}
                      — {m.note}
                    </li>
                  ))}
                </ul>
                <p className="pt-1 text-[var(--text-primary)]">
                  <strong>Stagger Wave:</strong> {BESTIARY_SCALING_NOTES.staggerWaveRule}
                </p>
              </div>
            </div>

            <div className="callout-brass p-3 space-y-1 text-[var(--text-secondary)]">
              <p>
                <strong className="text-[var(--text-primary)]">Fixed Boss Exceptions:</strong>{' '}
                {cleanSpoilerText(BESTIARY_SCALING_NOTES.fixedExceptions, spoilerSafe)}
              </p>
              <ul className="list-disc pl-4 space-y-0.5 pt-1">
                {BESTIARY_SCALING_NOTES.extinctionPoolNotes.map((note) => (
                  <li key={note}>{cleanSpoilerText(note, spoilerSafe)}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Search & Category / Region Filters */}
      <section className="lr-plate-subtle p-3.5 space-y-3">
        <div className="grid sm:grid-cols-[minmax(0,1fr)_190px] gap-2.5 items-end">
          <search className="relative flex items-center">
            <label htmlFor={searchId} className="sr-only">
              Search Bestiary by enemy name, weakness, stagger condition, or drop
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
              placeholder="Search foe, weakness (e.g. Fire Weak), stagger trigger, or item drop..."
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

          <div>
            <label
              htmlFor={regionId}
              className="block text-[11px] font-clock font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1"
            >
              Region
            </label>
            <select
              id={regionId}
              value={region}
              onChange={(e) => setRegion(e.target.value as 'All' | LrRegion)}
              className="w-full px-2.5 py-2 text-base sm:text-sm lr-control"
            >
              {REGIONS.map((reg) => (
                <option key={reg} value={reg}>
                  {reg === 'All' ? 'All Regions' : reg}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter Bestiary category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
              className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                category === cat ? 'lr-btn-active' : 'lr-btn-ghost'
              }`}
            >
              {cat} ({CATEGORY_COUNTS[cat] ?? 0})
            </button>
          ))}
        </div>

        <p role="status" className="text-xs font-clock text-[var(--text-muted)]">
          {filtered.length === 0 && variantMatchCount > 0
            ? `No main Bestiary rows match; showing ${variantMatchCount} Slaughterhouse or story ${variantMatchCount === 1 ? 'variant' : 'variants'} below`
            : `Showing ${filtered.length} of ${LR_BESTIARY.length} Bestiary entries`}
        </p>
      </section>

      {/* Open-by-Default Bestiary Plates */}
      {filtered.length === 0 && variantMatchCount === 0 ? (
        <div className="lr-plate-inset p-6 text-center text-sm text-[var(--text-secondary)]">
          No Bestiary entries match your current filters.
        </div>
      ) : filtered.length > 0 ? (
        <ul className="space-y-3.5">
          {filtered.map((enemy) => {
            const safeName = enemy.spoilerSafeName ?? cleanSpoilerText(enemy.name, true);
            const hasTelegraphs = Boolean(enemy.bossTelegraphs && enemy.bossTelegraphs.length > 0);

            return (
              <li
                key={enemy.id}
                id={enemy.id}
                className="lr-anchor lr-plate-subtle"
              >
                <div className="p-4 space-y-3">
                  {/* Top Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`lr-seal ${
                            enemy.isSuperboss || enemy.isBoss ? 'lr-seal-brass' : ''
                          }`}
                        >
                          {enemy.category}
                        </span>
                        <span className="lr-seal">{enemy.region}</span>
                        {enemy.isNgPlusHard && (
                          <span className="lr-seal lr-seal-brass">NG+ / Hard Variant</span>
                        )}
                      </div>

                      <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                        <SpoilerText
                          safe={safeName}
                          real={enemy.name}
                          spoilerSafe={spoilerSafe}
                        />
                      </h3>
                    </div>

                    <div className="sm:text-right sm:max-w-md font-clock text-xs space-y-0.5">
                      <div className="font-bold text-[var(--text-primary)]">
                        HP: {enemy.baseHp}
                      </div>
                      <div className="text-[var(--text-muted)]">
                        {enemy.extinctionCount !== null
                          ? `Extinction: ${NUMBER_FMT.format(enemy.extinctionCount)}`
                          : enemy.isBoss || enemy.isSuperboss
                            ? 'Boss / Unique'
                            : 'Non-extinguishable'}
                      </div>
                    </div>
                  </div>

                  {/* 6-Element Damage Affinity Chips */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5" aria-label="Damage affinities">
                    {ELEMENTS.map((el) => {
                      const val = enemy.affinities[el];
                      return (
                        <div
                          key={el}
                          className={`px-2 py-1.5 border rounded-[2px] text-center ${affinityChipClass(val)}`}
                        >
                          <div className="text-[10px] font-clock uppercase tracking-wider">
                            {el}
                          </div>
                          <div className="text-xs font-clock font-bold leading-tight mt-0.5">
                            {val}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Verbatim Stagger Condition */}
                  <div className="callout-brass px-3 py-2 text-xs sm:text-sm text-[var(--text-primary)] flex items-start gap-2">
                    <ChronostasisBoltIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-clock uppercase tracking-wider text-xs text-[var(--accent-brass-strong)] mr-1.5">
                        Stagger:
                      </strong>
                      <span>{cleanSpoilerText(enemy.staggerCondition, spoilerSafe)}</span>
                    </div>
                  </div>

                  {/* Normal / Hard / Omega Drops */}
                  <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
                    <div className="lr-plate-inset p-2.5">
                      <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        Normal Drops
                      </dt>
                      <dd className="text-[var(--text-primary)] mt-0.5 leading-relaxed">
                        {cleanSpoilerText(enemy.normalDrops, spoilerSafe)}
                      </dd>
                    </div>
                    {enemy.hardDrops && (
                      <div className="lr-plate-inset p-2.5">
                        <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          Hard Mode Drops
                        </dt>
                        <dd className="text-[var(--text-primary)] mt-0.5 leading-relaxed">
                          {cleanSpoilerText(enemy.hardDrops, spoilerSafe)}
                        </dd>
                      </div>
                    )}
                    {enemy.omegaDrop && (
                      <div className="lr-plate-inset p-2.5">
                        <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                          Omega (Ω) Last One Drop
                        </dt>
                        <dd className="text-[var(--text-primary)] mt-0.5 leading-relaxed">
                          {cleanSpoilerText(enemy.omegaDrop, spoilerSafe)}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {enemy.dayScalingNote && (
                    <p className="text-xs text-[var(--text-secondary)]">
                      <strong>Field / Scaling Note:</strong>{' '}
                      {cleanSpoilerText(enemy.dayScalingNote, spoilerSafe)}
                    </p>
                  )}

                  {/* Expandable Boss / Superboss Telegraphs */}
                  {hasTelegraphs && (
                    <details
                      open={expandedTelegraphId === enemy.id}
                      className="callout-crimson p-3"
                    >
                      <summary className="cursor-pointer font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)] select-none">
                        Boss Attacks &amp; Tips ({enemy.bossTelegraphs!.length})
                      </summary>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--text-primary)] list-disc pl-4 leading-relaxed">
                        {enemy.bossTelegraphs!.map((note) => (
                          <li key={note}>{cleanSpoilerText(note, spoilerSafe)}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}

      {/* Collapsible Slaughterhouse Arena & Story Scripted Variants */}
      {variantMatchCount > 0 && (
        <section aria-labelledby="arena-variants-heading" className="lr-plate p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3
                id="arena-variants-heading"
                className="text-lg font-display font-bold text-[var(--text-primary)]"
              >
                {variantSectionTitle} ({variantMatchCount})
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Yusnaan Slaughterhouse bouts (19:00–03:00, 10 in-game minutes per match, 10 wins for Queen of
                the Arena) drop no battle spoils and never reduce field extinction counts.
              </p>
            </div>
            {!q && (
              <button
                type="button"
                aria-expanded={showArenaVariants}
                onClick={() => setShowArenaVariants((prev) => !prev)}
                className="lr-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
              >
                <span>{showArenaVariants ? 'Hide Variants' : 'Show Arena & Story Variants'}</span>
                {showArenaVariants ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            )}
          </div>

          {(Boolean(q) || showArenaVariants) && (
            <div className="space-y-4 pt-2 border-t border-[var(--border-subtle)]">
              {filteredArena.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                    Yusnaan Slaughterhouse Arena Roster ({filteredArena.length})
                  </h4>
                  <ul className="grid md:grid-cols-2 gap-2.5">
                    {filteredArena.map((arena) => (
                      <li
                        key={arena.id}
                        id={arena.id}
                        className="lr-anchor lr-plate-inset p-3 space-y-1.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-sm font-bold text-[var(--text-primary)]">
                            {cleanSpoilerText(arena.arenaName, spoilerSafe)}
                          </span>
                          <div className="flex flex-wrap items-center gap-1">
                            {arena.scheduleLabel && (
                              <span className="lr-seal">Board: {arena.scheduleLabel}</span>
                            )}
                            <span className="lr-seal lr-seal-brass">Base: {arena.baseSpecies}</span>
                          </div>
                        </div>
                        <p className="text-[var(--text-secondary)]">
                          <strong>Schedule / Quests:</strong>{' '}
                          {cleanSpoilerText(arena.scheduleAndQuests, spoilerSafe)}
                        </p>
                        <p className="text-[var(--text-primary)]">
                          <strong>Prize:</strong> {cleanSpoilerText(arena.reward, spoilerSafe)}
                        </p>
                        {arena.note && (
                          <p className="text-[var(--accent-brass-strong)] font-medium">
                            {cleanSpoilerText(arena.note, spoilerSafe)}
                          </p>
                        )}
                        <div className="pt-0.5">
                          <button
                            type="button"
                            onClick={() => jumpToBaseSpecies(arena.baseEnemyId)}
                            className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold lr-btn-ghost"
                          >
                            <LibraEyeIcon className="w-3.5 h-3.5 text-[var(--accent-brass-strong)] shrink-0" />
                            <span>View {arena.baseSpecies} Stats</span>
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {filteredStory.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                    Story &amp; Scripted Variants ({filteredStory.length})
                  </h4>
                  <ul className="grid md:grid-cols-2 gap-2.5">
                    {filteredStory.map((story) => (
                      <li
                        key={story.id}
                        id={story.id}
                        className="lr-anchor lr-plate-inset p-3 space-y-1.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-sm font-bold text-[var(--text-primary)]">
                            {cleanSpoilerText(story.name, spoilerSafe)}
                          </span>
                          <span className="lr-seal">Base: {story.baseSpecies}</span>
                        </div>
                        <p className="text-[var(--text-secondary)]">
                          <strong>Encounter:</strong> {cleanSpoilerText(story.encounter, spoilerSafe)}
                        </p>
                        <p className="text-[var(--text-primary)]">
                          {cleanSpoilerText(story.differences, spoilerSafe)}
                        </p>
                        <div className="pt-0.5">
                          <button
                            type="button"
                            onClick={() => jumpToBaseSpecies(story.baseEnemyId)}
                            className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold lr-btn-ghost"
                          >
                            <LibraEyeIcon className="w-3.5 h-3.5 text-[var(--accent-brass-strong)] shrink-0" />
                            <span>View {story.baseSpecies} Stats</span>
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
