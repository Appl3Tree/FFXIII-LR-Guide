import { memo } from 'react';

export interface GameIconProps {
  className?: string;
}

/**
 * 13-Hour Doomsday Clock — beveled gothic timepiece bezel with 4 filigree lugs,
 * crimson XIII zenith keystone, and sweeping gilded clock hands.
 */
export const DoomsdayClockIcon = memo(function DoomsdayClockIcon({
  className = 'w-4 h-4',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* Filigree cardinal lugs */}
      <path
        d="M12 1.2 L13.4 3.4 L10.6 3.4 Z M12 22.8 L13.4 20.6 L10.6 20.6 Z M1.2 12 L3.4 10.6 L3.4 13.4 Z M22.8 12 L20.6 10.6 L20.6 13.4 Z"
        fill="var(--accent-brass)"
      />
      {/* Beveled outer bezel & exact 13-hour tick ring */}
      <circle cx="12" cy="12" r="8.6" stroke="var(--accent-brass-strong)" strokeWidth="1.45" />
      <circle
        cx="12"
        cy="12"
        r="6.4"
        pathLength={13}
        stroke="var(--border-brass)"
        strokeWidth="1.15"
        strokeDasharray="0.28 0.72"
        transform="rotate(-90 12 12)"
      />
      {/* Crimson XIII zenith marker */}
      <path d="M12 3.6 L13.2 5.4 L12 6.6 L10.8 5.4 Z" fill="var(--accent-crimson-strong)" />
      {/* Sweeping gilded clock hands */}
      <path
        d="M12 12 L12 7.2 M12 12 L16.9 9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {/* Protruding gilded needle tip */}
      <path d="M16.9 9.5 L19.4 8.3" stroke="var(--accent-crimson-strong)" strokeWidth="1.15" />
      <circle cx="12" cy="12" r="1.45" fill="var(--accent-crimson)" stroke="var(--accent-brass-strong)" strokeWidth="0.75" />
    </svg>
  );
});

/**
 * 3-Schema Garb Crest — tailored gothic valkyrie mantle & breastplate flanked by
 * LR's 3-Schema tri-diamond pips (Crimson, Burnished Brass, Sapphire).
 */
export const SchemaGarbIcon = memo(function SchemaGarbIcon({
  className = 'w-4 h-4',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* Mantle & pauldrons */}
      <path
        d="M8.4 4.4 L12 6.2 L15.6 4.4 L20.2 7.4 L18.4 11 L15.8 9.9 L17.2 19.6 L12 21.2 L6.8 19.6 L8.2 9.9 L5.6 11 L3.8 7.4 Z"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1.35"
        strokeLinejoin="miter"
        fill="var(--accent-brass-soft)"
      />
      {/* Center gothic corset/sash split */}
      <path d="M12 6.4 L12 20.8" stroke="currentColor" strokeWidth="1.1" />
      <path d="M9.1 11.4 L12 13.4 L14.9 11.4" stroke="var(--accent-brass-strong)" strokeWidth="1.15" />
      {/* 3-Schema Tri-Diamond Pips at crown: Crimson, Gold, Sapphire */}
      <path d="M5.2 3.4 L6.5 2.1 L7.8 3.4 L6.5 4.7 Z" fill="var(--accent-crimson-strong)" />
      <path d="M10.7 2.4 L12 1.1 L13.3 2.4 L12 3.7 Z" fill="var(--accent-brass-strong)" />
      <path d="M16.2 3.4 L17.5 2.1 L18.8 3.4 L17.5 4.7 Z" fill="var(--accent-sapphire)" />
    </svg>
  );
});

/**
 * Chronostasis EP Lightning Bolt — jagged crimson-brass lightning arc cleaving
 * an orbital EP chronometer ring.
 */
