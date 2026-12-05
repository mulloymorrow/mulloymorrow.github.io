import type { Page } from '@playwright/test';

// liner: pages converted to the Liner notes style. They follow the visitor's
// system, so each is checked on a light and on a dark system.
// The others keep the site's original look and are checked once.
export const pages = [
  { name: 'home', path: '/', liner: false },
  { name: 'consulting', path: '/consulting/', liner: true },
  { name: 'decisioning', path: '/work/decisioning-scales-with-energy/', liner: true },
  { name: 'five-layer', path: '/work/five-layer-defense/', liner: true },
  { name: 'spotify', path: '/work/spotify-presentation/', liner: true },
  { name: 'blog-five-layer', path: '/blog/five-layer-defense-framework/', liner: false },
];

export type Mode = 'light' | 'dark' | 'site';

export function modesFor(p: { liner: boolean }): Mode[] {
  return p.liner ? ['light', 'dark'] : ['site'];
}

/** Set the visitor's system colour scheme and clear any saved sun/moon choice before the page loads. */
export async function useMode(page: Page, mode: Mode) {
  await page.emulateMedia({ colorScheme: mode === 'dark' ? 'dark' : 'light' });
  await page.addInitScript(() => {
    try {
      localStorage.removeItem('site-theme');
    } catch {}
  });
}
