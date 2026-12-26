import type { SiteText } from '../i18n/en';
import { composeDishLine } from '../lib/dish-line';
import type { Filters } from '../lib/filter';
import { nearestBranchUrl } from '../lib/maps-link';
import { describeDistance, type PlaceResult, type SearchOutcome } from '../lib/search';
import { findElement } from './dom';

/** Shows only the places that match, in their order. */
export function showPlaces({ places, zip }: SearchOutcome, filters: Filters, text: SiteText): void {
  const list = findElement('#places', HTMLElement);
  for (const entry of list.children) {
    entry.toggleAttribute('hidden', true);
  }

  for (const place of places) {
    const entry = findElement(`[data-place="${CSS.escape(place.id)}"]`, HTMLElement, list);
    showDishes(entry, place, filters, text);
    if (place.address) {
      findElement('[data-distance]', HTMLElement, entry).textContent = describeDistance(place, text);
    } else {
      const area = zip ?? filters.city;
      findElement('[data-nearest-branch]', HTMLAnchorElement, entry).href = nearestBranchUrl(place.name, area);
    }
    entry.hidden = false;
    list.append(entry);
  }
}

function showDishes(entry: HTMLElement, place: PlaceResult, filters: Filters, text: SiteText): void {
  const { matches, others } = composeDishLine(place, filters, text);
  const highlight = document.createElement('strong');
  highlight.textContent = matches;
  findElement('[data-dishes]', HTMLElement, entry).replaceChildren(highlight, others);
}
