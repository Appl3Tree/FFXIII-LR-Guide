import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Flame,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  LAST_ONES,
  NON_EXTINGUISHABLE_SPECIES,
  ULTIMATE_LAIR_FLOORS,
  UNIQUE_ONE_SPAWNS,
} from '../../data/lastOnesAndLair';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollElementIntoView } from '../../lib/spoiler';
import { UltimateLairSvg } from '../svg/UltimateLairSvg';
import { LrCheckbox } from '../ui/LrCheckbox';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import type { SimpleJumpRequest } from './SideQuestsView';

interface LastOnesLairViewProps {
  jumpRequest: SimpleJumpRequest | null;
  onJumpToBestiary: (enemyId: string) => void;
}

type FilterTab = 'all' | 'lair' | 'final-day';

const NUMBER_FMT = new Intl.NumberFormat('en-US');

const LAST_ONES_INDEXED = LAST_ONES.map((lo) => {
  const floorTag = lo.lairFloor !== null ? `floor ${lo.lairFloor} f${lo.lairFloor}` : 'final day';
  const raw = `${lo.species} ${lo.omegaName} ${lo.region} ${lo.omegaDrop} ${lo.notes} ${floorTag}`;
  const safeName = lo.spoilerSafeName ?? cleanSpoilerText(lo.omegaName, true);
  const safe = `${lo.species} ${safeName} ${lo.region} ${cleanSpoilerText(lo.omegaDrop, true)} ${cleanSpoilerText(lo.notes, true)} ${floorTag}`;
  return {
    entry: lo,
    rawHaystack: raw.toLowerCase(),
    safeHaystack: safe.toLowerCase(),
  };
});

