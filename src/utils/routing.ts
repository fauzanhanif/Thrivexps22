import { PageType } from '../types';

export function buildPageHref(page: PageType): string {
  if (typeof window === 'undefined') {
    return page === 'home' ? './' : `./?page=${encodeURIComponent(page)}`;
  }

  const basePath = window.location.pathname || '/';
  return page === 'home' ? basePath : `${basePath}?page=${encodeURIComponent(page)}`;
}

export function buildAbsolutePageUrl(page: PageType): string {
  if (typeof window === 'undefined') return '';
  const origin = window.location.origin;
  const pathname = window.location.pathname || '/';
  return page === 'home'
    ? `${origin}${pathname}`
    : `${origin}${pathname}?page=${encodeURIComponent(page)}`;
}
