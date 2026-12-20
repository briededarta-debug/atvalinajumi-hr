# Atvaļinājumi HR
## Lietotāja rokasgrāmata
**Autore:** Dārta Briede | **Versija:** 1.0 (demonstrācija) | **Datums:** 20.12.2026.

## Saturs
1. Sistēmas mērķis un piekļuve
2. Darbinieka vide
3. Administratora vide
4. Uzkrājumu un bērnu dienu uzskaite
5. Datu imports un eksports
6. Claude asistents
7. Problēmu novēršana
8. Drošība un ierobežojumi

## 1. Sistēmas mērķis un piekļuve
Atvaļinājumi HR apvieno pieteikumu iesniegšanu, lēmumu pieņemšanu un personāla prombūtnes analīzi vienā sistēmā. Nepieciešams interneta savienojums un pārlūks. Instalācija nav vajadzīga.
| Vide | Adrese | Paredzēta |
|---|---|---|
| Darbinieks | [Atvērt](https://atvalinajumi-hr.vercel.app/) | Pieteikumiem un personīgajam pārskatam |
| Administrators | [Atvērt](https://atvalinajumi-hr.vercel.app/?admin=1) | HR uzskaitei un lēmumiem |
| MCP | https://atvalinajumi-hr.vercel.app/api/mcp | Claude datu nolasīšanai |

Demonstrācijā ir 10 izdomāti darbinieki. Pēc 20.12.2026. pārbaudes bija 23 pieteikumi. Skaits mainās, iesniedzot jaunus pieteikumus.

## 2. Darbinieka vide
### 2.1. Jauna pieteikuma iesniegšana
1. Atver darbinieka vidi.
2. Laukā **Darbinieks** izvēlies savu demonstrācijas profilu.
3. Pārbaudi automātiski parādīto pilsētu un veikalu.
4. Izvēlies veidu: Ikgadējais, Papildatvaļinājums vai Bezalgas.
5. Norādi sākuma un beigu datumu (abi ieskaitīti).
6. Pārbaudi aprēķinātās darba dienas un uzkrājumu. Ja vajadzīgs, ieraksti komentāru.
7. Nospied **Iesniegt pieteikumu**. Sagaidi saglabāšanas paziņojumu.
8. Ja profils pēc saglabāšanas mainās, izvēlies to vēlreiz. Sadaļā **Mani pieteikumi** noklikšķini uz sākuma datuma, lai atvērtu vienu ierakstu.

**Praktisks piemērs:** Anna Liepa, ikgadējais atvaļinājums 12.–16.04.2027., piecas darba dienas. Šāds pieteikums demonstrācijā tika saglabāts ar ID 100003. Atkārtoti iesniegt to nav nepieciešams.

### 2.2. Statusi
| Statuss | Nozīme |
|---|---|
| Gaida | Pieteikums iesniegts, HR lēmums vēl nav pieņemts |
| Apstiprināts | HR ir apstiprinājis periodu |
| Noraidīts | HR nav apstiprinājis pieteikumu |

## 3. Administratora vide
### 3.1. Piekļuve
Atver administratora vidi, ievadi privāti saņemto HR atslēgu un spied **Pieslēgties** vai Enter. Veiksmīgas pārbaudes gadījumā parādās apstiprinājums. Atslēga nepieciešama datu izmaiņām; demonstrācijas pārskati ir publiski.
### 3.2. Pieteikumu apstrāde
1. Pārskatā apskati pieteikumu skaitu pēc statusa.
2. Sadaļā **Pieteikumi** meklē pēc darbinieka, pilsētas, veikala vai statusa.
3. Spied **Skatīt**. Salīdzini periodu, veidu un darba dienu skaitu. Ar pārlūka pogu Atpakaļ atgriezies sarakstā.
4. Nospied ✓ apstiprināšanai vai × noraidīšanai.
5. Ja parādās pārklāšanās brīdinājums, izvērtē risku pirms apstiprināšanas.
6. Pārbaudi atjaunoto statusu.
### 3.3. Pārklāšanās
Sadaļā **Pārklāšanās** redzami darbinieku pāri, pilsēta, veikals, kopīgais periods un darba dienas. Noraidītos pieteikumus neiekļauj. Pārklāšanās nav automātisks atteikums.
Piemērs no testa: Valletas veikalā Laura Ziediņa un Mārtiņš Bērziņš plāno prombūtni 4.–5. martā. HR pārbauda aizvietošanas iespējas, pirms pieņem lēmumu.

## 4. Uzkrājumi un bērnu dienas
### 4.1. Ikgadējais atvaļinājums
Sadaļā **Uzkrājumi** izvēlies pārskata datumu. Tabulā redzams sākuma atlikums, jaunais uzkrājums, izmantotās dienas un atlikums.
Formula: sākuma atlikums + pilni mēneši × 1,67 − apstiprinātās ikgadējā atvaļinājuma darba dienas līdz pārskata datumam (neieskaitot pašu datumu).
Piemērs: 12 + 2 × 1,67 − 8 = 7,34 darba dienas uz 01.03.2027.
Demonstrācijā izmanto pirmdienu–piektdienu un 2027. gada svētku sarakstu. Individuāli maiņu grafiki nav ietverti.
### 4.2. Bērnu dienas
Sadaļā **Bērnu dienas 2027** redzams piešķirtais limits, apstiprinātās papildatvaļinājuma dienas un atlikums. Tās netiek atskaitītas no ikgadējā uzkrājuma. Apstiprināts nākotnes periods šajā pārskatā arī tiek ieskaitīts. Individuālās tiesības un darba gadu nosaka HR.

## 5. Imports un eksports
Imports paredzēts turpmākai lietošanai ar izdomātiem datiem. Praktiskais imports vēl nav pārbaudīts.
1. Excel sagatavo tabulu ar zemāk norādītajiem tehniskajiem kolonnu nosaukumiem.
2. Saglabā UTF-8 CSV ar semikolu atdalītāju. Datumi YYYY-MM-DD, decimāldaļas ar punktu; neizmanto semikolus vai rindu pārtraukumus šūnās.
3. Administratora sadaļā izvēlies importa režīmu un failu.
4. Nospied **Importēt**, pārbaudi rindu skaitu un apstiprini.
5. Pārbaudi darbinieku vai uzkrājumu tabulu.
| Kolonna | Piemērs | Nozīme |
|---|---|---|
| id | 11 | Unikāls skaitlisks ID |
| vards | Marta | Vārds |
| uzvards | Ozoliņa | Uzvārds |
| amats | Pārdevēja | Norādi arī atjaunojot, lai nezaudētu esošo amatu |
| pilseta | Rīga | Pilsēta |
| veikals | Akropole | Veikals |
| sakuma_uzkrajums | 12.50 | Atlikums darba dienās |
| uzkrajuma_datums | 2027-01-01 | Atlikuma datums |
| bernu_dienas | 1 | Papildatvaļinājuma limits |
Uzkrājumu režīmā vajadzīgas tikai id, sakuma_uzkrajums un uzkrajuma_datums. Esošs ID tiek atjaunots; nezināms ID uzkrājumu režīmā tiek noraidīts. Vienā importā līdz 500 rindām. XLSX tieša augšupielāde nav pieejama.
**Eksports:** nospied Eksportēt pieteikumus CSV un atver failu Excel.

## 6. Claude asistents
Claude sadaļā Plugins izvēlies Add → Add custom connector, ievadi nosaukumu Atvalinajumi-hr MCP un servera adresi no 1. sadaļas. Pēc savienošanas atver sarunu un atļauj rīku izmantošanu.
| Jautājums | Rīks |
|---|---|
| Parādi visus darbiniekus | list_employees |
| Apkopo pieteikumus pēc statusa | list_leave_requests |
| Kur pārklājas atvaļinājumi? | find_overlaps |
| Kāds ir uzkrājums uz 01.03.2027.? | leave_balances |
Claude tikai lasa datus. Lēmumus pieņem HR lietotnē. Demonstrācijā pēc jauna pieteikuma Claude nolasīja 23 ierakstus iepriekšējo 22 vietā; neeksistējošs darbinieks netika atrasts.

## 7. Problēmu novēršana
| Situācija | Risinājums |
|---|---|
| HR atslēga neder | Pārbaudi atslēgu un sazinies ar administratoru |
| Dati neielādējas | Atjauno lapu; pārbaudi interneta savienojumu |
| Claude nevar pievienot savienotāju | Pārbaudi konta savienotāju ierobežojumus |
| Claude rāda iepriekšējo skaitu | Pārbaudi saglabāšanu un lūdz atkārtoti nolasīt datus |
| Imports noraidīts | Pārbaudi ID, kolonnu nosaukumus, datumus un skaitļus |

## 8. Drošība un turpmākā attīstība
Neievadi īstus personas datus. Darbinieka izvēle nav autentifikācija. Pirms ieviešanas jānodrošina individuāla piekļuve, vēlams ar esošo kases sistēmas identitāti, ja tā atbalsta SSO vai drošu integrāciju. Kases paroles netiek kopētas. Jāievieš servera lomu pārbaudes, aizsargāts MCP, audita žurnāls un maiņu grafiki.


## MCP savienojuma pārbaude
Atver https://atvalinajumi-hr.vercel.app/api/mcp pārlūkā. Lapa pārbauda četrus rīkus ar POST pieprasījumiem. Ja visi darbojas, bet Claude neatbild, pārbaudi, vai sarunai ir pievienots un atļauts pareizais savienotājs.