export const ChronostasisBoltIcon = memo(function ChronostasisBoltIcon({
  className = 'w-4 h-4',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* Fractured EP Chronometer ring */}
      <path
        d="M6.2 5.4 A8.5 8.5 0 0 0 5.4 17.6 M17.8 18.6 A8.5 8.5 0 0 0 18.6 6.4"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
      {/* Cardinal chronostasis ticks */}
      <path
        d="M2.6 12 H4.6 M19.4 12 H21.4"
        stroke="var(--border-brass)"
        strokeWidth="1.15"
      />
      {/* Jagged lightning bolt */}
      <path
        d="M14.2 2.2 L7.6 12.1 H12.2 L9.7 21.8 L16.9 10.9 H12.3 Z"
        fill="var(--accent-crimson-soft)"
        stroke="var(--accent-crimson-strong)"
        strokeWidth="1.35"
        strokeLinejoin="miter"
      />
      {/* Core brass filament */}
      <path d="M13.2 5.2 L9.8 11.4 H13.1 L11.1 18.2" stroke="var(--accent-brass-strong)" strokeWidth="0.9" />
    </svg>
  );
});

/**
 * Canvas of Prayers Parchment Seal — Chocolina noticeboard parchment with
 * brass rollers, prayer script lines, and crimson-and-brass diamond wax seal.
 */
export const CanvasParchmentIcon = memo(function CanvasParchmentIcon({
  className = 'w-4 h-4',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* Top & bottom brass scroll rollers */}
      <rect x="4" y="2.6" width="16" height="2.4" rx="0.6" stroke="var(--accent-brass-strong)" strokeWidth="1.2" fill="var(--accent-brass-soft)" />
      <rect x="4" y="19" width="16" height="2.4" rx="0.6" stroke="var(--accent-brass-strong)" strokeWidth="1.2" fill="var(--accent-brass-soft)" />
      {/* Parchment sheet */}
      <path
        d="M6 5 V19 H18 V5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Etched prayer text lines */}
      <path
        d="M8.5 8.2 H15.5 M8.5 11 H14.5 M8.5 13.8 H12"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1.15"
        strokeLinecap="square"
      />
      {/* Crimson diamond wax seal + ribbon */}
      <path
        d="M15.4 12.2 L18.2 15 L15.4 17.8 L12.6 15 Z"
        fill="var(--accent-crimson)"
        stroke="var(--accent-brass-strong)"
        strokeWidth="0.9"
      />
      <circle cx="15.4" cy="15" r="0.85" fill="var(--accent-brass-strong)" />
    </svg>
  );
});

/**
 * Last One Crimson Extinction Skull-Crystal — faceted chaos crystal enshrining
 * a gothic extinction skull motif and Omega (Ω) ring.
 */
export const LastOneSkullCrystalIcon = memo(function LastOneSkullCrystalIcon({
  className = 'w-4 h-4',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* Faceted extinction crystal */}
      <polygon
        points="12,1.6 19.6,7.6 17.4,19.4 12,22.4 6.6,19.4 4.4,7.6"
        fill="var(--accent-crimson-soft)"
        stroke="var(--accent-crimson-strong)"
        strokeWidth="1.35"
        strokeLinejoin="miter"
      />
      {/* Inner brass crystal facets */}
      <path
        d="M12 1.8 L15.4 7.6 L12 22.2 L8.6 7.6 Z"
        stroke="var(--accent-brass)"
        strokeWidth="0.7"
        opacity="0.7"
      />
      {/* Stylized gothic skull cranium */}
      <path
        d="M8.6 11.2 A3.4 3.4 0 1 1 15.4 11.2 C15.4 12.9 14.5 13.7 14 14.3 V16 H10 V14.3 C9.5 13.7 8.6 12.9 8.6 11.2 Z"
        fill="var(--bg-surface)"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1.1"
      />
      {/* Crimson sockets & teeth ticks */}
      <circle cx="10.6" cy="11.2" r="0.95" fill="var(--accent-crimson-strong)" />
      <circle cx="13.4" cy="11.2" r="0.95" fill="var(--accent-crimson-strong)" />
      <path d="M11.2 14.8 V16 M12.8 14.8 V16" stroke="var(--accent-brass-strong)" strokeWidth="0.9" />
      {/* Omega extinction base feet */}
      <path d="M6.8 20.6 H9.6 M14.4 20.6 H17.2" stroke="var(--accent-brass-strong)" strokeWidth="1.3" />
    </svg>
  );
});

