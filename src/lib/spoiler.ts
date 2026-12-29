const SPOILER_REPLACEMENTS: readonly [RegExp, string][] = [
  [/\bBhunivelze\+(?!\w)/gi, 'NG+ Day 14 Final Superboss'],
  [/\bBhunivelze['’]s\b/gi, 'Final Boss’s'],
  [/\bBhunivelze\b/gi, 'Final Boss'],
  [/\bEreshkigal['’]s\b/gi, 'Ultimate Lair Floor 33 Superboss’s'],
  [/\bEreshkigal\b/gi, 'Ultimate Lair Floor 33 Superboss'],
  [/\bAeronite['’]s\b/gi, 'Dead Dunes Flying Superboss’s'],
  [/\bAeronite\b/gi, 'Dead Dunes Flying Superboss'],
  [/\bLumina['’]s\b/gi, 'Mysterious Girl’s'],
  [/\bLumina\b/gi, 'Mysterious Girl'],
  [/\bCaius Ballad['’]s\b/gi, 'Wildlands Temple Boss’s'],
  [/\bCaius Ballad\b/gi, 'Wildlands Temple Boss'],
  [/\bCaius['’]s\b/gi, 'Wildlands Temple Boss’s'],
  [/\bCaius\b/gi, 'Wildlands Temple Boss'],
  [/\bNoel Kreiss['’]s\b/gi, 'Luxerion Hunter Boss’s'],
  [/\bNoel Kreiss\b/gi, 'Luxerion Hunter Boss'],
  [/\bNoel\+(?!\w)/gi, 'Luxerion Hunter Boss+'],
  [/\bNoel['’]s\b/gi, 'Luxerion Hunter Boss’s'],
  [/\bNoel\b/gi, 'Luxerion Hunter Boss'],
  [/\bSnow Villiers['’]s\b/gi, 'Yusnaan Patron Boss’s'],
  [/\bSnow Villiers\b/gi, 'Yusnaan Patron Boss'],
  [/\bSnow\+\+(?!\w)/gi, 'Yusnaan Patron Boss++'],
  [/\bSnow\+(?!\w)/gi, 'Yusnaan Patron Boss+'],
  [/\bSnow['’]s\b/gi, 'Yusnaan Patron Boss’s'],
  [/\bSnow\b/gi, 'Yusnaan Patron Boss'],
  [/\bGrendel['’]s\b/gi, 'Dead Dunes Shrine Boss’s'],
  [/\bGrendel\b/gi, 'Dead Dunes Shrine Boss'],
  [/\bParandus['’]s\b/gi, 'Dead Dunes Shrine Boss+’s'],
  [/\bParandus\b/gi, 'Dead Dunes Shrine Boss+'],
  [/\bSazh Katzroy['’]s\b/gi, 'Stranded Father’s'],
  [/\bSazh Katzroy\b/gi, 'Stranded Father'],
  [/\bSazh['’]s\b/gi, 'Stranded Father’s'],
  [/\bSazh\b/gi, 'Stranded Father'],
  [/\bOerba Dia Vanille['’]s\b/gi, 'Cathedral Saint’s'],
  [/\bOerba Dia Vanille\b/gi, 'Cathedral Saint'],
  [/\bVanille['’]s\b/gi, 'Cathedral Saint’s'],
  [/\bVanille\b/gi, 'Cathedral Saint'],
  [/\bOerba Yun Fang['’]s\b/gi, 'Desert Bandit Leader’s'],
  [/\bOerba Yun Fang\b/gi, 'Desert Bandit Leader'],
  [/(?<!Chipped |Sinister |Gale |Hades['’]\s*)\bFang['’]s\b/gi, 'Desert Bandit Leader’s'],
  [/(?<!Chipped |Sinister |Gale |Hades['’]\s*)\bFang\b/gi, 'Desert Bandit Leader'],
  [/\bGod['’]s Sanctum\b/gi, 'Final Day Sanctuary'],
  [/\b(?:Luxerion Cathedral|Cathedral of Luxerion)\b/gi, 'Final Day Sanctuary'],
  [/\b(?:fake|false|illusionary|puppet)\s+Serah\b/gi, 'phantom doppelganger'],
  [/\bSerah['’]s\s+(?:soul|spirit)\b/gi, 'the sealed soul'],
  [/\bSerah['’]s\s+(?:revival|resurrection|rebirth)\b/gi, 'the promised reunion'],
  [/\b(?:revive|resurrect|recreate)\s+Serah\b/gi, "fulfill the Savior's promise"],
  [/\b(?:reviving|resurrecting|recreating)\s+Serah\b/gi, "fulfilling the Savior's promise"],
  [/\bPaddra Nsu-Yeuls?\b/gi, 'the Seeress'],
  [/\bYeul['’]s\b/gi, 'the Seeress’s'],
  [/\bYeuls?\b/gi, 'the Seeress'],
  [/\bEtro['’]s\b/gi, "the Goddess's"],
  [/\bEtro\b/gi, 'the Goddess'],
];

export function redactSpoilers(text: string, spoilerSafe: boolean): string {
  if (!spoilerSafe) return text;
  let out = text;
  for (const [pattern, replacement] of SPOILER_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function cleanSpoilerText(text: string, spoilerSafe: boolean): string {
  return redactSpoilers(text, spoilerSafe);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollElementIntoView(el: HTMLElement | null): void {
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  if (!el.hasAttribute('tabindex')) {
    el.setAttribute('tabindex', '-1');
  }
  el.focus({ preventScroll: true });
}
