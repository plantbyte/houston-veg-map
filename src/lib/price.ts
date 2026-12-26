import type { SiteText } from '../i18n/en';

/** What a vegetarian main usually costs, from low to high. The `price` texts in src/i18n say where each one starts. */
export const PRICE_LEVELS = ['$', '$$', '$$$'] as const;

export type PriceLevel = (typeof PRICE_LEVELS)[number];

export function isPriceLevel(text: string): text is PriceLevel {
  return PRICE_LEVELS.some((level) => level === text);
}

export function isWithinPrice(level: PriceLevel, highest: PriceLevel): boolean {
  return PRICE_LEVELS.indexOf(level) <= PRICE_LEVELS.indexOf(highest);
}

/** Such as "$$ ($15 to $25 for a main)". */
export function explainPrice(level: PriceLevel, { price }: SiteText): string {
  return `${level} (${price[level]})`;
}
