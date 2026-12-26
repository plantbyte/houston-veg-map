import { textIn } from '.';
import type { SiteText } from './en';
import { languageWithCode } from './languages';

/** For scripts in the browser: the texts in the language of the page. */
export function pageText(): SiteText {
  return textIn(languageWithCode(document.documentElement.lang));
}
