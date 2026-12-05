import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pages, modesFor, useMode } from './pages';

// Fails on serious and critical WCAG 2.1 AA problems (contrast, missing labels, names, roles).
// Third-party embeds (Google Slides, Calendar, Spotify) are excluded: we don't control them.
for (const p of pages) {
  for (const mode of modesFor(p)) {
    test(`a11y: ${p.name} (${mode})`, async ({ page }) => {
      await useMode(page, mode);
      await page.goto(p.path, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .exclude('iframe')
        .analyze();
      const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      const summary = blocking.map((v) => `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes.slice(0, 5).map((n) => n.target.join(' ')).join('\n  ')}`);
      expect(summary, summary.join('\n')).toEqual([]);
    });
  }
}
