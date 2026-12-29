interface RecoveryBadgesProps {
  timeWindow?: boolean;
  requiresNgPlus?: boolean;
}

export function RecoveryBadges({ timeWindow, requiresNgPlus }: RecoveryBadgesProps) {
  return (
    <>
      {timeWindow && <span className="lr-seal lr-seal-crimson">Time-Window Cutoff</span>}
      <span className="lr-seal lr-seal-brass">
        {requiresNgPlus ? 'NG+ Required' : 'NG+ Recoverable'}
      </span>
    </>
  );
}
