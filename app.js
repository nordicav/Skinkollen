import { API, readShop, merge, level, calcStats, refresh, comeback, topComeback } from './shop.js';
const $ = i => document.getElementById(i);
// Egna motiv. Visas bara om den riktiga bilden inte kan laddas.
const O={
klocka:'<path d="M50 14c20 0 24 18 25 36l9 18H16l9-18c1-18 5-36 25-36z" fill="#ffd21c"/><path d="M50 14c20 0 24 18 25 36l9 18H58c6-20 4-44-8-54z" fill="#eda80c"/><circle cx="50" cy="77" r="9" fill="#b8740a"/><path d="M50 18q-26-16-26 0t26 0q26-16 26 0t-26 0z" fill="#e23b55"/>',
mugg:'<path d="M66 40h10q14 0 14 15T74 70h-8z" fill="none" stroke="#b7263f" stroke-width="8"/><path d="M18 32h54v40q0 14-14 14H32q-14 0-14-14z" fill="#e23b55"/><path d="M56 32h16v40q0 14-14 14h-8q6-6 6-14z" fill="#b7263f"/><ellipse cx="45" cy="32" rx="27" ry="8" fill="#fff4d6"/><path d="M34 20q-6-6 0-12M50 18q-6-6 0-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M45 50l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff"/>',
polka:'<path d="M38 90V36q0-20 17-20t17 20v6" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M38 90V36q0-20 17-20t17 20v6" fill="none" stroke="#e23b55" stroke-width="17" stroke-dasharray="11 11"/>',
hus:'<path d="M20 46h60v42H20z" fill="#b8692c"/><path d="M60 46h20v42H60z" fill="#96501d"/><path d="M50 10L8 50h84z" fill="#7d3f16"/><path d="M50 8L8 48q6 9 12 1 6 9 12 0 6 9 12 0 6 9 12 0 6 9 12 0 6 9 12 0 6 8 12-1z" fill="#fff"/><path d="M42 88V68q8-9 16 0v20z" fill="#fff4d6"/><g fill="#ff7fb0"><circle cx="30" cy="66" r="5"/><circle cx="70" cy="66" r="5"/></g><circle cx="50" cy="32" r="5" fill="#5cd0e8"/>',
paj:'<path d="M12 54h76l-10 30q-28 8-56 0z" fill="#d98a3a"/><path d="M10 54q2-26 40-28 38 2 40 28-6 9-13 0-7 9-13 0-7 9-14 0-7 9-14 0-6 9-13 0-7 9-13 0z" fill="#ffc979"/><path d="M50 50C36 40 38 32 44 32q4 0 6 4 2-4 6-4c6 0 8 8-6 18z" fill="#e23b55"/>',
paket:'<path d="M16 42h68v46H16z" fill="#e23b55"/><path d="M60 42h24v46H60z" fill="#b7263f"/><path d="M12 30h76v16H12z" fill="#f0567a"/><path d="M43 30h14v58H43z" fill="#ffd21c"/><path d="M50 30Q20 34 24 16q10-12 26 14 16-26 26-14 4 18-26 14z" fill="#ffd21c"/>',
gran:'<path d="M44 80h12v12H44z" fill="#8a4b22"/><path d="M50 8l22 30H62l18 24H68l16 20H16l16-20H20l18-24H28z" fill="#1f9466"/><path d="M50 8l22 30H62l18 24H68l16 20H56z" fill="#15734f"/><path d="M50 0l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#ffd21c"/><g fill="#ff7fb0"><circle cx="42" cy="44" r="4"/><circle cx="60" cy="68" r="4"/></g><circle cx="36" cy="70" r="4" fill="#ffd21c"/>',
kula:'<path d="M50 6v14" stroke="#ffd21c" stroke-width="4"/><path d="M42 16h16v12H42z" fill="#ffd21c"/><circle cx="50" cy="58" r="32" fill="#e23b55"/><path d="M58 27a32 32 0 0 1-22 60 40 40 0 0 0 22-60z" fill="#b7263f"/><path d="M19 52q31 14 62 0v10q-31 14-62 0z" fill="#fff"/><ellipse cx="36" cy="42" rx="7" ry="5" fill="#ff9cb4"/>',
lykta:'<path d="M34 22q16-22 32 0" fill="none" stroke="#3a2a55" stroke-width="5"/><path d="M28 22h44l6 12H22z" fill="#3a2a55"/><path d="M27 34h46v44H27z" fill="#ffe27a"/><path d="M50 40q14 16 6 28H44q-8-12 6-28z" fill="#ff8a3c"/><path d="M27 34h5v44h-5zM68 34h5v44h-5zM20 78h60v10H20z" fill="#3a2a55"/>',
slade:'<path d="M12 40q0-14 12-14t14 26h38V32h12v28q0 14-14 14H34Q14 74 12 40z" fill="#e23b55"/><path d="M38 52h38V32h12v28q0 14-14 14H48z" fill="#b7263f"/><path d="M8 84h72q14 0 12-14M30 74v10M66 74v10" fill="none" stroke="#ffd21c" stroke-width="5" stroke-linecap="round"/>',
flinga:'<g stroke="#1550c8" stroke-width="13" stroke-linecap="round" fill="none"><path d="M50 12v76M17 31l66 38M83 31L17 69"/></g><g stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"><path d="M50 12v76M17 31l66 38M83 31L17 69M40 18l10 9 10-9M40 82l10-9 10 9"/></g>',
mick:'<path d="M46 50h10v36H46z" fill="#2d1670"/><path d="M30 84h42v8H30z" fill="#2d1670"/><rect x="33" y="8" width="35" height="50" rx="17" fill="#ffd21c"/><path d="M54 8a17 17 0 0 1 14 17v16a17 17 0 0 1-17 17q14-24 3-50z" fill="#eda80c"/><path d="M33 26h35M33 38h35" stroke="#2d1670" stroke-width="3"/>',
skiva:'<circle cx="50" cy="52" r="38" fill="#1c1040"/><circle cx="50" cy="52" r="29" fill="none" stroke="#5a45a0" stroke-width="2"/><circle cx="50" cy="52" r="22" fill="none" stroke="#5a45a0" stroke-width="2"/><circle cx="50" cy="52" r="14" fill="#ffd21c"/><circle cx="50" cy="52" r="4" fill="#1c1040"/>',
skold:'<path d="M50 8l36 12v28q0 28-36 44Q14 76 14 48V20z" fill="#2f7fe0"/><path d="M50 8l36 12v28q0 28-36 44z" fill="#1550c8"/><path d="M50 26l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#ffd21c"/>',
kompass:'<circle cx="50" cy="50" r="38" fill="#8a4b22"/><circle cx="50" cy="50" r="30" fill="#fff4d6"/><path d="M50 24l9 26H41z" fill="#e23b55"/><path d="M50 76l-9-26h18z" fill="#1550c8"/><circle cx="50" cy="50" r="4" fill="#ffd21c"/>',
nudlar:'<path d="M58 40L84 4M66 42L94 12" stroke="#8a4b22" stroke-width="5" stroke-linecap="round"/><path d="M10 48h80q-2 34-28 40H38Q12 82 10 48z" fill="#e23b55"/><path d="M62 48h28q-2 34-28 40H50q14-14 12-40z" fill="#b7263f"/><path d="M14 48q2-16 14-10 6-12 16-3 10-9 18 2 14-5 18 11z" fill="#ffe27a"/>',
tv:'<path d="M34 6l16 18L66 6" fill="none" stroke="#3a2a55" stroke-width="5" stroke-linecap="round"/><rect x="8" y="22" width="84" height="60" rx="12" fill="#e0567a"/><rect x="17" y="31" width="50" height="42" rx="9" fill="#6fe3ff"/><path d="M17 62l14-14 14 14 8-8 14 12q0 7-9 7H26q-9 0-9-7z" fill="#1f9466"/><circle cx="79" cy="42" r="5" fill="#ffd21c"/><circle cx="79" cy="58" r="5" fill="#fff"/><path d="M24 82h10v9H24zM66 82h10v9H66z" fill="#3a2a55"/>',
blixt:'<path d="M60 4L18 56h24l-8 40 48-56H56z" fill="#0a5f66" transform="translate(5 4)"/><path d="M60 4L18 56h24l-8 40 48-56H56z" fill="#fff"/><path d="M60 4L42 56l-8 40 48-56H56z" fill="#ffe27a"/>',
flagga:'<path d="M18 8v84" stroke="#14205c" stroke-width="7" stroke-linecap="round"/><path d="M22 12h64v44H22z" fill="#fff"/><path d="M22 12h16v15H22zM54 12h16v15H54zM38 27h16v14H38zM70 27h16v14H70zM22 41h16v15H22zM54 41h16v15H54z" fill="#14205c"/>',
glas:'<circle cx="28" cy="54" r="21" fill="#14205c"/><circle cx="72" cy="54" r="21" fill="#14205c"/><path d="M44 50q6-7 12 0M8 46L2 36M92 46l6-10" stroke="#14205c" stroke-width="6" fill="none"/><path d="M14 52a14 14 0 0 1 26-6zM58 52a14 14 0 0 1 26-6z" fill="#6fe3ff"/>',
boll:'<path d="M50 0v16" stroke="#fff" stroke-width="3"/><circle cx="50" cy="52" r="36" fill="#6fe3ff"/><path d="M50 16a36 36 0 0 1 0 72q24-30 0-72z" fill="#2fa5d8"/><path d="M50 16q-36 36 0 72M50 16q36 36 0 72M50 16v72M16 40h68M14 54h72M18 70h64" fill="none" stroke="#fff" stroke-width="2.500"/>',
hatt:'<path d="M28 58q0-38 14-38 8 6 16 0 14 0 14 38z" fill="#a35a24"/><path d="M58 20q14 0 14 38H56q6-20 2-38z" fill="#7d3f16"/><path d="M27 48h46v11H27z" fill="#ffd21c"/><path d="M4 52q14 16 46 14t46-14q0 26-46 26T4 52z" fill="#c4753a"/>',
morot:'<path d="M50 34q-16-26-22-22t14 22zM50 34q0-32 8-30t2 30zM52 36q20-20 24-14T58 40z" fill="#1f9466"/><path d="M30 40q22-16 42 2-6 38-26 52-16-26-16-54z" fill="#ff8a3c"/><path d="M52 34q12 1 20 8-6 38-26 52 14-30 6-60z" fill="#e06a1c"/>'
};
const M={Snowbell:'klocka',Krampus:'lykta','Nog Ops':'mugg',Kane:'polka','Ginger Gunner':'hus','Merry Marauder':'hus',Cutiepie:'paj',Elfina:'paket',Reina:'flinga',Fawna:'gran','Yuletide Ranger':'gran','Yule Trooper':'paket','Red-nosed Ranger':'kula','Red-Nosed Raider':'kula',Dolph:'slade',Rudy:'slade',Tuff:'slade','Snow Miku':'flinga','Miss Bunny Penny':'morot',Pitstop:'flagga',Siren:'glas',Synapse:'skiva',Bachii:'glas',Grimey:'skiva','Party Diva':'boll',Rustler:'hatt',Wrangler:'hatt',Drizzy:'skiva','Young Stoney':'skiva','Dark Bomber':'blixt',Psion:'glas'};
const TM={Marvel:'skold','Dune: Part Three':'kompass','Kung Fu Panda':'nudlar','Family Guy':'tv','Smiling Friends':'tv','No Sweat':'blixt'};

