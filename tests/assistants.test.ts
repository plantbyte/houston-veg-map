import { describe, expect, it } from 'vitest';
import zipCenters from '../src/data/houston-zips.json';
import { en } from '../src/i18n/en';
import { shortenResults, suggestionUrl } from '../src/lib/assistants';
import { createSearch } from '../src/lib/search';
import { montroseThai, tacoChain, wholeGuide } from './records';

const MAX_OF_EACH_KIND = 10;
const TOO_MANY = 15;

const searchNear77006 = (guide = wholeGuide) =>
  createSearch(guide, zipCenters, en)(new URLSearchParams({ zip: '77006' })).places;

const copiesOf = (place: typeof tacoChain) =>
  Array.from({ length: TOO_MANY }, (_, index) => ({ ...place, id: `${place.id}-${index}` }));

describe('shortenResults', () => {
  it('keeps the order of the search', () => {
    const results = searchNear77006();
    expect(shortenResults(results)).toEqual(results);
  });

  it('limits restaurants and chains separately', () => {
    const shortened = shortenResults(searchNear77006([...copiesOf(montroseThai), ...copiesOf(tacoChain)]));
    const restaurants = shortened.filter(({ address }) => address !== undefined);
    expect([restaurants.length, shortened.length]).toEqual([MAX_OF_EACH_KIND, 2 * MAX_OF_EACH_KIND]);
  });

  it('works while the guide has only chains', () => {
    expect(shortenResults(searchNear77006([tacoChain])).map(({ name }) => name)).toEqual(['Taco Chain']);
  });
});

describe('suggestionUrl', () => {
  it('fills in every field of the form, also with special characters', () => {
    const suggestion = {
      place: 'Mala Sichuan 小熊川菜 & Bar',
      address: '1 Main St, Houston, TX 77006',
      change: 'New dish: tofu #5 + rice',
      source: 'https://example.com/menu?page=2&lang=en',
      seen: '2026-12-25',
    };
    const url = new URL(suggestionUrl('owner/name', suggestion));
    expect(url.origin + url.pathname).toBe('https://github.com/owner/name/issues/new');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      template: 'suggestion.yml',
      title: 'Suggestion: Mala Sichuan 小熊川菜 & Bar',
      ...suggestion,
    });
  });
});
