import { describe, expect, it } from 'vitest';
import { filterPlaces, readFilters } from '../src/lib/filter';
import { allChains, allRestaurants, burgerChain, saladChain, tacoChain, wholeGuide } from './records';

const placesFor = (query: string, places = wholeGuide) =>
  filterPlaces(places, readFilters(new URLSearchParams(query)));
const restaurantsFor = (query: string) => placesFor(query, allRestaurants).map(({ name }) => name);

describe('filterPlaces', () => {
  it('returns everything without filters', () => {
    expect(placesFor('')).toEqual(wholeGuide);
  });

  it('finds a dish by name', () => {
    expect(restaurantsFor('q=PAD see')).toEqual(['Thai Place']);
  });

  it('finds a dish by its translated name', () => {
    const translated = { ...tacoChain, dishes: [{ ...tacoChain.dishes[0], translatedName: '豆泥捲餅' }] };
    expect(placesFor('q=捲餅', [translated])).toEqual([translated]);
  });

  it('ignores accents in the search text', () => {
    expect(restaurantsFor('q=jalapeno')).toEqual(['Pizza Place']);
  });

  it('finds something you can choose for a dish', () => {
    expect(placesFor('q=tofu', [saladChain, burgerChain])).toEqual([saladChain]);
  });

  it.each(['Italian', 'Pizza'])('finds a two-cuisine restaurant under %s', (cuisine) => {
    expect(restaurantsFor(`cuisine=${cuisine}`)).toEqual(['Pizza Place']);
  });

  it('finds a kind of food', () => {
    expect(placesFor('food=curry').map(({ name }) => name)).toEqual(['Curry Place']);
  });

  it('ignores a kind of food that does not exist', () => {
    expect(placesFor('food=bricks')).toEqual(wholeGuide);
  });

  it('hides places with too few mains when friendly is on', () => {
    expect(restaurantsFor('friendly=on')).not.toContain('Barbecue Place');
  });

  it.each([
    ['$', ['Taco Chain']],
    ['$$', ['Thai Place', 'Taco Chain']],
    ['cheap', ['Thai Place', 'Curry Place', 'Taco Chain', 'Burger Chain']],
  ])('shows places up to the price %s, and one without a price only without this filter', (price, expected) => {
    const places = [
      { ...allRestaurants[0], price: '$$' as const },
      { ...allRestaurants[2], price: '$$$' as const },
      { ...tacoChain, price: '$' as const },
      burgerChain,
    ];
    expect(placesFor(`price=${price}`, places).map(({ name }) => name)).toEqual(expected);
  });

  it('combines filters', () => {
    expect(restaurantsFor('city=Houston&vegan=on&friendly=on')).toEqual(['Thai Place']);
  });

  it('returns nothing when the filters contradict each other', () => {
    expect(restaurantsFor('city=Cypress&cuisine=Thai')).toEqual([]);
  });

  it('keeps every chain when a city is chosen, because chains are everywhere', () => {
    expect(placesFor('city=Sugar+Land').map(({ name }) => name)).toEqual(['Curry Place', 'Taco Chain', 'Burger Chain']);
  });

  it.each(['cuisine=Mexican', 'q=burrito', 'q=taco', 'friendly=on', 'vegan=on'])('applies %s to chains', (query) => {
    expect(placesFor(query, allChains)).toEqual([tacoChain]);
  });
});
