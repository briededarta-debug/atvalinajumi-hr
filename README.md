# Atvaļinājumi HR
Dārta Briede • Atvaļinājumu plānošana veikalu tīklā ar demonstrācijas datiem.

[Darbinieks](https://atvalinajumi-hr.vercel.app/) · [HR panelis](https://atvalinajumi-hr.vercel.app/?admin=1) · [Pamācība](docs/LIETOTAJA_PAMACIBA.md) · [Tehniskais apraksts](docs/TEHNISKAIS_APRAKSTS.md) · [MI žurnāls](uzvednes.md)

## Palaišana
1. Instalē Node.js ar npm un lejupielādē projektu. Projekta mapē izpildi `npm install`.
2. Izveido atsevišķu Neon PostgreSQL testa datubāzi. Lokāli failā .env.local norādi DATABASE_URL un HR_ADMIN_KEY. Nekopē vērtības GitHub.
3. Izpildi `npm test`, tad `npx vercel dev`. Atver terminālī norādīto adresi. Pirmais datu pieprasījums inicializē demonstrācijas datus.
4. Publicēšanai Vercel importē GitHub projektu, iestati abus vides mainīgos un izvēlies Deploy. Pēc palaišanas pārbaudi iesniegšanu un HR lēmumu ar izdomātiem datiem.

## Claude
Savienotāja adrese https://atvalinajumi-hr.vercel.app/api/mcp pieņem POST. Pieejami list_employees, list_leave_requests, find_overlaps un leave_balances. Rīki tikai lasa. Dati ir publiski, tāpēc neievadi īstu cilvēku informāciju.


## MCP savienojuma pārbaude
Atver https://atvalinajumi-hr.vercel.app/api/mcp pārlūkā. Lapa pārbauda četrus rīkus ar POST pieprasījumiem. Ja visi darbojas, bet Claude neatbild, pārbaudi, vai sarunai ir pievienots un atļauts pareizais savienotājs.
