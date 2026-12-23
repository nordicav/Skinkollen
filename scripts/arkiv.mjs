// Bygger arkiv.json: alla skins som finns, med shophistorik. Hämtar bara det som är nytt eller kan ha ändrats.
import { readFile, writeFile, rename } from 'node:fs/promises';
import { API } from '../shop.js';
const base = process.env.API_BASE || API, cat = process.env.CAT_URL || 'https://fortnite-api.com/v2/cosmetics/br', key = process.env.ITEMSHOP_API_KEY?.trim();
const file = new URL('../arkiv.json', import.meta.url), T0 = Date.UTC(2017, 9, 1), DAY = 864e5, stop = Date.now() + Number(process.env.MAX_MIN || 12) * 6e4;
const wait = ms => new Promise(r => setTimeout(r, ms));
const UA = { 'User-Agent': 'Skinkollen (gratis fansida, https://nordicav.github.io/Skinkollen/)' };
const json = async u => { try { return JSON.parse(await readFile(u, 'utf8')); } catch { return null; } };
const old = new Map(((await json(file))?.skins || []).map(s => [s.id, s]));
const shop = new Set(((await json(new URL('../data.json', import.meta.url)))?.skins || []).map(s => s.key));
const r = await fetch(cat, { headers: UA, signal: AbortSignal.timeout(90000) });
if (!r.ok) throw new Error('Katalogen svarade ' + r.status);
const all = (await r.json()).data.filter(x => x.type?.value === 'outfit' && x.name && !/_TBD_/.test(x.id) && !/^(TBD|NPC|null|\?+)$/i.test(x.name));
if (all.length < 500 && !process.env.CAT_URL) throw new Error('Katalogen ser ofullständig ut: ' + all.length);
const seen = {};
const skins = all.map(x => {
  const src = (x.gameplayTags || []).filter(t => /^Cosmetics\.Source\./i.test(t)).map(t => t.slice(17));
  for (const t of src) seen[t.replace(/\d+/g, '#')] = (seen[t.replace(/\d+/g, '#')] || 0) + 1;
  const p = old.get(x.id), i = x.images || {};
  return { id: x.id, name: x.name.trim(), img: i.smallIcon || i.icon || null, big: i.featured || i.icon || i.smallIcon || null, rarity: x.series?.value || x.rarity?.displayValue || null,
    set: x.set?.value || null, ch: x.introduction ? [x.introduction.chapter, x.introduction.season] : null, src,
    styles: (x.variants || []).flatMap(v => (v.options || []).map(o => o.name)).filter((n, k, a) => n && a.indexOf(n) === k).slice(0, 24), log: p?.log, at: p?.at };
});
console.log('Skins:', skins.length, 'med shopHistory:', all.filter(x => x.shopHistory?.length).length);
console.log('Källor:', JSON.stringify(seen));
const n = d => Math.round((Date.parse(d) - T0) / DAY), now = Date.now();
// Nytt, i shopen nu, nyss i shopen, eller inte kollat på 30 dagar.
const todo = !key ? [] : skins.filter(s => !s.log || shop.has('fn:item:' + s.id) || s.log.at(-1) === -1 || now - (s.at || 0) * DAY > 30 * DAY)
  .sort((a, b) => !!a.log - !!b.log || (a.at || 0) - (b.at || 0));
let k = 0, ok = 0, bad = 0, halt = false, next = Date.now();
async function worker() {
  while (k < todo.length && !halt && Date.now() < stop) {
    const s = todo[k++]; next = Math.max(next + 130, Date.now()); await wait(next - Date.now());
    try {
      const r = await fetch(`${base}/items/fortnite/${encodeURIComponent('fn:item:' + s.id)}`, { headers: { ...UA, Authorization: 'Bearer ' + key }, signal: AbortSignal.timeout(20000) });
      if (r.status === 429) { k--; todo[k] = s; await wait((Number(r.headers.get('retry-after')) || 20) * 1000); continue; }
      if (r.status === 401) { halt = true; console.log('::warning::Nyckeln godkändes inte.'); break; }
      if (r.status !== 404 && !r.ok) throw new Error(r.status);
      const st = r.ok ? (await r.json()).data.stays || [] : [];
      s.log = st.filter(x => x.state !== 'upcoming').sort((a, b) => Date.parse(a.start) - Date.parse(b.start)).flatMap(x => [n(x.start), x.end ? n(x.end) - n(x.start) : -1]);
      s.at = Math.floor(now / DAY); ok++;
    } catch (e) { if (++bad > 40) halt = true; }
  }
}
await Promise.all([1, 2, 3, 4].map(worker));
const out = JSON.stringify({ day: new Date().toISOString().slice(0, 10), t0: '2017-10-01', skins: [] }).replace('[]', () => '[\n' + skins.map(s => JSON.stringify(s)).join(',\n') + '\n]');
await writeFile(new URL('../arkiv.tmp', import.meta.url), out); await rename(new URL('../arkiv.tmp', import.meta.url), file);
console.log(`Historik hämtad för ${ok}, fel ${bad}, kvar ${skins.filter(s => !s.log).length}. ${(out.length / 1e6).toFixed(1)} MB`);
