import type { Page } from '@playwright/test';

export const pages = [
  { name: 'home', path: '/' },
  { name: 'consulting', path: '/consulting/' },
  { name: 'decisioning', path: '/work/decisioning-scales-with-energy/' },
  { name: 'five-layer', path: '/work/five-layer-defense/' },
  { name: 'spotify', path: '/work/spotify-presentation/' },
  { name: 'blog-five-layer', path: '/blog/five-layer-defense-framework/' },
];

export const styles = ['liner', 'classic'] as const;
export type SiteStyle = (typeof styles)[number];

/** Pick Liner notes or Classic before the page loads (the choice lives in localStorage). */
export async function useStyle(page: Page, style: SiteStyle) {
  await page.addInitScript((s) => {
    try {
      localStorage.setItem('site-style', s);
      localStorage.setItem('consulting-style', s);
    } catch {}
  }, style);
}
