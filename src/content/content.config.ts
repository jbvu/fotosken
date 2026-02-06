import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Band bio collection.
 *
 * Stores bio text as array of paragraphs for both Swedish and English.
 * Files: bio-sv.json, bio-en.json
 */
const band = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/band' }),
  schema: z.object({
    bio: z.array(z.string()), // Array of paragraph strings
  }),
});

/**
 * Band members collection.
 *
 * Stores all 5 members with bilingual instrument names.
 * File: members.json
 */
const members = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/members' }),
  schema: z.object({
    members: z.array(
      z.object({
        name: z.string(),
        instrument: z.object({
          sv: z.string(),
          en: z.string(),
        }),
        order: z.number(),
      })
    ),
  }),
});

export const collections = {
  band,
  members,
};
