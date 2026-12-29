import { memo, useId } from 'react';

interface UltimateLairSvgProps {
  spoilerSafe: boolean;
  lairDoneCount?: number;
  className?: string;
}

export const UltimateLairSvg = memo(function UltimateLairSvg({
  spoilerSafe,
  lairDoneCount = 0,
  className = '',
}: UltimateLairSvgProps) {
  const titleId = useId();
  const descId = useId();
  const bossTitle = spoilerSafe ? 'Floor 33 Superboss' : 'Ereshkigal';

  const strata = [
    {
      floors: 'FLOORS 1–14',
      title: 'Upper Last One Descent (14 Ω Encounters)',
      detail: 'Hoplite Ω → Goblin Ω · Optional skips: F6 Dreadnought Ω & F12 Aster Protoflorian Ω',
      accent: 'var(--accent-brass)',
      fill: 'var(--accent-brass-soft)',
      y: 28,
      w: 680,
    },
    {
      floors: 'FLOORS 15–28',
      title: 'Deep Last One Descent (14 Ω Encounters)',
      detail: 'DO NOT SKIP F16 Meonekton Ω (65,535 field count) · Weapons on F15, F19 & F20',
      accent: 'var(--accent-brass-strong)',
      fill: 'var(--accent-brass-soft)',
      y: 88,
      w: 632,
    },
    {
      floors: 'FLOORS 29–32',
      title: 'Four Treasure Sphere Chambers',
      detail: 'F29 X-Potion · F30 Refresher · F31 Phoenix Down · F32 Ether (Prep Room)',
      accent: 'var(--accent-slate)',
      fill: 'var(--accent-slate-soft)',
      y: 148,
      w: 584,
    },
    {
      floors: 'FLOOR 33',
      title: `${bossTitle} — Abyssal Sanctum`,
      detail: '7.5M Normal HP · 3 Staggers + Poison · Ultimatus Garb & Max ATB +10',
      accent: 'var(--accent-crimson)',
      fill: 'var(--accent-crimson-soft)',
      y: 208,
      w: 536,
    },
  ] as const;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Scrollable Ultimate Lair Floor 1 to 33 descent schematic"
      className={`overflow-x-auto ${className}`}
    >
      <svg
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        viewBox="0 0 740 294"
        className="w-full min-w-[660px] h-auto block"
        fill="none"
      >
        <title id={titleId}>Ultimate Lair 33-Floor Descent Schematic</title>
        <desc id={descId}>
          Schematic of the Day 13 Extra Day Ultimate Lair showing Floors 1 to 28 Last Ones
          (highlighting mandatory Floor 16 Meonekton Omega), Floors 29 to 32 Treasure Sphere
          chambers, and Floor 33 {bossTitle}. Chronostasis is disabled and time ticks during battle.
        </desc>

        <g aria-hidden="true">
          <rect width="740" height="294" fill="var(--bg-inset)" />

          {/* Vertical descent axis */}
          <line
            x1="370"
            y1="20"
            x2="370"
            y2="262"
            stroke="var(--border-brass)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Top rule strip */}
          <text
            x="370"
            y="17"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="'JetBrains Mono', monospace"
            fill="var(--text-muted)"
          >
            DAY 13 EXTRA DAY · DEAD DUNES NE · NO CHRONOSTASIS · CLOCK TICKS IN COMBAT · LAIR Ω CLEARED: {lairDoneCount}/28
          </text>

          {strata.map((tier) => {
            const x = (740 - tier.w) / 2;
            return (
              <g key={tier.floors}>
                <rect
                  x={x}
                  y={tier.y}
                  width={tier.w}
                  height="48"
                  rx="2"
                  fill="var(--bg-surface)"
                  stroke={tier.accent}
                  strokeWidth="1.3"
                />
                <rect x={x} y={tier.y} width="98" height="48" fill={tier.fill} />
                <line
                  x1={x + 98}
                  y1={tier.y}
                  x2={x + 98}
                  y2={tier.y + 48}
                  stroke={tier.accent}
                  strokeWidth="1"
                />
                <text
                  x={x + 49}
                  y={tier.y + 28}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="'JetBrains Mono', monospace"
                  fill="var(--text-primary)"
                >
                  {tier.floors}
                </text>
                <text
                  x={x + 112}
                  y={tier.y + 20}
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fill="var(--text-primary)"
                >
                  {tier.title}
                </text>
                <text
                  x={x + 112}
                  y={tier.y + 37}
                  fontSize="9.8"
                  fontFamily="'Lora', Georgia, serif"
                  fill="var(--text-secondary)"
                >
                  {tier.detail}
                </text>
              </g>
            );
          })}

          <text
            x="370"
            y="279"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fontFamily="'Lora', Georgia, serif"
            fill="var(--accent-crimson-strong)"
          >
            Always pick up the red-sparkle Last One accessory/weapon drop before touching the Cactuar warp statue!
          </text>
        </g>
      </svg>
    </div>
  );
});
