// Delas av webbsidan och GitHub Actions. Gör om API-svar till Skinkollens format.
export const API = 'https://itemshop.gg/api/v1';
const DAY = 864e5;
const https = u => typeof u === 'string' && /^https:\/\//.test(u) ? u : null;
const isOutfit = x => /^(outfit|skin)$/i.test(x?.type || '');
const t = v => { const n = Date.parse(v); return Number.isNaN(n) ? null : n; };

// Alla skins i dagens shop, en gång var. Skins som bara säljs i paket kommer med utan eget pris.
export function readShop(body) {
  const d = body.data, out = new Map();
  const add = (x, extra) => {
    const key = x.itemKey || 'namn:' + x.name;
    if (x.name && !out.has(key)) out.set(key, { key, name: x.name, rarity: x.rarity?.name || null, ...extra });
  };
  const live = (d.sections || []).filter(s => !s.upcoming);
  for (const s of live) for (const i of s.items || []) if (isOutfit(i)) add(i, {
    theme: s.title, price: i.price?.amount ?? null, pack: null,
    img: https(i.images?.card) || https(i.images?.render), big: https(i.images?.render) || https(i.images?.card),
    until: i.availability?.until || s.endsAt || null });
  for (const s of live) for (const i of s.items || []) if (!isOutfit(i)) for (const c of i.contents || []) if (isOutfit(c)) add(c, {
    theme: s.title, price: null, pack: i.name, img: https(c.image), big: https(c.image),
    until: i.availability?.until || s.endsAt || null });
  return { shopDate: d.shopDate, updatedAt: d.updatedAt, expiresAt: d.expiresAt || null, stale: !!d.stale,
    attribution: https(body.meta?.attribution?.url) || 'https://itemshop.gg/fortnite', skins: [...out.values()] };
}

// OVANLIGHET = hur sällan skinet brukar vara i shopen (dagar per år, före det här besöket).
// FRÅNVARO   = hur länge det var borta innan det kom tillbaka. Påverkar aldrig ovanligheten.
export function calcStats(stays, now = Date.now()) {
  const v = [];
  for (const s of (stays || []).filter(s => s.state !== 'upcoming')
    .map(s => ({ a: t(s.start), b: s.end ? t(s.end) : null })).filter(s => s.a !== null && s.a <= now).sort((x, y) => x.a - y.a)) {
    const e = s.b ?? Infinity, last = v.at(-1);
    if (last && s.a <= last.b) last.b = Math.max(last.b, e); else v.push({ a: s.a, b: e });
  }
  if (!v.length) return null;
  const cur = v.at(-1).b > now ? v.at(-1) : null, past = cur ? v.slice(0, -1) : v;
  const days = s => Math.max(1, Math.round((Math.min(s.b, now) - s.a) / DAY));
  const curDays = cur ? Math.floor((now - cur.a) / DAY) + 1 : 0;
  const pastDays = past.reduce((n, s) => n + days(s), 0);
  const gaps = v.slice(1).map((s, i) => Math.round((s.a - v[i].b) / DAY));
  const ref = cur ? cur.a : now, age = (ref - v[0].a) / DAY;
  const isNew = !past.length || age < 90;
  const perYear = isNew ? null : pastDays / Math.max(1, age / 365.25);
  const score = isNew ? null : Math.max(1, Math.min(99, Math.round(100 * Math.exp(-perYear / 15))));
  return { first: new Date(v[0].a).toISOString().slice(0, 10), visits: v.length, days: pastDays + curDays,
    last: past.length ? new Date(Math.max(past.at(-1).a, past.at(-1).b - 1)).toISOString().slice(0, 10) : null,
    away: cur && past.length ? gaps.at(-1) : null, longest: gaps.length ? Math.max(...gaps) : null,
    perYear: perYear === null ? null : Math.round(perYear * 10) / 10, score, isNew, log: v.map(s => [new Date(s.a).toISOString().slice(0, 10), s.b > now ? null : new Date(Math.max(s.a, s.b - 1)).toISOString().slice(0, 10)]),
    arrived: cur ? new Date(cur.a).toISOString().slice(0, 10) : null };
}
// Klasserna bygger på dagar i shopen per år, avrundat. Texten på sidan ska säga samma sak.
export const level = s => { if (!s) return 'OKÄND'; if (s.isNew) return 'NY'; const n = Math.round(s.perYear); return n <= 2 ? 'ULTRARARE' : n <= 6 ? 'SUPERRARE' : n <= 9 ? 'RARE' : 'VANLIG'; };

// Lägger ihop dagens shop med det vi redan vet sedan förra hämtningen.
export function merge(shop, old) {
  const was = new Map((old?.skins || []).map(s => [s.key, s]));
  for (const s of shop.skins) { const p = was.get(s.key); s.stats ??= p?.stats || null; s.fact ??= p?.fact || null;
    s.arrived = s.stats?.arrived || p?.arrived || shop.shopDate; }
  return shop;
}
