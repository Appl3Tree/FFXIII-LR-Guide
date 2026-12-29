export const DAY_ROMAN_NUMERALS: readonly string[] = [
  '0',
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
  'XIII',
  'XIV',
] as const;

export const SECTION_ROMAN_NUMERALS: readonly string[] = [
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
] as const;

export function getDayRoman(day: number): string {
  return DAY_ROMAN_NUMERALS[day] ?? String(day);
}
