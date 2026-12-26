import type { SiteText } from '../i18n/en';
import type { Filters, PlaceRecord } from './filter';
import { isFood } from './foods';
import { isVegan, listFoodNames, listMains, type Dish } from './friendly';
import { containsText } from './match';
import { describeDistance, type PlaceResult } from './search';

export interface LunchIdea {
  dish: Dish;
  place: PlaceResult;
}

/** Takes one dish from every place before a second one from any, so the next idea is usually somewhere else. */
export function listLunchIdeas(places: PlaceResult[], filters: Filters): LunchIdea[] {
  const menus = places.map((place) => suitableMains(place, filters).map((dish) => ({ dish, place })));
  const roundCount = Math.max(0, ...menus.map((menu) => menu.length));
  return Array.from({ length: roundCount }, (_, round) => menus.flatMap((menu) => menu.slice(round, round + 1))).flat();
}

/** Such as "Curry Place, Sugar Land, 4.2 mi", or "Any Taco Chain". */
export function describeLunchPlace(place: PlaceResult, text: SiteText): string {
  return place.address
    ? [place.name, place.address.city, describeDistance(place, text)].filter(Boolean).join(text.comma)
    : text.lunch.anyBranch(place.name);
}

/** A search for "tofu" suggests the mains you can have with tofu, and any main at a place with "tofu" in its name. */
function suitableMains({ name, dishes }: PlaceRecord, { text, food, veganOnly }: Filters): Dish[] {
  return listMains(dishes).filter(
    (dish) =>
      (!veganOnly || isVegan(dish)) &&
      (food === undefined || isFood(dish, food)) &&
      [name, ...listFoodNames(dish)].some((label) => containsText(label, text)),
  );
}
