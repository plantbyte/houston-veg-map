import type { PlaceResult } from './search';

/** Keeps a page short, because an assistant may cut off a long one. */
const MAX_OF_EACH_KIND = 10;

/** The values that an assistant fills in. The names are the field IDs in .github/ISSUE_TEMPLATE/suggestion.yml. */
export interface Suggestion {
  place: string;
  address: string;
  change: string;
  source: string;
  seen: string;
}

/** The first restaurants and the first chains, still in the order of the search. */
export function shortenResults(places: PlaceResult[]): PlaceResult[] {
  const restaurants = places.filter(({ address }) => address !== undefined).slice(0, MAX_OF_EACH_KIND);
  const chains = places.filter(({ address }) => address === undefined).slice(0, MAX_OF_EACH_KIND);
  const shown = new Set([...restaurants, ...chains]);
  return places.filter((place) => shown.has(place));
}

/** Opens the form on GitHub with every field filled in. The repository is such as "owner/name". */
export function suggestionUrl(repository: string, suggestion: Suggestion): string {
  const fields = new URLSearchParams({
    template: 'suggestion.yml',
    title: `Suggestion: ${suggestion.place}`,
    ...suggestion,
  });
  return `https://github.com/${repository}/issues/new?${fields}`;
}
