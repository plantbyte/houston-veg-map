export const SITE_NAME = 'Houston Veg Map';

/** Such as "owner/name". GitHub sets it while it builds the site, so a copy of this project links to its own code. */
export const REPOSITORY: string | undefined = import.meta.env.GITHUB_REPOSITORY;

export const MAP_STYLES = {
  light: 'https://tiles.openfreemap.org/styles/positron',
  dark: 'https://tiles.openfreemap.org/styles/dark',
};

/**
 * Turns on photos and ratings from Google. It comes from the PUBLIC_GOOGLE_MAPS_KEY environment variable, and every
 * visitor can see it, so limit the key to your own site in the Google Cloud console.
 */
export const GOOGLE_MAPS_KEY: string | undefined = import.meta.env.PUBLIC_GOOGLE_MAPS_KEY;

/** Area the map opens on: Katy to Baytown, Sugar Land to The Woodlands. */
export const GREATER_HOUSTON_VIEW = { south: 29.5, north: 30.2, west: -95.9, east: -95.0 };

/** Restaurant coordinates outside this area fail the build, which catches typos and swapped lat/lng. */
export const ALLOWED_LOCATION = { south: 29.0, north: 30.55, west: -96.15, east: -94.6 };
