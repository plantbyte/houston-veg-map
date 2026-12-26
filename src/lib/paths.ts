import type { Language } from '../i18n/languages';

/** In the address of the home page, starts with a search around the person: /?near-me */
export const NEAR_ME = 'near-me';

/** GitHub Pages serves the site under /<repository>/, so internal links need that prefix. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`;
}

/** The address of a page in a language, such as /es/map/. */
export function pagePath({ path }: Language, page = ''): string {
  return withBase(path === '' ? page : `${path}/${page}`);
}

/** The opposite of `pagePath`: such as map/ for /es/map/. */
export function pageAt(pathname: string, language: Language): string {
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return withSlash.slice(pagePath(language).length);
}
