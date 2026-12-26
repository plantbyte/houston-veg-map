import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { SiteText } from '../i18n/en';
import { LANGUAGES, type Language } from '../i18n/languages';
import type { PlaceRecord } from './filter';
import { findVerdict, isFriendly, listMains, type Dish, type Menu } from './friendly';
import { pagePath } from './paths';
import { choosePlate } from './plates';
import { createTranslate, listMissing, translateMenu, translateWriteUp, type Translate } from './translate';

type Collection = 'restaurants' | 'chains';

/** A restaurant or a chain, in the language of the page. */
export interface Place<C extends Collection = Collection> {
  id: string;
  url: string;
  data: Omit<CollectionEntry<C>['data'], 'dishes'> & { dishes: Dish[] };
  /** The write-up in the language of the page. Without one, the page shows the English original. */
  writeUp?: string[];
  original: CollectionEntry<C>;
}

export type Restaurant = Place<'restaurants'>;
export type Chain = Place<'chains'>;

/** Drafts only appear while developing. */
async function getPlaces<C extends Collection>(collection: C, language: Language): Promise<Place<C>[]> {
  const entries = await getCollection(collection, ({ data }) => import.meta.env.DEV || !data.draft);
  return Promise.all(entries.map((entry) => toPlace(entry as CollectionEntry<C>, language)));
}

/** Restaurants and chains together, because a hungry person looks for either. */
export async function getAllPlaces(language: Language): Promise<Place[]> {
  const places = await Promise.all([getPlaces('restaurants', language), getPlaces('chains', language)]);
  return places.flat().sort((left, right) => compareMenus(left.data, right.data));
}

export function toPlaceRecord({ url, data, original }: Place): PlaceRecord {
  return {
    id: `${original.collection}/${original.id}`,
    name: data.name,
    url,
    cuisines: data.cuisine,
    dishes: data.dishes,
    verdict: findVerdict(data),
    price: data.price,
    plate: choosePlate(data.cuisine, data.dishes),
    address: isRestaurant(data) ? { city: data.city, zip: data.zip, location: data.location } : undefined,
  };
}

/** The pages of a collection in every language, for `getStaticPaths`. */
export async function listPlacePages<C extends Collection>(collection: C) {
  const pages = await Promise.all(LANGUAGES.map((language) => listPagesIn(language, collection)));
  return pages.flat();
}

async function listPagesIn<C extends Collection>(language: Language, collection: C) {
  const places = await getPlaces(collection, language);
  await Promise.all(places.map((place) => warnAboutMissingTranslations(place, language)));
  return places.map((place) => ({ params: { lang: language.path || undefined, slug: place.id }, props: { place } }));
}

/** Such as "Mexican, Montrose", or "Chain, Mexican". Short enough for one line on a phone. */
export function describePlaceBriefly(data: Place['data'], text: SiteText): string {
  const cuisine = describeCuisines(data.cuisine.slice(0, 1), text);
  const parts = isRestaurant(data) ? [cuisine, data.area ?? data.city] : [text.list.chain, cuisine];
  return parts.join(text.comma);
}

/** Such as "Mexican, Brunch, Montrose, Houston", or "Chain, Mexican, Fast food". */
export function describePlace(data: Place['data'], text: SiteText): string {
  const cuisines = describeCuisines(data.cuisine, text);
  const parts = isRestaurant(data) ? [cuisines, data.area, data.city] : [text.list.chain, cuisines];
  return parts.filter(Boolean).join(text.comma);
}

export function isRestaurant(data: Place['data']): data is Restaurant['data'] {
  return 'location' in data;
}

function describeCuisines(cuisines: string[], text: SiteText): string {
  return cuisines.map((cuisine) => text.cuisines[cuisine] ?? cuisine).join(text.comma);
}

/** Vegetarian friendly ones first, then the ones with the most mains. */
function compareMenus(left: Menu & { name: string }, right: Menu & { name: string }): number {
  return (
    Number(isFriendly(findVerdict(right))) - Number(isFriendly(findVerdict(left))) ||
    listMains(right.dishes).length - listMains(left.dishes).length ||
    left.name.localeCompare(right.name)
  );
}

async function toPlace<C extends Collection>(entry: CollectionEntry<C>, language: Language): Promise<Place<C>> {
  const translate = await getTranslate(entry, language);
  return {
    id: entry.id,
    url: pagePath(language, `${entry.collection}/${entry.id}/`),
    data: (translate ? translateMenu(entry.data, translate) : entry.data) as Place<C>['data'],
    writeUp: translate && translateWriteUp(entry.body ?? '', translate),
    original: entry,
  };
}

/** English needs no translation. */
async function getTranslate(
  { collection, id }: CollectionEntry<Collection>,
  { code }: Language,
): Promise<Translate | undefined> {
  if (code === 'en') {
    return undefined;
  }
  const translations = await getEntry('translations', `${collection}/${id}`);
  return createTranslate(translations?.data.texts ?? [], code);
}

/** Tells the owner in the terminal which places are partly in English. Drafts can wait until they are approved. */
async function warnAboutMissingTranslations({ original }: Place, language: Language): Promise<void> {
  const translate = original.data.draft ? undefined : await getTranslate(original, language);
  const missing = translate ? listMissing(original.data, original.body ?? '', translate) : [];
  if (missing.length > 0) {
    console.warn(`${original.collection}/${original.id}: ${missing.length} texts have no ${language.name}.`);
  }
}
