import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGUAGES } from '../src/i18n/languages.ts';

const PAGE = /^((about|map|restaurants\/[^/]+|chains\/[^/]+)\/)?index\.html$/;
const SHARED_FILE = /^(_astro\/|favicon\.svg$|plates\.svg$)/;
/** It is large, and useless without the street map from the internet. */
const MAP_PROGRAM = /restaurant-map|maplibre-gl-worker/;

/**
 * An Astro integration. After a build, it writes an offline.json for each language: every file that a phone needs to
 * show the site without internet, with a fingerprint that changes when the file does. src/scripts/offline.ts reads it.
 */
export function offlineFiles() {
  let base = '';
  return {
    name: 'offline-files',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.replace(/\/$/, '');
      },
      'astro:build:done': ({ dir }) => writeLists(fileURLToPath(dir), base),
    },
  };
}

/** The files that the pages of a language need. English pages have no language in their path. */
export function listFilesFor(languagePath, files) {
  const folder = languagePath === '' ? '' : `${languagePath}/`;
  return files.filter((file) => {
    const isPage = file.startsWith(folder) && PAGE.test(file.slice(folder.length));
    return isPage || (SHARED_FILE.test(file) && !MAP_PROGRAM.test(file));
  });
}

async function writeLists(outputFolder, base) {
  const entries = await readdir(outputFolder, { recursive: true, withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name).slice(outputFolder.length).replaceAll('\\', '/'));

  await Promise.all(
    LANGUAGES.map(async ({ path }) => {
      const list = await Promise.all(
        listFilesFor(path, files).map(async (file) => {
          const url = `${base}/${file.replace(/index\.html$/, '')}`;
          return [url, await fingerprint(join(outputFolder, file))];
        }),
      );
      await writeFile(join(outputFolder, path, 'offline.json'), JSON.stringify(Object.fromEntries(list)));
    }),
  );
}

async function fingerprint(file) {
  return createHash('sha256')
    .update(await readFile(file))
    .digest('hex')
    .slice(0, 12);
}
