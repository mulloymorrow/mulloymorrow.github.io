import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
    /** Short companion pages (rabbit holes): published at their URL but left out of listings and RSS. */
    unlisted: z.boolean().default(false),
    /** Optional "Also read" links; when set, they replace the default essay list. */
    related: z.array(z.object({ title: z.string(), href: z.string() })).optional(),
    /** End-of-post email sign-up. Set false when the post has its own sign-up teaser. */
    signup: z.boolean().default(true),
    /** Opt-in feature layout: poster header with art, side contents list, "Written by" band. */
    feature: z.object({
      /** Key of the header art in src/components/feature/FeatureArt.astro */
      art: z.string().optional(),
      /** Part of the description to highlight in orange */
      highlight: z.string().optional(),
    }).optional(),
  }),
});

const pages = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
  }),
});

export const collections = { blog, pages };
