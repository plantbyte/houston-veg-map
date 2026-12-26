export function containsText(name: string, text: string): boolean {
  return normalize(name).includes(normalize(text));
}

/** Ignores case and accents, so "jalapeno" finds "Jalapeño" and "dac biet" finds "Đặc Biệt". */
export function normalize(text: string): string {
  const accentMarks = /\p{Diacritic}/gu;
  return text.trim().normalize('NFD').replace(accentMarks, '').toLowerCase().replaceAll('đ', 'd');
}
