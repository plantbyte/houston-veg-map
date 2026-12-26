// The service worker: the browser runs it between the site and the internet, for people who opened the site from the
// icon on their home screen. It shows the pages that src/scripts/offline.ts saved when there is no internet.

/** With a weak signal, a saved page now is better than a new one much later. */
const LONGEST_WAIT_MS = 4000;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const { method, url, destination } = event.request;
  // Downloads by a script have no destination. They update the saved pages, so they must never get a saved one.
  const isDownloadByScript = destination === '';
  if (method === 'GET' && url.startsWith(self.registration.scope) && !isDownloadByScript) {
    event.respondWith(answer(event.request));
  }
});

async function answer(request) {
  // The filters in the address don't matter here, because the page itself reads them.
  const saved = await caches.match(request, { ignoreSearch: true });
  if (!saved) {
    return fetch(request);
  }
  // The names of these files change with their content, so a saved one is never out of date.
  const isNeverOutdated = new URL(request.url).pathname.includes('/_astro/');
  return isNeverOutdated ? saved : preferNew(request, saved);
}

async function preferNew(request, saved) {
  const waitedTooLong = new Promise((resolve) => setTimeout(resolve, LONGEST_WAIT_MS, saved));
  try {
    return await Promise.race([fetch(request), waitedTooLong]);
  } catch {
    return saved;
  }
}
