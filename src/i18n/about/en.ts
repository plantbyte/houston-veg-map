/** The About page. The number of options comes from the rule in src/lib/friendly.ts. */
export const aboutEn = {
  title: 'About',
  description: 'How restaurants earn the vegetarian friendly label, and what the labels mean.',
  heading: 'About this guide',
  intro:
    'I’m a vegetarian, and at many Houston restaurants I couldn’t tell what I could order. Other people run into the same problem, so I made this list as a quick way to find something to eat. I haven’t been to many of these restaurants. Most of the dishes come from menus, restaurant websites, and articles, and most pages link to the ones they used.',
  labels: {
    heading: 'What the labels mean',
    vegetarian:
      'No meat, poultry, or seafood, including broth, fish sauce, oyster sauce, lard, and gelatin. Eggs and dairy are fine.',
    vegan: 'Also no eggs, dairy, or honey. Every vegan dish counts as vegetarian too.',
    friendly: (minOptions: number) => `You have ${minOptions} or more options for a vegetarian main.`,
    limited: (minOptions: number) =>
      `Fewer than ${minOptions} options, but still a place where you can eat if you know what to ask for.`,
    none: 'Nothing here is a sure vegetarian main. The page says what to watch out for.',
    allVegetarian: 'Nothing on the menu has meat, poultry, or seafood.',
  },
  counting: {
    heading: 'How options are counted',
    paragraphs: [
      'Every vegetarian main is one option, and the same dish in another size or with another protein is still one. A main that you put together yourself, such as a salad or a hot pot, is one option for each vegetarian thing you can build it around, such as falafel or tofu. The number of mains then has a plus, as in 2+ mains.',
      'A dish counts when the menu calls it vegetarian, when the menu lists nothing in it that a vegetarian avoids, or when the staff or a recent guide to vegetarian food says it is fine. Meat broth, lard, and fish sauce often hide in soups, beans, rice, and curries, so those need a clear answer first. Dishes that need a change count if the kitchen will make it.',
    ],
  },
  price: {
    heading: 'What the prices mean',
    paragraphs: [
      'The signs show what one vegetarian main usually costs, or one person at an all-you-can-eat place: $ is under $15, $$ is $15 to $25, and $$$ is over $25, before tax and tip.',
      'They are estimates from menus and other public prices, and branches of a chain can differ. A place without a sign has no price that could be confirmed.',
    ],
  },
  chains: {
    heading: 'Chains',
    paragraphs: [
      'Chains are here so that every zip code has an answer. Their dishes come from the chain’s own menu, website, or ingredient list, and every page links to what it used. A dish that only some locations sell is listed, but not counted.',
      'This guide is not connected with any restaurant or chain.',
    ],
  },
  ordering: {
    heading: 'Before you order',
    paragraphs: [
      'Menus, recipes, and cooks change, so tell the staff what you don’t eat every time. This guide does not cover allergies or shared fryers and grills unless a page says so.',
    ],
  },
  translations: {
    heading: 'Languages',
    paragraphs: [
      'The texts are written in English and translated by an AI. A page tells you when nobody has checked its translation yet. If a translation and the English page disagree, trust the English page.',
    ],
  },
  training: {
    heading: 'No AI training',
    paragraphs: [
      'You may read, share, and adapt the texts of this guide if you give credit, don’t use them commercially, and publish your version under the same terms. You may not use them to train AI models or put them into a dataset for that.',
      'An AI assistant may open a page to answer a person’s question. It should link to that page.',
    ],
  },
  google: {
    heading: 'Photos and ratings',
    paragraphs: [
      'The photos, stars, review counts, and opening hours come live from Google Maps. Some photos are from the restaurant, and others are from its visitors. They show the whole restaurant, not only its vegetarian dishes.',
      'Google can charge this site for the photos, so each visitor gets a limited number a day. After that, a link opens them in Google Maps.',
    ],
    terms: 'Google’s terms',
    privacy: 'Google’s privacy policy',
  },
};

export type AboutText = typeof aboutEn;
