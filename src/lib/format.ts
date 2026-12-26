/** Such as "falafel, tofu, or quinoa". */
export function joinWithOr(names: string[], locale: string): string {
  return new Intl.ListFormat(locale, { type: 'disjunction' }).format(names);
}

/** Dates in the restaurant files have no time zone, so UTC keeps the day as written. */
export function formatDate(date: Date, locale: string): string {
  return date.toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' });
}
