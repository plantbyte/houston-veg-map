import type { APIRoute } from 'astro';
import { SITE_NAME } from '../../config';
import { textIn } from '../../i18n';
import { LANGUAGES, languageAt } from '../../i18n/languages';
import { NEAR_ME, pagePath, withBase } from '../../lib/paths';

/** Fits under an icon on the home screen of a phone. */
const SHORT_NAME = 'Veg Map';
const PNG = { type: 'image/png' };

export function getStaticPaths() {
  return LANGUAGES.map(({ path }) => ({ params: { lang: path || undefined } }));
}

/** Lets a phone put the site on its home screen, where it opens like an app and searches around the person. */
export const GET: APIRoute = ({ params }) => {
  const language = languageAt(params.lang);
  const { layout, map } = textIn(language);
  return Response.json({
    name: SITE_NAME,
    short_name: SHORT_NAME,
    description: layout.description,
    lang: language.code,
    id: pagePath(language),
    start_url: `${pagePath(language)}?${NEAR_ME}`,
    // The app may open every language, so changing the language doesn't leave it.
    scope: withBase(''),
    display: 'standalone',
    theme_color: '#ffffff',
    background_color: '#ffffff',
    icons: [
      { ...PNG, src: withBase('icon-192.png'), sizes: '192x192' },
      { ...PNG, src: withBase('icon-512.png'), sizes: '512x512' },
      { ...PNG, src: withBase('icon-maskable.png'), sizes: '512x512', purpose: 'maskable' },
    ],
    shortcuts: [{ name: map.open, url: pagePath(language, 'map/') }],
  });
};
