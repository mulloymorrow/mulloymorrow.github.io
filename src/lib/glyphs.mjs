// Liner-notes glyphs: small geometric marks in ink, sunset orange and teal.
// One source of truth for the rehype plugin (Markdown/MDX headings) and the
// Glyph.astro component (hand-placed on talk and case-study pages).
//
// Shapes are [tag, attrs] on a 48x48 grid. Classes:
//   k  = ink stroke (currentColor), no fill
//   kf = ink fill
//   o  = sunset orange fill
//   t  = teal fill
//   d  = dashed ink stroke

const c = (cx, cy, r, cls) => ['circle', { cx, cy, r, class: cls }];
const r = (x, y, width, height, cls, extra = {}) => ['rect', { x, y, width, height, class: cls, ...extra }];
const p = (d, cls) => ['path', { d, class: cls }];
const l = (x1, y1, x2, y2, cls = 'k') => ['line', { x1, y1, x2, y2, class: cls }];

/** Five stacked bars, one highlighted (1 = top). 0 highlights none. */
export function layersShapes(active = 3) {
  const out = [];
  for (let i = 0; i < 5; i++) {
    const on = i + 1 === active;
    out.push(r(8, 7 + i * 7.5, 32, 4.5, on ? 'o' : 'kf', { opacity: on ? 1 : 0.85 - i * 0.12 }));
  }
  return out;
}

export const GLYPHS = {
  needle: [c(22, 26, 17, 'k'), c(22, 26, 10, 'k'), c(22, 26, 5, 'o'), p('M40 5 L30 21', 'k'), c(40, 5, 3, 'kf')],
  alert: [p('M24 6 L44 41 H4 Z', 'k'), r(22, 17, 4, 12, 'kf'), c(24, 34, 3.2, 'o')],
  layers: layersShapes(3),
  fork: [p('M24 43 V27 M24 27 L11 11 M24 27 L37 11', 'k'), c(11, 10, 5.5, 't'), c(37, 10, 5.5, 'o'), c(24, 43, 3, 'kf')],
  meter: [r(7, 28, 8, 13, 'kf'), r(20, 19, 8, 22, 'kf'), r(33, 8, 8, 33, 'o'), l(4, 43, 44, 43)],
  balance: [l(6, 19, 42, 19), p('M24 19 L17 41 H31 Z', 'k'), c(10, 12, 6, 'o'), c(38, 12, 6, 't')],
  pillars: [r(5, 7, 38, 4, 'kf'), r(9, 15, 6, 22, 'k'), r(21, 15, 6, 22, 'o'), r(33, 15, 6, 22, 'k'), r(5, 40, 38, 4, 'kf')],
  blocks: [r(6, 6, 14, 14, 'k'), r(28, 6, 14, 14, 'o'), r(6, 28, 14, 14, 't'), r(28, 28, 14, 14, 'k'), l(20, 13, 28, 13), l(13, 20, 13, 28), l(35, 20, 35, 28), l(20, 35, 28, 35)],
  grid: [
    r(6, 6, 9, 9, 'kf'), r(19.5, 6, 9, 9, 'k'), r(33, 6, 9, 9, 'kf'),
    r(6, 19.5, 9, 9, 'k'), r(19.5, 19.5, 9, 9, 'o'), r(33, 19.5, 9, 9, 'k'),
    r(6, 33, 9, 9, 'kf'), r(19.5, 33, 9, 9, 'k'), r(33, 33, 9, 9, 't'),
  ],
  frame: [r(7, 7, 34, 34, 'k'), r(15, 15, 18, 18, 't'), p('M7 15 V7 H15 M33 7 H41 V15 M41 33 V41 H33 M15 41 H7 V33', 'kw')],
  cards: [r(5, 15, 20, 26, 'k'), r(14, 11, 20, 26, 't'), r(23, 7, 20, 26, 'o')],
  pitfall: [['ellipse', { cx: 24, cy: 38, rx: 17, ry: 5, class: 'kf' }], c(24, 13, 6, 'o'), p('M24 21 V29', 'd')],
  venn: [c(18, 24, 13, 'o'), c(30, 24, 13, 't vb'), c(18, 24, 13, 'k'), c(30, 24, 13, 'k')],
  spark: [p('M24 4 L28 20 L44 24 L28 28 L24 44 L20 28 L4 24 L20 20 Z', 'o'), c(38, 10, 3.5, 't')],
  people: [c(16, 15, 6, 'k'), c(32, 15, 6, 't'), p('M5 41 C5 30 27 30 27 41', 'k'), p('M21 41 C21 30 43 30 43 41', 'k'), l(22, 15, 26, 15)],
  stairs: [p('M5 42 H15 V32 H25 V22 H35 V12 H43', 'k'), c(39, 6, 4.5, 'o'), r(5, 42, 38, 2, 'kf')],
  sunrise: [p('M8 36 A16 16 0 0 1 40 36 Z', 'o'), l(4, 40, 44, 40), l(24, 6, 24, 13), l(9, 13, 13, 18), l(39, 13, 35, 18)],
  clock: [c(24, 24, 18, 'k'), p('M24 13 V24 L32 29', 'k'), c(24, 24, 3, 'o')],
  target: [c(24, 24, 18, 'k'), c(24, 24, 11, 'k'), c(24, 24, 5, 'o')],
  door: [r(22, 6, 20, 36, 'k'), c(27, 25, 1.8, 'kf'), p('M4 24 H18 M12 17 L19 24 L12 31', 'ko')],
  check: [c(24, 24, 18, 't'), p('M15 24 L21 31 L33 17', 'kw')],
  cross: [c(24, 24, 18, 'o'), p('M17 17 L31 31 M31 17 L17 31', 'kw')],
  boundary: [c(21, 24, 15, 'd'), c(40, 9, 4.5, 'o'), c(21, 24, 4, 'kf')],
  wave: [p('M4 24 C10 10 14 10 18 24 S26 38 30 24 S38 10 44 24', 'k'), c(18, 24, 3.2, 'o'), c(30, 24, 3.2, 't')],
  disc: [c(24, 24, 18, 'kf'), c(24, 24, 12, 'k-inv'), c(24, 24, 5, 'o')],
  quote: [p('M8 30 C8 18 14 12 22 10 V16 C17 18 15 22 15 26 H21 V38 H8 Z', 'o'), p('M26 30 C26 18 32 12 40 10 V16 C35 18 33 22 33 26 H39 V38 H26 Z', 't')],
};

