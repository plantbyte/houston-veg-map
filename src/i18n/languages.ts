export type LanguageCode = 'en' | 'zh-TW' | 'zh-CN' | 'es' | 'vi';

export interface Language {
  code: LanguageCode;
  /** The first part of a page address. English pages have none. */
  path: string;
  name: string;
  shortName: string;
  /** Until this is true, every page in the language says that nobody has checked the translation. */
  isChecked: boolean;
}

export const ENGLISH: Language = { code: 'en', path: '', name: 'English', shortName: 'EN', isChecked: true };

export const LANGUAGES: Language[] = [
  ENGLISH,
  { code: 'zh-TW', path: 'zh-tw', name: '繁體中文', shortName: '繁中', isChecked: true },
  { code: 'zh-CN', path: 'zh-cn', name: '简体中文', shortName: '简中', isChecked: true },
  { code: 'es', path: 'es', name: 'Español', shortName: 'ES', isChecked: false },
  { code: 'vi', path: 'vi', name: 'Tiếng Việt', shortName: 'VI', isChecked: false },
];

/** The part of a page address that holds the language is empty for English. */
export function languageAt(path = ''): Language {
  return findLanguage((language) => language.path === path, path);
}

export function languageWithCode(code: string): Language {
  return findLanguage((language) => language.code === code, code);
}

function findLanguage(matches: (language: Language) => boolean, searched: string): Language {
  const language = LANGUAGES.find(matches);
  if (!language) {
    throw new Error(`The site has no language "${searched}".`);
  }
  return language;
}
