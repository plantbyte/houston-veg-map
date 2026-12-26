import type { SiteText } from '../i18n/en';
import type { SearchOutcome } from '../lib/search';
import { findElement } from './dom';
import type { RestaurantMap } from './restaurant-map';

/** Loads the map only where the page shows it. A phone hides it on the home page and saves the large download. */
export class LazyMap {
  readonly #text: SiteText;
  readonly #container = findElement('#street-map', HTMLElement);
  readonly #watcher = new ResizeObserver(() => this.#loadWhenVisible());
  #map?: RestaurantMap;
  #latestOutcome?: SearchOutcome;

  constructor(text: SiteText) {
    this.#text = text;
    this.#watcher.observe(this.#container);
  }

  show(outcome: SearchOutcome): void {
    this.#latestOutcome = outcome;
    this.#map?.show(outcome);
  }

  #loadWhenVisible(): void {
    if (this.#container.clientHeight > 0) {
      this.#watcher.disconnect();
      void this.#load();
    }
  }

  /** The page still has its list when the browser cannot draw maps. */
  async #load(): Promise<void> {
    try {
      const { RestaurantMap } = await import('./restaurant-map');
      this.#map = new RestaurantMap(this.#container, this.#text, reportProblem);
      if (this.#latestOutcome) {
        this.#map.show(this.#latestOutcome);
      }
    } catch (error) {
      reportProblem(error);
    }
  }
}

function reportProblem(error: unknown): void {
  console.error('The street map has a problem:', error);
  findElement('#map-notice', HTMLElement).hidden = false;
}
