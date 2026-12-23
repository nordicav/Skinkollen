// Körs av GitHub Actions. Hämtar dagens shop och historik och skriver data.json.
import { readFile, writeFile, rename } from 'node:fs/promises';
import { API, readShop, calcStats, merge } from '../shop.js';
const base = process.env.API_BASE || API, key = process.env.ITEMSHOP_API_KEY?.trim();
const file = new URL('../data.json', import.meta.url);
const wait = ms => new Promise(r => setTimeout(r, ms));
async function get(path, auth) {
  for (let n = 1; ; n++) {
    let r, err;
    try {
      r = await fetch(base + path, { signal: AbortSignal.timeout(20000),
        headers: { 'User-Agent': 'Skinkollen (gratis fansida, GitHub Pages)', ...(auth ? { Authorization: `Bearer ${key}` } : {}) } });
      if (r.ok) return await r.json();
    } catch (e) { err = e; }
    if (n >= 4 || (r && r.status !== 429 && r.status < 500 && !r.ok)) throw Object.assign(new Error(`${path}: ${r?.status || err?.message}`), { status: r?.status });
    await wait(Math.min(60, Number(r?.headers.get('retry-after')) || 3 * n) * 1000);
  }
}
const json = async u => { try { return JSON.parse(await readFile(u, 'utf8')); } catch { return null; } };
const old = await json(file), facts = await json(new URL('../fakta.json', import.meta.url)) || {};
const shop = readShop(await get('/shop/fortnite'));
if (!shop.shopDate || !shop.skins.length) throw new Error('Shopen saknar datum eller skins. data.json lämnas orörd.');
if (old?.shopDate > shop.shopDate) throw new Error('API:t gav en äldre shop än den vi har. data.json lämnas orörd.');
let ok = 0, stop = !key;
if (!key) console.log('::warning::ITEMSHOP_API_KEY saknas. Bilder och priser fungerar, men inte ovanlighet och frånvaro.');
for (const s of shop.skins) {
  s.fact = facts[s.name] || null;
  if (stop || s.key.startsWith('namn:')) continue;
  try { s.stats = calcStats((await get('/items/fortnite/' + encodeURIComponent(s.key), true)).data.stays) || undefined; if (s.stats) ok++; }
  catch (e) { console.log(`::warning::${e.message}`); if (e.status === 401) stop = true; }
  await wait(120);
}
merge(shop, old);
await writeFile(new URL('../data.tmp', import.meta.url), JSON.stringify(shop, null, 1) + '\n');
await rename(new URL('../data.tmp', import.meta.url), file);
console.log(`Shop ${shop.shopDate}: ${shop.skins.length} skins, historik för ${ok}.`);
