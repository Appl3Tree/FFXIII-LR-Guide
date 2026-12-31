import { AlertTriangle, Check } from 'lucide-react';
import type { EvaluatedCutoffGate } from '../../data/cutoffGates';
import { getProgressLabel } from '../../data/progressLabels';
import { PLAYSTYLES, type PlaystyleMode } from '../../lib/companionStorage';
import { cleanSpoilerText } from '../../lib/spoiler';
import { DoomsdayClockIcon } from './GameIcons';
import { LrCheckbox } from './LrCheckbox';
import { RecoveryBadges } from './RecoveryBadges';

interface BeforeYouLeaveGateProps {
  gate: EvaluatedCutoffGate;
  playstyle: PlaystyleMode;
  spoilerSafe: boolean;
  isChecked: (id: string) => boolean;
  onToggleChecked: (id: string) => void;
}

const INLINE_LIMIT = 8;

export function BeforeYouLeaveGate({
  gate,
  playstyle,
  spoilerSafe,
  isChecked,
  onToggleChecked,
}: BeforeYouLeaveGateProps) {
  const inlineIds = gate.uncheckedIds.slice(0, INLINE_LIMIT);
  const overflowIds = gate.uncheckedIds.slice(INLINE_LIMIT);

  return (
    <section
      id={gate.id}
      aria-label={gate.title}
      data-safe={gate.safeToAdvance ? 'true' : 'false'}
      className={`lr-anchor p-4 space-y-3 ${
        gate.safeToAdvance
          ? 'lr-plate-subtle border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)]'
          : 'lr-plate-moment callout-crimson'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`lr-seal ${
              gate.safeToAdvance ? 'lr-seal-emerald' : 'lr-seal-crimson'
            }`}
          >
            {gate.safeToAdvance ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Safe to Advance · 0 Remaining</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Hold · {gate.remainingCount} Remaining</span>
              </>
            )}
          </span>
          <span className="lr-seal lr-seal-time">
            <DoomsdayClockIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{gate.deadlineLabel}</span>
          </span>
          {gate.cutoff && <RecoveryBadges timeWindow={gate.cutoff === 'timed'} />}
          <span className="lr-seal lr-seal-ink">{PLAYSTYLES[playstyle].shortLabel}</span>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-base font-display font-bold text-[var(--text-primary)]">
          {cleanSpoilerText(gate.title, spoilerSafe)}
        </h3>
        {gate.note && (
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {cleanSpoilerText(gate.note, spoilerSafe)}
          </p>
        )}
      </div>

      {gate.safeToAdvance ? (
        <p className="text-xs font-clock font-bold text-[var(--accent-emerald)]">
          Every required missable, quest, and route pickup for {PLAYSTYLES[playstyle].shortLabel} is checked off. Safe to advance!
        </p>
      ) : (
        <div className="space-y-2.5">
          {gate.extraRemaining.length > 0 && (
            <ul className="space-y-1.5 text-xs font-semibold text-[var(--text-primary)] list-disc pl-5">
              {gate.extraRemaining.map((msg) => (
                <li key={msg}>{cleanSpoilerText(msg, spoilerSafe)}</li>
              ))}
            </ul>
          )}

          {inlineIds.length > 0 && (
            <ul className="grid sm:grid-cols-2 gap-2">
              {inlineIds.map((itemId) => (
                <li key={itemId} className="lr-plate-inset px-2.5 py-2">
                  <LrCheckbox
                    id={`gate-${gate.id}-${itemId}`}
                    checked={isChecked(itemId)}
                    onChange={() => onToggleChecked(itemId)}
                    label={
                      <span className="text-xs text-[var(--text-primary)] leading-snug">
                        {getProgressLabel(itemId, spoilerSafe)}
                      </span>
                    }
                  />
                </li>
              ))}
            </ul>
          )}

          {overflowIds.length > 0 && (
            <details className="group lr-plate-inset border-[var(--border-brass)]">
              <summary className="lr-touch-target cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden px-3 py-2 flex items-center justify-between gap-2 text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                <span>Show {overflowIds.length} More Remaining Items</span>
                <span aria-hidden="true" className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <ul className="p-3 pt-2 border-t border-[var(--border-subtle)] grid sm:grid-cols-2 gap-2">
                {overflowIds.map((itemId) => (
                  <li key={itemId} className="lr-plate-subtle px-2.5 py-2">
                    <LrCheckbox
                      id={`gate-more-${gate.id}-${itemId}`}
                      checked={isChecked(itemId)}
                      onChange={() => onToggleChecked(itemId)}
                      label={
                        <span className="text-xs text-[var(--text-primary)] leading-snug">
                          {getProgressLabel(itemId, spoilerSafe)}
                        </span>
                      }
                    />
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}
    </section>
  );
}
