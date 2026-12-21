// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { essaySitemapUrls } from './src/data/writing.ts';
import rehypeGlyphs from './src/lib/rehype-glyphs.mjs';
import { NEWSLETTER_ENDPOINT, NEWSLETTER_SIGNUP } from './src/data/features.ts';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * The three standalone HTML essays in public/blog are copied as-is, so they never
 * pass through Layout.astro. After the build, copy the rendered sign-up pop-up
 * (markup, its inline script, and its CSS) from a built blog post into each essay,
 * with that essay's own "popup:<slug>" source tag.
 */
function signupPopupForStandaloneEssays() {
  return {
    name: 'signup-popup-standalone-essays',
    hooks: {
      /** @param {{ dir: URL }} options */
      'astro:build:done': async ({ dir }) => {
        if (!NEWSLETTER_SIGNUP || NEWSLETTER_ENDPOINT === '') return;
        const out = fileURLToPath(dir);
        const donor = path.join(out, 'blog', 'how-i-work', 'index.html');
        if (!fs.existsSync(donor)) return;
        const html = fs.readFileSync(donor, 'utf8');
        const start = html.indexOf('<dialog class="esm" data-signup-modal');
        if (start < 0) return;
        const scriptEnd = html.indexOf('</script>', html.indexOf('</dialog>', start));
        const snippet = html.slice(start, scriptEnd + '</script>'.length);

        // Pull the pop-up's CSS rules out of the donor page's stylesheets.
        const cssHrefs = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => m[1]);
        let css = '';
        for (const href of cssHrefs) {
          const file = path.join(out, href.replace(/^\//, ''));
          if (!fs.existsSync(file)) continue;
          const text = fs.readFileSync(file, 'utf8');
          css += extractEsmRules(text);
        }

        const essaysDir = path.join(out, 'blog');
        for (const name of fs.readdirSync(essaysDir)) {
          const file = path.join(essaysDir, name, 'index.html');
          const src = path.join(process.cwd(), 'public', 'blog', name, 'index.html');
          if (!fs.existsSync(src) || !fs.existsSync(file)) continue;
          let page = fs.readFileSync(file, 'utf8');
          if (page.includes('data-signup-modal')) continue;
          const own = snippet.replace(
            /(<input type="hidden" name="source" value=")[^"]*(")/,
            `$1popup:${name}$2`
          );
          const inject = `<style>${css}</style>${own}`;
          page = page.replace('</body>', `${inject}</body>`);
          fs.writeFileSync(file, page);
        }
      },
    },
  };
}

/**
 * The standalone HTML essays in public/blog are copied as-is, so they never pass
 * through Layout.astro and would otherwise have no analytics. After the build,
 * copy the Google Tag Manager snippet (hostname-gated head script and noscript
 * fallback) from a built Layout page into each essay, unless it already has GTM.
 */
function gtmForStandaloneEssays() {
  return {
    name: 'gtm-standalone-essays',
    hooks: {
      /** @param {{ dir: URL }} options */
      'astro:build:done': async ({ dir }) => {
        const out = fileURLToPath(dir);
        const donor = path.join(out, 'blog', 'how-i-work', 'index.html');
        if (!fs.existsSync(donor)) return;
        const html = fs.readFileSync(donor, 'utf8');
        const head = sliceBetween(html, '<!-- Google Tag Manager -->', '<!-- End Google Tag Manager -->');
        const body = sliceBetween(html, '<!-- Google Tag Manager (noscript) -->', '<!-- End Google Tag Manager (noscript) -->');
        if (!head || !body) return;

        const essaysDir = path.join(out, 'blog');
        if (!fs.existsSync(essaysDir)) return;
        for (const name of fs.readdirSync(essaysDir)) {
          const file = path.join(essaysDir, name, 'index.html');
          const src = path.join(process.cwd(), 'public', 'blog', name, 'index.html');
          if (!fs.existsSync(src) || !fs.existsSync(file)) continue;
          let page = fs.readFileSync(file, 'utf8');
          if (page.includes('googletagmanager.com')) continue;
          if (!page.includes('</head>') || !/<body[^>]*>/.test(page)) continue;
          page = page.replace('</head>', head.trim() + '\n</head>');
          page = page.replace(/(<body[^>]*>)/, '$1\n' + body.trim());
          fs.writeFileSync(file, page);
        }
      },
    },
  };
}

/**
 * @param {string} html
 * @param {string} startMarker
 * @param {string} endMarker
 */
function sliceBetween(html, startMarker, endMarker) {
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker, start);
  if (start < 0 || end < 0) return '';
  return html.slice(start, end + endMarker.length);
}

/** Return every top-level rule (incl. @media / @keyframes blocks) whose selector mentions the pop-up. */
/** @param {string} css */
function extractEsmRules(css) {
  let out = '';
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    let depth = 1;
    let j = open + 1;
    while (j < css.length && depth > 0) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') depth--;
      j++;
    }
    const rule = css.slice(i, j);
    const selector = css.slice(i, open);
    if (/esm/.test(selector) || (/^\s*@(media|supports)/.test(selector) && /esm/.test(rule))) {
      out += rule;
    }
    i = j;
  }
  return out;
}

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
    signupPopupForStandaloneEssays(),
    gtmForStandaloneEssays(),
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
