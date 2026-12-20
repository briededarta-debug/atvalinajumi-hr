# Atvaļinājumi HR — tehniskais apraksts
Autore: Dārta Briede. Demonstrācijas projekts, 20.12.2026.
## Arhitektūra
Pārlūks → Vercel HTML/JavaScript → /api/data → Neon PostgreSQL.
Claude → /api/mcp (JSON-RPC pār HTTPS) → tā pati Neon datubāze.
## Dati
darbinieki: id (PK), vards, uzvards, amats, strukturvieniba, pilseta, veikals, sakuma_uzkrajums, uzkrajuma_datums, bernu_dienas.
pieteikumi: id (PK), darbinieks_id (FK), sakums, beigas, veids, statuss, komentars, izveidots. Saistība 1:N.
Testa datos 10 darbinieki, 23 pieteikumi pēc demonstrācijas (12 apstiprināti, 7 gaida, 4 noraidīti).
## MCP
- list_employees: darbinieku saraksts.
- list_leave_requests: pieteikumi un statusi.
- find_overlaps: pārklāšanās pilsētā/veikalā.
- leave_balances: uzkrājumi uz datumu.
Rīki tikai lasa. Rīks list_employees pieņem arī vārda un uzvārda filtru name. Ja saraksts ir tukšs, rīks papildus atgriež tekstu “Nekas nav atrasts.”
## Palaišana
Node.js, npm install, Vercel CLI (npx vercel dev). Lokāli konfigurē DATABASE_URL un HR_ADMIN_KEY ārpus Git. npm test palaiž validācijas testus. Vercel importē GitHub repozitoriju, pieslēdz Neon, iestata mainīgos un publicē. API inicializē demonstrācijas tabulas.
## Validācija un ierobežojumi
Serveris pārbauda darbinieka ID, datumus, veidu, komentāra garumu; HR atslēga aizsargā statusa maiņu un importu. Publiski lasāmi tikai izdomāti dati. Darba dienas: piecu dienu nedēļa un 2027. gada svētku saraksts; 1,67 dd par pilnu mēnesi. CSV imports, nevis XLSX. Individuāla autentifikācija, maiņu grafiki un pilns kalendārs vēl jāpilnveido. Pirms reālas lietošanas nepieciešama piekļuves kontrole katram ierakstam un kases sistēmas SSO iespēju pārbaude.
## Pārbaudes
Pārbaudīju iesniegšanu un apstiprināšanu. Claude demonstrācijā 22 → 23 pieteikumi; neeksistējošs Pēteris Sniegs nav atrasts. Izdevās pieci ievades pārbaudes testi un trīs meklēšanas testi. Importu datubāzē vēl neesmu izmēģinājusi.

## Pieprasījuma ceļš
index.html ielādē datus ar GET /api/data. Darbinieks nosūta POST uz to pašu adresi. lib/validation.js pārbauda datumus, darbinieka identifikatoru, veidu un komentāru līdz 500 rakstzīmēm. HR izmanto POST /api/auth atslēgas pārbaudei. PATCH /api/data un POST /api/import katrs atsevišķi pārbauda HR atslēgu. Saite /?admin=1&request=100003 atver vienu ierakstu. Adreses parametrs nepiešķir tiesības mainīt datus.


## MCP savienojuma pārbaude
Atver https://atvalinajumi-hr.vercel.app/api/mcp pārlūkā. Lapa pārbauda četrus rīkus ar POST pieprasījumiem. Ja visi darbojas, bet Claude neatbild, pārbaudi, vai sarunai ir pievienots un atļauts pareizais savienotājs.
