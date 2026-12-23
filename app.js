import { API, readShop, merge, level } from './shop.js';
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

const LC = { ULTRARARE: ['#ffe100', '#0a1550'], SUPERRARE: ['#c4126b', '#fff'], RARE: ['#0b7f8c', '#fff'], VANLIG: ['#56637f', '#fff'], NY: ['#d2430c', '#fff'], EVENT: ['#117a43', '#fff'], 'OKÄND': ['#56637f', '#fff'] };
const cls = s => s.event ? 'EVENT' : level(s.stats);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const own = (o, k) => Object.hasOwn(o, k) ? o[k] : undefined;
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && Array.isArray(v) === Array.isArray(d) && typeof v === 'object' ? v : d; } catch { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const dg = n => n.toLocaleString('sv-SE') + (n === 1 ? ' dag' : ' dagar'), SE = 'Europe/Stockholm';
const day = (d, o = { day: 'numeric', month: 'long', year: 'numeric' }) => new Date(d).toLocaleDateString('sv-SE', { timeZone: SE, ...o });
let data = { skins: [] }, events = [], f = 'alla';
const extra = s => events.find(e => e.shop && e.name === s.name);
const find = k => data.skins.find(x => x.key === k) || only().find(x => x.key === k);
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
const before = s => s.event ? 'Fås i event, inte i shopen' : !s.stats ? 'Stats kommer snart' : s.stats.visits === 1 ? 'Första gången i shopen' : `Funnits förut, ${s.stats.visits} besök`;
const time = s => `<span class="t${tonight(s) ? ' last' : ''}" data-t="${esc(s.key)}">${left(s)}</span>`;
const meter = s => s.stats?.score ? `<div class="m">Ovanlighet <b>${s.stats.score} av 100</b><i><i style="width:${s.stats.score}%"></i></i></div>` : '';
const card = s => `<div class="c"><button data-o="${esc(s.key)}"><span class="pic" style="background:${col(s)[0]}">${art(s)}${time(s)}</span><span class="tx"><strong>${esc(s.name)}</strong>${tag(s)}<b>${where(s)}</b><small>${before(s)}</small>${back(s) ? '<b class="here">❤️ Ditt skin är här!</b>' : ''}</span></button>${heart(s)}</div>`;
const heart = s => `<button class="fav" data-n="${esc(s.key)}" aria-pressed="${isFav(s)}" aria-label="Önskelista: ${esc(s.name)}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 35C6 25 3 19 4 13c1-7 11-9 16-1 5-8 15-6 16 1 1 6-2 12-16 22z"/></svg></button>`;
const FL = { alla: ['Alla', () => true], rar: ['Raraste', s => ['ULTRARARE', 'SUPERRARE'].includes(cls(s))], ny: ['Nya', s => !!s.stats?.isNew], back: ['Tillbaka idag', s => fresh(s) && s.stats?.away != null], natt: ['Sista dagen', tonight], event: ['Event', s => s.event || !!extra(s)], mina: ['Önskelista', isFav] };
const rank = s => s.stats?.score ?? (s.stats?.isNew ? 0 : -1);
const sorted = () => [...data.skins].sort((a, b) => rank(b) - rank(a) || a.name.localeCompare(b.name, 'sv'));

function list() {
  $('chips').innerHTML = Object.entries(FL).map(([k, [l]]) => `<button data-f="${k}" aria-pressed="${f === k}">${l}</button>`).join('');
  const L = [...sorted(), ...only()].filter(FL[f][1]);
  $('count').textContent = L.length ? L.length + (L.length === 1 ? ' skin' : ' skins') : f === 'mina' ? 'Inget från din önskelista är här idag. Tryck på hjärtat på ett skin du gillar.' : 'Inga skins här just nu.';
  const gone = f === 'mina' ? fav.filter(x => !find(x.key)) : [];
  $('list').innerHTML = L.map(card).join('') + gone.map(x => `<div class="c"><button data-forget="${esc(x.key)}" style="padding:16px;gap:6px"><h3>${esc(x.name)}</h3><span class="m">Inte i shopen just nu. Vi säger till på sidan när det är tillbaka. Tryck här för att ta bort.</span></button></div>`).join('');
}
function draw() {
  $('date').textContent = data.shopDate ? day(data.shopDate, { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, c => c.toUpperCase()) : '';
  $('attr').href = data.attribution || 'https://itemshop.gg/fortnite';
  const b = sorted().find(s => s.stats?.score) || sorted()[0];
  $('hero').hidden = !b; if (b) $('hero').innerHTML = `<div><span class="lbl">${b.stats?.score ? 'Dagens raraste' : 'I shopen idag'}</span><h1>${esc(b.name)}</h1></div><div class="hx">${tag(b)}<b>${b.stats?.score ? `${dg(b.stats.days)} i shopen sedan ${b.stats.first.slice(0, 4)}` : where(b)}</b>${time(b)}<button data-o="${esc(b.key)}">Se stats</button></div><div class="hp">${art(b, true)}</div>`;
  const n = k => data.skins.filter(FL[k][1]).length;
  $('st').innerHTML = [['alla', n('alla'), 'skins i shopen'], ['natt', n('natt'), 'har sista dagen'], ['event', only().length, 'gratis i event']].map(([k, v, t]) => `<button data-f="${k}"><span class="big">${v}</span>${t}</button>`).join('');
  const gap = data.skins.filter(s => s.stats?.away > 0), today = gap.filter(fresh), c = (today.length ? today : gap).sort((a, b) => b.stats.away - a.stats.away)[0];
  $('tip').hidden = !c; if (c) $('tip').innerHTML = `<b>${today.length ? 'Dagens comeback' : 'Längst borta före besöket'}</b>${esc(c.name)} var borta i ${dg(c.stats.away)}. Första gången i shopen var ${day(c.stats.first)}.`;
  mine(); list();
}
function mine() {
  const L = data.skins.filter(back);
  $('mine').innerHTML = L.length ? `<div class="yay"><h2>❤️ DITT SKIN ÄR HÄR!</h2><p><b>${L.map(s => esc(s.name)).join(', ')}</b> från din önskelista är tillbaka i shopen. Bra spanat!</p><button data-ok>Kul!</button></div>` : '';
}
const fact = s => { const x = s.stats; if (s.event) return s.fact; return [s.fact, extra(s)?.how, !x ? '' : x.visits === 1 ? 'Det här är första besöket i shopen.' : `Kom i ${day(x.first, { month: 'long', year: 'numeric' })} och har varit i shopen ${x.visits} gånger.`].filter(Boolean).join(' '); };
function show(key) {
  const s = find(key), x = s?.stats; if (!s) return;
  const rows = [['Hur får man det?', where(s)], ['Tidigare', before(s)], ['Dagar i shopen totalt', x && dg(x.days)], ['Dagar per år', x?.perYear != null && x.perYear.toLocaleString('sv-SE')], ['Var borta senast', x && (x.away === null ? 'Första gången' : dg(x.away))], ['Längst borta', x?.longest != null && dg(x.longest)], ['Förra besöket slutade', x?.last && day(x.last)], ['Pris', s.price != null ? s.price.toLocaleString('sv-SE') + ' V-Bucks' : s.pack && 'Finns i ' + s.pack], ['Spelets färgklass', s.rarity]].filter(r => r[1]);
  $('dlg').innerHTML = `<div class="dp" style="background:${col(s)[0]}">${art(s, true)}</div><div><h2 id="dn">${esc(s.name)}</h2>${tag(s)}<p>${esc(fact(s) || 'Stats kommer snart.')}</p><div class="left">Hur länge är det kvar?<strong data-t="${esc(s.key)}">${left(s)}</strong>${s.until ? 'Försvinner ' + day(Date.parse(s.until) + 999, { day: 'numeric', month: 'long' }) + ' kl. ' + new Date(Date.parse(s.until) + 999).toLocaleTimeString('sv-SE', { timeZone: SE, hour: '2-digit', minute: '2-digit' }) : ''}</div>${meter(s)}<dl>${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><div class="act"><button data-x>Stäng</button></div><div class="own"><label>${mypic(s) ? 'Byt min bild' : 'Använd en egen bild'}<input type="file" id="pic" accept="image/*"></label>${mypic(s) ? '<button data-del>Ta bort min bild</button>' : ''}<p id="pm" role="status">Din bild sparas bara i den här mobilen.</p></div></div>`;
  const save = v => { const o = pics[key]; if (v) pics[key] = v; else delete pics[key];
    if (!store('skinkollen-bilder', pics)) { if (o) pics[key] = o; else delete pics[key]; $('pm').textContent = 'Det gick inte att spara. Ta bort en annan egen bild först.'; return; } draw(); show(key); };
  $('pic').onchange = e => { const u = e.target.files[0]; if (!u) return; const i = new Image(), h = URL.createObjectURL(u);
    i.onload = () => { const k = Math.min(1, 480 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.max(1, i.width * k); c.height = Math.max(1, i.height * k);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(h); save(c.toDataURL('image/jpeg', .8)); };
    i.onerror = () => { URL.revokeObjectURL(h); $('pm').textContent = 'Bilden gick inte att öppna. Prova en skärmbild.'; }; i.src = h; };
  const del = $('dlg').querySelector('[data-del]'); if (del) del.onclick = () => save();
  if (!$('dlg').open) $('dlg').showModal(); $('dlg').scrollTop = 0;
}
$('dlg').onclick = e => { if (e.target === $('dlg') || e.target.closest('[data-x]')) $('dlg').close(); };
document.body.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.closest('dialog')) return; const d = b.dataset;
  if (d.o) show(d.o);
  else if (d.f) { f = d.f; list(); if (b.closest('#st')) $('alla').scrollIntoView(); else $('chips').querySelector(`[data-f=${f}]`).focus(); }
  else if (d.n) { const s = find(d.n); fav = isFav(s) ? fav.filter(x => x.key !== d.n) : [...fav, { key: s.key, name: s.name, arrived: s.arrived }]; store('skinkollen-onskelista', fav);
    document.querySelectorAll('.fav').forEach(x => x.setAttribute('aria-pressed', fav.some(y => y.key === x.dataset.n))); if (f === 'mina') list(); mine(); }
  else if (d.forget) { fav = fav.filter(x => x.key !== d.forget); store('skinkollen-onskelista', fav); list(); }
  else if ('ok' in d) { for (const x of fav) { const s = data.skins.find(y => y.key === x.key); if (s) x.arrived = s.arrived; } store('skinkollen-onskelista', fav); draw(); }
});

