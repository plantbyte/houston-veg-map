import { describe, expect, it } from 'vitest';
import { createTranslate, listMissing, translateMenu, translateWriteUp } from '../src/lib/translate';
import { main } from './records';

const texts = [
  { en: 'Good curries.', 'zh-TW': '咖哩好吃。' },
  { en: 'Ghee in the bread.', 'zh-TW': '麵包有酥油。' },
  { en: 'Dal', 'zh-TW': '扁豆咖哩' },
  { en: 'No onions, please.', 'zh-TW': '請不要加洋蔥。' },
  { en: 'grilled tofu', 'zh-TW': '烤豆腐' },
];
const translate = createTranslate(texts, 'zh-TW');
const menu = {
  intro: 'Good curries.',
  watchOutFor: ['Ghee in the bread.'],
  dishes: [main('Dal', { ask: 'No onions, please.', choices: ['grilled tofu'] })],
};

describe('translateMenu', () => {
  it('translates the texts and keeps the English of a dish, because the staff needs it', () => {
    const { intro, watchOutFor, dishes } = translateMenu(menu, translate);
    expect(intro).toBe('咖哩好吃。');
    expect(watchOutFor).toEqual(['麵包有酥油。']);
    expect(dishes[0]).toMatchObject({
      name: 'Dal',
      translatedName: '扁豆咖哩',
      ask: 'No onions, please.',
      translatedAsk: '請不要加洋蔥。',
      choices: ['烤豆腐 (grilled tofu)'],
    });
  });

  it('shows the English when a warning changed after it was translated', () => {
    const changed = { ...menu, watchOutFor: ['Lard in the bread.'] };
    expect(translateMenu(changed, translate).watchOutFor).toEqual(['Lard in the bread.']);
  });
});

describe('translateWriteUp', () => {
  it('finds a paragraph with other line breaks', () => {
    expect(translateWriteUp('Good\ncurries.\n\nDal\n', translate)).toEqual(['咖哩好吃。', '扁豆咖哩']);
  });

  it('gives nothing when one paragraph has no translation', () => {
    expect(translateWriteUp('Good curries.\n\nNew text.', translate)).toBeUndefined();
  });
});

describe('listMissing', () => {
  it('lists the texts without a translation', () => {
    expect(listMissing({ ...menu, intro: 'New intro.' }, 'New text.', translate)).toEqual(['New intro.', 'New text.']);
  });
});
