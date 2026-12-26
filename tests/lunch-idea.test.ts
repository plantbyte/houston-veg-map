import { describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en';
import { readFilters } from '../src/lib/filter';
import { describeLunchPlace, listLunchIdeas } from '../src/lib/lunch-idea';
import { allRestaurants, cypressPizza, montroseThai, saladChain, sugarLandCurry, tacoChain } from './records';

const dishesFor = (query: string, places = [...allRestaurants, tacoChain]) =>
  listLunchIdeas(places, readFilters(new URLSearchParams(query))).map(({ dish }) => dish.name);

describe('listLunchIdeas', () => {
  it('suggests a dish from every place before a second one from any', () => {
    const firstRound = ['Tofu pad see ew', 'Chana masala', 'Jalapeño pizza', 'Bean burrito'];
    const secondRound = ['Basil tofu', 'Eggplant parmesan', 'Cheese quesadilla'];
    expect(dishesFor('', [montroseThai, sugarLandCurry, cypressPizza, tacoChain])).toEqual([...firstRound, ...secondRound]);
  });

  it('suggests only dishes of the chosen kind of food', () => {
    expect(dishesFor('food=tacos')).toEqual(['Bean burrito', 'Cheese quesadilla']);
  });

  it('suggests only vegan dishes when the vegan filter is on', () => {
    expect(dishesFor('vegan=on')).toEqual(['Basil tofu', 'Chana masala', 'Bean burrito']);
  });

  it('suggests the dish that was searched for', () => {
    expect(dishesFor('q=eggplant')).toEqual(['Eggplant parmesan']);
  });

  it('suggests a dish when something you can choose for it was searched for', () => {
    expect(dishesFor('q=falafel', [saladChain, tacoChain])).toEqual(['Build-your-own salad']);
  });

  it('suggests every main at a place that was searched for by name', () => {
    expect(dishesFor('q=thai place')).toEqual(['Tofu pad see ew', 'Basil tofu']);
  });

  it('has no ideas when no main fits', () => {
    expect(dishesFor('q=eggplant&vegan=on')).toEqual([]);
  });
});

describe('describeLunchPlace', () => {
  it('names the city and the distance', () => {
    const place = { ...sugarLandCurry, distance: { miles: 4.16, isInZip: false } };
    expect(describeLunchPlace(place, en)).toBe('Curry Place, Sugar Land, 4.2 mi');
  });

  it('says that a chain dish is available at any branch', () => {
    expect(describeLunchPlace(tacoChain, en)).toBe('Any Taco Chain');
  });
});
