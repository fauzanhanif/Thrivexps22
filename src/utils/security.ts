import { PageType } from '../types';

const ALLOWED_PAGES = new Set<PageType>([
  'home',
  'about',
  'services',
  'service-gathering',
  'service-teambuilding',
  'service-adventure',
  'service-production',
  'portfolio',
  'gallery',
  'contact',
]);

const ALLOWED_EMBED_HOSTS = new Set<string>([
  'drive.google.com',
  'docs.google.com',
]);

const ALLOWED_WHATSAPP_NUMBERS = new Set<string>([
  '6281380908800',
  '6285811746071',
]);

// Strips ASCII control characters (except newline/tab) and Unicode directional override characters
// used in text-spoofing / injection attacks.
const UNSAFE_CHAR_PATTERN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;

export function isValidRouteToken(value: string | null | undefined): value is PageType {
  if (!value || typeof value !== 'string') return false;
  return ALLOWED_PAGES.has(value as PageType);
}

export function stripUnsafeChars(value: string, maxLength: number): string {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .replace(UNSAFE_CHAR_PATTERN, '')
    .slice(0, maxLength);
}

export function sanitizeFieldValue(value: string, maxLength: number): string {
  return stripUnsafeChars(value, maxLength).trim();
}

export function isValidSafeEmail(rawEmail: string): boolean {
  const email = sanitizeFieldValue(rawEmail, 254);
  if (!email || email.includes('..')) return false;
  return /^[A-Za-z0-9._%+-]{1,64}@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/.test(
    email
  );
}

export function sanitizeTargetDate(rawDate: string): string | null {
  const clean = sanitizeFieldValue(rawDate, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(clean)) return null;
  const [y, m, d] = clean.split('-').map(Number);
  if (y < 2024 || y > 2035 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const parsed = new Date(Date.UTC(y, m - 1, d));
  if (
    parsed.getUTCFullYear() !== y ||
    parsed.getUTCMonth() !== m - 1 ||
    parsed.getUTCDate() !== d
  ) {
    return null;
  }
  return clean;
}

export function sanitizeEmbedUrl(rawUrl?: string): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    if (!ALLOWED_EMBED_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    if (!/^\/file\/d\/[A-Za-z0-9_-]{10,120}\/preview$/.test(parsed.pathname)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function buildSafeWhatsAppUrl(phoneDigits: string, message?: string): string {
  const normalizedPhone = phoneDigits.replace(/\D/g, '');
  const safePhone = ALLOWED_WHATSAPP_NUMBERS.has(normalizedPhone)
    ? normalizedPhone
    : '6281380908800';
  const safeMessage = sanitizeFieldValue(message ?? '', 1500);
  return safeMessage
    ? `https://wa.me/${safePhone}?text=${encodeURIComponent(safeMessage)}`
    : `https://wa.me/${safePhone}`;
}
