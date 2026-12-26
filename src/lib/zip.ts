export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Distance {
  miles: number;
  isInZip: boolean;
}

/** Where a search starts: a zip code, or the location of the person, which has no zip code. */
export interface Origin {
  zip?: string;
  center: Coordinates;
}

export type ZipCenters = Record<string, Coordinates>;

export type ZipLookup =
  | { status: 'empty' | 'incomplete' | 'unknown' }
  | { status: 'found'; zip: string; center: Coordinates };

const EARTH_RADIUS_MILES = 3958.8;

export function lookUpZip(input: string, centers: ZipCenters): ZipLookup {
  const zip = input.trim();
  if (zip === '') {
    return { status: 'empty' };
  }
  if (!/^\d{5}$/.test(zip)) {
    return { status: 'incomplete' };
  }
  const center = centers[zip];
  return center ? { status: 'found', zip, center } : { status: 'unknown' };
}

export function measureDistance(
  place: { zip: string; location: Coordinates },
  origin: Origin,
): Distance {
  return { miles: milesBetween(origin.center, place.location), isInZip: place.zip === origin.zip };
}

/** Straight-line (haversine) distance. */
export function milesBetween(from: Coordinates, to: Coordinates): number {
  const latDelta = toRadians(to.lat - from.lat);
  const lngDelta = toRadians(to.lng - from.lng);
  const chord =
    Math.sin(latDelta / 2) ** 2 +
    Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(lngDelta / 2) ** 2;
  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(chord));
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}
