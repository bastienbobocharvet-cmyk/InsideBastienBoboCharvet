import type { Language, LocalizedText } from '../types/content';

export function calculateAge(birthDateIso: string, referenceDate: Date = new Date()): number {
  const parts = birthDateIso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return 21;
  }
  const [year, month, day] = parts;
  let age = referenceDate.getFullYear() - year;
  const currentMonth = referenceDate.getMonth() + 1;
  const currentDay = referenceDate.getDate();

  if (currentMonth < month || (currentMonth === month && currentDay < day)) {
    age -= 1;
  }
  return age;
}

export function resolveAssetUrl(assetPath: string): string {
  if (!assetPath) {
    return '';
  }
  if (
    assetPath.startsWith('data:') ||
    assetPath.startsWith('blob:') ||
    assetPath.startsWith('http://') ||
    assetPath.startsWith('https://')
  ) {
    return assetPath;
  }
  const clean = assetPath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${clean}`;
}

export function pickText(value: string | LocalizedText | undefined, lang: Language): string {
  if (!value) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  return value[lang] || value.fr || '';
}

export function interpolateAge(text: string, age: number): string {
  return text.replace(/\{\{age\}\}/g, String(age));
}