/**
 * Soul Seed / Eradia Orb — radiant faceted Eradia sphere held within curved
 * gothic antique-brass prongs with rising soul motes.
 */
export const SoulSeedOrbIcon = memo(function SoulSeedOrbIcon({
  className = 'w-4 h-4',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* Curved brass cradle prongs */}
      <path
        d="M4.6 11.8 C4.6 17 7.8 20 12 20.8 C16.2 20 19.4 17 19.4 11.8"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
      <path d="M9.4 21.8 H14.6 M12 20.8 V22" stroke="var(--accent-brass)" strokeWidth="1.25" />
      {/* Faceted Eradia Soul Orb */}
      <circle
        cx="12"
        cy="11.6"
        r="5.3"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1.35"
      />
      {/* Inner luminous crimson-gold diamond star */}
      <path
        d="M12 7.4 L13.4 10.2 L16.2 11.6 L13.4 13 L12 15.8 L10.6 13 L7.8 11.6 L10.6 10.2 Z"
        fill="var(--accent-crimson-strong)"
      />
      {/* Rising Eradia motes */}
      <path d="M12 2.2 V4.4 M7.4 4.2 L8.6 5.4 M16.6 4.2 L15.4 5.4" stroke="var(--accent-brass-strong)" strokeWidth="1.15" />
    </svg>
  );
});

/**
 * Ark Chest — beveled gothic Ark treasury coffer with arched vaulted lid,
 * antique brass straps, and crimson keystone lockplate.
 */
export const ArkChestIcon = memo(function ArkChestIcon({
  className = 'w-4 h-4',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* Vaulted lid */}
      <path
        d="M3.2 10.4 L5.4 5.2 H18.6 L20.8 10.4 Z"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1.35"
        strokeLinejoin="miter"
      />
      {/* Lower beveled chest body */}
      <path
        d="M4 10.4 H20 V19.6 L18.4 20.8 H5.6 L4 19.6 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="miter"
      />
      {/* Vertical antique-brass reinforcement straps */}
      <path d="M7.6 5.4 V20.4 M16.4 5.4 V20.4" stroke="var(--accent-brass-strong)" strokeWidth="1.15" />
      {/* Crimson diamond lockplate */}
      <path
        d="M12 8.8 L14.2 11.2 L12 13.8 L9.8 11.2 Z"
        fill="var(--accent-crimson)"
        stroke="var(--accent-brass-strong)"
        strokeWidth="0.95"
      />
    </svg>
  );
});

/**
 * Libra Bestiary Eye — all-seeing gothic Libra tactical iris inside an
 * engraved diamond brass reticle with cardinal crosshairs.
 */
export const LibraEyeIcon = memo(function LibraEyeIcon({
  className = 'w-4 h-4',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* Outer gothic eye almond */}
      <path
        d="M2.2 12 C5.2 6.8 8.4 5.2 12 5.2 C15.6 5.2 18.8 6.8 21.8 12 C18.8 17.2 15.6 18.8 12 18.8 C8.4 18.8 5.2 17.2 2.2 12 Z"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1.35"
      />
      {/* Cardinal Libra crosshair ticks */}
      <path
        d="M12 2.2 V4.6 M12 19.4 V21.8 M1.4 12 H3.6 M20.4 12 H22.6"
        stroke="var(--accent-brass)"
        strokeWidth="1.1"
      />
      {/* Concentric tactical iris */}
      <circle cx="12" cy="12" r="3.9" stroke="currentColor" strokeWidth="1.25" />
      {/* Crimson diamond pupil */}
      <path d="M12 9.4 L13.8 12 L12 14.6 L10.2 12 Z" fill="var(--accent-crimson-strong)" />
    </svg>
  );
});

/**
 * Hard Mode Crown — 3-spire gothic sovereign diadem with riveted antique-brass
 * band and faceted crimson Eternal Light centerpiece gem.
 */
