/** Google counts every card it shows, and above a monthly number each one costs money. */
export const CARDS_PER_DAY = 15;

const STORAGE_KEY = 'google-cards';

type DayStorage = Pick<Storage, 'getItem' | 'setItem'>;

/** Counts one more card for this browser, unless it has used up the day's cards. */
export function takeCard(storage: DayStorage, day: string): boolean {
  const cards = countCards(storage, day);
  if (cards >= CARDS_PER_DAY) {
    return false;
  }
  storage.setItem(STORAGE_KEY, `${day} ${cards + 1}`);
  return true;
}

function countCards(storage: DayStorage, day: string): number {
  const [countedDay, cards] = (storage.getItem(STORAGE_KEY) ?? '').split(' ');
  return countedDay === day ? Number(cards) : 0;
}
