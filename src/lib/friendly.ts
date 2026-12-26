import type { SiteText } from '../i18n/en';
import { joinWithOr } from './format';

/** A place with this many ways to eat a vegetarian main is friendly. */
export const MIN_OPTIONS = 3;

const MAX_LISTED_CHOICES = 4;

export interface Dish {
  /** As on the menu, so that people can find it there. */
  name: string;
  translatedName?: string;
  course: 'main' | 'starter' | 'side' | 'dessert' | 'drink';
  diet: 'vegetarian' | 'vegan';
  confirmed: boolean;
  recommended: boolean;
  /** What you can build the dish around when you put it together yourself, such as falafel or tofu in a salad. */
  choices: string[];
  /** In English, to say or show to the staff. */
  ask?: string;
  translatedAsk?: string;
}

export interface Menu {
  fullyVegetarian: boolean;
  dishes: Dish[];
}

export type Verdict = 'allVegetarian' | 'friendly' | 'limited' | 'none';

/** Such as "Vegetarian friendly: 4 mains, 2 vegan". */
export function summarizeMains(menu: Menu, { label }: SiteText): string {
  const mains = listMains(menu.dishes);
  const verdict = label[findVerdict(menu)];
  return mains.length === 0
    ? verdict
    : label.summary(verdict, describeMainCount(mains), describeMainCount(mains.filter(isVegan)));
}

/** Such as "4", or "2+" when you can have one of the mains in several ways. */
export function describeMainCount(mains: Dish[]): string {
  const hasSeveralWays = countOptions(mains) > mains.length;
  return hasSeveralWays ? `${mains.length}+` : `${mains.length}`;
}

export function findVerdict(menu: Menu): Verdict {
  if (menu.fullyVegetarian) {
    return 'allVegetarian';
  }
  if (listMains(menu.dishes).length === 0) {
    return 'none';
  }
  return countOptions(menu.dishes) >= MIN_OPTIONS ? 'friendly' : 'limited';
}

export function isFriendly(verdict: Verdict): boolean {
  return verdict === 'allVegetarian' || verdict === 'friendly';
}

/** The ways to eat a vegetarian main. A main that you put together yourself counts once for each of its choices. */
function countOptions(dishes: Dish[]): number {
  return listMains(dishes).reduce((total, { choices }) => total + Math.max(1, choices.length), 0);
}

/** The mains that count toward the label, recommended ones first. Vegan dishes are vegetarian too, so they count. */
export function listMains(dishes: Dish[]): Dish[] {
  return dishes
    .filter(({ course, confirmed }) => course === 'main' && confirmed)
    .sort((left, right) => Number(right.recommended) - Number(left.recommended));
}

export function isVegan({ diet }: Dish): boolean {
  return diet === 'vegan';
}

export function nameDish({ name, translatedName }: Dish): string {
  return translatedName ?? name;
}

/** Such as " with falafel, tofu, or quinoa". A long list is cut short, because the page of the place has all of it. */
export function describeChoices({ choices }: Dish, { dishes, locale }: SiteText): string {
  if (choices.length === 0) {
    return '';
  }
  const firstChoices = choices.slice(0, MAX_LISTED_CHOICES - 1);
  const shortList = [...firstChoices, dishes.moreChoices(choices.length - firstChoices.length)];
  return dishes.withChoices(joinWithOr(choices.length > MAX_LISTED_CHOICES ? shortList : choices, locale));
}

/** Everything that a search can find the dish by. */
export function listFoodNames({ name, translatedName, choices }: Dish): string[] {
  return [name, ...(translatedName ? [translatedName] : []), ...choices];
}

/** The short label in the list and on the map. A count says more than "vegetarian friendly", which its color shows. */
export function describeLabel(verdict: Verdict, dishes: Dish[], { label }: SiteText): string {
  const hasCount = verdict === 'friendly' || verdict === 'limited';
  return hasCount ? label.mains(describeMainCount(listMains(dishes))) : label[verdict];
}
