export { cn } from 'cn';

export function safeUrl(value: string | null | undefined): string {
  const candidate = (value || '').trim();
  if (!candidate) return '#';
  if (/^(https?:|mailto:|tel:)/i.test(candidate)) return candidate;
  if (candidate.startsWith('/') && !candidate.startsWith('//')) return candidate;
  return '#';
}

export function initials(value: string): string {
  const words = value.trim().split(/\s+/).filter(Boolean);
  return (words.length > 1 ? `${words[0][0]}${words[words.length - 1][0]}` : words[0]?.slice(0, 2) || '?').toUpperCase();
}

export function lum(hex: string): number {
  const normalized = hex.replace('#', '');
  if (!/^[\da-f]{6}$/i.test(normalized)) return 0;
  const [r, g, b] = [0, 2, 4].map((index) => parseInt(normalized.slice(index, index + 2), 16) / 255);
  const linear = [r, g, b].map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

export function isImageSource(value: string | null | undefined): boolean {
  const source = (value || '').trim();
  return /^(https?:\/\/|\/|data:image\/)/i.test(source) && !source.startsWith('//');
}

export function slugify(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'project';
}

export function titleParts(title: string): { text: string; em: boolean }[] {
  const parts: { text: string; em: boolean }[] = [];
  const pattern = /\{([^{}]+)\}/g;
  let cursor = 0;
  for (const match of title.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > cursor) parts.push({ text: title.slice(cursor, index), em: false });
    parts.push({ text: match[1], em: true });
    cursor = index + match[0].length;
  }
  if (cursor < title.length || parts.length === 0) parts.push({ text: title.slice(cursor), em: false });
  return parts;
}

/** Uses a fixed locale and Nepal time zone so server and browser render identical dates. */
export function formatPortfolioDate(value: string | Date, includeTime = false): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    ...(includeTime ? { timeStyle: 'short' as const } : {}),
    timeZone: 'Asia/Kathmandu',
  }).format(date);
}

export function portfolioYear(value = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', { year: 'numeric', timeZone: 'Asia/Kathmandu' }).format(value);
}
