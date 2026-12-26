import { expect, it } from 'vitest';
import { textIn } from '../src/i18n';
import { LANGUAGES } from '../src/i18n/languages';
import { en } from '../src/i18n/en';
import { explainPrice, PRICE_LEVELS } from '../src/lib/price';

it('explains the signs', () => {
  expect(explainPrice('$$', en)).toBe('$$ ($15 to $25 for a main)');
});

it.each(LANGUAGES)('uses the same amounts in $name', (language) => {
  const amounts = PRICE_LEVELS.map((level) => textIn(language).price[level].match(/\$\d+/g));
  expect(amounts).toEqual([['$15'], ['$15', '$25'], ['$25']]);
});
