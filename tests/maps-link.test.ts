import { describe, expect, it } from 'vitest';
import { googleDirectionsUrl, googleMapsUrl, nearestBranchUrl } from '../src/lib/maps-link';

const place = { name: 'Mac & Cheese #1', street: '1 Main St', city: 'Sugar Land', zip: '77479' };
const queryOf = (url: string) => new URL(url).searchParams.get('query');

describe('googleMapsUrl', () => {
  it('encodes names with special characters', () => {
    const url = googleMapsUrl(place);
    expect(queryOf(url)).toBe('Mac & Cheese #1, 1 Main St, Sugar Land, TX 77479');
    expect(new URL(url).hash).toBe('');
  });

  it('adds the Google place ID when there is one', () => {
    const url = new URL(googleMapsUrl({ ...place, googlePlaceId: 'ChIJ-example' }));
    expect(url.searchParams.get('query_place_id')).toBe('ChIJ-example');
  });
});

describe('googleDirectionsUrl', () => {
  it('goes to exactly the right restaurant', () => {
    const { pathname, searchParams } = new URL(googleDirectionsUrl({ ...place, googlePlaceId: 'ChIJ-example' }));
    expect(pathname).toBe('/maps/dir/');
    expect(searchParams.get('destination')).toBe('Mac & Cheese #1, 1 Main St, Sugar Land, TX 77479');
    expect(searchParams.get('destination_place_id')).toBe('ChIJ-example');
  });
});

describe('nearestBranchUrl', () => {
  it('searches around the visitor without an area', () => {
    expect(queryOf(nearestBranchUrl('Taco Chain'))).toBe('Taco Chain');
  });

  it.each(['77433', 'Sugar Land'])('searches near %s', (area) => {
    expect(queryOf(nearestBranchUrl('Taco Chain', area))).toBe(`Taco Chain near ${area}, TX`);
  });
});
