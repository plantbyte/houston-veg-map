import { describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en';
import {
  describeChoices,
  describeLabel,
  findVerdict,
  isFriendly,
  listMains,
  summarizeMains,
  type Dish,
} from '../src/lib/friendly';
import { main } from './records';

const menu = (dishes: Dish[], fullyVegetarian = false) => ({ dishes, fullyVegetarian });
const isFriendlyMenu = (dishes: Dish[], fullyVegetarian = false) =>
  isFriendly(findVerdict(menu(dishes, fullyVegetarian)));
const namesOf = (dishes: Dish[]) => dishes.map(({ name }) => name);

describe('isFriendly', () => {
  it('is false with 2 mains', () => {
    expect(isFriendlyMenu([main('A'), main('B')])).toBe(false);
  });

  it('is true with 3 mains', () => {
    expect(isFriendlyMenu([main('A'), main('B'), main('C')])).toBe(true);
  });

  it('is true with 1 main that you can build around 3 things', () => {
    expect(isFriendlyMenu([main('Salad', { choices: ['falafel', 'tofu', 'quinoa'] })])).toBe(true);
  });

  it('adds up the choices for one main and the other mains', () => {
    const salad = main('Salad', { choices: ['falafel', 'tofu'] });
    expect(isFriendlyMenu([salad])).toBe(false);
    expect(isFriendlyMenu([salad, main('Burger')])).toBe(true);
  });

  it.each([
    ['an unconfirmed main', main('Hot pot', { confirmed: false, choices: ['tofu', 'mushrooms', 'corn'] })],
    ['a starter', main('Platter', { course: 'starter', choices: ['hummus', 'falafel', 'olives'] })],
  ])('leaves out the choices for %s', (_, dish) => {
    expect(isFriendlyMenu([main('A'), dish])).toBe(false);
  });

  it('is always true for a fully vegetarian restaurant', () => {
    expect(isFriendlyMenu([main('A')], true)).toBe(true);
  });
});

describe('findVerdict', () => {
  it.each([
    ['none', menu([main('A', { confirmed: false }), main('B', { course: 'side' })])],
    ['limited', menu([main('A'), main('B')])],
    ['friendly', menu([main('A'), main('B'), main('C')])],
    ['allVegetarian', menu([main('A')], true)],
  ])('finds "%s"', (verdict, restaurant) => {
    expect(findVerdict(restaurant)).toBe(verdict);
  });
});

describe('summarizeMains', () => {
  it('counts the mains and the vegan ones', () => {
    const dishes = [main('A'), main('B', { diet: 'vegan' })];
    expect(summarizeMains(menu(dishes), en)).toBe('Limited options: 2 mains, 1 vegan');
  });

  it('adds a plus when a main comes with choices', () => {
    const dishes = [main('Salad', { diet: 'vegan', choices: ['falafel', 'tofu', 'quinoa'] }), main('Burger')];
    expect(summarizeMains(menu(dishes), en)).toBe('Vegetarian friendly: 2+ mains, 1+ vegan');
  });

  it('says "1+ mains", because the plus means more than one', () => {
    const dishes = [main('Salad', { choices: ['falafel', 'tofu', 'quinoa'] })];
    expect(summarizeMains(menu(dishes), en)).toBe('Vegetarian friendly: 1+ mains, 0 vegan');
  });

  it('leaves out the numbers when there are no mains', () => {
    expect(summarizeMains(menu([main('A', { course: 'side' })]), en)).toBe('No confirmed mains');
  });
});

describe('describeLabel', () => {
  it.each([
    ['1 veg main', [main('A')]],
    ['3 veg mains', [main('A'), main('B'), main('C')]],
    ['1+ veg mains', [main('Salad', { choices: ['falafel', 'tofu', 'quinoa'] })]],
    ['No confirmed mains', []],
  ])('says "%s"', (label, dishes) => {
    expect(describeLabel(findVerdict(menu(dishes)), dishes, en)).toBe(label);
  });

  it('says that a fully vegetarian place is one, instead of counting', () => {
    expect(describeLabel('allVegetarian', [main('A')], en)).toBe('100% vegetarian');
  });
});

describe('describeChoices', () => {
  it.each([
    [[], ''],
    [['tofu', 'falafel'], ' with tofu or falafel'],
    [['tofu', 'falafel', 'quinoa', 'beans'], ' with tofu, falafel, quinoa, or beans'],
    [['tofu', 'falafel', 'quinoa', 'beans', 'corn'], ' with tofu, falafel, quinoa, or 2 more'],
  ])('describes %j as "%s"', (choices, description) => {
    expect(describeChoices(main('Salad', { choices }), en)).toBe(description);
  });
});

describe('listMains', () => {
  it('leaves out unconfirmed dishes', () => {
    expect(namesOf(listMains([main('Curry'), main('Soup', { confirmed: false })]))).toEqual(['Curry']);
  });

  it('leaves out dishes that are not mains', () => {
    const dishes = [main('Curry'), main('Rice', { course: 'side' }), main('Samosa', { course: 'starter' })];
    expect(namesOf(listMains(dishes))).toEqual(['Curry']);
  });

  it('includes vegan dishes', () => {
    expect(namesOf(listMains([main('Curry'), main('Dal', { diet: 'vegan' })]))).toEqual(['Curry', 'Dal']);
  });

  it('puts recommended dishes first and keeps the order of the others', () => {
    const dishes = [main('Curry'), main('Dal'), main('Biryani', { recommended: true })];
    expect(namesOf(listMains(dishes))).toEqual(['Biryani', 'Curry', 'Dal']);
  });
});
