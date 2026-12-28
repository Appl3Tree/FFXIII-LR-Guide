import { AlertTriangle, Cloud, GitMerge, Laptop } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { DAY_META } from '../../data/dayMeta';
import { getProgressLabel } from '../../data/progressLabels';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { ModalShell } from './ModalShell';

const CUTOFF_LABELS: Record<string, string> = {
  'cutoff-day1-whither-faith': 'Day 1: Whither Faith (23:45 hard fail)',
  'cutoff-day1-holmes': 'Day 1: Where Are You, Holmes? (06:00 expiry)',
  'cutoff-avid-reader-sinless': 'Luxerion: The Avid Reader ↔ To Save the Sinless mutual exclusion',
  'cutoff-day4-fireworks': 'Day 4: Yusnaan Fireworks Missables (00:30 cutoff)',
  'cutoff-day6-boss-tier': 'Day 6: Main Quest Boss Tier 1 Window',
  'cutoff-day12-extra-day': 'Day 12: 06:00 Extra Day Unlock & Extinction Check',
};

let cachedNoteLabels: Map<string, string> | null = null;

function getNoteLabelMap(): Map<string, string> {
  if (cachedNoteLabels) return cachedNoteLabels;
  const map = new Map<string, string>([
    ['hub-notes', 'Doomsday Hub Notes'],
    ['lair-notes', 'Ultimate Lair Notes'],
    ['gear-notes', 'Schemata & Forge Notes'],
  ]);
  for (const day of DAY_META) {
    map.set(`day-${day.day}`, `${day.dayCode} Scratchpad — ${day.safeTitle}`);
  }
  cachedNoteLabels = map;
  return map;
}

function getHumanNoteLabel(key: string): string {
  const known = getNoteLabelMap().get(key);
  if (known) return known;
  return `Notes (${key.replace(/[-_]+/g, ' ')})`;
}

const JARGON_PATTERN = /firebase|firestore|localstorage|\buid\b|\bjson\b|vite_|quota|permission-denied|concurrent/i;

function sanitizeSyncMessage(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message && !JARGON_PATTERN.test(err.message)) {
    return err.message;
  }
  return fallback;
}

function getHumanCutoffLabel(id: string): string {
  return Object.prototype.hasOwnProperty.call(CUTOFF_LABELS, id)
    ? CUTOFF_LABELS[id]!
    : `Cutoff warning (${id.replace(/[-_]+/g, ' ')})`;
}

