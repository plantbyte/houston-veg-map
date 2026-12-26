/// <reference types="google.maps" />
import { importLibrary, setOptions } from '@googlemaps/js-api-loader';
import { GOOGLE_MAPS_KEY } from '../config';
import { takeCard } from '../lib/photo-limit';

/** Loading slightly early hides the wait. Loading every card would use up Google's free allowance faster. */
const LOAD_AHEAD = '200px';

/** Google doesn't promise an answer when its own daily limit is used up. */
const PATIENCE_MS = 15_000;

/** Replaces the link to Google with photos and the rating once a restaurant with a place ID scrolls into view. */
export function showGoogleCards(): void {
  const isAutomated = navigator.webdriver;
  if (!GOOGLE_MAPS_KEY || isAutomated) {
    return;
  }
  setOptions({ key: GOOGLE_MAPS_KEY, v: 'weekly' });

  const observer = new IntersectionObserver(
    (sightings) => {
      for (const { isIntersecting, target } of sightings) {
        if (isIntersecting && target instanceof HTMLElement) {
          observer.unobserve(target);
          void showCard(target);
        }
      }
    },
    { rootMargin: LOAD_AHEAD },
  );
  document.querySelectorAll('[data-google-place-id]').forEach((slot) => observer.observe(slot));
}

async function showCard(slot: HTMLElement): Promise<void> {
  const linkToGoogle = [...slot.childNodes];
  const showLinkBecause = (reason: string) => slot.replaceChildren(...linkToGoogle, createNote(reason));
  const { googlePlaceId, limitReached, paused } = slot.dataset;
  try {
    if (!takeCard(localStorage, today())) {
      showLinkBecause(limitReached!);
      return;
    }
    await importLibrary('places');
    const card = createCard(googlePlaceId!);
    slot.replaceChildren(card);
    await waitForAnswer(card);
  } catch (error) {
    console.warn('A Google card did not load, so the link to Google stays.', error);
    showLinkBecause(paused!);
  }
}

function waitForAnswer(card: google.maps.places.PlaceDetailsElement): Promise<void> {
  return new Promise((resolve, reject) => {
    card.addEventListener('gmp-load', () => resolve());
    card.addEventListener('gmp-error', () => reject(new Error('Google refused to show the card.')));
    setTimeout(() => reject(new Error('Google did not answer.')), PATIENCE_MS);
  });
}

function createNote(text: string): HTMLElement {
  const note = document.createElement('p');
  note.className = 'quiet';
  note.textContent = text;
  return note;
}

/** The visitor's own date, such as 2026-12-25. */
function today(): string {
  return new Date().toLocaleDateString('en-CA');
}

/** Google's own card, because its terms forbid storing photos and ratings but allow this card near another map. */
function createCard(placeId: string): google.maps.places.PlaceDetailsElement {
  const place = document.createElement('gmp-place-details-place-request');
  place.place = placeId;

  const photos = document.createElement('gmp-place-media');
  photos.lightboxPreferred = true;

  const card = document.createElement('gmp-place-details');
  card.append(
    place,
    photos,
    document.createElement('gmp-place-name'),
    document.createElement('gmp-place-rating'),
    document.createElement('gmp-place-open-now-status'),
  );
  return card;
}
