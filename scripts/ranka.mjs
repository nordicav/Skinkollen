// Mest sällsynta någonsin: borta i minst fem år, färst dagar i shopen vinner. Lika? Då vinner den som varit borta längst.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { calcStats } from '../shop.js';
const T0 = Date.UTC(2017, 9, 1), DAY = 864e5, iso = n => new Date(T0 + n * DAY).toISOString();
export function rank(skins, urs = {}, now = Date.now(), n = 10) {
  return skins.filter(x => x.log?.length && x.log.at(-1) !== -1).map(x => {
    const st = []; for (let i = 0; i < x.log.length; i += 2) st.push({ start: iso(x.log[i]), end: iso(x.log[i] + x.log[i + 1]) });
    const s = calcStats(st, now); return { key: 'fn:item:' + x.id, name: x.name, img: x.img, days: s.days, visits: s.visits, last: s.last, from: urs[x.id] || null };
  }).filter(s => now - Date.parse(s.last) >= 5 * 365.25 * DAY).sort((a, b) => a.days - b.days || Date.parse(a.last) - Date.parse(b.last) || a.name.localeCompare(b.name)).slice(0, n);
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const j = async f => JSON.parse(await readFile(new URL('../' + f, import.meta.url), 'utf8'));
  const R = rank((await j('arkiv.json')).skins, await j('ursprung.json')); if (R.length < 10) throw new Error('För få skins i listan');
  await writeFile(new URL('../sallsynta.json', import.meta.url), JSON.stringify(R, null, 1) + '\n'); console.log(R.map(s => `${s.name} ${s.days}`).join(', '));
}