export function LastOnesLairView({
  jumpRequest,
  onJumpToBestiary,
}: LastOnesLairViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');
  const [uncheckedOnly, setUncheckedOnly] = useState(false);
  const [showSchematic, setShowSchematic] = useState(true);
  const handledNonceRef = useRef<number | null>(null);
  const searchId = useId();
  const spoilerSafe = state.preferences.spoilerSafe;

  const totalDone = useMemo(
    () => LAST_ONES.filter((lo) => isChecked(lo.id)).length,
    [isChecked],
  );
  const lairDone = useMemo(
    () => LAST_ONES.filter((lo) => lo.lairFloor !== null && isChecked(lo.id)).length,
    [isChecked],
  );
  const finalDayDone = useMemo(
    () => LAST_ONES.filter((lo) => lo.finalDayOnly && isChecked(lo.id)).length,
    [isChecked],
  );

  useEffect(() => {
    if (!jumpRequest?.anchorId || handledNonceRef.current === jumpRequest.nonce) return;
    handledNonceRef.current = jumpRequest.nonce;
    setFilterTab('all');
    setQuery('');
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

  const filteredLastOnes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = [];
    for (const item of LAST_ONES_INDEXED) {
      const lo = item.entry;
      if (filterTab === 'lair' && lo.lairFloor === null) continue;
      if (filterTab === 'final-day' && !lo.finalDayOnly) continue;
      if (checkedForFilter && Object.prototype.hasOwnProperty.call(checkedForFilter, lo.id)) {
        continue;
      }
      if (q) {
        const hay = spoilerSafe ? item.safeHaystack : item.rawHaystack;
        if (!hay.includes(q)) continue;
      }
      out.push(lo);
    }
    return out;
  }, [filterTab, query, checkedForFilter, spoilerSafe]);

  return (
    <div className="space-y-6">
      {/* Header & Collapsible Ultimate Lair Schematic */}
      <section className="lr-plate lr-boss-bar p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-crimson-strong)]">
              Extinction Tracker &amp; Day 13 Extra Dungeon
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)] mt-0.5">
              All 31 Ω Last Ones &amp; 33-Floor Ultimate Lair
            </h2>
          </div>
          <div className="flex items-center gap-3 font-clock text-sm font-bold">
            <span className="text-[var(--accent-brass-strong)]">
              {totalDone} / {LAST_ONES.length} Ω Cleared
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              (Lair {lairDone}/28 · Final Day {finalDayDone}/3)
            </span>
          </div>
        </div>

        <div className="callout-crimson p-3 text-xs text-[var(--text-primary)] flex items-start gap-2">
          <AlertTriangle
            className="w-4 h-4 text-[var(--accent-crimson-strong)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <strong>Canvas Drop Warning:</strong> Once a species’ Ω Last One is defeated, that
            monster stops spawning for the entire playthrough. Finish drop-heavy Canvas quests
            (<em>Trapped</em>, <em>Ultimate Craving</em>, <em>What’s in a Brew</em>,{' '}
            <em>Desert Cleanup</em>) before extinguishing them. Inside the Ultimate Lair,{' '}
            <strong>Chronostasis is disabled</strong> and the clock ticks during combat — always
            collect the red-sparkle drop before touching the Cactuar warp!
          </p>
        </div>

        <div>
          <button
            type="button"
            aria-expanded={showSchematic}
            onClick={() => setShowSchematic((prev) => !prev)}
            className="lr-touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
          >
            <Flame className="w-3.5 h-3.5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
            <span>
              {showSchematic
                ? 'Hide 33-Floor Lair Descent Schematic'
                : 'Show 33-Floor Lair Descent Schematic'}
            </span>
            {showSchematic ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          {showSchematic && (
            <div className="mt-3 border border-[var(--border-subtle)]">
              <UltimateLairSvg spoilerSafe={spoilerSafe} lairDoneCount={lairDone} />
            </div>
          )}
        </div>
      </section>

      {/* Filter & Search Bar for the 31 Last Ones */}
      <section className="lr-plate-subtle p-3.5 space-y-3">
        <search className="relative flex items-center">
          <label htmlFor={searchId} className="sr-only">
            Filter Last Ones by species, floor, or omega drop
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
            placeholder="Filter by species, Lair floor, region, or Ω accessory/weapon drop..."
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
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter Last Ones scope">
            {(
              [
                { id: 'all', label: `All Ω (${LAST_ONES.length})` },
                { id: 'lair', label: 'Ultimate Lair F1–28 (28)' },
                { id: 'final-day', label: 'Final Day Exclusive (3)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={filterTab === tab.id}
                onClick={() => setFilterTab(tab.id)}
                className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                  filterTab === tab.id ? 'lr-btn-active' : 'lr-btn-ghost'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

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

        <div className="text-xs font-clock text-[var(--text-muted)]">
          Showing {filteredLastOnes.length} of {LAST_ONES.length} Last Ones
        </div>
      </section>

      {/* 31 Last One Cards */}
      {filteredLastOnes.length === 0 ? (
        <div className="lr-plate-inset p-6 text-center text-sm text-[var(--text-secondary)]">
          No Last One species match your current filters.
        </div>
      ) : (
        <ul className="grid md:grid-cols-2 gap-3">
          {filteredLastOnes.map((lo) => {
            const checked = isChecked(lo.id);
            const bestiaryId = lo.bestiaryId;
            const displaySafe = lo.spoilerSafeName ?? lo.omegaName;

            return (
              <li
                key={lo.id}
                id={lo.id}
                className={`lr-anchor lr-plate-subtle p-4 flex flex-col justify-between gap-3 ${
                  checked ? 'opacity-80' : ''
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider border ${
                          lo.finalDayOnly
                            ? 'bg-[var(--accent-crimson-soft)] border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]'
                            : 'bg-[var(--accent-brass-soft)] border-[var(--border-brass)] text-[var(--accent-brass-strong)]'
                        }`}
                      >
                        {lo.lairFloor !== null ? `Lair Floor ${lo.lairFloor}` : 'Final Day Only'}
                      </span>
                      <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                        {lo.region}
                      </span>
                    </div>
                    <span className="font-clock text-xs font-bold text-[var(--text-primary)]">
                      Extinction: {NUMBER_FMT.format(lo.extinctionCount)}
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <LrCheckbox
                      id={`chk-${lo.id}`}
                      checked={checked}
                      onChange={() => toggleChecked(lo.id)}
                      label={null}
                      ariaLabel={`Mark ${displaySafe} defeated`}
                    />
                    <h3
                      className={`text-base font-bold text-[var(--text-primary)] leading-snug ${
                        checked ? 'line-through opacity-75' : ''
                      }`}
                    >
                      <SpoilerText
                        safe={displaySafe}
                        real={lo.omegaName}
                        spoilerSafe={spoilerSafe}
                      />
                    </h3>
                  </div>

                  <dl className="grid grid-cols-2 gap-2 text-xs">
                    <div className="lr-plate-inset px-2.5 py-1.5">
                      <dt className="font-clock text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Normal / Ω HP
                      </dt>
                      <dd className="font-clock font-bold text-[var(--text-primary)] mt-0.5">
                        {lo.normalHp} → {lo.omegaHp}
                      </dd>
                    </div>
                    <div className="lr-plate-inset px-2.5 py-1.5">
                      <dt className="font-clock text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Species Pool
                      </dt>
                      <dd className="text-[var(--text-primary)] font-medium mt-0.5">
                        {lo.species}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs text-[var(--accent-brass-strong)]">
                    <strong>Ω Drop:</strong> {cleanSpoilerText(lo.omegaDrop, spoilerSafe)}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {cleanSpoilerText(lo.notes, spoilerSafe)}
                  </p>
                </div>

                {bestiaryId && (
                  <div className="pt-1 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => onJumpToBestiary(bestiaryId)}
                      className="lr-touch-target inline-flex items-center gap-1.5 text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)] hover:underline"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Bestiary Affinities &amp; Stagger</span>
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* Complete 33-Floor Ultimate Lair Descent Table */}
      <section className="lr-plate p-4 sm:p-5 space-y-3">
        <div className="space-y-1">
          <span className="font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
            Day 13 Extra Day · Dead Dunes NE
          </span>
          <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
            Complete 33-Floor Ultimate Lair Descent Table
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Floors 1–28 host Last Ones (already-extinguished species become empty warp rooms). High
            battle scores unlock 1-, 2-, or 3-floor Cactuar warps. Floors 29–32 hold supply spheres
            before the Floor 33 showdown.
          </p>
        </div>

        <div
          className="overflow-x-auto border border-[var(--border-subtle)]"
          tabIndex={0}
          role="region"
          aria-label="Scrollable Ultimate Lair floor table"
        >
          <table className="w-full text-left border-collapse text-xs min-w-[660px]">
            <thead>
              <tr className="bg-[var(--bg-elevated)] border-b border-[var(--border-brass)] font-clock uppercase tracking-wider text-[var(--accent-brass-strong)]">
                <th className="py-2.5 px-3 w-16">Floor</th>
                <th className="py-2.5 px-3">Encounter / Room</th>
                <th className="py-2.5 px-3">Guaranteed Reward</th>
                <th className="py-2.5 px-3">Routing &amp; Skip Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {ULTIMATE_LAIR_FLOORS.map((fl) => {
                const linkedChecked = fl.linkedLastOneId ? isChecked(fl.linkedLastOneId) : false;
                const isFloor16 = fl.floor === 16;
                const isSuperboss = fl.kind === 'superboss';
                const safeEnc = fl.spoilerSafeName ?? fl.encounterName;

                return (
                  <tr
                    key={fl.floor}
                    id={`lair-floor-${fl.floor}`}
                    className={`lr-anchor ${
                      isSuperboss
                        ? 'bg-[var(--accent-crimson-soft)]'
                        : isFloor16
                          ? 'bg-[var(--accent-brass-soft)]'
                          : linkedChecked
                            ? 'opacity-75'
                            : ''
                    }`}
                  >
                    <td className="py-2 px-3 font-clock font-bold text-[var(--text-primary)]">
                      F{String(fl.floor).padStart(2, '0')}
                    </td>
                    <td className="py-2 px-3 font-semibold text-[var(--text-primary)]">
                      <div className="flex items-center gap-2">
                        {fl.linkedLastOneId && (
                          <LrCheckbox
                            id={`chk-floor-${fl.floor}`}
                            checked={linkedChecked}
                            onChange={() => toggleChecked(fl.linkedLastOneId!)}
                            label={null}
                            ariaLabel={`Mark Floor ${fl.floor} ${safeEnc} cleared`}
                          />
                        )}
                        <SpoilerText
                          safe={safeEnc}
                          real={fl.encounterName}
                          spoilerSafe={spoilerSafe}
                        />
                        {isSuperboss && (
                          <button
                            type="button"
                            onClick={() => onJumpToBestiary('enemy-ereshkigal')}
                            className="lr-touch-target ml-1 px-2.5 py-1 text-[10px] font-clock font-bold uppercase tracking-wider lr-btn-ghost"
                          >
                            Bestiary
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="py-2 px-3 text-[var(--text-secondary)]">
                      {cleanSpoilerText(fl.reward, spoilerSafe)}
                    </td>
                    <td className="py-2 px-3 text-[var(--text-secondary)]">
                      {fl.skipNote ? (
                        <span
                          className={
                            isFloor16 || isSuperboss
                              ? 'font-semibold text-[var(--text-primary)]'
                              : ''
                          }
                        >
                          {cleanSpoilerText(fl.skipNote, spoilerSafe)}
                        </span>
                      ) : (
                        <span className="text-[var(--text-muted)]">
                          {fl.kind === 'treasure' ? 'Supply sphere — free loot' : 'Standard Ω encounter'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Non-Extinguishable & Unique 1-Spawn Reference */}
      <section className="grid lg:grid-cols-2 gap-4">
        {/* Unique 1-Spawn Monsters */}
        <div className="lr-plate p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[var(--accent-brass-strong)]" aria-hidden="true" />
            <h3 className="text-base font-display font-bold text-[var(--text-primary)]">
              Unique 1-Spawn Encounters (No Ω Form)
            </h3>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            <strong>Cactair</strong> is strictly required alongside all 31 Ω Last Ones to complete{' '}
            <em>Last One Standing</em> (#59 on NG+). Optional checkboxes below help track them
            without affecting the core 100% denominator.
          </p>
          <ul className="space-y-2.5">
            {UNIQUE_ONE_SPAWNS.map((uq) => {
              const checked = isChecked(uq.id);
              const safeName = uq.spoilerSafeName ?? uq.name;
              const bestiaryId =
                uq.id === 'uq-aeronite'
                  ? 'enemy-aeronite'
                  : uq.id === 'uq-ereshkigal'
                    ? 'enemy-ereshkigal'
                    : undefined;
              return (
                <li
                  key={uq.id}
                  id={uq.id}
                  className="lr-anchor lr-plate-inset p-3 space-y-1.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <LrCheckbox
                        id={`chk-${uq.id}`}
                        checked={checked}
                        onChange={() => toggleChecked(uq.id)}
                        label={null}
                        ariaLabel={`Track unique encounter ${safeName}`}
                      />
                      <span className="font-bold text-sm text-[var(--text-primary)]">
                        <SpoilerText safe={safeName} real={uq.name} spoilerSafe={spoilerSafe} />
                      </span>
                    </div>
                    {uq.requiredForLastOneStanding && (
                      <span className="px-2 py-0.5 text-[10px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                        Req. for Last One Standing
                      </span>
                    )}
                  </div>
                  <div className="pl-7 space-y-1 text-[var(--text-secondary)]">
                    <div>
                      <strong>HP:</strong> {uq.hp} · <strong>Region:</strong> {uq.region}
                    </div>
                    <div>
                      <strong>Where:</strong> {cleanSpoilerText(uq.locationAndWindow, spoilerSafe)}
                    </div>
                    <div className="text-[var(--accent-brass-strong)]">
                      <strong>Reward:</strong> {cleanSpoilerText(uq.reward, spoilerSafe)}
                    </div>
                    {bestiaryId && (
                      <button
                        type="button"
                        onClick={() => onJumpToBestiary(bestiaryId)}
                        className="lr-touch-target inline-flex items-center gap-1 pt-0.5 font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)] hover:underline"
                      >
                        <BookOpen className="w-3 h-3" aria-hidden="true" />
                        <span>Open Bestiary Entry</span>
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Non-Extinguishable Species */}
        <div className="lr-plate p-4 space-y-3">
          <h3 className="text-base font-display font-bold text-[var(--text-primary)]">
            Non-Extinguishable Species (Infinite Farms)
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            These enemies have no Ω Last One and can be farmed indefinitely for Gil, abilities, and
            Canvas drops without any extinction risk.
          </p>
          <ul className="space-y-2 text-xs">
            {NON_EXTINGUISHABLE_SPECIES.map((sp) => (
              <li key={sp.id} className="lr-plate-inset p-2.5 space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[var(--text-primary)]">{sp.species}</span>
                  <span className="font-clock text-[11px] text-[var(--accent-brass-strong)]">
                    {sp.region} · HP {sp.normalHp}
                  </span>
                </div>
                <p className="text-[var(--text-secondary)]">{sp.notes}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ScratchpadBox
        noteKey="lair-notes"
        label="Ultimate Lair & Extinction Notes"
        placeholder="Note your remaining kill counts, Lair warp skips, or Floor 33 Schemata setup..."
      />
    </div>
  );
}