// Ordered: first match wins. Matching is on the heading's plain text.
const RULES = [
  // "Read the Business Model Before You Read the Privacy Policy"
  [/policy can/i, 'frame'],
  [/from the inside/i, 'blocks'],
  [/handed over/i, 'boundary'],
  [/costs money/i, 'meter'],
  [/especially in health/i, 'people'],
  [/read a company/i, 'check'],
  [/tl;?dr|summary/i, 'needle'],
  [/anti-pattern/i, 'cross'],
  [/pattern/i, 'check'],
  [/not solve|this list is not/i, 'boundary'],
  [/problem/i, 'alert'],
  [/primitive/i, 'grid'],
  [/layer/i, 'layers'],
  [/routing|taxonomy|router/i, 'fork'],
  [/budget|spend/i, 'meter'],
  [/tradeoff|\bvs\b/i, 'balance'],
  [/commitment|principle/i, 'pillars'],
  [/architect|reference/i, 'blocks'],
  [/regulat|frame/i, 'frame'],
  [/case/i, 'cards'],
  [/pitfall/i, 'pitfall'],
  [/comparison|cross-industry/i, 'venn'],
  [/potential/i, 'spark'],
  [/why i build|build what/i, 'blocks'],
  [/human/i, 'people'],
  [/leader/i, 'stairs'],
  [/opportunity|ahead/i, 'sunrise'],
  [/why now|\bnow\b/i, 'clock'],
  [/success/i, 'target'],
  [/invitation|invite/i, 'door'],
  [/closing|note/i, 'wave'],
];
const FALLBACK = ['disc', 'wave', 'spark', 'target'];

export function pickGlyph(text, index = 0) {
  for (const [re, name] of RULES) if (re.test(text)) return name;
  return FALLBACK[index % FALLBACK.length];
}

export function shapesFor(name) {
  return GLYPHS[name] ?? GLYPHS.disc;
}

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * SVG markup string, for Astro components.
 * @param {string} name
 * @param {{ className?: string, shapes?: any[] }} [opts]
 */
export function glyphSvg(name, { className = 'glyph', shapes } = {}) {
  const body = (shapes ?? shapesFor(name))
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')}/>`)
    .join('');
  return `<svg class="${esc(className)}" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">${body}</svg>`;
}

/**
 * hast element, for the rehype plugin.
 * @param {string} name
 * @param {{ className?: string[], shapes?: any[] }} [opts]
 */
export function glyphHast(name, { className = ['glyph'], shapes } = {}) {
  return {
    type: 'element',
    tagName: 'svg',
    properties: { className, viewBox: '0 0 48 48', width: 48, height: 48, ariaHidden: 'true', focusable: 'false' },
    children: (shapes ?? shapesFor(name)).map(([tag, attrs]) => {
      const { class: cls, ...rest } = attrs;
      return { type: 'element', tagName: tag, properties: { ...rest, className: cls.split(' ') }, children: [] };
    }),
  };
}
