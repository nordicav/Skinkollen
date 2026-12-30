import test from 'node:test'; import assert from 'node:assert/strict';
import { calcStats, level, readShop, merge, comeback, topComeback, refresh } from '../shop.js';
const now = Date.parse('2026-12-23T12:00:00Z'), z = (a, b) => ({ start: a + 'T00:00:00Z', end: b ? b + 'T00:00:00Z' : null, state: b ? 'past' : 'now' });
test('sällan i shopen är ULTRARARE, ofta i shopen är VANLIG', () => {
  const a = calcStats([z('2019-12-01', '2019-12-05'), z('2025-12-01', '2025-12-05'), z('2026-12-23')], now);
  assert.equal(a.away, 383); assert.equal(a.visits, 3); assert.equal(a.days, 9); assert.deepEqual(a.log.at(-1), ['2026-12-23', null]); assert.equal(a.last, '2025-12-04'); assert.equal(level(a), 'ULTRARARE');
  const often = []; for (let y = 2019; y < 2026; y++) often.push(z(y + '-03-01', y + '-04-01')); often.push(z('2026-12-23'));
  const b = calcStats(often, now); assert.ok(b.away > 600); assert.equal(level(b), 'VANLIG'); assert.ok(comeback({ stats: b }));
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
const sk = (name, away, arrived = '2026-12-23') => ({ key: name, name, arrived, stats: { away, score: 50 } });
test('comeback börjar vid 365 dagar och har tre nivåer', () => {
  assert.deepEqual([null, 30, 364, 365, 729, 730, 1499, 1500].map(n => comeback(sk('x', n))?.name), [undefined, undefined, undefined, 'Comeback', 'Comeback', 'Stor comeback', 'Stor comeback', 'Mega-comeback']);
  assert.equal(comeback({ stats: null }), null); });
test('dagens comeback: dagens först, annars längst borta, annars inget', () => {
  const L = [sk('a', 1800, '2026-12-20'), sk('b', 400), sk('c', 500), sk('d', 100)];
  assert.equal(topComeback(L, '2026-12-23').name, 'c'); assert.equal(topComeback(L, '2026-12-24').name, 'a');
  assert.equal(topComeback([sk('d', 364)], '2026-12-23'), null); assert.equal(topComeback([sk('a', 900), sk('b', 900)], '2026-12-23', 'a').name, 'b'); });
test('mega-comeback räcker inte för ULTRARARE', () => {
  const s = calcStats([z('2020-01-01', '2020-06-01'), z('2021-01-01', '2021-03-01'), z('2026-12-23')], now);
  assert.equal(comeback({ stats: s }).name, 'Mega-comeback'); assert.notEqual(level(s), 'ULTRARARE'); });
test('borta länge är mer rare än regelbundet tillbaka', () => {
  const A = [], B = []; for (let y = 2018; y < 2021; y++) for (const m of ['02', '05', '08', '11']) A.push(z(`${y}-${m}-01`, `${y}-${m}-03`));
  for (let y = 2023; y < 2027; y++) for (const m of ['01', '04', '07', '10']) B.push(z(`${y}-${m}-01`, `${y}-${m}-03`));
  assert.ok(calcStats(A, now).score > calcStats(B, now).score); });
test('skin yngre än ett år blir högst RARE', () => { assert.equal(level(calcStats([z('2026-05-01', '2026-05-02')], now)), 'RARE'); });
test('äldre sparad statistik räknas om från loggen', () => {
  const s = calcStats([z('2019-12-01', '2019-12-05'), z('2025-12-01', '2025-12-05'), z('2026-12-23')], now), { recentBack, recentDays, score, ...o } = s;
  assert.deepEqual(refresh(o, now), s); });
