import type { PlaceRecord } from '../src/lib/filter';
import type { Dish } from '../src/lib/friendly';

export const main = (name: string, overrides: Partial<Dish> = {}): Dish => ({
  name,
  course: 'main',
  diet: 'vegetarian',
  confirmed: true,
  recommended: false,
  choices: [],
  ...overrides,
});

const place = (overrides: Partial<PlaceRecord> & Pick<PlaceRecord, 'id' | 'name' | 'dishes'>): PlaceRecord => ({
  url: `/${overrides.id}/`,
  cuisines: ['Thai'],
  verdict: 'friendly',
  plate: 'plain',
  ...overrides,
});

export const montroseThai = place({
  id: 'restaurants/thai',
  name: 'Thai Place',
  address: { city: 'Houston', zip: '77006', location: { lat: 29.7409, lng: -95.3913 } },
  dishes: [main('Tofu pad see ew'), main('Basil tofu', { diet: 'vegan' })],
});
export const cypressPizza = place({
  id: 'restaurants/pizza',
  name: 'Pizza Place',
  cuisines: ['Italian', 'Pizza'],
  address: { city: 'Cypress', zip: '77433', location: { lat: 29.9453, lng: -95.7414 } },
  dishes: [main('Jalapeño pizza'), main('Eggplant parmesan')],
});
export const sugarLandCurry = place({
  id: 'restaurants/curry',
  name: 'Curry Place',
  cuisines: ['Indian'],
  address: { city: 'Sugar Land', zip: '77479', location: { lat: 29.565, lng: -95.6351 } },
  dishes: [main('Chana masala', { diet: 'vegan' })],
});
export const heightsBarbecue = place({
  id: 'restaurants/barbecue',
  name: 'Barbecue Place',
  cuisines: ['Barbecue'],
  address: { city: 'Houston', zip: '77008', location: { lat: 29.7989, lng: -95.4172 } },
  dishes: [main('Portobello sandwich')],
  verdict: 'limited',
});

export const allRestaurants = [montroseThai, cypressPizza, sugarLandCurry, heightsBarbecue];

export const tacoChain = place({
  id: 'chains/taco-chain',
  name: 'Taco Chain',
  cuisines: ['Mexican'],
  dishes: [main('Bean burrito', { diet: 'vegan' }), main('Cheese quesadilla')],
});
export const burgerChain = place({
  id: 'chains/burger-chain',
  name: 'Burger Chain',
  cuisines: ['Burgers'],
  dishes: [main('Veggie burger')],
  verdict: 'limited',
});

export const saladChain = place({
  id: 'chains/salad-chain',
  name: 'Salad Chain',
  cuisines: ['Salads'],
  dishes: [main('Build-your-own salad', { diet: 'vegan', choices: ['falafel', 'grilled tofu', 'quinoa'] })],
});

export const allChains = [tacoChain, burgerChain];
export const wholeGuide = [...allRestaurants, ...allChains];
