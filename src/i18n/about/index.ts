import type { Language, LanguageCode } from '../languages';
import { aboutEn, type AboutText } from './en';
import { aboutEs } from './es';
import { aboutVi } from './vi';
import { aboutZhCN } from './zh-cn';
import { aboutZhTW } from './zh-tw';

const ABOUT_TEXTS: Record<LanguageCode, AboutText> = {
  en: aboutEn,
  'zh-TW': aboutZhTW,
  'zh-CN': aboutZhCN,
  es: aboutEs,
  vi: aboutVi,
};

/** Apart from the other texts, because only the About page needs these and browsers shouldn't load them. */
export function aboutTextIn({ code }: Language): AboutText {
  return ABOUT_TEXTS[code];
}
