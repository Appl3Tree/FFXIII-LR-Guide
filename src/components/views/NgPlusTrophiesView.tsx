import { Check, Search, X } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { LR_ACHIEVEMENTS, LR_ACHIEVEMENT_OVERVIEW } from '../../data/achievements';
import { CHRONOSTASIS_AND_DIFFICULTY_GUIDE } from '../../data/dayMeta';
import {
  HARD_MODE_SHOP_GARBS,
  LR_FORGE_UPGRADE_RULES,
  PALLAS_ATHENA_REWARD,
} from '../../data/forgeRules';
import { PS3_PLATINUM_ID } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollElementIntoView } from '../../lib/spoiler';
import type { GuidePlatform, LrAchievementEntry } from '../../types/guide';
import {
  ArkChestIcon,
  ChronostasisBoltIcon,
  HardModeCrownIcon,
} from '../ui/GameIcons';
import { LrCheckbox } from '../ui/LrCheckbox';
import { RecoveryBadges } from '../ui/RecoveryBadges';
import { SpoilerText } from '../ui/SpoilerText';
import type { SimpleJumpRequest } from './SideQuestsView';

interface NgPlusTrophiesViewProps {
  jumpRequest: SimpleJumpRequest | null;
}

const CATEGORIES: readonly ('All' | LrAchievementEntry['category'])[] = [
  'All',
  'Story & Days',
  'Quests & Eradia',
  'Combat & Bestiary',
  'Schemata & NG+ Forge',
];

const GRADE_BADGE: Record<LrAchievementEntry['grade'], string> = {
  Platinum: 'bg-[var(--accent-slate-soft)] border-[var(--accent-brass)] text-[var(--text-primary)]',
  Gold: 'bg-[var(--accent-brass-soft)] border-[var(--border-brass)] text-[var(--accent-brass-strong)]',
  Silver: 'bg-[var(--accent-slate-soft)] border-[var(--border-subtle)] text-[var(--text-secondary)]',
  Bronze: 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]',
};

const ACHIEVEMENTS_INDEXED = LR_ACHIEVEMENTS.map((a) => {
  const realCond = a.conditionReal ?? a.conditionSafe;
  return {
    entry: a,
    rawHaystack: `${a.name} ${a.grade} ${a.category} ${realCond} ${a.guideTip}`.toLowerCase(),
    safeHaystack:
      `${a.name} ${a.grade} ${a.category} ${a.conditionSafe} ${cleanSpoilerText(a.guideTip, true)}`.toLowerCase(),
  };
});

const NON_PS3_ACHIEVEMENTS_INDEXED = ACHIEVEMENTS_INDEXED.filter(
  ({ entry }) => entry.id !== PS3_PLATINUM_ID,
);

const NON_PS3_ACHIEVEMENTS = NON_PS3_ACHIEVEMENTS_INDEXED.map(({ entry }) => entry);

