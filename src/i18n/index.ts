import { en, type SiteText } from './en';
import { es } from './es';
import type { Language, LanguageCode } from './languages';
import { vi } from './vi';
import { zhCN } from './zh-cn';
import { zhTW } from './zh-tw';

const TEXTS: Record<LanguageCode, SiteText> = { en, 'zh-TW': zhTW, 'zh-CN': zhCN, es, vi };

export function textIn({ code }: Language): SiteText {
  return TEXTS[code];
}
