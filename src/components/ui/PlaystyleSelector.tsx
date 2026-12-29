import { useId } from 'react';
import { usePlaystyle } from '../../hooks/useCompanion';
import { isPlaystyleMode, PLAYSTYLES, updateCompanion } from '../../lib/companionStorage';

export function PlaystyleSelector({ showDescription = false }: { showDescription?: boolean }) {
  const playstyle = usePlaystyle();
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-clock font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
        Playstyle Mode
      </label>
      <select
        id={id}
        aria-describedby={showDescription ? `${id}-help` : undefined}
        value={playstyle}
        onChange={(event) => {
          const value = event.currentTarget.value;
          if (isPlaystyleMode(value)) updateCompanion({ playstyle: value });
        }}
        className="lr-control lr-touch-target w-full px-3 py-2 text-base sm:text-sm"
      >
        <option value="story">{PLAYSTYLES.story.label}</option>
        <option value="platinum">{PLAYSTYLES.platinum.label}</option>
        <option value="100%">{PLAYSTYLES['100%'].label}</option>
      </select>
      {showDescription && (
        <p id={`${id}-help`} className="mt-1.5 text-xs text-[var(--text-secondary)]">
          {PLAYSTYLES[playstyle].description} This setting stays on this device.
        </p>
      )}
    </div>
  );
}
