import type { SiteText } from '../i18n/en';
import type { Filters, PlaceRecord } from './filter';
import { isFood } from './foods';
import { describeChoices, listFoodNames, listMains, nameDish, type Dish } from './friendly';
import { containsText } from './match';

const MAX_DISHES = 3;

/** The dishes in a row of the list. */
export interface DishLine {
  /** What the person searched for, so that they see why the place is in the list. */
  matches: string;
  others: string;
}

export function composeDishLine({ dishes }: PlaceRecord, filters: Filters, text: SiteText): DishLine {
  const mains = listMains(dishes);
  if (mains.length === 1 && filters.text === '') {
    return { matches: '', others: nameDish(mains[0]) + describeChoices(mains[0], text) };
  }

  const matching = findMatches(dishes, filters);
  const others = listMainsOrRest(dishes).filter((dish) => !matching.includes(dish));
  const shownMatches = matching.slice(0, MAX_DISHES);
  const shownOthers = others.slice(0, MAX_DISHES - shownMatches.length);
  const hiddenCount = matching.length + others.length - shownMatches.length - shownOthers.length;

  const separator = shownMatches.length > 0 && shownOthers.length > 0 ? text.comma : '';
  const more = hiddenCount > 0 ? text.dishes.andMore(hiddenCount) : '';
  return {
    matches: shownMatches.map((dish) => describeMatch(dish, filters.text, text)).join(text.comma),
    others: separator + shownOthers.map(nameDish).join(text.comma) + more,
  };
}

/** A bakery has no mains, but people still want to know what it sells. */
function listMainsOrRest(dishes: Dish[]): Dish[] {
  const mains = listMains(dishes);
  return mains.length > 0 ? mains : dishes.filter(({ confirmed }) => confirmed);
}

function findMatches(dishes: Dish[], { text, food }: Filters): Dish[] {
  const found = dishes.filter(
    (dish) =>
      (text !== '' && listFoodNames(dish).some((name) => containsText(name, text))) ||
      (food !== undefined && listMains([dish]).length > 0 && isFood(dish, food)),
  );
  return found.sort((left, right) => Number(right.confirmed) - Number(left.confirmed));
}

/** Names the choice too when only that matches, such as "Build-your-own salad: tofu". */
function describeMatch(dish: Dish, searchText: string, { dishes }: SiteText): string {
  const isInName = [dish.name, nameDish(dish)].some((name) => containsText(name, searchText));
  const choice = isInName ? undefined : dish.choices.find((name) => containsText(name, searchText));
  const name = choice === undefined ? nameDish(dish) : `${nameDish(dish)}: ${choice}`;
  return dish.confirmed ? name : dishes.unconfirmed(name);
}
