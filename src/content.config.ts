import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Mediums (Paintings, Crochet, …) are CONTENT: one small file per medium in src/content/mediums/.
// Add a file (or use the web editor) and it appears in the filters, on the Home page and in the artwork dropdown. No code.
const mediums = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/mediums' }),
  schema: z.object({
    name: z.string(),
    order: z.number().default(50),
    icon: z.string().default('sparkle'),        // one of the built-in doodles (see HOW-TO-UPDATE.md), or leave as is
    iconImage: z.string().optional(),            // OR your own uploaded picture (wins over `icon`)
    blurb: z.string().default(''),
  }),
});

const photo = z.object({
  image: z.string(),
  alt: z.string().min(1, 'Every photo needs a short description (alt text) for people using screen readers.'),
  caption: z.string().optional(),
});

const artworks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artworks' }),
  schema: z.object({
    title: z.string(),
    medium: reference('mediums'),
    images: z.array(photo).default([]),          // the first one is the cover unless `cover` is set; empty = a doodle placeholder
    cover: z.string().optional(),
    year: z.number().optional(),
    size: z.string().optional(),
    materials: z.string().optional(),
    featured: z.boolean().default(false),        // shows in "Selected work" on the Home page
    portfolio: z.boolean().default(false),       // ticked = in the downloadable portfolio (/work/print/) by default
    date: z.coerce.date().optional(),            // date added: newest first
    // Not live yet: nothing here is shown while features.shop is false (see TURNING-ON-THE-SHOP.md)
    selling: z.object({ price: z.number().optional(), available: z.boolean().default(false) }).optional(),
  }),
});

// Dormant: only used when features.workshops is true.
const workshops = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/workshops' }),
  schema: z.object({
    title: z.string(),
    medium: z.string(),
    date: z.coerce.date(),
    time: z.string().default(''),
    venue: z.string().default(''),
    online: z.boolean().default(false),
    price: z.number().optional(), // shown only if filled in
    seats: z.number().default(10),
    seatsLeft: z.number().optional(),
    includes: z.array(z.string()).default([]),
    images: z.array(z.string()).default([]),
  }),
});

// Editable page copy (one file per page). The fields are listed in public/admin/config.yml.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({}).passthrough(),
});

export const collections = { mediums, artworks, workshops, pages };
