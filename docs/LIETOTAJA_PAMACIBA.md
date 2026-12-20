# Lietotāja pamācība
## Darbinieks
Atver https://atvalinajumi-hr.vercel.app/ . Izvēlies izdomātu darbinieku, veidu un datumus. Pārbaudi darba dienas un uzkrājumu. Iesniedz; statusu skati sadaļā Mani pieteikumi.
## HR
Atver https://atvalinajumi-hr.vercel.app/?admin=1 . Ievadi privāti saņemto HR atslēgu un spied Pieslēgties. Meklē pieteikumu, apstiprini ar ✓ vai noraidi ar ×. Pārklāšanās brīdinājumā pārbaudi datumus. Uzkrājumu sadaļā izvēlies datumu. Bērnu dienas skati 2027. gada tabulā.
## Imports
Izvēlies darbinieku vai uzkrājumu režīmu un semikolu atdalītu CSV. Darbinieku kolonnas: id;vards;uzvards;pilseta;veikals;sakuma_uzkrajums;uzkrajuma_datums;bernu_dienas. Uzkrājumiem: id;sakuma_uzkrajums;uzkrajuma_datums. Datumi YYYY-MM-DD, decimāldaļas ar punktu. Apstiprini importu. Eksports pieejams CSV.
## Claude
Plugins → Add → Add custom connector. Nosaukums Atvalinajumi-hr MCP, URL https://atvalinajumi-hr.vercel.app/api/mcp . Atver sarunu, atļauj rīku izmantošanu un jautā par pieteikumu skaitu vai pārklāšanos.
## Kļūdas
Ja savienotāja pievienošana nav aktīva, pārbaudi esošo savienotāju limitu. Ja HR atslēga neder, pārbaudi Vercel mainīgo un pārpublicēšanu. Ja dati neielādējas, pārbaudi Vercel un Neon. Ja Claude rāda vecu skaitu, pārliecinies, ka jaunais pieteikums saglabāts, un pieprasi atkārtotu nolasīšanu.
Tikai izdomāti dati.
