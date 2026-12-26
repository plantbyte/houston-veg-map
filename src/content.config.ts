import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ALLOWED_LOCATION } from './config';
import { PRICE_LEVELS } from './lib/price';

/** Visitors click these, so nothing but a normal secure address is allowed. */
const webAddress = z.url({ protocol: /^https$/ });

const dish = z.strictObject({
  name: z.string().min(1),
  course: z.enum(['main', 'starter', 'side', 'dessert', 'drink']),
  diet: z.enum(['vegetarian', 'vegan']),
  confirmed: z.boolean(),
  ask: z.string().optional(),
  recommended: z.boolean().default(false),
  choices: z
    .array(z.string().min(1))
    .refine(hasNoRepeats, {
      message: 'Two choices are the same. List each choice once, so it is not counted twice.',
    })
    .default([]),
});

const dishes = z
  .array(dish)
  .min(1)
  .refine((list) => hasNoRepeats(list.map(({ name }) => name)), {
    message: 'Two dishes have the same name. List each dish once, so it is not counted twice.',
  });

/** The pages the dishes come from. Visitors see these links. */
const sources = z.array(z.strictObject({ title: z.string().min(1), url: webAddress }));

/** What a restaurant and a chain have in common. */
const menuFields = {
  draft: z.boolean().default(false),
  name: z.string().min(1),
  cuisine: z.array(z.string().min(1)).min(1),
  price: z.enum(PRICE_LEVELS).optional(),
  intro: z.string().min(1),
  fullyVegetarian: z.boolean().default(false),
  /** True only if no dish has onion, garlic, or the like, which many Buddhists avoid. */
  noAlliums: z.boolean().default(false),
  /** The last year it took part in Houston Restaurant Weeks. List no dish from its event menu, which has ended. */
  restaurantWeeks: z.number().int().min(2003).optional(),
  lastChecked: z.date(),
  dishes,
  watchOutFor: z.array(z.string()).default([]),
  sources: sources.default([]),
};

const location = z.strictObject({
  lat: z.number().min(ALLOWED_LOCATION.south).max(ALLOWED_LOCATION.north),
  lng: z.number().min(ALLOWED_LOCATION.west).max(ALLOWED_LOCATION.east),
});

const restaurants = defineCollection({
  loader: glob({ base: './src/content/restaurants', pattern: '*.md' }),
  schema: z.strictObject({
    ...menuFields,
    street: z.string().min(1),
    city: z.string().min(1),
    zip: z.string().regex(/^\d{5}$/, 'Write the zip code as 5 digits in quotes, such as "77006".'),
    area: z.string().optional(),
    location,
    phone: z
      .string()
      .regex(/^\d{3}-\d{3}-\d{4}$/, 'Write the phone number like this: 713-555-0100.')
      .optional(),
    website: webAddress.optional(),
    googlePlaceId: z.string().min(1).optional(),
  }),
});

const chains = defineCollection({
  loader: glob({ base: './src/content/chains', pattern: '*.md' }),
  schema: z.strictObject({
    ...menuFields,
    sources: sources.min(1),
  }),
});

/** Each English text of a place next to its translations. The file has the same name as the file of the place. */
const translations = defineCollection({
  loader: glob({ base: './src/translations', pattern: '*/*.yaml' }),
  schema: z.strictObject({
    texts: z.array(
      z.strictObject({
        en: z.string().min(1),
        'zh-TW': z.string().min(1).optional(),
        'zh-CN': z.string().min(1).optional(),
        es: z.string().min(1).optional(),
        vi: z.string().min(1).optional(),
      }),
    ),
  }),
});

export const collections = { restaurants, chains, translations };

function hasNoRepeats(names: string[]): boolean {
  return new Set(names.map((name) => name.toLowerCase())).size === names.length;
}
