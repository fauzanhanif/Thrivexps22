import { PageType } from '../types';

function getSafePathname(): string {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.pathname || '/';
  const collapsed = raw.replace(/\/{2,}/g, '/');
  return collapsed.startsWith('/') ? collapsed : `/${collapsed}`;
}

export function buildPageHref(page: PageType): string {
  if (typeof window === 'undefined') {
    return page === 'home' ? './' : `./?page=${encodeURIComponent(page)}`;
  }

  const basePath = getSafePathname();
  return page === 'home' ? basePath : `${basePath}?page=${encodeURIComponent(page)}`;
}

export function buildAbsolutePageUrl(page: PageType): string {
  if (typeof window === 'undefined') return '';
  const origin = window.location.origin;
  if (!origin.startsWith('https://') && !origin.startsWith('http://')) return '';
  const pathname = getSafePathname();
  return page === 'home'
    ? `${origin}${pathname}`
    : `${origin}${pathname}?page=${encodeURIComponent(page)}`;
}
