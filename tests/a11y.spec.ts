import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pages, styles, useStyle } from './pages';

// Fails on serious and critical WCAG 2.1 AA problems (contrast, missing labels, names, roles).
// Third-party embeds (Google Slides, Calendar, Spotify) are excluded: we don't control them.
for (const style of styles) {
  for (const p of pages) {
    test(`a11y: ${p.name} (${style})`, async ({ page }) => {
      await useStyle(page, style);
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