// data.json görs av GitHub Actions. Är den gammal hämtar sidan dagens shop direkt, utan nyckel.
const old = () => !data.shopDate || data.shopDate < new Date().toISOString().slice(0, 10);
let busy = false;
setInterval(() => document.querySelectorAll('[data-t]').forEach(x => { const s = find(x.dataset.t); if (s) x.textContent = left(s); }), 30000);
async function start() {
  if (busy) return; busy = true;
  try { const r = await fetch('event.json', { cache: 'no-cache' }); if (r.ok) { const e = await r.json(); if (Array.isArray(e)) events = e; } } catch { }
  try { const r = await fetch('data.json', { cache: 'no-cache' }); if (r.ok) { const d = await r.json(); if (Array.isArray(d.skins) && (d.shopDate || '') >= (data.shopDate || '')) data = d; } } catch { }
  if (old()) try { const r = await fetch(API + '/shop/fortnite'); if (r.ok) { const s = readShop(await r.json()); if (s.skins.length && s.shopDate >= (data.shopDate || '')) data = merge(s, data); } } catch { }
  $('note').hidden = !old(); $('note').textContent = data.shopDate ? 'Dagens shop har inte kommit in än. Du ser den senaste vi har.' : 'Det gick inte att hämta shopen. Prova igen om en stund.';
  draw(); busy = false;
}
start();
document.addEventListener('visibilitychange', () => { if (!document.hidden && old()) start(); });