export const HardModeCrownIcon = memo(function HardModeCrownIcon({
  className = 'w-4 h-4',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      {/* 3-spire gothic crown silhouette */}
      <path
        d="M3.2 17.2 L4.8 7.4 L9.2 11.4 L12 4.2 L14.8 11.4 L19.2 7.4 L20.8 17.2 Z"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1.35"
        strokeLinejoin="miter"
      />
      {/* Engraved base circlet */}
      <rect
        x="3.6"
        y="17.2"
        width="16.8"
        height="3"
        stroke="currentColor"
        strokeWidth="1.25"
        fill="var(--bg-inset)"
      />
      {/* Spire tips */}
      <circle cx="12" cy="3.2" r="1.15" fill="var(--accent-brass-strong)" />
      <circle cx="4.6" cy="6.4" r="0.95" fill="var(--accent-brass)" />
      <circle cx="19.4" cy="6.4" r="0.95" fill="var(--accent-brass)" />
      {/* Crimson centerpiece ruby */}
      <path d="M12 10.6 L13.8 13.4 L12 15.8 L10.2 13.4 Z" fill="var(--accent-crimson-strong)" />
    </svg>
  );
});

/**
 * Sweeping Gilded Clock-Hand Active Pointer — pierced gothic cathedral hand
 * pointing rightward into the active navigation row.
 */
export const ClockHandPointerIcon = memo(function ClockHandPointerIcon({
  className = 'w-5 h-3.5',
}: GameIconProps) {
  return (
    <svg viewBox="0 0 28 16" fill="none" aria-hidden="true" className={className}>
      {/* Diamond counterweight */}
      <path
        d="M1.2 8 L4.4 5.2 L7.6 8 L4.4 10.8 Z"
        fill="var(--accent-crimson)"
        stroke="var(--accent-brass-strong)"
        strokeWidth="1"
      />
      {/* Pierced clock-hand ring collar */}
      <circle cx="10.2" cy="8" r="2.2" fill="var(--bg-surface)" stroke="var(--accent-brass-strong)" strokeWidth="1.2" />
      <circle cx="10.2" cy="8" r="0.8" fill="var(--accent-crimson-strong)" />
      {/* Sweeping tapered gilt needle */}
      <path
        d="M12.4 7.1 L21.4 6.4 L26.8 8 L21.4 9.6 L12.4 8.9 Z"
        fill="var(--accent-brass-strong)"
      />
      {/* Crimson lance highlight */}
      <path d="M17.2 8 H25.2" stroke="var(--accent-crimson-strong)" strokeWidth="0.9" />
    </svg>
  );
});

/**
 * Eclipse Night / Alabaster Day Theme Dial — switches cleanly between crescent
 * eclipse (dark) and radiant sunburst (light) inside a clockwork ring.
 */
export const EclipseThemeIcon = memo(function EclipseThemeIcon({
  isLight,
  className = 'w-3.5 h-3.5',
}: GameIconProps & { isLight: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.2" stroke="var(--border-brass)" strokeWidth="1.15" strokeDasharray="2 1.8" />
      {isLight ? (
        <>
          <circle cx="12" cy="12" r="4.2" fill="var(--accent-brass-soft)" stroke="var(--accent-brass-strong)" strokeWidth="1.4" />
          <path
            d="M12 3.2 V5.8 M12 18.2 V20.8 M3.2 12 H5.8 M18.2 12 H20.8 M5.8 5.8 L7.6 7.6 M16.4 16.4 L18.2 18.2 M18.2 5.8 L16.4 7.6 M7.6 16.4 L5.8 18.2"
            stroke="var(--accent-brass-strong)"
            strokeWidth="1.35"
            strokeLinecap="square"
          />
        </>
      ) : (
        <>
          <path
            d="M14.8 6.4 A5.8 5.8 0 1 0 17.6 15.2 A4.6 4.6 0 1 1 14.8 6.4 Z"
            fill="var(--accent-brass-strong)"
            stroke="var(--accent-brass-strong)"
            strokeWidth="1"
          />
          <path d="M16.4 7.2 L17.2 8.8 L18.8 9.6 L17.2 10.4 L16.4 12 L15.6 10.4 L14 9.6 L15.6 8.8 Z" fill="var(--accent-crimson-strong)" />
        </>
      )}
    </svg>
  );
});
