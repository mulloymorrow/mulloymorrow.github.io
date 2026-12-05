// Adds Liner-notes glyphs to long reads written in Markdown/MDX:
//  - "PART N — Title" / "APPENDIX — Title" h1s become part dividers with a numbered disc
//  - every h2 gets a topic glyph picked from its text
//  - "Layer N" h3s get a layer stack with layer N lit
//  - leading section codes (H.2.1, 3., P14) become small mono chips
//  - the list right after a TL;DR heading becomes numbered key-point cards
import { glyphHast, layersShapes, pickGlyph } from './glyphs.mjs';

const el = (tagName, className, children = [], extra = {}) => ({
  type: 'element', tagName, properties: { className, ...extra }, children,
});
const text = (value) => ({ type: 'text', value });

function plain(node) {
  if (node.type === 'text') return node.value;
  return (node.children || []).map(plain).join('');
}

function addClass(node, cls) {
  const cur = node.properties.className;
  node.properties.className = [...(Array.isArray(cur) ? cur : cur ? [cur] : []), cls];
}

const CODE_RE = /^\s*((?:[A-Z]\.?\d+(?:\.\d+)*|\d+\.|P\d+))\s*(?:—\s*)?/;

/** Pull a leading code ("H.2.1 ", "3. ", "P14 — ") out of the first text child into a chip. */
function chipCode(node) {
  const first = node.children[0];
  if (!first || first.type !== 'text') return;
  const m = first.value.match(CODE_RE);
  if (!m) return;
  first.value = first.value.slice(m[0].length);
  node.children.unshift(el('span', ['sec-code'], [text(m[1].replace(/\.$/, ''))]));
}

function wrapBody(node) {
  node.children = [el('span', ['glyph-head__text'], node.children)];
}

export default function rehypeGlyphs() {
  return (tree) => {
    let h2Index = 0;
    const walk = (parent) => {
      const kids = parent.children || [];
      for (let i = 0; i < kids.length; i++) {
        const node = kids[i];
        if (node.type !== 'element') continue;
        const t = plain(node).trim();

        if (node.tagName === 'h1') {
          const m = t.match(/^(PART\s+(\d+)|APPENDIX)\s*[—–-]\s*(.+)$/i);
          if (m) {
            const num = m[2] ? m[2].padStart(2, '0') : 'A';
            addClass(node, 'part-head');
            node.children = [
              el('span', ['part-head__disc'], [text(num)], { ariaHidden: 'true' }),
              el('span', ['part-head__text'], [
                el('span', ['part-head__eyebrow'], [text(m[2] ? `Part ${m[2]}` : 'Appendix')]),
                el('span', ['part-head__title'], [text(m[3])]),
              ]),
            ];
          }
          continue;
        }

        if (node.tagName === 'h2') {
          const name = pickGlyph(t, h2Index++);
          chipCode(node);
          wrapBody(node);
          addClass(node, 'glyph-head');
          node.children.unshift(glyphHast(name, { className: ['glyph', `glyph--${name}`] }));

          if (name === 'needle') {
            // Next element sibling list becomes key-point cards.
            for (let j = i + 1; j < kids.length; j++) {
              const s = kids[j];
              if (s.type !== 'element') continue;
              if (s.tagName === 'ul' || s.tagName === 'ol') addClass(s, 'glyph-points');
              break;
            }
          }
          continue;
        }

        if (node.tagName === 'h3') {
          const layer = t.match(/Layer\s+([1-5])\b/i);
          chipCode(node);
          if (layer) {
            wrapBody(node);
            addClass(node, 'glyph-head');
            addClass(node, 'glyph-head--sm');
            node.children.unshift(glyphHast('layers', {
              className: ['glyph', 'glyph--layers'],
              shapes: layersShapes(Number(layer[1])),
            }));
          }
          continue;
        }

        walk(node);
      }
    };
    walk(tree);
  };
}
