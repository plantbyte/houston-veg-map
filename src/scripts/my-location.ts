import type { SiteText } from '../i18n/en';
import type { Coordinates } from '../lib/zip';
import { findElement } from './dom';

/** Kept until the tab closes, so the map page and other languages know it too. It never leaves the browser. */
const STORAGE_KEY = 'my-location';
const LOCATION_OPTIONS: PositionOptions = { timeout: 10_000, maximumAge: 5 * 60_000 };

/** The "Near me" button. The browser asks the person before it shares the location. */
export class MyLocation {
  readonly #text: SiteText;
  readonly #onChange: () => void;
  readonly #button = findElement('#near-me', HTMLButtonElement);
  #coordinates = readStoredLocation();
  #isLocating = false;
  /** What to tell the person, such as that the browser didn't share the location. */
  #note = '';

  constructor(text: SiteText, onChange: () => void) {
    this.#text = text;
    this.#onChange = onChange;
    this.#button.addEventListener('click', () => this.#toggle());
    this.#showState();
  }

  get coordinates(): Coordinates | undefined {
    return this.#coordinates;
  }

  get note(): string {
    return this.#note;
  }

  /** Also ignores an answer that the browser is still working on. */
  clear(): void {
    this.#isLocating = false;
    this.#update(undefined, '');
  }

  locate(): void {
    this.#isLocating = true;
    this.#update(undefined, this.#text.list.locating);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => this.#finish({ lat: coords.latitude, lng: coords.longitude }, ''),
      () => this.#finish(undefined, this.#text.list.noLocation),
      LOCATION_OPTIONS,
    );
    this.#onChange();
  }

  #toggle(): void {
    if (this.#coordinates || this.#isLocating) {
      this.clear();
      this.#onChange();
    } else {
      this.locate();
    }
  }

  #finish(coordinates: Coordinates | undefined, note: string): void {
    if (this.#isLocating) {
      this.#isLocating = false;
      this.#update(coordinates, note);
      this.#onChange();
    }
  }

  #update(coordinates: Coordinates | undefined, note: string): void {
    this.#coordinates = coordinates;
    this.#note = note;
    if (coordinates) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(coordinates));
    } else {
      sessionStorage.removeItem(STORAGE_KEY);
    }
    this.#showState();
  }

  #showState(): void {
    this.#button.ariaPressed = String(this.#coordinates !== undefined);
    this.#button.ariaBusy = String(this.#isLocating);
  }
}

function readStoredLocation(): Coordinates | undefined {
  const stored = sessionStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : undefined;
}
