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

// RARE-POÄNG 0-100. Räknas på historiken fram till det här besöket, så poängen ändras inte medan skinet är inne.
// Samma historik ger alltid samma poäng. Fyra delar vägs ihop:
//   35 %  dagar i shopen per år, hela historiken
//   30 %  dagar i shopen per år, senaste 3 åren
//   20 %  tid sedan förra besöket, fullt efter 3 år
//   15 %  återkomster per år, senaste 3 åren
// Tiden sedan förra besöket räcker aldrig ensam: ett skin med fler än 13 dagar per år kan inte bli ULTRARARE.
// Yngre än 90 dagar: ingen poäng (NY). Yngre än ett år: högst RARE, för historiken är kort.
export const RECENT = 3 * 365.25;
const LIMIT = { ULTRARARE: 80, SUPERRARE: 60, RARE: 45 };
export function rareScore({ perYear, recentPerYear, away, backPerYear, age }) {
  const p = 35 * Math.exp(-perYear / 15) + 30 * Math.exp(-recentPerYear / 15) + 20 * Math.min(1, away / RECENT) + 15 * Math.exp(-backPerYear / 3);
  return Math.max(1, Math.min(age < 365 ? LIMIT.SUPERRARE - 1 : 99, Math.round(p)));
}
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
  const from = ref - RECENT * DAY, span = Math.min(3, Math.max(1, age / 365.25));
  const recentDays = past.reduce((n, s) => n + (s.b > from ? Math.max(1, Math.round((s.b - Math.max(s.a, from)) / DAY)) : 0), 0);
  const recentBack = past.slice(1).filter(s => s.a >= from).length;
  const score = isNew ? null : rareScore({ perYear, recentPerYear: recentDays / span, away: (ref - past.at(-1).b) / DAY, backPerYear: recentBack / span, age });
  return { first: new Date(v[0].a).toISOString().slice(0, 10), visits: v.length, days: pastDays + curDays,
    last: past.length ? new Date(Math.max(past.at(-1).a, past.at(-1).b - 1)).toISOString().slice(0, 10) : null,
    away: cur && past.length ? gaps.at(-1) : null, longest: gaps.length ? Math.max(...gaps) : null,
    perYear: perYear === null ? null : Math.round(perYear * 10) / 10, recentDays, recentBack, score, isNew, log: v.map(s => [new Date(s.a).toISOString().slice(0, 10), s.b > now ? null : new Date(Math.max(s.a, s.b - 1)).toISOString().slice(0, 10)]),
    arrived: cur ? new Date(cur.a).toISOString().slice(0, 10) : null };
}
// Klasserna bygger på Rare-poängen. Texten på sidan ska säga samma sak.
export const level = s => { if (!s) return 'OKÄND'; if (s.isNew) return 'NY'; return Object.keys(LIMIT).find(k => s.score >= LIMIT[k]) || 'VANLIG'; };
// Sparad statistik från en äldre version saknar nya fält. Räkna då om den från loggen.
export const refresh = (s, now) => !s?.log || 'recentBack' in s ? s : calcStats(s.log.map(([a, b]) => ({ start: a, end: b && new Date(Date.parse(b) + DAY).toISOString() })), now);

// COMEBACK är skild från Rare-poängen. Bara hela dagar borta sedan förra besöket räknas, och minst 365 krävs.
export function comeback(s) {
  const n = s?.stats?.away;
  return !(n >= 365) ? null : n >= 1500 ? { icon: '🤯', name: 'Mega-comeback' } : n >= 730 ? { icon: '🔥', name: 'Stor comeback' } : { icon: '😱', name: 'Comeback' };
}
// Dagens comeback: de som kom idag går först, sedan längst borta. Lika? Då väljs ett annat skin än dagens raraste.
export const topComeback = (skins, shopDate, rarest) => skins.filter(comeback).sort((a, b) =>
  (b.arrived === shopDate) - (a.arrived === shopDate) || b.stats.away - a.stats.away || (a.key === rarest) - (b.key === rarest) || (b.stats.score || 0) - (a.stats.score || 0) || a.name.localeCompare(b.name, 'sv'))[0] || null;

// Lägger ihop dagens shop med det vi redan vet sedan förra hämtningen.
export function merge(shop, old) {
  const was = new Map((old?.skins || []).map(s => [s.key, s]));
  for (const s of shop.skins) { const p = was.get(s.key); s.stats ??= refresh(p?.stats) || null; s.fact ??= p?.fact || null;
    s.arrived = s.stats?.arrived || p?.arrived || shop.shopDate; }
  return shop;
}
