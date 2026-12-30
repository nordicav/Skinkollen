# Skinkollen
Inofficiell svensk fansida som visar dagens Fortnite-shop. Gratis och utan reklam.

## Kom igång
1. Lägg filerna i ett offentligt projekt med grenen `main`.
2. Settings > Pages > Source: välj **GitHub Actions**.
3. Skapa en gratis nyckel på https://itemshop.gg/account#api (inloggning med Discord).
4. Settings > Secrets and variables > Actions > New repository secret. Namn: `ITEMSHOP_API_KEY`.
5. Actions > Uppdatera Skinkollen > Run workflow.

Lägg aldrig nyckeln i en fil. Utan nyckel fungerar shop, bilder och priser, men inte statistiken.

## Så fungerar det
- `scripts/update.mjs` körs av GitHub Actions efter shopbytet och skriver `data.json`.
- Är `data.json` gammal hämtar webbsidan dagens shop direkt, utan nyckel.
- Misslyckas hämtningen behålls den senaste fungerande datan.
- `shop.js`: Rare-poängen (0-100) väger ihop dagar per år (35 %), dagar per år senaste 3 åren (30 %), tid sedan förra besöket (20 %) och återkomster per år senaste 3 åren (15 %). Räknas före det pågående besöket.
- Dagens comeback är en egen funktion (`comeback` i `shop.js`): 365+ dagar borta = comeback, 730+ = stor, 1 500+ = mega. Har inget skin varit borta så länge visas rutan inte. Den ändrar aldrig klassen.
- Klasserna (ULTRARARE till VANLIG) bygger på Rare-poängen: 80, 60 och 45. Gränserna finns i `level` i `shop.js`.
- Dagens raraste = högst Rare-poäng. Vid lika vinner det med färst dagar i shopen.
- `event.json`: skins från event. Fylls i för hand.
- `fakta.json`: egna korta fakta, valfria.
- Test: `npm test`

## Sök bland alla skins
- `scripts/arkiv.mjs` skriver `arkiv.json`: katalogen från fortnite-api.com och shophistorik från itemshop.gg. Efter första körningen hämtas bara nytt och ändrat.
- `familj.json`: varianter som inte går att hitta på namnet, till exempel Cobb och P-1000 för Peely.
- `ursprung.json`: hur skins som aldrig sålts delades ut. Ifylld för hand. Saknas ett skin står det "troligen".
- `sallsynta.json`: topp 10 genom tiderna, görs av `scripts/ranka.mjs`.
- `gratis.json`: skins som går att få gratis just nu. Fylls i för hand, ändra `checked` när listan kontrollerats.
