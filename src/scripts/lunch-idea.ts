import type { SiteText } from '../i18n/en';
import type { Filters } from '../lib/filter';
import { describeChoices, nameDish } from '../lib/friendly';
import { describeLunchPlace, listLunchIdeas, type LunchIdea } from '../lib/lunch-idea';
import type { SearchOutcome } from '../lib/search';
import { findElement } from './dom';
import { createPlate } from './plate';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** The strip on the home page that suggests one dish at a time. */
export class LunchIdeaStrip {
  readonly #text: SiteText;
  readonly #strip = findElement('#lunch-idea', HTMLElement);
  readonly #nextButton = findElement('button', HTMLButtonElement, this.#strip);
  #ideas: LunchIdea[] = [];
  #position = 0;

  constructor(text: SiteText) {
    this.#text = text;
    this.#nextButton.addEventListener('click', () => this.#showIdea(this.#position + 1));
  }

  /** A search starts with the pick of the first place in the list. Without one, each day starts with another idea. */
  show({ places, origin }: SearchOutcome, filters: Filters): void {
    const isSearching = origin !== undefined || Object.values(filters).some(Boolean);
    this.#ideas = listLunchIdeas(places, filters);
    this.#nextButton.hidden = this.#ideas.length === 1;
    this.#showIdea(isSearching ? 0 : Math.floor(Date.now() / MS_PER_DAY));
    this.#strip.removeAttribute('aria-busy');
  }

  #showIdea(position: number): void {
    this.#position = position;
    const idea = this.#ideas.at(position % this.#ideas.length);
    this.#strip.hidden = idea === undefined;
    if (idea) {
      this.#fillStrip(idea);
    }
  }

  #fillStrip({ dish, place }: LunchIdea): void {
    const link = findElement('[data-idea="dish"]', HTMLAnchorElement, this.#strip);
    link.href = place.url;
    link.textContent = nameDish(dish);
    findElement('.plate', SVGElement, this.#strip).replaceWith(createPlate(place.plate));
    this.#setText('choices', describeChoices(dish, this.#text));
    this.#setText('place', describeLunchPlace(place, this.#text));
    this.#setText('ask', dish.ask ? `${this.#text.dishes.ask} ${dish.translatedAsk ?? dish.ask}` : '');
  }

  #setText(part: string, text: string): void {
    findElement(`[data-idea="${part}"]`, HTMLElement, this.#strip).textContent = text;
  }
}
