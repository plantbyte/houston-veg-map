import type { Language } from '../i18n/languages';
import { listChanges } from '../lib/offline';
import { pagePath, withBase } from '../lib/paths';
import { findElement } from './dom';

/** Tells the person that the page can be out of date, for as long as there is no internet. */
export function showWhenOffline(): void {
  const notice = findElement('#offline', HTMLElement);
  const update = () => {
    notice.hidden = navigator.onLine;
  };
  window.addEventListener('online', update);
  window.addEventListener('offline', update);
  update();
}

/**
 * Saves the pages of a language on the phone, and keeps them up to date. Only people who open the site from the icon
 * on their home screen need that, so nobody else downloads it. public/sw.js shows the saved pages.
 */
export async function keepOfflineCopy(language: Language): Promise<void> {
  const isOpenedFromIcon = matchMedia('(display-mode: standalone)').matches;
  if (import.meta.env.PROD && isOpenedFromIcon && navigator.onLine) {
    await navigator.serviceWorker.register(withBase('sw.js'));
    await updateCopy(pagePath(language, 'offline.json'), await caches.open(`offline-${language.code}`));
  }
}

/** Saves the new list last. If the connection breaks before that, the next visit starts again. */
async function updateCopy(listUrl: string, cache: Cache): Promise<void> {
  const response = await fetch(listUrl, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`The list of offline files answered ${response.status}.`);
  }
  const savedList = await cache.match(listUrl);
  const { outdated, removed } = listChanges((await savedList?.json()) ?? {}, await response.clone().json());

  await cache.addAll(outdated.map((url) => new Request(url, { cache: 'no-cache' })));
  await Promise.all(removed.map((url) => cache.delete(url)));
  await cache.put(listUrl, response);
}
