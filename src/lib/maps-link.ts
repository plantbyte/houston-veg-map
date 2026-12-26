export interface PostalAddress {
  street: string;
  city: string;
  zip: string;
}

export interface MapsPlace extends PostalAddress {
  name: string;
  googlePlaceId?: string;
}

const GOOGLE_MAPS = 'https://www.google.com/maps';

export function formatAddress({ street, city, zip }: PostalAddress): string {
  return `${street}, ${city}, TX ${zip}`;
}

/** The place ID makes both links open exactly the right restaurant. */
export function googleMapsUrl(place: MapsPlace): string {
  const query = nameWithAddress(place);
  return mapsUrl('search', place.googlePlaceId ? { query, query_place_id: place.googlePlaceId } : { query });
}

export function googleDirectionsUrl(place: MapsPlace): string {
  const destination = nameWithAddress(place);
  return mapsUrl(
    'dir',
    place.googlePlaceId ? { destination, destination_place_id: place.googlePlaceId } : { destination },
  );
}

/** The area is a zip code or a city. Without one, Google searches around the person who opens the link. */
export function nearestBranchUrl(chain: string, area?: string): string {
  return mapsUrl('search', { query: area ? `${chain} near ${area}, TX` : chain });
}

function nameWithAddress(place: MapsPlace): string {
  return `${place.name}, ${formatAddress(place)}`;
}

/** Google's public addresses, which need no API key. */
function mapsUrl(action: 'search' | 'dir', params: Record<string, string>): string {
  return `${GOOGLE_MAPS}/${action}/?${new URLSearchParams({ api: '1', ...params })}`;
}
