interface RecoveryBadgesProps {
  timeWindow?: boolean;
  requiresNgPlus?: boolean;
}

export function RecoveryBadges({ timeWindow, requiresNgPlus }: RecoveryBadgesProps) {
  return (
    <>
      {timeWindow && <span className="lr-seal lr-seal-crimson">Time Limit</span>}
      <span className="lr-seal lr-seal-brass">
        {requiresNgPlus ? 'New Game+ Required' : 'Can Retry Next Playthrough'}
      </span>
    </>
  );
}