export function NgPlusTrophiesView({ jumpRequest }: NgPlusTrophiesViewProps) {
  const { state, isChecked, toggleChecked, updatePreferences } = useGuideProgress();
  const [category, setCategory] = useState<'All' | LrAchievementEntry['category']>('All');
  const [query, setQuery] = useState('');
  const [ngPlusOnly, setNgPlusOnly] = useState(false);
  const [uncheckedOnly, setUncheckedOnly] = useState(false);

  const handledNonceRef = useRef<number | null>(null);
  const platformSelectId = useId();
  const searchId = useId();

  const { spoilerSafe, platform = 'steam' } = state.preferences;
  const latestRef = useRef({ platform, updatePreferences });
  latestRef.current = { platform, updatePreferences };

  const platformIndexed = platform === 'ps3' ? ACHIEVEMENTS_INDEXED : NON_PS3_ACHIEVEMENTS_INDEXED;
  const platformItems = platform === 'ps3' ? LR_ACHIEVEMENTS : NON_PS3_ACHIEVEMENTS;

  const doneCount = useMemo(
    () => platformItems.filter((a) => isChecked(a.id)).length,
    [platformItems, isChecked],
  );

  const earnedGamerscore = useMemo(
    () =>
      platformItems.reduce(
        (acc, a) => acc + (isChecked(a.id) ? (a.xboxGamerscore ?? 0) : 0),
        0,
      ),
    [platformItems, isChecked],
  );

  const ngPlusCount = useMemo(
    () => platformItems.filter((a) => a.requiresNgPlus && a.id !== PS3_PLATINUM_ID).length,
    [platformItems],
  );

  useEffect(() => {
    if (!jumpRequest?.anchorId || handledNonceRef.current === jumpRequest.nonce) return;
    handledNonceRef.current = jumpRequest.nonce;
    const { platform: currentPlatform, updatePreferences: patchPrefs } = latestRef.current;
    if (jumpRequest.anchorId === PS3_PLATINUM_ID && currentPlatform !== 'ps3') {
      patchPrefs({ platform: 'ps3' });
    }
    setCategory('All');
    setQuery('');
    setNgPlusOnly(false);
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
    const out: LrAchievementEntry[] = [];
    for (const item of platformIndexed) {
      const a = item.entry;
      if (category !== 'All' && a.category !== category) continue;
      if (ngPlusOnly && (!a.requiresNgPlus || a.id === PS3_PLATINUM_ID)) continue;
      if (checkedForFilter && Object.prototype.hasOwnProperty.call(checkedForFilter, a.id)) {
        continue;
      }
      if (q) {
        const hay = spoilerSafe ? item.safeHaystack : item.rawHaystack;
        if (!hay.includes(q)) continue;
      }
      out.push(a);
    }
    return out;
  }, [platformIndexed, category, ngPlusOnly, checkedForFilter, query, spoilerSafe]);

  const showGamerscore = platform === 'xbox' || platform === 'win-store';

  return (
    <div className="space-y-6">
      {/* Header & Platform Selector */}
      <section className="lr-plate p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
              <HardModeCrownIcon className="w-4 h-4 shrink-0" />
              <span>
                {platform === 'ps3' ? 'Trophy & NG+ Planner' : 'Achievement & NG+ Planner'}
              </span>
            </span>
            <h2 className="text-2xl sm:text-[1.75rem] font-display font-bold text-[var(--text-primary)]">
              {platform === 'ps3'
                ? 'All 43 PS3 Trophies (incl. Platinum)'
                : 'All 42 Achievements & NG+ Forge Cleanup'}
            </h2>
          </div>

          <div className="w-full sm:w-64">
            <label
              htmlFor={platformSelectId}
              className="block text-[11px] font-clock font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1"
            >
              Platform List
            </label>
            <select
              id={platformSelectId}
              value={platform}
              onChange={(e) => {
                const val = e.target.value as GuidePlatform;
                updatePreferences({ platform: val });
              }}
              className="w-full px-3 py-2 text-base sm:text-sm lr-control"
            >
              <option value="steam">Steam (42 Achievements)</option>
              <option value="win-store">Windows Store (42 / 1,000G)</option>
              <option value="ps3">PS3 (43 Trophies incl. Platinum)</option>
              <option value="xbox">Xbox (42 / 1,000G)</option>
            </select>
          </div>
        </div>

        <div className="lr-divider" aria-hidden="true" />

        {/* Stat Strip */}
        <div className="grid sm:grid-cols-3 gap-2.5">
          <div className="lr-plate-inset p-3">
            <div className="text-[11px] font-clock uppercase tracking-wider text-[var(--text-muted)]">
              Unlocked
            </div>
            <div className="text-lg font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {doneCount} / {platformItems.length}
              {showGamerscore && (
                <span className="ml-2 text-sm text-[var(--accent-brass-strong)]">
                  ({earnedGamerscore} / {LR_ACHIEVEMENT_OVERVIEW.xboxGamerscoreTotal} G)
                </span>
              )}
            </div>
          </div>

          <div className="lr-plate-inset p-3">
            <div className="text-[11px] font-clock uppercase tracking-wider text-[var(--text-muted)]">
              Hard Mode Required
            </div>
            <div className="text-lg font-clock font-bold text-[var(--accent-emerald)] mt-0.5">
              0 (100% Easy Mode OK)
            </div>
          </div>

          <div className="lr-plate-inset p-3">
            <div className="text-[11px] font-clock uppercase tracking-wider text-[var(--text-muted)]">
              Strictly Require NG+
            </div>
            <div className="text-lg font-clock font-bold text-[var(--accent-brass-strong)] mt-0.5">
              {ngPlusCount} Forge &amp; Craftsman Tasks
            </div>
          </div>
        </div>

        <div className="callout-brass p-3.5 text-xs text-[var(--text-primary)] flex items-start gap-2">
          <ChronostasisBoltIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0 mt-0.5" />
          <p className="leading-relaxed">{LR_ACHIEVEMENT_OVERVIEW.summary}</p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="lr-plate-subtle p-3.5 space-y-3">
        <search className="relative flex items-center">
          <label htmlFor={searchId} className="sr-only">
            Filter achievements and trophies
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
            placeholder="Filter by name, unlock condition, Swordsmith, or guide tip..."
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
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter achievement category">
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
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={ngPlusOnly}
              onClick={() => setNgPlusOnly((prev) => !prev)}
              className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                ngPlusOnly ? 'lr-btn-active' : 'lr-btn-ghost'
              }`}
            >
              NG+ Required Only ({ngPlusCount})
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
          Showing {filtered.length} of {platformItems.length}{' '}
          {platform === 'ps3' ? 'trophies' : 'achievements'}
        </div>
      </section>

      {/* Achievement List */}
      {filtered.length === 0 ? (
        <div className="lr-plate-inset p-6 text-center text-sm text-[var(--text-secondary)]">
          No entries match your current filters.
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((ach) => {
            const checked = isChecked(ach.id);
            const realCond = ach.conditionReal ?? ach.conditionSafe;

            return (
              <li
                key={ach.id}
                id={ach.id}
                className={`lr-anchor lr-plate-subtle p-4 space-y-2 ${checked ? 'opacity-80' : ''}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`lr-seal ${GRADE_BADGE[ach.grade]}`}>{ach.grade}</span>
                    {showGamerscore && ach.xboxGamerscore && (
                      <span className="lr-seal lr-seal-brass">{ach.xboxGamerscore} G</span>
                    )}
                    <span className="lr-seal">{ach.category}</span>
                    {ach.requiresNgPlus ? (
                      <RecoveryBadges requiresNgPlus />
                    ) : (
                      ach.isMissable && <RecoveryBadges timeWindow={ach.id === 'ach-lr-08'} />
                    )}
                  </div>
                </div>

                <LrCheckbox
                  id={`chk-${ach.id}`}
                  checked={checked}
                  onChange={() => toggleChecked(ach.id)}
                  label={
                    <span className="text-base font-bold text-[var(--text-primary)]">
                      {ach.name}
                    </span>
                  }
                />

                <p className="pl-7 text-sm text-[var(--text-primary)]">
                  <SpoilerText
                    safe={ach.conditionSafe}
                    real={realCond}
                    spoilerSafe={spoilerSafe}
                  />
                </p>

                <p className="pl-7 text-xs text-[var(--text-secondary)] leading-relaxed">
                  <strong>Tip:</strong> {cleanSpoilerText(ach.guideTip, spoilerSafe)}
                </p>
              </li>
            );
          })}
        </ul>
      )}

      {/* 6 NG+ Forge & Craftsman Speed-Cleanup Reference */}
      <section className="lr-plate p-4 sm:p-5 space-y-4">
        <div className="flex items-center gap-2">
          <ArkChestIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
          <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
            Fastest Easy-Mode NG+ Cleanup (The 6 NG+ Achievements)
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {LR_FORGE_UPGRADE_RULES.sixNgPlusAchievements.map((item) => {
            const done = isChecked(item.achievementId);
            return (
              <div key={item.achievementId} className="lr-plate-inset p-3 space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-[var(--text-primary)]">{item.name}</span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-clock font-bold text-[var(--accent-emerald)]">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Done
                    </span>
                  )}
                </div>
                <p className="text-[var(--text-secondary)]">{item.requirement}</p>
                <p className="text-[var(--accent-brass-strong)]">
                  <strong>Fastest Tip:</strong> {item.fastestEasyTip}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* NG+ Carry-Over & Reset Reference */}
      <section className="lr-plate p-4 sm:p-5 space-y-4">
        <div className="flex items-center gap-2">
          <HardModeCrownIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
          <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
            New Game+ Carry-Over &amp; Clear-Save Unlocks
          </h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-3 text-xs text-[var(--text-secondary)]">
          <div className="lr-plate-inset p-3.5 space-y-2">
            <h4 className="font-clock font-bold uppercase tracking-wider text-[var(--accent-emerald)]">
              Carries Over
            </h4>
            <ul className="list-disc pl-4 space-y-1.5">
              {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.ngPlusRules.carriesOver.map((line) => (
                <li key={line}>{cleanSpoilerText(line, spoilerSafe)}</li>
              ))}
            </ul>
          </div>

          <div className="lr-plate-inset p-3.5 space-y-2">
            <h4 className="font-clock font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
              Resets Each Playthrough
            </h4>
            <ul className="list-disc pl-4 space-y-1.5">
              {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.ngPlusRules.resets.map((line) => (
                <li key={line}>{cleanSpoilerText(line, spoilerSafe)}</li>
              ))}
            </ul>
          </div>

          <div className="lr-plate-inset p-3.5 space-y-2">
            <h4 className="font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              Clear-Save Exclusives
            </h4>
            <ul className="list-disc pl-4 space-y-1.5">
              {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.ngPlusRules.clearSaveExclusives.map((line) => (
                <li key={line}>{cleanSpoilerText(line, spoilerSafe)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Hard Mode Exclusive 13 Shop Garbs & Pallas Athena */}
      <section className="lr-plate p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HardModeCrownIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
            <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
              13 Hard Mode Exclusive Shop Garbs &amp; {PALLAS_ATHENA_REWARD.garb}
            </h3>
          </div>
          <span className="lr-seal lr-seal-brass">No trophy requires Hard Mode</span>
        </div>

        <p className="text-xs text-[var(--text-secondary)]">
          Start Hard Mode from a Game Clear save to buy these garbs. Pallas Athena is a separate trophy reward, available on any difficulty.
        </p>

        <div className="overflow-x-auto lr-plate-inset">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border-subtle)] text-[11px] font-clock uppercase tracking-wider text-[var(--accent-brass-strong)]">
              <tr>
                <th className="py-2 px-3">Garb</th>
                <th className="py-2 px-3">Region</th>
                <th className="py-2 px-3">Vendor</th>
                <th className="py-2 px-3">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-primary)]">
              {HARD_MODE_SHOP_GARBS.map((item) => (
                <tr key={item.garbId}>
                  <td className="py-2 px-3 font-semibold">
                    <LrCheckbox
                      id={`chk-ngplus-${item.garbId}`}
                      checked={isChecked(item.garbId)}
                      onChange={() => toggleChecked(item.garbId)}
                      label={
                        <span>
                          {item.garb}
                          {item.note && (
                            <span className="block font-normal text-[11px] text-[var(--text-secondary)]">
                              {item.note}
                            </span>
                          )}
                        </span>
                      }
                    />
                  </td>
                  <td className="py-2 px-3 text-[var(--text-secondary)]">{item.region}</td>
                  <td className="py-2 px-3">{item.vendor}</td>
                  <td className="py-2 px-3 font-clock text-[var(--accent-brass-strong)]">{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="callout-brass px-3 py-2 text-xs text-[var(--text-primary)]">
          <LrCheckbox
            id={`chk-ngplus-${PALLAS_ATHENA_REWARD.garbId}`}
            checked={isChecked(PALLAS_ATHENA_REWARD.garbId)}
            onChange={() => toggleChecked(PALLAS_ATHENA_REWARD.garbId)}
            label={
              <span>
                <strong>{PALLAS_ATHENA_REWARD.garb}</strong> ({PALLAS_ATHENA_REWARD.source}):{' '}
                {PALLAS_ATHENA_REWARD.requirement}.
              </span>
            }
          />
        </div>
      </section>
    </div>
  );
}
