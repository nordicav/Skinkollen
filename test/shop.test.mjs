import test from 'node:test'; import assert from 'node:assert/strict';
import { calcStats, level, readShop, merge } from '../shop.js';
const now = Date.parse('2026-12-23T12:00:00Z'), z = (a, b) => ({ start: a + 'T00:00:00Z', end: b ? b + 'T00:00:00Z' : null, state: b ? 'past' : 'now' });
test('ovanlighet och frånvaro är skilda', () => {
  const a = calcStats([z('2019-12-01', '2019-12-05'), z('2025-12-01', '2025-12-05'), z('2026-12-23')], now);
  assert.equal(a.away, 383); assert.equal(a.visits, 3); assert.equal(a.days, 9); assert.deepEqual(a.log.at(-1), ['2026-12-23', null]); assert.equal(a.last, '2025-12-04'); assert.equal(level(a), 'ULTRARARE');
  const often = []; for (let y = 2019; y < 2026; y++) often.push(z(y + '-03-01', y + '-04-01')); often.push(z('2026-12-23'));
  const b = calcStats(often, now); assert.ok(b.away > 600); assert.equal(level(b), 'VANLIG');
});
test('första besöket är Ny utan poäng', () => { const s = calcStats([z('2026-12-20')], now); assert.equal(level(s), 'NY'); assert.equal(s.score, null); assert.equal(s.away, null); });
test('besök som hänger ihop räknas en gång, kommande räknas inte', () => {
  const s = calcStats([z('2024-01-01', '2024-01-03'), z('2024-01-03', '2024-01-05'), { start: '2027-01-01', end: null, state: 'upcoming' }], now);
  assert.equal(s.visits, 1); assert.equal(s.days, 4); });
test('shopen läses utan dubbletter och osäkra bildadresser', () => {
  const o = { itemKey: 'k', name: 'A', type: 'Outfit', price: { amount: 800 }, images: { card: 'javascript:x', render: 'https://x/y.webp' } };
  const r = readShop({ data: { shopDate: '2026-12-23', sections: [{ title: 'T', items: [o, o, { name: 'P', type: 'Bundle', contents: [{ name: 'B', type: 'Outfit', itemKey: 'b' }] }] }, { upcoming: true, items: [{ ...o, itemKey: 'q' }] }] } });
  assert.deepEqual(r.skins.map(s => s.key), ['k', 'b']); assert.equal(r.skins[0].img, 'https://x/y.webp'); assert.equal(r.skins[1].pack, 'P');
  assert.equal(merge(r, null).skins[0].arrived, '2026-12-23'); });
