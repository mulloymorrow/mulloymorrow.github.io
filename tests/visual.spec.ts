import { test, expect } from '@playwright/test';
import { pages, modesFor, useMode } from './pages';

// Screenshot comparison against committed baselines in tests/visual.spec.ts-snapshots/.
// They are saved on gh-pages after each merge. Refresh them after an intended design change:
// run the Checks workflow with "update screenshots",
// or locally with `npx playwright test tests/visual.spec.ts --update-snapshots`
// (baselines are made on Linux in CI, so local ones from macOS won't match).
for (const p of pages.filter((x) => x.name !== 'home')) {
  for (const mode of modesFor(p)) {
    test(`visual: ${p.name} (${mode})`, async ({ page }) => {
      await useMode(page, mode);
      await page.goto(p.path, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${p.name}-${mode}.png`, {
        fullPage: true,
        mask: [page.locator('iframe'), page.locator('video')],
      });
    });
  }
}
