// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { essaySitemapUrls } from './src/data/writing.ts';
import rehypeGlyphs from './src/lib/rehype-glyphs.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://mulloymorrow.com',
  outDir: './docs',
  integrations: [
    svelte(),
    mdx(),
    sitemap({
      // Standalone essays live in public/blog and are not Astro routes.
      customPages: essaySitemapUrls,
    }),
  ],
  markdown: {
    // Liner-notes glyphs on long-read headings (also applies to MDX).
    rehypePlugins: [rehypeGlyphs],
    // Emit both palettes as CSS variables; blog CSS picks one per site theme.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
  build: {
    assets: '_assets'
  }
});