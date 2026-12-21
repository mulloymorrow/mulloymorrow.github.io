import type { Page } from '@playwright/test';

// Every page uses the Liner notes style and follows the visitor's system,
// so each is checked on a light and on a dark system.
export const pages = [
  { name: 'home', path: '/' },
  { name: 'consulting', path: '/consulting/' },
  { name: 'decisioning', path: '/work/decisioning-scales-with-energy/' },
  { name: 'five-layer', path: '/work/five-layer-defense/' },
  { name: 'spotify', path: '/work/spotify-presentation/' },
  { name: 'porch', path: '/work/porch-service-areas/' },
  { name: 'blog', path: '/blog/' },
  { name: 'blog-five-layer', path: '/blog/five-layer-defense-framework/' },
  { name: 'philosophy', path: '/philosophy/' },
  { name: 'ai-mulloy', path: '/ai-mulloy/' },
  { name: 'beyond', path: '/beyond/' },
  { name: 'friends', path: '/friends/' },
  { name: 'work', path: '/work/' },
  { name: 'trellis', path: '/work/trellis-longitudinal-home/' },
  { name: 'blog-business-model', path: '/blog/read-the-business-model-before-the-privacy-policy/' },
];

export type Mode = 'light' | 'dark';

export function modesFor(_p: { name: string }): Mode[] {
  return ['light', 'dark'];
}

/** Set the visitor's system colour scheme and clear any saved sun/moon choice before the page loads. */
export async function useMode(page: Page, mode: Mode) {
  await page.emulateMedia({ colorScheme: mode });
  await page.addInitScript(() => {
    try {
      localStorage.removeItem('site-theme');
    } catch {}
  });
}