export function SyncConflictModal() {
  const { conflict, state, resolveConflict } = useGuideProgress();
  const [busyChoice, setBusyChoice] = useState<'local' | 'cloud' | 'merge' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  const spoilerSafe = state.preferences.spoilerSafe;

  const reviewedDiff = useMemo(() => {
    if (!conflict) return { localOnly: [] as string[], cloudOnly: [] as string[] };
    const localSet = new Set(conflict.local.preferences.reviewedCutoffs ?? []);
    const cloudSet = new Set(conflict.cloud.preferences.reviewedCutoffs ?? []);
    const localOnly = Array.from(localSet).filter((id) => !cloudSet.has(id));
    const cloudOnly = Array.from(cloudSet).filter((id) => !localSet.has(id));
    return { localOnly, cloudOnly };
  }, [conflict]);

  if (!conflict) return null;

  const handleResolve = async (choice: 'local' | 'cloud' | 'merge') => {
    setErrorMessage(null);
    setBusyChoice(choice);
    try {
      await resolveConflict(choice);
    } catch (err) {
      setErrorMessage(
        sanitizeSyncMessage(
          err,
          'Could not complete sync resolution right now. Please try again.',
        ),
      );
      window.requestAnimationFrame(() => {
        errorRef.current?.focus();
      });
    } finally {
      setBusyChoice(null);
    }
  };

  return (
    <ModalShell
      open={Boolean(conflict)}
      onClose={() => {}}
      title="Resolve Save Difference"
      subtitle="This device and your cloud save have different checklist or note updates. Choose how to continue."
      maxWidthClass="max-w-2xl"
      disableEscapeClose
      disableBackdropClose
    >
      <div className="space-y-4">
        {errorMessage && (
          <div
            ref={errorRef}
            role="alert"
            tabIndex={-1}
            className="callout-crimson p-3 text-sm text-[var(--text-primary)] flex items-start gap-2"
          >
            <AlertTriangle
              className="w-4 h-4 text-[var(--accent-crimson-strong)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3">
          <div className="lr-plate-inset p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              <Laptop className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Only on This Device ({conflict.localOnlyKeys.length})</span>
            </div>
            {conflict.localOnlyKeys.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">No unique checked items.</p>
            ) : (
              <ul className="text-xs text-[var(--text-secondary)] space-y-1 max-h-32 overflow-y-auto">
                {conflict.localOnlyKeys.slice(0, 12).map((id) => (
                  <li key={id} className="truncate">
                    • {getProgressLabel(id, spoilerSafe)}
                  </li>
                ))}
                {conflict.localOnlyKeys.length > 12 && (
                  <li className="text-[var(--text-muted)]">
                    + {conflict.localOnlyKeys.length - 12} more items
                  </li>
                )}
              </ul>
            )}
          </div>

          <div className="lr-plate-inset p-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Only in Cloud Save ({conflict.cloudOnlyKeys.length})</span>
            </div>
            {conflict.cloudOnlyKeys.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">No unique checked items.</p>
            ) : (
              <ul className="text-xs text-[var(--text-secondary)] space-y-1 max-h-32 overflow-y-auto">
                {conflict.cloudOnlyKeys.slice(0, 12).map((id) => (
                  <li key={id} className="truncate">
                    • {getProgressLabel(id, spoilerSafe)}
                  </li>
                ))}
                {conflict.cloudOnlyKeys.length > 12 && (
                  <li className="text-[var(--text-muted)]">
                    + {conflict.cloudOnlyKeys.length - 12} more items
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>

        {conflict.differingNoteKeys.length > 0 && (
          <div className="lr-plate-inset p-3 space-y-1.5">
            <div className="text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              Scratchpad Notes Differing ({conflict.differingNoteKeys.length})
            </div>
            <ul className="text-xs text-[var(--text-secondary)] space-y-1">
              {conflict.differingNoteKeys.map((key) => (
                <li key={key}>• {getHumanNoteLabel(key)}</li>
              ))}
            </ul>
          </div>
        )}

        {(reviewedDiff.localOnly.length > 0 || reviewedDiff.cloudOnly.length > 0) && (
          <div className="lr-plate-inset p-3 space-y-1.5">
            <div className="text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              Reviewed Cutoff Warnings Differing
            </div>
            <ul className="text-xs text-[var(--text-secondary)] space-y-1">
              {reviewedDiff.localOnly.map((id) => (
                <li key={`local-${id}`}>• This device: {getHumanCutoffLabel(id)}</li>
              ))}
              {reviewedDiff.cloudOnly.map((id) => (
                <li key={`cloud-${id}`}>• Cloud save: {getHumanCutoffLabel(id)}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-2.5 pt-2">
          <button
            type="button"
            disabled={busyChoice !== null}
            onClick={() => void handleResolve('merge')}
            className="lr-touch-target lr-bevel-cta px-4 py-2.5 text-xs disabled:opacity-60"
          >
            <GitMerge className="w-4 h-4" aria-hidden="true" />
            <span>{busyChoice === 'merge' ? 'Merging…' : 'Merge Both (Recommended)'}</span>
          </button>

          <button
            type="button"
            disabled={busyChoice !== null}
            onClick={() => void handleResolve('local')}
            className="lr-touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost disabled:opacity-60"
          >
            <Laptop className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{busyChoice === 'local' ? 'Saving…' : 'Keep This Device'}</span>
          </button>

          <button
            type="button"
            disabled={busyChoice !== null}
            onClick={() => void handleResolve('cloud')}
            className="lr-touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost disabled:opacity-60"
          >
            <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{busyChoice === 'cloud' ? 'Loading…' : 'Keep Cloud Save'}</span>
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
