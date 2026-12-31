import { cleanSpoilerText } from '../../lib/spoiler';
import type { BossQuickCard as BossQuickCardData } from '../../types/guide';
import { LibraEyeIcon } from './GameIcons';
import { SpoilerText } from './SpoilerText';

const FIELDS = [
  ['weakness', 'Weakness'],
  ['resistances', 'What Doesn’t Work'],
  ['reward', 'Rewards'],
  ['stagger', 'How to Stagger'],
  ['warning', 'Watch Out For'],
] as const;

export function BossQuickCard({ card, spoilerSafe }: { card: BossQuickCardData; spoilerSafe: boolean }) {
  return (
    <aside aria-label="Quick Boss Tips" className="lr-plate-inset p-3 sm:ml-7 space-y-2 border-[var(--border-brass)]">
      <h4 className="flex items-center gap-1.5 font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
        <LibraEyeIcon className="w-4 h-4 shrink-0" /> Quick Boss Tips
      </h4>
      <dl className="grid sm:grid-cols-2 xl:grid-cols-3 gap-2 text-xs text-[var(--text-primary)]">
        {FIELDS.map(([key, label]) => (
          <div key={key} className={`${key === 'warning' ? 'callout-crimson' : 'callout-slate'} px-2.5 py-2`}>
            <dt className={`font-clock font-bold uppercase tracking-wide ${key === 'warning' ? 'text-[var(--accent-crimson-strong)]' : 'text-[var(--accent-brass-strong)]'}`}>
              {label}
            </dt>
            <dd className="mt-1 leading-relaxed">
              <SpoilerText safe={cleanSpoilerText(card[key], true)} real={card[key]} spoilerSafe={spoilerSafe} />
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
