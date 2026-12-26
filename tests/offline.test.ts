import { describe, expect, it } from 'vitest';
import { listFilesFor } from '../scripts/offline-files.mjs';
import { listChanges } from '../src/lib/offline';

describe('listChanges', () => {
  it('downloads everything the first time', () => {
    expect(listChanges({}, { '/': 'a', '/map/': 'b' })).toEqual({ outdated: ['/', '/map/'], removed: [] });
  });

  it('downloads only new and changed files, and deletes files that are gone', () => {
    const saved = { '/': 'a', '/map/': 'b', '/restaurants/closed/': 'c' };
    const current = { '/': 'a', '/map/': 'changed', '/restaurants/new/': 'd' };
    expect(listChanges(saved, current)).toEqual({
      outdated: ['/map/', '/restaurants/new/'],
      removed: ['/restaurants/closed/'],
    });
  });
});

describe('listFilesFor', () => {
  const shared = ['_astro/Layout.css', 'plates.svg'];
  const files = [
    ...shared,
    '_astro/restaurant-map.js',
    'assistants/index.html',
    'icon-512.png',
    'index.html',
    'restaurants/example-thai/index.html',
    'es/index.html',
    'es/chains/example-tacos/index.html',
  ];

  it('takes the pages of one language and the files that all pages share', () => {
    expect(listFilesFor('es', files)).toEqual([...shared, 'es/index.html', 'es/chains/example-tacos/index.html']);
  });

  it('leaves the other languages out of the English list', () => {
    expect(listFilesFor('', files)).toEqual([...shared, 'index.html', 'restaurants/example-thai/index.html']);
  });
});
