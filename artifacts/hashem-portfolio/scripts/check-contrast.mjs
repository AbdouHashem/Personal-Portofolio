import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8');
const tokens = s => Object.fromEntries([...s.matchAll(/--([\w-]+):\s*(#[\da-f]{6})/gi)].map(m => [m[1], m[2]]));
const light = tokens(css.slice(0, css.indexOf('.dark, [data-theme=')));
const dark = { ...light, ...tokens(css.slice(css.indexOf('.dark, [data-theme='), css.indexOf('@layer base'))) };
function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b;
}
function contrast(a, b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
}
let lowest = 21;
for (const [theme, t] of Object.entries({ light, dark })) {
  for (const foreground of ['text', 'soft', 'muted-c', 'accent-c', 'warm']) {
    for (const background of ['bg', 'surface', 'card-c']) {
      const ratio = contrast(t[foreground], t[background]);
      lowest = Math.min(lowest, ratio);
      console.log(`${theme}: ${foreground}/${background} ${ratio.toFixed(2)}:1`);
      assert(ratio >= 4.5, `WCAG AA failed: ${theme} ${foreground}/${background}`);
    }
  }
  assert(contrast(t['on-accent-surface'], t['accent-surface']) >= 4.5);
  assert(contrast(theme === 'light' ? '#FFFFFF' : '#101010', t['accent-c']) >= 4.5);
}
console.log(`PASS: all text-token pairs >= 4.5:1; minimum ${lowest.toFixed(2)}:1. Disabled controls and decorative imagery are excluded.`);
