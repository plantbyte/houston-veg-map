import { describe, expect, it } from 'vitest';
import zipCenters from '../src/data/houston-zips.json';
import { en } from '../src/i18n/en';
import { createSearch, describeDistance } from '../src/lib/search';
import { milesBetween, type Coordinates } from '../src/lib/zip';
import { allChains, montroseThai, wholeGuide } from './records';

const searchFor = (query: string, guide = wholeGuide, myLocation?: Coordinates) =>
  createSearch(guide, zipCenters, en)(new URLSearchParams(query), myLocation);
const namesFor = (...search: Parameters<typeof searchFor>) => searchFor(...search).places.map(({ name }) => name);

describe('search by zip code', () => {
  it('lists places in the zip code, nearby ones, friendly chains, then other chains', () => {
    expect(namesFor('zip=77006')).toEqual(['Thai Place', 'Barbecue Place', 'Taco Chain', 'Burger Chain']);
  });

  it('keeps restaurants that are too far away apart, nearest first', () => {
    expect(searchFor('zip=77006').farther.map(({ name }) => name)).toEqual(['Curry Place', 'Pizza Place']);
  });

  it('lists them after the nearby ones when asked to', () => {
    const { places, farther } = searchFor('zip=77006&farther=on');
    expect(places.map(({ name }) => name)).toEqual([
      'Thai Place',
      'Barbecue Place',
      'Curry Place',
      'Pizza Place',
      'Taco Chain',
      'Burger Chain',
    ]);
    expect(farther).toEqual([]);
  });

  it('shows a chosen city however far away it is', () => {
    expect(namesFor('zip=77006&city=Cypress')).toContain('Pizza Place');
  });

  it('starts with a friendly chain when no restaurant is near', () => {
    expect(namesFor('zip=77521')[0]).toBe('Taco Chain');
  });

  it('puts an exact zip match ahead of a nearer place in another zip code', () => {
    const address = montroseThai.address!;
    const nextDoor = { ...montroseThai, name: 'Next Door', address: { ...address, zip: '77019' } };
    const farCorner = {
      ...montroseThai,
      name: 'Far Corner',
      address: { ...address, location: { lat: 29.75, lng: -95.38 } },
    };
    expect(namesFor('zip=77006', [nextDoor, farCorner])).toEqual(['Far Corner', 'Next Door']);
  });

  it.each([
    ['774', 'Enter all 5 digits'],
    ['90210', 'not in our Houston list'],
  ])('explains the problem with %s and still shows everything', (zip, expectedMessage) => {
    const { places, message } = searchFor(`zip=${zip}`);
    expect(message).toContain(expectedMessage);
    expect(places).toHaveLength(wholeGuide.length);
  });

  it('applies the filters as well', () => {
    expect(namesFor('zip=77479&cuisine=Indian')).toEqual(['Curry Place']);
  });
});

describe('search near the person', () => {
  const sugarLand = zipCenters['77479'];

  it('measures from the location', () => {
    const { places, title, origin } = searchFor('', wholeGuide, sugarLand);
    expect(places[0].name).toBe('Curry Place');
    expect(places[0].distance).toEqual({ miles: expect.any(Number), isInZip: false });
    expect(title).toBe('Vegetarian food near you');
    expect(origin).toBe(sugarLand);
  });

  it('prefers a zip code', () => {
    expect(searchFor('zip=77006', wholeGuide, sugarLand).title).toBe('Vegetarian food near 77006');
  });
});

describe('search messages', () => {
  it('counts restaurants and chains together', () => {
    expect(searchFor('').message).toBe('6 places');
  });

  it.each([
    ['zip=77006', '2 restaurants within 15 miles, plus 2 chains'],
    ['zip=77479&cuisine=Indian', '1 restaurant within 15 miles'],
    ['zip=77521', 'No restaurants within 15 miles, plus 2 chains'],
    ['zip=77006&farther=on', '6 places, nearest first'],
  ])('says how far %s reaches', (query, expected) => {
    expect(searchFor(query).message).toBe(expected);
  });

  it.each(['q=nothing-like-this', 'q=nothing-like-this&zip=77006'])('suggests clearing a filter for %s', (query) => {
    expect(searchFor(query).message).toBe('Nothing matches. Try clearing a filter.');
  });

  it.each([
    ['zip=77064', 'Vegetarian food near 77064'],
    ['city=Cypress', 'Vegetarian food in Cypress'],
  ])('names the area for %s', (query, title) => {
    expect(searchFor(query).title).toBe(title);
  });
});

describe('describeDistance', () => {
  it.each([
    [undefined, ''],
    [{ miles: 0.4, isInZip: true }, 'In 77006'],
    [{ miles: 4.16, isInZip: false }, '4.2 mi'],
  ])('describes %j as "%s"', (distance, description) => {
    expect(describeDistance({ ...montroseThai, distance }, en)).toBe(description);
  });

  it('says nothing about a chain', () => {
    expect(describeDistance(searchFor('zip=77006', allChains).places[0], en)).toBe('');
  });
});

describe('milesBetween', () => {
  it('measures Montrose to Sugar Land as about 19 miles', () => {
    expect(milesBetween(zipCenters['77006'], zipCenters['77479'])).toBeCloseTo(19, 0);
  });
});
