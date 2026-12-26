import { isFood, isFoodId, type FoodId } from './foods';
import { isFriendly, isVegan, listFoodNames, listMains, type Dish, type Verdict } from './friendly';
import { containsText } from './match';
import type { PlateId } from './plates';
import { isPriceLevel, isWithinPrice, type PriceLevel } from './price';
import type { Coordinates } from './zip';

/** The part of a restaurant or a chain that the browser needs for searching, for lunch ideas, and for the map. */
export interface PlaceRecord {
  /** Such as "chains/chipotle". */
  id: string;
  name: string;
  url: string;
  cuisines: string[];
  dishes: Dish[];
  verdict: Verdict;
  price?: PriceLevel;
  plate: PlateId;
  /** A chain has none, because it is all over greater Houston. */
  address?: { city: string; zip: string; location: Coordinates };
}

export interface Filters {
  text: string;
  food?: FoodId;
  cuisine: string;
  city: string;
  /** The highest price level to show. */
  maxPrice?: PriceLevel;
  friendlyOnly: boolean;
  veganOnly: boolean;
  /** Matters only for a search near a place. */
  includeFarther: boolean;
}

/** Field names match the search form, so the same values work in the page address. */
export function readFilters(params: URLSearchParams): Filters {
  const food = params.get('food') ?? '';
  const maxPrice = params.get('price') ?? '';
  return {
    text: params.get('q') ?? '',
    food: isFoodId(food) ? food : undefined,
    cuisine: params.get('cuisine') ?? '',
    city: params.get('city') ?? '',
    maxPrice: isPriceLevel(maxPrice) ? maxPrice : undefined,
    friendlyOnly: params.has('friendly'),
    veganOnly: params.has('vegan'),
    includeFarther: params.has('farther'),
  };
}

export const NO_FILTERS = readFilters(new URLSearchParams());

export function filterPlaces(places: PlaceRecord[], filters: Filters): PlaceRecord[] {
  return places.filter(
    (place) =>
      matchesText(place, filters.text) &&
      matchesFood(place, filters.food) &&
      matchesCity(place, filters.city) &&
      matchesPrice(place, filters.maxPrice) &&
      (filters.cuisine === '' || place.cuisines.includes(filters.cuisine)) &&
      (!filters.friendlyOnly || isFriendly(place.verdict)) &&
      (!filters.veganOnly || listMains(place.dishes).some(isVegan)),
  );
}

function matchesText({ name, dishes }: PlaceRecord, text: string): boolean {
  return [name, ...dishes.flatMap(listFoodNames)].some((foodName) => containsText(foodName, text));
}

function matchesFood({ dishes }: PlaceRecord, food?: FoodId): boolean {
  return food === undefined || listMains(dishes).some((dish) => isFood(dish, food));
}

/** A place without a price could be too expensive, so it only shows without this filter. */
function matchesPrice({ price }: PlaceRecord, maxPrice?: PriceLevel): boolean {
  return maxPrice === undefined || (price !== undefined && isWithinPrice(price, maxPrice));
}

/** A chain has branches in every city. */
function matchesCity({ address }: PlaceRecord, city: string): boolean {
  return city === '' || address === undefined || address.city === city;
}
