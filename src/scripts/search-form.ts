import zipCenters from '../data/houston-zips.json';
import type { SiteText } from '../i18n/en';
import { readFilters, type Filters } from '../lib/filter';
import { NEAR_ME } from '../lib/paths';
import { createSearch, type SearchOutcome } from '../lib/search';
import { findElement } from './dom';
import { MyLocation } from './my-location';

/** Searches once now, using any filters in the page address, and again after every change to the form. */
export function startSearch(text: SiteText, showOutcome: (outcome: SearchOutcome, filters: Filters) => void): void {
  const form = findElement('#search-form', HTMLFormElement);
  const search = createSearch(JSON.parse(findElement('#guide', HTMLScriptElement).text), zipCenters, text);

  const runSearch = () => {
    const params = readForm(form);
    const outcome = search(params, myLocation.coordinates);
    describeOutcome({ ...outcome, message: myLocation.note + outcome.message }, params, text);
    showOutcome(outcome, readFilters(params));
  };
  const update = () => {
    runSearch();
    keepFiltersInLinks(form);
  };
  const clearFilters = () => {
    form.reset();
    myLocation.clear();
    update();
  };

  // A search starts from the zip code or from the person, so the one that was chosen last replaces the other.
  const zipField = findElement('[name="zip"]', HTMLInputElement, form);
  const myLocation = new MyLocation(text, () => {
    zipField.value = '';
    update();
  });
  zipField.addEventListener('input', () => myLocation.clear());

  const addressParams = new URLSearchParams(location.search);
  fillForm(form, addressParams);
  if (zipField.value !== '') {
    myLocation.clear();
  }
  update();
  if (addressParams.has(NEAR_ME)) {
    myLocation.locate();
  }
  connectFilterPanel(form);

  form.addEventListener('input', runSearch);
  form.addEventListener('change', () => keepFiltersInLinks(form));
  document.querySelectorAll('[data-clear-filters]').forEach((button) => button.addEventListener('click', clearFilters));
}

function connectFilterPanel(form: HTMLFormElement): void {
  const fartherSwitch = findElement('[name="farther"]', HTMLInputElement, form);
  findElement('#show-farther', HTMLButtonElement).addEventListener('click', () => fartherSwitch.click());

  const panel = findElement('#filters', HTMLDialogElement);
  findElement('#open-filters', HTMLButtonElement).addEventListener('click', () => panel.showModal());
  findElement('#close-filters', HTMLButtonElement).addEventListener('click', () => panel.close());
  panel.addEventListener('click', ({ target }) => {
    const isBackdrop = target === panel;
    if (isBackdrop) {
      panel.close();
    }
  });

  // The results are already there, so submitting only closes the panel and the keyboard of a phone.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    panel.close();
    if (document.activeElement instanceof HTMLInputElement) {
      document.activeElement.blur();
    }
  });
}

function describeOutcome(
  { message, places, farther, origin }: SearchOutcome,
  params: URLSearchParams,
  { list, search }: SiteText,
): void {
  findElement('#search-message', HTMLElement).textContent = message;
  findElement('#show-results', HTMLButtonElement).textContent = search.show(places.length);
  findElement('#clear-all', HTMLButtonElement).hidden = params.size === 0 && !origin;
  const fartherButton = findElement('#show-farther', HTMLButtonElement);
  fartherButton.hidden = farther.length === 0;
  fartherButton.textContent = list.showFarther(farther.length);

  const panel = findElement('#filters', HTMLDialogElement);
  const activeCount = [...params.keys()].filter((name) => panel.querySelector(`[name="${name}"]`)).length;
  findElement('[data-filter-count]', HTMLElement).textContent =
    activeCount === 0 ? search.filters : search.activeFilters(activeCount);
  findElement('#open-filters', HTMLButtonElement).dataset.isActive = String(activeCount > 0);
}

function readForm(form: HTMLFormElement): URLSearchParams {
  const params = new URLSearchParams();
  for (const [name, value] of new FormData(form)) {
    if (typeof value === 'string' && value.trim() !== '') {
      params.set(name, value.trim());
    }
  }
  return params;
}

function fillForm(form: HTMLFormElement, params: URLSearchParams): void {
  for (const field of form.elements) {
    if (field instanceof HTMLSelectElement) {
      const isKnownOption = [...field.options].some(({ value }) => value === params.get(field.name));
      field.value = isKnownOption ? params.get(field.name)! : '';
    } else if (field instanceof HTMLInputElement) {
      fillInput(field, params);
    }
  }
}

function fillInput(field: HTMLInputElement, params: URLSearchParams): void {
  if (field.type === 'checkbox') {
    field.checked = params.has(field.name);
  } else if (field.type === 'radio') {
    // An unknown value matches no button, so the one that is checked by default stays.
    field.checked ||= field.value === params.get(field.name);
  } else {
    field.value = params.get(field.name) ?? '';
  }
}

/** Puts the filters in the page address, for sharing and the Back button, and in links to the map and languages. */
function keepFiltersInLinks(form: HTMLFormElement): void {
  const params = readForm(form).toString();
  const query = params === '' ? '' : `?${params}`;
  history.replaceState(null, '', location.pathname + query + location.hash);
  document.querySelectorAll<HTMLAnchorElement>('a[data-keeps-filters="true"]').forEach((link) => {
    link.search = query;
  });
}
