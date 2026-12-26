import type { LanguageCode } from '../i18n/languages';
import type { Dish } from './friendly';

/** An English text next to its translations. */
export type TranslatedText = { en: string } & Partial<Record<Exclude<LanguageCode, 'en'>, string>>;

/** Finds the translation of exactly this English text. A changed text has none, so an old translation can't stay. */
export type Translate = (english: string) => string | undefined;

interface MenuTexts {
  intro: string;
  watchOutFor: string[];
  dishes: Dish[];
}

export function createTranslate(texts: TranslatedText[], code: LanguageCode): Translate {
  const translations = new Map(texts.map((text) => [onOneLine(text.en), text[code]]));
  return (english) => translations.get(onOneLine(english));
}

/** Leaves a text in English when it has no translation. */
export function translateMenu<T extends MenuTexts>(menu: T, translate: Translate): T {
  return {
    ...menu,
    intro: translate(menu.intro) ?? menu.intro,
    watchOutFor: menu.watchOutFor.map((warning) => translate(warning) ?? warning),
    dishes: menu.dishes.map((dish) => translateDish(dish, translate)),
  };
}

/** Gives nothing unless every paragraph has a translation, so that a page never mixes two languages in one text. */
export function translateWriteUp(markdown: string, translate: Translate): string[] | undefined {
  const paragraphs = splitParagraphs(markdown).map(translate);
  return paragraphs.every((paragraph) => paragraph !== undefined) ? paragraphs : undefined;
}

export function listMissing(menu: MenuTexts, markdown: string, translate: Translate): string[] {
  const dishTexts = menu.dishes.flatMap(({ name, ask, choices }) => [name, ...(ask ? [ask] : []), ...choices]);
  const texts = [menu.intro, ...menu.watchOutFor, ...dishTexts, ...splitParagraphs(markdown)];
  return texts.filter((text) => translate(text) === undefined);
}

/** A choice keeps its English name in brackets, because that is what the menu says. */
function translateDish(dish: Dish, translate: Translate): Dish {
  return {
    ...dish,
    translatedName: differentFrom(dish.name, translate(dish.name)),
    translatedAsk: dish.ask && translate(dish.ask),
    choices: dish.choices.map((choice) => {
      const translation = differentFrom(choice, translate(choice));
      return translation ? `${translation} (${choice})` : choice;
    }),
  };
}

function differentFrom(english: string, translation?: string): string | undefined {
  return translation === english ? undefined : translation;
}

function splitParagraphs(markdown: string): string[] {
  return markdown
    .split(/\r?\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

/** Lines break at different places in the files, which doesn't change a text. */
function onOneLine(text: string): string {
  return text.trim().replace(/\s+/g, ' ');
}