const LC = { 'ALDRIG I SHOPEN': ['#fff', '#0a1550'],  ULTRARARE: ['#ffe100', '#0a1550'], SUPERRARE: ['#c4126b', '#fff'], RARE: ['#0b7f8c', '#fff'], VANLIG: ['#56637f', '#fff'], NY: ['#d2430c', '#fff'], EVENT: ['#117a43', '#fff'], 'OKÄND': ['#56637f', '#fff'] };
const cls = s => s.event ? 'EVENT' : s.ark && !s.stats ? 'ALDRIG I SHOPEN' : level(s.stats);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const own = (o, k) => Object.hasOwn(o, k) ? o[k] : undefined;
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && Array.isArray(v) === Array.isArray(d) && typeof v === 'object' ? v : d; } catch { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const dg = n => n.toLocaleString('sv-SE') + (n === 1 ? ' dag' : ' dagar'), SE = 'Europe/Stockholm';
const day = (d, o = { day: 'numeric', month: 'long', year: 'numeric' }) => new Date(d).toLocaleDateString('sv-SE', { timeZone: SE, ...o });
let data = { skins: [] }, events = [], f = 'alla', ark = null, arkWait = null, hits = 30, facts = [], factNo = 0, quiz = null, right = 0;
const extra = s => events.find(e => e.shop && e.name === s.name);
const find = k => data.skins.find(x => x.key === k) || only().find(x => x.key === k) || (ark?.map.has(k) ? full(ark.map.get(k)) : undefined);
const only = () => events.filter(e => !e.shop && Date.parse(e.until) > Date.now()).map(e => ({ key: 'event:' + e.name, name: e.name, theme: 'Event', event: true, where: e.where, fact: e.how, until: e.until, img: null, big: null, arrived: 'event' }));
const left = s => { if (!s.until) return 'Tid okänd'; const m = Math.floor((Date.parse(s.until) - Date.now()) / 6e4); if (m <= 0) return 'Har lämnat'; const d = Math.floor(m / 1440), t = Math.floor(m % 1440 / 60); return (d > 9 ? d + ' dagar' : d ? `${d} d ${t} h` : t ? `${t} h ${m % 60} min` : m + ' min') + ' kvar'; };
const where = s => s.where || extra(s)?.where || (s.pack ? 'Säljs i paket' : 'Säljs i shopen');
let fav = load('skinkollen-onskelista', []).filter(x => x && x.key && x.name), pics = load('skinkollen-bilder', {});
const isFav = s => fav.some(x => x.key === s.key);
const back = s => fav.some(x => x.key === s.key && x.arrived !== s.arrived);
const fresh = s => s.arrived === data.shopDate;
const tonight = s => !!s.until && Date.parse(s.until) <= Date.parse(data.shopDate) + 864e5 + 6e4;

const tale = s => `<svg class="art" viewBox="0 0 160 160" aria-hidden="true"><path d="M160 0H98L48 160h112z" fill="#fff" opacity=".16"/><path d="M160 48l-42 112h42z" fill="#0a1550" opacity=".18"/><g transform="translate(35 32) scale(.9)">${O[own(M, s.name) || own(TM, s.theme) || 'paket']}</g></svg>`;
const mypic = s => /^data:image\/jpeg;base64,[\w+/=]+$/.test(own(pics, s.key) || '') ? pics[s.key] : null;
const art = (s, big) => { const m = mypic(s), u = m || (big ? s.big : s.img);
  return u ? `<img class="art real" src="${esc(u)}" alt="${esc(s.name)}" width="400" height="400" decoding="async" ${big ? '' : 'loading="lazy"'} data-key="${esc(s.key)}" data-big="${big ? 1 : ''}">` : tale(s, big); };
// Trasig bild: prova den andra bilden från API:t, visa sedan sagomotivet.
document.addEventListener('error', e => { const i = e.target; if (!i.matches?.('img.real')) return;
  const s = find(i.dataset.key); if (!s) return;
  const alt = [s.img, s.big].find(u => u && u !== i.getAttribute('src'));
  if (alt && !i.dataset.retry) { i.dataset.retry = 1; i.src = alt; } else i.outerHTML = tale(s, !!i.dataset.big); }, true);

const col = s => LC[cls(s)];
const tag = s => cls(s) === 'OKÄND' ? '' : `<span class="lv" style="background:${col(s)[0]};color:${col(s)[1]}">${cls(s)}</span>`;
const prev = s => s.stats ? s.stats.visits - (s.stats.arrived ? 1 : 0) : 0;
const times = n => n.toLocaleString('sv-SE') + (n === 1 ? ' gång' : ' gånger');
const before = s => s.event ? 'Fås i event, inte i shopen' : s.ark ? (s.stats ? `JA, ${times(s.stats.visits)}` : 'NEJ, aldrig!') : !s.stats ? 'Historiken är inte hämtad än' : prev(s) ? `JA, ${times(prev(s))} förut` : 'NEJ, första gången!';
const pts = s => s.stats?.score || null;
const short = d => day(d, { day: 'numeric', month: 'short', year: 'numeric' });
const time = s => s.ark ? '<span class="t">Inte i shopen nu</span>' : `<span class="t${tonight(s) ? ' last' : ''}" data-t="${esc(s.key)}">${left(s)}</span>`;
const meter = s => pts(s) ? `<div class="m">Rare-poäng: <b>${pts(s)} av 100</b><i><i style="width:${pts(s)}%"></i></i></div>` : '';
const cb = s => { const c = s.ark ? null : comeback(s); return c ? `${c.icon} ${c.name}` : ''; };
const place = s => { if (s.ark || s.event) return ''; const n = best().indexOf(s), b = n >= 0 && n < 3 ? `Nr ${n + 1} idag` : s.stats && !prev(s) ? 'Första gången' : cb(s); return b ? `<span class="pl">${b}</span>` : ''; };
const ev = s => extra(s)?.when ? `<span>Fanns i event: <b>${esc(extra(s).when)}</b></span>` : '';
const ago = s => Math.max(0, Math.floor((Date.now() - Date.parse(s.stats.last)) / 864e5));
const proof = s => { const x = s.stats; if (!x) return s.ark ? `<span class="pf"><span>${s.from ? `Kom via: <b>${esc(s.from)}</b>` : 'Vi vet inte säkert hur det delades ut'}</span>${ev(s)}</span>` : ''; if (s.ark) return `<span class="pf"><span>Första gången: <b>${short(x.first)}</b></span><span>Senast i shopen: <b>${short(x.last)}</b></span><span>Det är <b>${dg(ago(s))}</b> sedan</span><span>Totalt i shopen: <b>${dg(x.days)}</b></span>${ev(s)}</span>`; return prev(s) ? `<span class="pf"><span>Första gången: <b>${short(x.first)}</b></span><span>Förra gången i shopen: <b>${short(x.last)}</b></span><span>Totalt i shopen: <b>${dg(x.days)}</b></span>${ev(s)}</span>` : `<span class="pf"><span>Totalt i shopen: <b>${dg(x.days)}</b></span>${ev(s)}</span>`; };
const card = s => `<div class="c"><button data-o="${esc(s.key)}"><span class="pic" style="background:${col(s)[0]}">${art(s)}${place(s)}${time(s)}</span><span class="tx"><strong>${esc(s.name)}</strong>${tag(s)}${s.event ? `<b>${where(s)}</b>` : ''}<small>${s.event ? '' : s.ark ? 'Varit i shopen?' : 'Varit i shopen förut?'}</small><b class="${prev(s) ? 'yes' : 'no'}">${before(s)}</b>${proof(s)}${freeNow().some(x => x.key === s.key) ? '<b class="here">Går att få gratis!</b>' : ''}${back(s) ? '<b class="here">❤️ Ditt skin är här!</b>' : ''}</span></button>${heart(s)}</div>`;
const heart = s => `<button class="fav" data-n="${esc(s.key)}" aria-pressed="${isFav(s)}" aria-label="Mina skins: ${esc(s.name)}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 35C6 25 3 19 4 13c1-7 11-9 16-1 5-8 15-6 16 1 1 6-2 12-16 22z"/></svg></button>`;
const FL = { alla: ['Alla', () => true], rar: ['Raraste', s => ['ULTRARARE', 'SUPERRARE'].includes(cls(s))], ny: ['Nya', s => !!s.stats?.isNew], back: ['Tillbaka idag', s => fresh(s) && s.stats?.away != null], natt: ['Sista dagen', tonight], event: ['Event', s => s.event || !!extra(s)], mina: ['Mina skins', isFav] };
// Raraste = högst Rare-poäng. Lika? Då vinner det som varit i shopen färst dagar.
const best = () => data.skins.filter(s => s.stats?.score).sort((a, b) => b.stats.score - a.stats.score || a.stats.days - b.stats.days || a.name.localeCompare(b.name, 'sv'));
const rank = s => s.stats?.score ?? (s.stats?.isNew ? 0 : -1);
const sorted = () => { const b = best(); return [...b, ...data.skins.filter(s => !b.includes(s)).sort((x, y) => rank(y) - rank(x) || x.name.localeCompare(y.name, 'sv'))]; };

function list() {
  $('chips').innerHTML = Object.entries(FL).map(([k, [l]]) => `<button data-f="${k}" aria-pressed="${f === k}">${l}</button>`).join('');
  const L = [...sorted(), ...only()].filter(FL[f][1]);
  $('count').textContent = L.length ? L.length + (L.length === 1 ? ' skin' : ' skins') : f === 'mina' ? 'Inget av dina skins är här idag. Tryck på hjärtat på ett skin du gillar.' : 'Inga skins här just nu.';
  const gone = f === 'mina' ? fav.filter(x => !data.skins.some(s => s.key === x.key) && !x.key.startsWith('event:')) : [];
  $('list').innerHTML = L.map(card).join('') + gone.map(x => `<div class="c"><button data-forget="${esc(x.key)}" style="padding:16px;gap:6px"><h3>${esc(x.name)}</h3><span class="m">Inte i shopen just nu. Vi säger till på sidan när det är tillbaka. Tryck här för att ta bort.</span></button></div>`).join('');
}
function draw() {
  $('date').textContent = data.shopDate ? day(data.shopDate, { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, c => c.toUpperCase()) : '';
  $('attr').href = data.attribution || 'https://itemshop.gg/fortnite';
  const top = best(), b = top[0] || sorted()[0], x = b?.stats;
  $('hero').hidden = !b; if (b) $('hero').innerHTML = `<div><span class="lbl">${top.length ? '🏆 Dagens raraste' : 'I shopen idag'}</span><h1>${esc(b.name)}</h1></div><div class="hx">${tag(b)}${top.length ? `<span class="num">${x.days}<small>${x.days === 1 ? 'dag' : 'dagar'} i shopen sedan ${x.first.slice(0, 4)}</small></span><b>Förra gången: ${short(x.last)}</b>${x.recentDays ? '' : '<b>Syntes inte alls på tre år före det här!</b>'}` : ''}${time(b)}<button data-o="${esc(b.key)}">${top.length ? 'Visa mer' : 'Visa mer'}</button></div><div class="hp">${art(b, true)}</div>`;
  $('topp').hidden = top.length < 3; $('t3').innerHTML = top.slice(0, 3).map((s, i) => `<li><button data-o="${esc(s.key)}"><i>${i + 1}</i>${art(s)}<span><strong>${esc(s.name)}</strong><b>${dg(s.stats.days)} i shopen sedan ${s.stats.first.slice(0, 4)}</b><small>Förra gången: ${short(s.stats.last)}</small></span></button></li>`).join('');
  records(); makeFacts(); newQuiz();
  const n = k => data.skins.filter(FL[k][1]).length;
  $('st').innerHTML = [['alla', n('alla'), 'skins i shopen'], ['natt', n('natt'), 'har sista dagen'], ['', freeNow().length, 'gratis skins']].map(([k, v, t]) => `<button ${k ? `data-f="${k}"` : 'data-go="gratis"'}><span class="big">${v}</span>${t}</button>`).join('');
  mine(); list();
}
// Gratis skins. gratis.json fylls i för hand och kontrolleras mot flera källor.
let free = { skins: [] };
const freeNow = () => free.skins.filter(x => x.need !== 'plus' && (!x.until || Date.parse(x.until) + 864e5 > Date.now()));
function drawFree() {
  const L = free.skins.filter(x => !x.until || Date.parse(x.until) + 864e5 > Date.now());
  $('gratis').hidden = !L.length; if (!L.length) return;
  $('gl').innerHTML = L.map(x => `<li><button data-o="${esc(x.key)}">${x.img ? `<img class="art" src="${esc(x.img)}" alt="" width="128" height="128" loading="lazy">` : tale(x)}<span><strong>${esc(x.name)}</strong><b>${esc(x.how)}</b><small>${x.until ? `Till ${day(x.until, { day: 'numeric', month: 'long', year: 'numeric' })}` : 'Inget slutdatum känt'}</small>${x.need === 'konto' ? '<em>Gör det med en vuxen</em>' : x.need === 'plus' ? '<em>Inte helt gratis</em>' : ''}</span></button></li>`).join('');
  $('gd').textContent = `Listan kontrollerades ${day(free.checked)}. Erbjudanden kan ändras.`;
}
let ever = [], evAll = false;
function drawEver() {
  $('ever').hidden = !ever.length; $('em').hidden = evAll || ever.length <= 3;
  $('el').innerHTML = ever.slice(0, evAll ? 10 : 3).map((s, i) => `<li><button data-o="${esc(s.key)}"><i>${i + 1}</i>${s.img ? `<img class="art" src="${esc(s.img)}" alt="" width="128" height="128" loading="lazy">` : tale(s)}<span><strong>${esc(s.name)}</strong><b>Bara ${dg(s.days)} i shopen</b><small>Senast ${short(s.last)}, ${dg(Math.floor((Date.now() - Date.parse(s.last)) / 864e5))} sedan</small></span></button></li>`).join('');
}
const over = d => { const n = Math.floor(d / 365.25), w = ['', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio']; return n ? `över ${w[n] || n} år` : 'ett helt år'; };
function records() {
  const S = data.skins.filter(s => s.stats), G = S.filter(s => s.stats.away != null), by = (L, g) => [...L].sort((a, b) => g(b) - g(a))[0];
  const come = topComeback(data.skins, data.shopDate, best()[0]?.key);
  $('come').hidden = !come; if (come) $('ci').innerHTML = `<button data-o="${esc(come.key)}">${art(come)}<span><em>${cb(come)}</em><strong>${esc(come.name)}</strong><b>Tillbaka efter ${dg(come.stats.away)}!</b><small>Oj! Det var inte i shopen på ${over(come.stats.away)}.</small><small>${fresh(come) ? 'Kom tillbaka idag' : `Kom tillbaka ${day(come.arrived, { day: 'numeric', month: 'long' })}`}</small></span></button>`;
  const away = by(G, s => s.stats.away), most = by(G, s => s.stats.visits), news = S.filter(s => !prev(s));
  const R = [away && ['Längst borta före besöket', away, dg(away.stats.away)], most && ['Oftast i shopen', most, times(most.stats.visits)], news[0] && ['Nyast', by(news, s => Date.parse(s.stats.first)), 'aldrig i shopen förut']].filter(Boolean);
  $('rek').hidden = !R.length; $('rl').innerHTML = R.map(([l, s, v]) => `<button data-o="${esc(s.key)}"><small>${l}</small><strong>${esc(s.name)}</strong><b>${v}</b></button>`).join('');
}
const years = d => (d / 365.25).toLocaleString('sv-SE', { maximumFractionDigits: 1 });
function makeFacts() {
  facts = data.skins.filter(s => s.stats && !prev(s) && fresh(s)).map(s => [`${esc(s.name)} är i shopen för första gången någonsin!`, s.key]).concat(data.skins.filter(s => s.stats && prev(s)).flatMap(s => { const x = s.stats, n = esc(s.name); return [
    x.away >= 365 && `${n} var borta i ${years(x.away)} år innan det kom tillbaka.`, x.days <= 20 && `${n} har bara varit i shopen ${dg(x.days)} sedan ${x.first.slice(0, 4)}.`,
    x.visits >= 25 && cls(s) === 'VANLIG' && `${n} har varit i shopen ${times(x.visits)}. Inte så rare!`, x.longest >= 1000 && `${n} har en gång varit borta i ${dg(x.longest)} i rad.`, x.visits >= 10 && `${n} har kommit tillbaka till shopen ${times(x.visits - 1)}.`].filter(Boolean).map(t => [t, s.key]); }));
  factNo = data.shopDate ? Math.floor(Date.parse(data.shopDate) / 864e5) : 0; drawFact();
}
function drawFact() { $('tip').hidden = !facts.length; if (facts.length) { const [t, k] = facts[factNo * 7 % facts.length]; $('tx').innerHTML = t; $('tk').dataset.o = k; } }
const pickOne = L => L.splice(Math.random() * L.length | 0, 1)[0];
function newQuiz() {
  const mode = ['score', 'away', 'visits'][Math.random() * 3 | 0], pool = data.skins.filter(s => s.stats && prev(s) && s.stats[mode] != null), L = [];
  while (pool.length && L.length < 3) { const s = pickOne(pool); if (!L.some(o => o.stats[mode] === s.stats[mode])) L.push(s); }
  $('quiz').hidden = L.length < 3; if (L.length < 3) return;
  quiz = { mode, L, win: [...L].sort((a, b) => b.stats[mode] - a.stats[mode])[0], done: false };
  $('qq').textContent = mode === 'score' ? 'Vilket är rarest?' : mode === 'away' ? 'Vilket var borta längst innan det kom tillbaka?' : 'Vilket har varit i shopen flest gånger?';
  $('qa').innerHTML = L.map((s, i) => `<button data-q="${i}">${art(s)}<strong>${esc(s.name)}</strong><small></small></button>`).join(''); $('qr').textContent = '';
}
function answer(i) {
  if (!quiz || quiz.done) return; quiz.done = true; const ok = quiz.L[i] === quiz.win; right = ok ? right + 1 : 0;
  const v = s => quiz.mode === 'score' ? `${s.stats.score} poäng, ${cls(s)}` : quiz.mode === 'away' ? dg(s.stats.away) : times(s.stats.visits);
  [...$('qa').children].forEach((b, k) => { b.querySelector('small').textContent = v(quiz.L[k]); if (quiz.L[k] === quiz.win) b.className = 'ok'; else if (k === i) b.className = 'nej'; });
  $('qr').textContent = `${ok ? 'Rätt!' : 'Nästan!'} ${quiz.win.name}: ${v(quiz.win)}. Rätt i rad: ${right}`;
}
function mine() {
  const L = data.skins.filter(back), H = data.skins.filter(isFav);
  $('mine').innerHTML = L.length ? `<div class="yay"><h2>❤️ DITT SKIN ÄR HÄR!</h2>${L.map(s => `<p><b>${esc(s.name)}</b> är tillbaka i shopen${s.stats?.away ? ` efter ${dg(s.stats.away)}` : ''}.</p>`).join('')}<button data-ok>Kul!</button></div>` : H.length ? `<p class="note"><b>❤️ ${H.length} av dina skins är i shopen idag:</b> ${H.map(s => esc(s.name)).join(', ')}</p>` : '';
}
const fact = s => [s.fact, extra(s)?.how, !s.fact && free.skins.find(x => x.key === s.key && (!x.until || Date.parse(x.until) + 864e5 > Date.now()))?.how].filter(Boolean).join(' ');
const kinds = s => { const x = s.stats; if (!x) return []; if (!prev(s)) return ['Ny']; return [Date.now() - Date.parse(x.first) > 5 * 365.25 * 864e5 && 'Gammalt', x.perYear !== null && x.perYear <= 6 && 'Kommer sällan', cb(s)].filter(Boolean); };
// Väntan mellan besöken, senaste först. Loggens slutdatum är sista hela dagen.
const waits = x => (x.log || []).slice(1).map((v, i) => Math.round((Date.parse(v[0]) - Date.parse(x.log[i][1])) / 864e5) - 1).filter(n => n > 0).reverse().slice(0, 6).map((n, i) => i === 0 && x.away ? x.away : n);
function show(key) { if (!ark) loadArk().then(() => { if (ark && $('dlg').open && $('dlg').dataset.k === key) show(key); }); $('dlg').dataset.k = key;
  const s = find(key), x = s?.stats; if (!s) { if (!ark) loadArk().then(() => { if (ark && find(key)) show(key); }); return; }
  const dl = R => `<dl>${R.filter(r => r[1]).map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  const bevis = x ? `<h3>Historik i shopen</h3><div class="ans ${prev(s) ? 'yes' : 'no'}"><small>${s.ark ? 'Har det varit i shopen?' : 'Har det varit i shopen förut?'}</small><strong>${prev(s) ? 'JA' : 'NEJ'}</strong>${prev(s) ? times(prev(s)) + (s.ark ? ' sedan 2017' : ' före det här besöket') : 'Det här är första gången!'}</div>${dl([['Första gången', short(x.first)], [s.ark ? 'Senast i shopen' : 'Förra gången i shopen', x.last && short(x.last)], ['Sedan dess', s.ark && dg(ago(s))], ['Tid mellan gångerna', x.away != null && dg(x.away)], ['Totalt i shopen', dg(x.days)], ['Kommit tillbaka', x.visits > 1 && times(x.visits - 1)], ['Fanns i event', extra(s)?.when]])}`
    + (x.longest >= 365 && x.longest > (s.ark ? ago(s) : x.away || 0) ? `<p><b>🤯 Visste du?</b> Skinnet var en gång borta i ${dg(x.longest)} innan det kom tillbaka.</p>` : '')
    + (pts(s) ? `<details><summary>Varför ${pts(s)} poäng?</summary><p>Vi tittar på fyra saker${s.ark ? '' : ', räknat före det här besöket'}:</p><ul><li>Dagar i shopen per år: <b>${x.perYear.toLocaleString('sv-SE')}</b></li><li>Dagar i shopen de senaste tre åren: <b>${x.recentDays}</b></li><li>Dagar sedan förra gången: <b>${(s.ark ? ago(s) : x.away).toLocaleString('sv-SE')}</b></li><li>Återkomster de senaste tre åren: <b>${x.recentBack}</b></li></ul><p>Få dagar, få återkomster och lång tid borta ger fler poäng.${Date.parse(s.ark ? new Date() : s.arrived) - Date.parse(x.first) < 365 * 864e5 ? ' Skinnet är yngre än ett år, så det kan inte bli mer än RARE än.' : ''}</p></details>` : '')
    + (x.log?.length ? `<details><summary>Visa hela historiken</summary><ol class="log" reversed>${[...x.log].reverse().map(([a, b]) => `<li>${short(a)} ${b ? 'till ' + short(b) : 'och är kvar nu'}</li>`).join('')}</ol><p>Listan går så långt tillbaka som itemshop.gg har sparat.</p></details>` : '')
    + `<details><summary>Kommer det tillbaka?</summary><p>Det vet ingen. Epic berättar inte det i förväg.</p>${waits(x).length ? `<p>Ungefär så här länge har det varit borta förut, senaste först:</p><ul>${waits(x).map(n => `<li>${dg(n)}</li>`).join('')}</ul>` : ''}</details>`
    : s.event ? '' : s.ark ? '<h3>Historik i shopen</h3><div class="ans no"><small>Har det varit i shopen?</small><strong>NEJ</strong>Inte enligt itemshop.gg, som har shopen sparad sedan 2017.</div>' : '<p>Historiken är inte hämtad än, så vi kan inte visa när det var i shopen.</p>';
  $('dlg').innerHTML = `<div class="dp" style="background:${col(s)[0]}">${art(s, true)}</div><div><h2 id="dn">${esc(s.name)}</h2>${tag(s)} ${kinds(s).map(k => `<span class="kd">${k}</span>`).join(' ')}${fact(s) ? `<p>${esc(fact(s))}</p>` : ''}${meter(s)}${bevis}${s.ark ? '' : `<div class="left">Hur länge är det kvar?<strong data-t="${esc(s.key)}">${left(s)}</strong>${s.until ? 'Försvinner ' + day(Date.parse(s.until) + 999, { day: 'numeric', month: 'long' }) + ' kl. ' + new Date(Date.parse(s.until) + 999).toLocaleTimeString('sv-SE', { timeZone: SE, hour: '2-digit', minute: '2-digit' }) : ''}</div>`}${dl([['Hur får man det?', s.ark ? (extra(s)?.where || s.from || (s.stats ? 'Har sålts i shopen' : 'Vet inte säkert. Kan vara ett paket eller en pass-belöning')) : where(s)], ['Tema', s.ark && s.theme], ['Pris', s.price != null ? s.price.toLocaleString('sv-SE') + ' V-Bucks' : s.pack && 'Finns i ' + s.pack], ['Spelets färgklass', s.rarity]])}${styles(s).length > 1 ? `<h3>Stilar</h3><p>${styles(s).map(esc).join(', ')}</p>` : ''}${kin(s).length ? `<h3>Fler varianter</h3><div class="kin">${kin(s).map(o => `<button data-o="${esc(o.key)}">${o.img ? `<img src="${esc(o.img)}" alt="" width="80" height="80" loading="lazy">` : ''}${esc(o.name)}</button>`).join('')}</div>` : ''}<div class="act"><button data-x>Stäng</button></div><div class="own"><label>${mypic(s) ? 'Byt min bild' : 'Använd en egen bild'}<input type="file" id="pic" accept="image/*"></label>${mypic(s) ? '<button data-del>Ta bort min bild</button>' : ''}<p id="pm" role="status">Din bild sparas bara i den här mobilen.</p></div></div>`;
  const save = v => { const o = pics[key]; if (v) pics[key] = v; else delete pics[key];
    if (!store('skinkollen-bilder', pics)) { if (o) pics[key] = o; else delete pics[key]; $('pm').textContent = 'Det gick inte att spara. Ta bort en annan egen bild först.'; return; } draw(); show(key); };
  $('pic').onchange = e => { const u = e.target.files[0]; if (!u) return; const i = new Image(), h = URL.createObjectURL(u);
    i.onload = () => { const k = Math.min(1, 480 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.max(1, i.width * k); c.height = Math.max(1, i.height * k);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(h); save(c.toDataURL('image/jpeg', .8)); };
    i.onerror = () => { URL.revokeObjectURL(h); $('pm').textContent = 'Bilden gick inte att öppna. Prova en skärmbild.'; }; i.src = h; };
  const del = $('dlg').querySelector('[data-del]'); if (del) del.onclick = () => save();
  if (!$('dlg').open) $('dlg').showModal(); $('dlg').scrollTop = 0;
}
$('dlg').onclick = e => { const o = e.target.closest('[data-o]'); if (o) { show(o.dataset.o); return; } if (e.target === $('dlg') || e.target.closest('[data-x]')) $('dlg').close(); };
document.body.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.closest('dialog')) return; const d = b.dataset;
  if (d.o) show(d.o);
  else if (d.sv) { const li = b.closest('li'); li.querySelector('p').hidden = false; li.querySelectorAll('button').forEach(x => { x.disabled = true; }); b.className = d.sv === li.dataset.r ? 'ok' : 'nej'; li.querySelector('strong').textContent = d.sv === li.dataset.r ? 'Rätt!' : 'Inte riktigt.'; }
  else if (d.go) $(d.go).scrollIntoView();
  else if (d.s) { $('q').value = d.s; hits = 30; search(); if (b.closest('#ever')) $('sok').scrollIntoView(); }
  else if ('em' in d) { evAll = true; drawEver(); }
  else if ('more' in d) { hits += 30; search(); }
  else if (d.q) answer(+d.q);
  else if ('nq' in d) newQuiz();
  else if ('nf' in d) { factNo++; drawFact(); }
  else if (d.f) { f = d.f; list(); if (b.closest('#st')) $('alla').scrollIntoView(); else $('chips').querySelector(`[data-f=${f}]`).focus(); }
  else if (d.n) { const s = find(d.n); fav = isFav(s) ? fav.filter(x => x.key !== d.n) : [...fav, { key: s.key, name: s.name, arrived: s.arrived }]; store('skinkollen-onskelista', fav);
    document.querySelectorAll('.fav').forEach(x => x.setAttribute('aria-pressed', fav.some(y => y.key === x.dataset.n))); if (f === 'mina') list(); mine(); }
  else if (d.forget) { fav = fav.filter(x => x.key !== d.forget); store('skinkollen-onskelista', fav); list(); }
  else if ('inst' in d) install();
  else if ('ok' in d) { for (const x of fav) { const s = data.skins.find(y => y.key === x.key); if (s) x.arrived = s.arrived; } store('skinkollen-onskelista', fav); draw(); }
});

// Knappen på hemskärmen. iPhone låter inte en sida lägga dit sig själv, så där visas stegen.
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const app = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let ask = null;
if (ios && !app) $('inst').hidden = false;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; $('inst').hidden = app; });
addEventListener('appinstalled', () => { $('inst').hidden = true; });
async function install() {
  if (ask) { const a = ask; ask = null; a.prompt(); await a.userChoice; $('inst').hidden = true; return; }
  delete $('dlg').dataset.k;
  $('dlg').innerHTML = `<div><h2 id="dn">Så gör du</h2><ol class="steg"><li>Tryck på <b>Dela</b>, fyrkanten med en pil uppåt. Syns den inte? Tryck först på de tre prickarna.</li><li>Välj <b>Lägg till på hemskärmen</b>. Du kan behöva scrolla ner.</li><li>Tryck på <b>Lägg till</b>.</li></ol><p>Öppna sedan Skinkollen från hemskärmen. Spara dina skins där, för listan följer inte med från webbläsaren.</p><div class="act"><button data-x>Okej</button></div></div>`;
  $('dlg').showModal();
}

// data.json görs av GitHub Actions. Är den gammal hämtar sidan dagens shop direkt, utan nyckel.
const old = () => !data.shopDate || data.shopDate < new Date().toISOString().slice(0, 10);
// Sökning bland alla skins. arkiv.json hämtas först när någon söker.
const T0 = Date.UTC(2017, 9, 1), iso = n => new Date(T0 + n * 864e5).toISOString();
const norm = v => String(v || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '');
const loadArk = () => arkWait ??= Promise.all([fetch('arkiv.json').then(r => { if (!r.ok) throw 0; return r.json(); }), ...['familj.json', 'ursprung.json'].map(u => fetch(u).then(r => r.ok ? r.json() : {}).catch(() => ({})))]).then(([a, fam, urs]) => {
  const L = a.skins.filter(x => x.name && Array.isArray(x.log) && (x.log.length || (x.ch && x.name !== 'Recruit' && !x.name.startsWith('Set_0')))); for (const x of L) { x.key = 'fn:item:' + x.id; x.n = norm(x.name); x.s = norm(x.set); x.fam = Object.keys(fam).filter(k => fam[k].includes(x.name)); x.f = x.fam.map(norm).join(' '); x.from = own(urs, x.id); x.o = norm(x.from); }
  ark = { L, map: new Map(L.map(x => [x.key, x])) }; }).catch(() => { arkWait = null; });
function full(x) {
  const live = data.skins.find(s => s.key === x.key) || only().find(s => s.name === x.name); if (live) return live;
  if (!x.rec) { const st = []; for (let i = 0; i < x.log.length; i += 2) st.push({ start: iso(x.log[i]), end: x.log[i + 1] < 0 ? iso(Math.floor((Date.now() - T0) / 864e5)) : iso(x.log[i] + x.log[i + 1]) });
    const c = calcStats(st); if (c) { c.arrived = null; c.last ??= c.first; }
    x.rec = { key: x.key, name: x.name, theme: x.set, rarity: x.rarity, img: x.img, big: x.big, stats: c, ark: true, from: x.from, arrived: c?.last || 'aldrig' }; }
  return x.rec;
}
function lookup(v) {
  const w = norm(v); if (w.length < 2) return [];
  const p = x => x.n === w ? 0 : x.f.split(' ').includes(w) ? 1 : x.n.startsWith(w) ? 2 : x.n.includes(w) ? 3 : w.length > 2 && x.s.includes(w) ? 4 : w.length > 5 && x.o?.startsWith(w) ? 5 : 9;
  return ark.L.map(x => [p(x), x]).filter(r => r[0] < 9).sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name, 'sv')).map(r => r[1]);
}
const dist = (a, b) => { let r = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] !== b[j - 1])); r = n; } return r[b.length]; };
function guess(v) { const w = norm(v); if (w.length < 4) return null; let best = [3, null]; for (const x of ark.L) for (const t of [x.n, ...x.name.split(/\s+/).map(norm)]) if (t.length > 3 && Math.abs(t.length - w.length) < 3) { const d = dist(w, t); if (d < best[0]) best = [d, t === x.n ? x.name : x.name.split(/\s+/).find(y => norm(y) === t)]; } return best[1]; }
async function search() {
  const v = $('q').value.trim(); $('res').innerHTML = ''; if (!v) { $('qs').textContent = ''; return; }
  if (!ark) { $('qs').textContent = 'Letar …'; await loadArk(); if (v !== $('q').value.trim()) return; }
  if (!ark) { $('qs').textContent = 'Det gick inte att hämta alla skins. Försök igen.'; return; }
  const L = lookup(v);
  if (norm(v).length < 2) { $('qs').textContent = 'Skriv minst två bokstäver.'; return; }
  if (!L.length) { const g = guess(v); $('qs').innerHTML = `Hittade inget som heter så.${g ? ` Menade du <button class="lnk" data-s="${esc(g)}">${esc(g)}</button>?` : ''}`; return; }
  const R = L.slice(0, 300).map(full), top = R.filter(pts).sort((a, b) => pts(b) - pts(a) || a.stats.days - b.stats.days)[0];
  $('qs').textContent = `${L.length} ${L.length === 1 ? 'skin' : 'skins'}.${R.length > 2 && top ? ` Mest ovanligt i shopen: ${top.name}, ${dg(top.stats.days)} totalt.` : ''}`;
  $('res').innerHTML = R.slice(0, hits).map(card).join('') + (R.length > hits ? '<button class="big2 more" data-more>Visa fler</button>' : '');
}
const kin = s => { if (!ark) return []; const x = ark.map.get(s.key) || ark.L.find(o => o.name === s.name); if (!x) return [];
  return ark.L.filter(o => o !== x && o.name !== x.name && (x.fam.some(k => o.fam.includes(k)) || (x.n.length > 4 && o.n.includes(x.n)) || (o.n.length > 4 && x.n.includes(o.n)))).slice(0, 24); };
const styles = s => (ark?.map.get(s.key)?.styles || []).filter(n => !/^(default(default)?|on|off|none|\d+)$/i.test(n));
let qt; $('q').onfocus = loadArk; $('q').oninput = () => { hits = 30; clearTimeout(qt); qt = setTimeout(search, 180); };
let busy = false;
setInterval(() => document.querySelectorAll('[data-t]').forEach(x => { const s = find(x.dataset.t); if (s) x.textContent = left(s); }), 30000);
async function start() {
  if (busy) return; busy = true;
  try { const r = await fetch('event.json', { cache: 'no-cache' }); if (r.ok) { const e = await r.json(); if (Array.isArray(e)) events = e; } } catch { }
  try { const r = await fetch('data.json', { cache: 'no-cache' }); if (r.ok) { const d = await r.json(); if (Array.isArray(d.skins) && (d.shopDate || '') >= (data.shopDate || '')) data = d; } } catch { }
  try { const r = await fetch('gratis.json', { cache: 'no-cache' }); if (r.ok) { const e = await r.json(); if (Array.isArray(e.skins)) free = e; } } catch { }
  drawFree();
  try { const r = await fetch('sallsynta.json', { cache: 'no-cache' }); if (r.ok) { const e = await r.json(); if (Array.isArray(e)) ever = e; } } catch { }
  drawEver();
  if (old()) try { const r = await fetch(API + '/shop/fortnite'); if (r.ok) { const s = readShop(await r.json()); if (s.skins.length && s.shopDate >= (data.shopDate || '')) data = merge(s, data); } } catch { }
  for (const s of data.skins) s.stats = refresh(s.stats);
  $('note').hidden = !old(); $('note').textContent = data.shopDate ? 'Dagens shop har inte kommit in än. Du ser den senaste vi har.' : 'Det gick inte att hämta shopen. Prova igen om en stund.';
  draw(); busy = false;
}
start();
document.addEventListener('visibilitychange', () => { if (!document.hidden && old()) start(); });
