/**
 * Every text of the site, except the restaurants and the About page. The other languages have the same shape,
 * so `npm run check` finds a text that one of them lacks.
 */
export const en = {
  locale: 'en-US',
  comma: ', ',

  layout: {
    skipToContent: 'Skip to content',
    mainMenu: 'Main',
    install: 'Add to home screen',
    offline: 'You’re offline. Menus may be out of date, and maps and other websites won’t open.',
    map: 'Map',
    about: 'About',
    language: 'Language',
    confirmWithStaff: 'Menus and recipes change. Confirm with the staff before you order.',
    noAiTraining: 'Please don’t use this site to train AI models.',
    sourceCode: 'Source code',
    mapData: 'Map data:',
    description: 'What a vegetarian can actually order in greater Houston, dish by dish.',
    draft: 'Draft. The published site leaves this page out.',
    uncheckedTranslation: '',
    toEnglishPage: '',
  },

  list: {
    title: 'Vegetarian food in Houston',
    titleNear: (zip: string) => `Vegetarian food near ${zip}`,
    titleNearYou: 'Vegetarian food near you',
    titleIn: (city: string) => `Vegetarian food in ${city}`,
    places: 'Places',
    showing: (count: number) => pluralize(count, 'place'),
    nearestFirst: (count: number) => `${pluralize(count, 'place')}, nearest first`,
    within: (miles: number, restaurants: number, chains: number) =>
      `${restaurants === 0 ? 'No restaurants' : pluralize(restaurants, 'restaurant')} within ${miles} miles` +
      (chains === 0 ? '' : `, plus ${pluralize(chains, 'chain')}`),
    showFarther: (count: number) => `Show ${count} farther away`,
    nothingMatches: 'Nothing matches. Try clearing a filter.',
    zipIncomplete: 'Enter all 5 digits of the zip code. ',
    zipUnknown: 'That zip code is not in our Houston list. ',
    locating: 'Looking for your location. ',
    noLocation: 'Your browser didn’t share your location. Enter a zip code instead. ',
    chain: 'Chain',
    findNearest: 'Find nearest',
    findNearestOf: (chain: string) => `Find the nearest ${chain} in Google Maps`,
    inZip: (zip: string) => `In ${zip}`,
    miles: (miles: string) => `${miles} mi`,
  },

  label: {
    allVegetarian: '100% vegetarian',
    friendly: 'Vegetarian friendly',
    limited: 'Limited options',
    none: 'No confirmed mains',
    /** The count can be a text such as "1+", which means more than one. */
    mains: (count: string) => `${count} veg ${count === '1' ? 'main' : 'mains'}`,
    summary: (verdict: string, mains: string, vegan: string) => `${verdict}: ${pluralize(mains, 'main')}, ${vegan} vegan`,
  },

  price: {
    $: 'Under $15 for a main',
    $$: '$15 to $25 for a main',
    $$$: 'Over $25 for a main',
  },

  dishes: {
    courses: { main: 'Mains', starter: 'Starters', side: 'Sides', dessert: 'Desserts', drink: 'Drinks' },
    vegetarian: 'Vegetarian',
    vegan: 'Vegan',
    myPick: 'My pick',
    choose: 'Choose:',
    ask: 'Ask:',
    notConfirmed: 'Not confirmed yet, so it is not counted.',
    unconfirmed: (dish: string) => `${dish} (not confirmed)`,
    withChoices: (choices: string) => ` with ${choices}`,
    moreChoices: (count: number) => `${count} more`,
    andMore: (count: number) => `, and ${count} more`,
    note: '',
    /** Replaces the note at a place where no dish has them. */
    noAlliums: 'No dish here has onion, garlic, or other alliums.',
  },

  place: {
    directions: 'Directions',
    call: (phone: string) => `Call ${phone}`,
    photosAndReviews: 'Photos and reviews',
    website: 'Website',
    location: 'Location',
    googlePhotos: 'Photos and rating from Google',
    photoLimitReached:
      'That’s all the photos from Google for today. Google can charge this free site for each look, so every visitor gets a limited number a day. The link above still opens them in Google Maps, and they are back here tomorrow.',
    photosPaused:
      'Google isn’t showing photos here right now. The daily limit that keeps this site free may be used up. The link above still opens them in Google Maps.',
    chainNote: 'A chain with nearly the same menu everywhere',
    watchOutFor: 'Watch out for',
    restaurantWeeks: (year: number) => `Took part in Houston Restaurant Weeks ${year}`,
    goodToKnow: 'Good to know',
    sources: 'Where this comes from',
    lastChecked: (date: string) => `Last checked ${date}.`,
    allPlaces: 'All places',
    nearestBranch: 'Find the nearest one',
  },

  lunch: {
    title: 'Lunch idea',
    another: 'Another',
    anyBranch: (chain: string) => `Any ${chain}`,
  },

  search: {
    dishOrRestaurant: 'Dish or restaurant',
    zip: 'Zip code',
    nearMe: 'Near me',
    submit: 'Search',
    foods: 'Kind of food',
    allFoods: 'All',
    filters: 'Filters',
    activeFilters: (count: number) => `Filters (${count})`,
    cuisine: 'Cuisine',
    allCuisines: 'All cuisines',
    city: 'City or suburb',
    allCities: 'All areas',
    price: 'Price',
    allPrices: 'All prices',
    upToMiddlePrice: '$ and $$ (up to $25 for a main)',
    priceHint: 'Choosing a price leaves out places without one.',
    friendlyOnly: (minOptions: number) => `Vegetarian friendly (${minOptions} or more options)`,
    hasVegan: 'Has vegan mains',
    includeFarther: (miles: number) => `Also show restaurants more than ${miles} miles away`,
    clear: 'Clear filters',
    close: 'Close',
    show: (count: number) => `Show ${pluralize(count, 'place')}`,
  },

  map: {
    title: 'Every local place on the map',
    description: 'Every local place in the guide on a map of greater Houston.',
    notLoading: 'The street map is not loading. The list still works.',
    open: 'Map',
    legend:
      'The number is how many vegetarian mains you can order. A plus means you can put one together in several ways. Chains have no pin, because they are all over Houston.',
    pin: (name: string, mains: string) => `${name}, ${pluralize(mains, 'vegetarian main')}`,
    group: (count: number) => pluralize(count, 'place'),
    seeDishes: 'See what to order',
    closeCard: 'Close',
  },

  foods: {
    noodles: 'Noodles',
    curry: 'Curry',
    tacos: 'Tacos',
    'hot-pot': 'Hot pot',
    dosa: 'Dosa',
    pizza: 'Pizza',
    burgers: 'Burgers',
    sandwiches: 'Sandwiches',
    salads: 'Salads',
    rice: 'Rice',
    breakfast: 'Breakfast',
  },

  /** Cuisines as the restaurant files spell them. One that is missing here appears in English. */
  cuisines: {} as Record<string, string>,
};

export type SiteText = typeof en;

function pluralize(count: number | string, singular: string): string {
  return `${count} ${String(count) === '1' ? singular : `${singular}s`}`;
}
