import type { SiteText } from '../i18n/en';
import { filterPlaces, readFilters, type PlaceRecord } from './filter';
import { isFriendly } from './friendly';
import { lookUpZip, measureDistance, type Coordinates, type Distance, type Origin, type ZipCenters } from './zip';

/** Restaurants farther away stay out of a search near a place until the person asks for them. */
export const NEARBY_MILES = 15;

export type PlaceResult = PlaceRecord & { distance?: Distance };

export interface SearchOutcome {
  places: PlaceResult[];
  /** Restaurants that match, but are left out because they are too far away. */
  farther: PlaceResult[];
  title: string;
  message: string;
  zip?: string;
  /** The middle of the zip code, or where the person is. */
  origin?: Coordinates;
}

/** A zip code in the form comes before the location of the person. */
export type Search = (params: URLSearchParams, myLocation?: Coordinates) => SearchOutcome;

export function createSearch(guide: PlaceRecord[], centers: ZipCenters, { list }: SiteText): Search {
  const zipAdvice = { empty: '', incomplete: list.zipIncomplete, unknown: list.zipUnknown };

  return (params, myLocation) => {
    const filters = readFilters(params);
    const matches = filterPlaces(guide, filters);

    // Someone who picks a city wants to see it, however far away it is.
    const maxMiles = filters.includeFarther || filters.city !== '' ? Infinity : NEARBY_MILES;

    const lookup = lookUpZip(params.get('zip') ?? '', centers);
    if (lookup.status === 'found') {
      return searchAround(lookup, matches, maxMiles, list);
    }
    if (myLocation) {
      return searchAround({ center: myLocation }, matches, maxMiles, list);
    }

    const title = filters.city === '' ? list.title : list.titleIn(filters.city);
    const message = matches.length === 0 ? list.nothingMatches : list.showing(matches.length);
    return { places: matches, farther: [], title, message: zipAdvice[lookup.status] + message };
  };
}

export function describeDistance({ address, distance }: PlaceResult, { list }: SiteText): string {
  if (!address || !distance) {
    return '';
  }
  return distance.isInZip ? list.inZip(address.zip) : list.miles(distance.miles.toFixed(1));
}

function searchAround(
  { zip, center }: Origin,
  matches: PlaceRecord[],
  maxMiles: number,
  list: SiteText['list'],
): SearchOutcome {
  const results = sortByDistance(matches, { zip, center });
  const isWithinReach = ({ distance }: PlaceResult) => !distance || distance.isInZip || distance.miles <= maxMiles;
  const places = results.filter(isWithinReach);
  return {
    places,
    farther: results.filter((place) => !isWithinReach(place)),
    title: zip === undefined ? list.titleNearYou : list.titleNear(zip),
    message: describeReach(places, matches.length, maxMiles, list),
    zip,
    origin: center,
  };
}

function describeReach(
  places: PlaceResult[],
  matchCount: number,
  maxMiles: number,
  list: SiteText['list'],
): string {
  if (matchCount === 0) {
    return list.nothingMatches;
  }
  if (maxMiles === Infinity) {
    return list.nearestFirst(places.length);
  }
  const restaurantCount = places.filter(({ address }) => address !== undefined).length;
  return list.within(maxMiles, restaurantCount, places.length - restaurantCount);
}

/** Restaurants in the zip code, the others from near to far, friendly chains, and then other chains. */
function sortByDistance(places: PlaceRecord[], origin: Origin): PlaceResult[] {
  return places
    .map((place) => ({ ...place, distance: place.address && measureDistance(place.address, origin) }))
    .sort(
      (left, right) =>
        rankByDistance(left) - rankByDistance(right) || (left.distance?.miles ?? 0) - (right.distance?.miles ?? 0),
    );
}

function rankByDistance({ distance, verdict }: PlaceResult): number {
  if (distance) {
    return distance.isInZip ? 0 : 1;
  }
  return isFriendly(verdict) ? 2 : 3;
}
