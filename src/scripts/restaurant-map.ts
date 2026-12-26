import {
  LngLatBounds,
  Map as StreetMap,
  Marker,
  NavigationControl,
  setWorkerUrl,
  type LngLatBoundsLike,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { GREATER_HOUSTON_VIEW, MAP_STYLES } from '../config';
import type { SiteText } from '../i18n/en';
import type { PlaceRecord } from '../lib/filter';
import { describeMainCount, listMains } from '../lib/friendly';
import { groupPins } from '../lib/pin-groups';
import type { SearchOutcome } from '../lib/search';
import type { Coordinates } from '../lib/zip';
import { MapCard } from './map-card';

const WHOLE_AREA: LngLatBoundsLike = [
  GREATER_HOUSTON_VIEW.west,
  GREATER_HOUSTON_VIEW.south,
  GREATER_HOUSTON_VIEW.east,
  GREATER_HOUSTON_VIEW.north,
];
const CLOSEST_ZIP_ZOOM = 11;
const CLOSEST_GROUP_ZOOM = 17;
const VIEW_PADDING_PIXELS = 60;
/** Moves a chosen pin above the middle, so the card at the bottom doesn't cover it. */
const CARD_OFFSET: [number, number] = [0, -100];
/** A pin such as "12 places", with a little room around it. */
const PIN_SIZE_PIXELS = { width: 88, height: 38 };
/** About 10 meters. Zooming in can't pull such places apart. */
const SAME_BUILDING_DEGREES = 0.0001;

/** A place that the map can show, because it has an address. */
type LocatedPlace = PlaceRecord & { address: NonNullable<PlaceRecord['address']> };

export class RestaurantMap {
  readonly #map: StreetMap;
  readonly #text: SiteText;
  readonly #card: MapCard;
  #places: LocatedPlace[] = [];
  #markers: Marker[] = [];
  #focus?: Coordinates;

  constructor(container: HTMLElement, text: SiteText, onLoadProblem: (error: unknown) => void) {
    setWorkerUrl(workerUrl);
    const darkMode = matchMedia('(prefers-color-scheme: dark)');
    this.#text = text;
    this.#card = new MapCard(text);
    this.#map = new StreetMap({
      container,
      style: chooseStyle(darkMode),
      bounds: WHOLE_AREA,
      cooperativeGestures: true,
      dragRotate: false,
    });
    this.#map.touchZoomRotate.disableRotation();
    this.#map.addControl(new NavigationControl({ showCompass: false }));
    this.#map.on('zoomend', () => this.#drawPins());
    this.#map.on('resize', () => this.#drawPins());
    darkMode.addEventListener('change', () => this.#map.setStyle(chooseStyle(darkMode)));

    const reportLoadProblem = ({ error }: { error: unknown }) => onLoadProblem(error);
    this.#map.on('error', reportLoadProblem);
    this.#map.once('load', () => this.#map.off('error', reportLoadProblem));
  }

  show({ places, origin }: SearchOutcome): void {
    this.#places = places.filter(hasAddress);
    this.#card.close();
    this.#drawPins();

    // Moves only when the zip code or the location changes, so other filters keep the view that the person chose.
    const focus = this.#places.length > 0 ? origin : undefined;
    if (focus !== this.#focus) {
      this.#focus = focus;
      this.#moveTo(focus);
    }
  }

  /** Shows where the search starts together with the nearest place, or all of greater Houston. */
  #moveTo(origin: Coordinates | undefined): void {
    if (origin) {
      const view = new LngLatBounds().extend(origin).extend(this.#places[0].address.location);
      this.#map.fitBounds(view, { maxZoom: CLOSEST_ZIP_ZOOM, padding: VIEW_PADDING_PIXELS });
    } else {
      this.#map.fitBounds(WHOLE_AREA);
    }
  }

  #drawPins(): void {
    this.#markers.forEach((marker) => marker.remove());
    const pins = this.#places.map((place) => ({ place, ...this.#map.project(place.address.location) }));
    this.#markers = groupPins(pins, PIN_SIZE_PIXELS).map((group) => {
      const places = group.map(({ place }) => place);
      const element = places.length === 1 ? this.#createPin(places[0]) : this.#createGroupPin(places);
      return new Marker({ element }).setLngLat(places[0].address.location).addTo(this.#map);
    });
  }

  #createPin(place: LocatedPlace): HTMLButtonElement {
    const mainCount = describeMainCount(listMains(place.dishes));
    const pin = createPinButton(mainCount, place.verdict);
    pin.setAttribute('aria-label', this.#text.map.pin(place.name, mainCount));
    pin.addEventListener('click', () => this.#openCard([place], pin));
    return pin;
  }

  #createGroupPin(places: LocatedPlace[]): HTMLButtonElement {
    const pin = createPinButton(this.#text.map.group(places.length), 'group');
    pin.addEventListener('click', () => this.#openGroup(places, pin));
    return pin;
  }

  #openCard(places: LocatedPlace[], pin: HTMLElement): void {
    this.#card.open(places, pin);
    this.#map.easeTo({ center: places[0].address.location, offset: CARD_OFFSET });
  }

  #openGroup(places: LocatedPlace[], pin: HTMLElement): void {
    const bounds = new LngLatBounds();
    places.forEach(({ address }) => bounds.extend(address.location));
    if (isSameBuilding(bounds)) {
      this.#openCard(places, pin);
    } else {
      this.#map.fitBounds(bounds, { maxZoom: CLOSEST_GROUP_ZOOM, padding: VIEW_PADDING_PIXELS });
    }
  }
}

function hasAddress(place: PlaceRecord): place is LocatedPlace {
  return place.address !== undefined;
}

function chooseStyle(darkMode: MediaQueryList): string {
  return darkMode.matches ? MAP_STYLES.dark : MAP_STYLES.light;
}

function createPinButton(label: string, kind: string): HTMLButtonElement {
  const pin = document.createElement('button');
  pin.type = 'button';
  pin.className = `pin pin--${kind}`;
  pin.textContent = label;
  return pin;
}

function isSameBuilding(bounds: LngLatBounds): boolean {
  return (
    bounds.getEast() - bounds.getWest() < SAME_BUILDING_DEGREES &&
    bounds.getNorth() - bounds.getSouth() < SAME_BUILDING_DEGREES
  );
}
