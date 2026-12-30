import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const code = html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const { parseNames, remaining, drawNext, makeGroups, clockText, randomInt, THEMES, TEXT } =
  new Function(code + '; return { parseNames, remaining, drawNext, makeGroups, clockText, randomInt, THEMES, TEXT };')();
const names = n => Array.from({ length: n }, (_, i) => 'P' + i);

test('names are trimmed and blank lines dropped', () => {
  assert.deepEqual(parseNames('  Ada \r\n\n Can  Su\n'), ['Ada', 'Can Su']);
});

test('everyone is drawn once before anyone repeats, twins included', () => {
  const list = ['Ada', 'Ada', 'Can', 'Ece'];
  let drawn = [];
  for (let round = 0; round < 50; round++) {
    const seen = [];
    for (let i = 0; i < list.length; i++) { const r = drawNext(list, drawn); drawn = r.drawn; seen.push(r.name); }
    assert.deepEqual(seen.sort(), list);
    assert.equal(remaining(list, drawn).length, 0);
  }
  assert.equal(drawNext([], []), null);
});

test('groups are even and hold every pupil once', () => {
  for (let n = 1; n <= 40; n++) for (let k = 2; k <= 12; k++) {
    const g = makeGroups(names(n), k, []), sizes = g.map(x => x.length);
    assert.deepEqual(g.flat().sort(), names(n).sort());
    assert.ok(Math.max(...sizes) - Math.min(...sizes) <= 1);
    assert.equal(g.length, Math.min(k, n));
  }
});

test('pairs are kept apart', () => {
  const apart = [['P0', 'P1'], ['P0', 'P2'], ['P1', 'P2'], ['P3', 'P4']];
  for (let i = 0; i < 300; i++)
    for (const g of makeGroups(names(24), 4, apart))
      for (const [a, b] of apart) assert.ok(!(g.includes(a) && g.includes(b)));
});

test('an impossible split returns null', () => {
  assert.equal(makeGroups(names(3), 2, [['P0', 'P1'], ['P0', 'P2'], ['P1', 'P2']]), null);
});

test('randomInt stays in range and reaches every value', () => {
  const seen = new Set();
  for (let i = 0; i < 2000; i++) { const v = randomInt(7); assert.ok(v >= 0 && v < 7); seen.add(v); }
  assert.equal(seen.size, 7);
});

test('clock text rounds up to the second', () => {
  assert.equal(clockText(300000), '5:00');
  assert.equal(clockText(59001), '1:00');
  assert.equal(clockText(0), '0:00');
});

test('every language has the same texts and placeholders', () => {
  for (const [lang, text] of Object.entries(TEXT)) {
    assert.deepEqual(Object.keys(text), Object.keys(TEXT.en), lang);
    assert.equal(text.levels.length, 4, lang);
    assert.equal(text.colors.length, THEMES.length, lang);
    for (const k of Object.keys(text)) assert.equal(String(text[k]).includes('{n}'), String(TEXT.en[k]).includes('{n}'), lang + '.' + k);
  }
});

test('the page loads nothing from the network', () => {
  assert.match(html, /default-src 'none'/);
  assert.doesNotMatch(html, /(src|href)="https?:|fetch\(|XMLHttpRequest|WebSocket|sendBeacon/);
});

test('text stays readable in every board colour', () => {
  const light = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
  const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const boards = [];
  for (const theme of THEMES) {
    const rule = html.match(theme === THEMES[0] ? /:root\{([^}]*)\}/ : new RegExp(`data-theme=${theme}\\]\\{([^}]*)\\}`))[1];
    const c = Object.fromEntries([...rule.matchAll(/--(\w+):(#[0-9a-f]{6})/g)].map(m => [m[1], m[2]]));
    for (const [text, back] of [['chalk', 'board'], ['chalk', 'deep'], ['dim', 'board'], ['dim', 'deep'], ['sun', 'deep'], ['ink', 'sun'], ['coral', 'board']])
      assert.ok(contrast(c[text], c[back]) >= 4.5, `${theme}: ${text} on ${back} is ${contrast(c[text], c[back]).toFixed(2)}`);
    boards.push(c.board);
  }
  assert.deepEqual(html.match(/const DOTS = \[(.*?)\]/)[1].match(/#\w+/g), boards);
});
