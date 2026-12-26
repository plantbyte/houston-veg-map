import { describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en';
import { composeDishLine } from '../src/lib/dish-line';
import { readFilters } from '../src/lib/filter';
import type { Dish } from '../src/lib/friendly';
import { main, saladChain } from './records';

const lineFor = (query: string, dishes: Dish[]) =>
  composeDishLine({ ...saladChain, dishes }, readFilters(new URLSearchParams(query)), en);

const curries = [main('Dal'), main('Korma'), main('Saag'), main('Biryani')];

describe('composeDishLine', () => {
  it('names the first dishes and counts the others', () => {
    expect(lineFor('', curries)).toEqual({ matches: '', others: 'Dal, Korma, Saag, and 1 more' });
  });

  it('starts with the dish that was searched for', () => {
    expect(lineFor('q=biryani', curries)).toEqual({ matches: 'Biryani', others: ', Dal, Korma, and 1 more' });
  });

  it('starts with the chosen kind of food', () => {
    expect(lineFor('food=rice', curries).matches).toBe('Biryani');
  });

  it('shows a match that is not a main', () => {
    const soup = main('Lentil soup', { course: 'starter' });
    expect(lineFor('q=soup', [...curries, soup]).matches).toBe('Lentil soup');
  });

  it('warns about a match that is not confirmed', () => {
    const soup = main('Tomato soup', { confirmed: false });
    expect(lineFor('q=soup', [...curries, soup]).matches).toBe('Tomato soup (not confirmed)');
  });

  it('names the other dishes of a place without mains', () => {
    const dishes = [main('Vegan cookies', { course: 'dessert' }), main('Soup', { confirmed: false })];
    expect(lineFor('', dishes)).toEqual({ matches: '', others: 'Vegan cookies' });
  });

  it('names the choices of a single main', () => {
    expect(lineFor('', saladChain.dishes).others).toBe(
      'Build-your-own salad with falafel, grilled tofu, or quinoa',
    );
  });

  it('names the choice that was searched for', () => {
    expect(lineFor('q=tofu', saladChain.dishes).matches).toBe('Build-your-own salad: grilled tofu');
  });
});
