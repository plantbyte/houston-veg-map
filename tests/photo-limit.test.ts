import { expect, it } from 'vitest';
import { CARDS_PER_DAY, takeCard } from '../src/lib/photo-limit';

const TODAY = '2026-12-25';

function createStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
  };
}

function takeCards(storage: ReturnType<typeof createStorage>, count: number): boolean[] {
  return Array.from({ length: count }, () => takeCard(storage, TODAY));
}

it('allows cards up to the limit, and none after it', () => {
  const answers = takeCards(createStorage(), CARDS_PER_DAY + 2);
  expect(answers.filter(Boolean)).toHaveLength(CARDS_PER_DAY);
  expect(answers.slice(-2)).toEqual([false, false]);
});

it('starts again the next day', () => {
  const storage = createStorage();
  takeCards(storage, CARDS_PER_DAY);
  expect(takeCard(storage, '2026-12-26')).toBe(true);
});
