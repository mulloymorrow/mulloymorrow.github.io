import type { Page } from '@playwright/test';

export const pages = [
  { name: 'home', path: '/' },
  { name: 'consulting', path: '/consulting/' },
  { name: 'decisioning', path: '/work/decisioning-scales-with-energy/' },
  { name: 'five-layer', path: '/work/five-layer-defense/' },
  { name: 'spotify', path: '/work/spotify-presentation/' },
  { name: 'blog-five-layer', path: '/blog/five-layer-defense-framework/' },
];

// liner = Liner notes on a light system, liner-dark = Liner notes on a dark system
// (it should switch to the dark scheme by itself), classic = the classic look.
export const styles = ['liner', 'liner-dark', 'classic'] as const;
export type SiteStyle = (typeof styles)[number];

/** Pick the look before the page loads (the choice lives in localStorage; the mode follows the system). */
export async function useStyle(page: Page, style: SiteStyle) {
  await page.emulateMedia({ colorScheme: style === 'liner-dark' ? 'dark' : 'light' });
  const siteStyle = style === 'classic' ? 'classic' : 'liner';
  await page.addInitScript((s) => {
    try {
      localStorage.setItem('site-style', s);
      localStorage.removeItem('consulting-style');
      localStorage.removeItem('site-theme');
    } catch {}
  }, siteStyle);
}
