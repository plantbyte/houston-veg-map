import { describe, expect, it } from 'vitest';
import { isFood } from '../src/lib/foods';
import { choosePlate } from '../src/lib/plates';
import { main } from './records';

describe('isFood', () => {
  it.each([
    ['Phở Chay', 'noodles'],
    ['Palak Paneer', 'curry'],
    ['Vegan Po’boy', 'sandwiches'],
    ['Paper Masala Dosa', 'dosa'],
    ['Two Tacos', 'tacos'],
  ] as const)('finds %s under %s', (name, food) => {
    expect(isFood(main(name), food)).toBe(true);
  });

  it.each([
    ['Tofu “egg” salad sandwich', 'salads'],
    ['Eggplant Parmesan', 'breakfast'],
    ['Subcontinental Platter', 'sandwiches'],
  ] as const)('does not find %s under %s', (name, food) => {
    expect(isFood(main(name), food)).toBe(false);
  });
});

describe('choosePlate', () => {
  it('uses the first cuisine', () => {
    expect(choosePlate(['Italian', 'Pizza'], [main('Pasta')])).toBe('pasta');
  });

  it('gives a place that serves dosas a dosa', () => {
    expect(choosePlate(['Indian'], [main('Masala Dosa')])).toBe('dosa');
  });

  it('gives a cuisine without a drawing a plain plate', () => {
    expect(choosePlate(['Peruvian'], [main('Quinoa')])).toBe('plain');
  });
});
