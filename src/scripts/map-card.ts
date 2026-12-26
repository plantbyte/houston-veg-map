import type { SiteText } from '../i18n/en';
import { composeDishLine } from '../lib/dish-line';
import { NO_FILTERS, type PlaceRecord } from '../lib/filter';
import { describeLabel } from '../lib/friendly';
import { explainPrice } from '../lib/price';
import { findElement } from './dom';
import { createPlate } from './plate';

/** The card on the map that shows the places of a pin. */
export class MapCard {
  readonly #text: SiteText;
  readonly #card = findElement('#map-card', HTMLElement);
  #pin?: HTMLElement;

  constructor(text: SiteText) {
    this.#text = text;
    this.#card.addEventListener('keydown', ({ key }) => {
      if (key === 'Escape') {
        this.#closeAndReturn();
      }
    });
  }

  open(places: PlaceRecord[], pin: HTMLElement): void {
    this.#pin = pin;
    this.#card.replaceChildren(...places.map((place) => this.#describe(place)), this.#createCloseButton());
    this.#card.hidden = false;
    findElement('a', HTMLAnchorElement, this.#card).focus({ preventScroll: true });
  }

  close(): void {
    this.#card.hidden = true;
  }

  /** People who use a keyboard go on where they were. */
  #closeAndReturn(): void {
    this.close();
    this.#pin?.focus({ preventScroll: true });
  }

  #describe(place: PlaceRecord): HTMLElement {
    const label = createElement('span', describeLabel(place.verdict, place.dishes, this.#text));
    label.className = `label label--${place.verdict}`;

    const link = createElement('a', this.#text.map.seeDishes);
    link.href = place.url;
    link.setAttribute('aria-label', `${place.name}: ${this.#text.map.seeDishes}`);

    const summary = document.createElement('div');
    const dishes = createElement('p', composeDishLine(place, NO_FILTERS, this.#text).others);
    const price = place.price ? [createElement('p', explainPrice(place.price, this.#text))] : [];
    summary.append(createElement('h2', place.name), label, ...price, dishes, link);

    const article = document.createElement('article');
    article.append(createPlate(place.plate), summary);
    return article;
  }

  #createCloseButton(): HTMLButtonElement {
    const button = createElement('button', '×');
    button.type = 'button';
    button.className = 'pill close';
    button.setAttribute('aria-label', this.#text.map.closeCard);
    button.addEventListener('click', () => this.#closeAndReturn());
    return button;
  }
}

function createElement<K extends keyof HTMLElementTagNameMap>(tag: K, text: string): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}
