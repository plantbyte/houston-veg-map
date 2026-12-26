import type { SiteText } from '../i18n/en';
import type { Dish } from './friendly';
import { normalize } from './match';
import type { PlateId } from './plates';

export type FoodId = keyof SiteText['foods'];

interface Food {
  id: FoodId;
  plate: PlateId;
  /** Words in the English names of its dishes, without accents. */
  words: RegExp;
}

/** The buttons above the list, for people who know what they feel like eating. */
export const FOODS: Food[] = [
  {
    id: 'noodles',
    plate: 'noodles',
    words: /\b(noodles?|ramen|vermicelli|pastas?|spaghetti|lasagna|fettuccine|penne|pho|lo mein|chow mein|tantanmen)\b/,
  },
  {
    id: 'curry',
    plate: 'thali',
    words: /\b(curry|masala|paneer|dal|korma|kurma|kofta|aloo|chana|chole|saag|palak|jalfrezi)\b/,
  },
  { id: 'tacos', plate: 'tacos', words: /\b(tacos?|burritos?|quesadillas?|fajitas?|gorditas?|enchiladas?)\b/ },
  { id: 'hot-pot', plate: 'hot-pot', words: /\bhot pots?\b/ },
  { id: 'dosa', plate: 'dosa', words: /\b(dosas?|idlis?|uttapams?)\b/ },
  { id: 'pizza', plate: 'pizza', words: /\b(pizzas?|calzones?)\b/ },
  { id: 'burgers', plate: 'burger', words: /\b(burgers?|whopper)\b/ },
  {
    id: 'sandwiches',
    plate: 'sandwich',
    words: /\b(sandwich(es)?|subs?|wraps?|pitas?|paninis?|banh mi|po['’]boys?|grilled cheese)\b/,
  },
  { id: 'salads', plate: 'salad', words: /(?<!\begg["”]? )\bsalads?\b(?! sandwich)/ },
  { id: 'rice', plate: 'rice', words: /\b(rice|biryani|pulao|bowls?)\b/ },
  {
    id: 'breakfast',
    plate: 'breakfast',
    words: /\b(breakfast|pancakes?|waffles?|omelet(te)?s?|grits|eggs|toast|scramble|oatmeal|granola)\b/,
  },
];

export function isFood(dish: Dish, id: FoodId): boolean {
  return FOODS.some((food) => food.id === id && food.words.test(normalize(dish.name)));
}

export function isFoodId(id: string): id is FoodId {
  return FOODS.some((food) => food.id === id);
}
