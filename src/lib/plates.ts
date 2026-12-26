import { listMains, type Dish } from './friendly';

/** The drawings in public/plates.svg. */
export type PlateId =
  | 'plain'
  | 'thali'
  | 'dosa'
  | 'tacos'
  | 'burger'
  | 'mezze'
  | 'noodles'
  | 'pho'
  | 'ramen'
  | 'sandwich'
  | 'pizza'
  | 'hot-pot'
  | 'salad'
  | 'injera'
  | 'pastry'
  | 'breakfast'
  | 'southern'
  | 'pasta'
  | 'rice';

const PLATE_OF_CUISINE: Record<string, PlateId> = {
  American: 'burger',
  Bakery: 'pastry',
  Barbecue: 'southern',
  Breakfast: 'breakfast',
  Burgers: 'burger',
  Chinese: 'noodles',
  Ethiopian: 'injera',
  'Fast food': 'burger',
  'Hot pot': 'hot-pot',
  Indian: 'thali',
  Italian: 'pasta',
  Japanese: 'ramen',
  Korean: 'rice',
  Mediterranean: 'mezze',
  Mexican: 'tacos',
  Pizza: 'pizza',
  Salads: 'salad',
  Sandwiches: 'sandwich',
  Thai: 'noodles',
  Southern: 'southern',
  Vietnamese: 'pho',
};

/** The first cuisine of a place decides. A place that serves dosas as a main is known for them. */
export function choosePlate([firstCuisine]: string[], dishes: Dish[]): PlateId {
  const servesDosas = listMains(dishes).some(({ name }) => /\bdosas?\b/i.test(name));
  return servesDosas ? 'dosa' : (PLATE_OF_CUISINE[firstCuisine] ?? 'plain');
}
