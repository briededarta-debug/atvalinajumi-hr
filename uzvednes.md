# Kā izstrādāju lietotni ar MI palīdzību
## Izstrādes pieeja
Ikdienā plānoju darbu veikalu tīklā, tāpēc man bija svarīgi pirms atvaļinājuma apstiprināšanas redzēt, kurš kolēģis tajā pašā laikā būs prom. Es definēju prasības, izvēlējos demonstrācijas datus un pārbaudīju pieteikuma iesniegšanu un apstiprināšanu. ChatGPT man sniedza programmas kodu, palīdzēja to labot un saglabāt GitHub. Ar Claude pārbaudīju, kā mainās atbildes pēc datu izmaiņām.
Uzvednes esmu pārfrāzējusi un sagrupējusi pēc izstrādes posmiem.
## 1. Darbinieka un HR vide
Izveido divus skatus. Darbiniekam jāvar iesniegt pieteikumu un redzēt tā statusu. HR speciālistam jāvar pārskatīt visus pieteikumus, atvērt vienu ierakstu un pieņemt lēmumu. Demonstrācijai izmanto izdomātus cilvēkus.
## 2. Aizvietošanas plānošana
Salīdzini dažādu darbinieku atvaļinājumu periodus vienā pilsētā. Izcel gadījumus, kad sakrīt arī veikals. Parādi kopīgos datumus un darba dienu skaitu. Izslēdz noraidītos pieteikumus.
## 3. Atlikuma aprēķins
Par katru pilnu mēnesi pieskaiti 1,67 darba dienas. Parādi aprēķinu uz izvēlēto datumu un atsevišķā tabulā apkopo 2027. gada papildatvaļinājuma dienas par bērniem.
## 4. Datu imports un piekļuve
Sagatavo divus CSV importa režīmus, lai varētu ielādēt darbiniekus vai atjaunot tikai atlikumus. Izskaidro, kā nākotnē varētu izmantot esošo kases sistēmas kontu, nekopējot paroles.
## 5. Pārbaude ar Claude
Nolasi aktuālos pieteikumus un saskaiti tos pēc statusa. Pēc jauna pieteikuma iesniegšanas atkārto vaicājumu. Pārbaudi arī, kādu atbildi saņemšu par darbinieku, kura sarakstā nav.
## Ko laboju pēc pārbaudēm
**Pieslēgšanās.** Pirmajā versijā ievadīju HR atslēgu, bet nebija pogas un Enter nedeva rezultātu. Lūdzu pievienot pogu, Enter atbalstu un servera pārbaudi. Pēc izmaiņām varēju apstiprināt pieteikumu.
**Viena ieraksta skats.** Sākotnējā versijā pieteikumu varēja apskatīt tikai kopējā sarakstā. Šis trūkums atklājās, pārskatot lietotnes funkcijas. Ar MI palīdzību pievienoju saiti “Skatīt” un ieraksta numuru lapas adresē.
**MCP saite pārlūkā.** Kad atvēru MCP adresi, nevarēju pārliecināties, vai serveris darbojas. Lūdzu pārbaudīt savienojumu. Koda pārbaudē atklājās, ka pārlūka GET pieprasījumam serveris atbildēja ar kļūdu 405. Ar MI palīdzību pievienoju lapu, kas nosūta POST pieprasījumus un parāda katra rīka rezultātu.
## Kā pārbaudīju datu aktualitāti
Pēc Annas Liepas pieteikuma iesniegšanas atkārtoju jautājumu Claude. Pieteikumu skaits pieauga no 22 līdz 23. Pārbaudīju arī, vai Claude atpazīst, ka Pētera Sniega sarakstā nav.
## Secinājums
Pārbaudot lietotni, sapratu, cik svarīgi ir precīzi aprakstīt, ko sagaidu pēc katras darbības. Piemēram, ar HR atslēgas ievades lauku vien nepietika. Man vajadzēja arī pogu, ar kuru pieslēgties, un skaidru apstiprinājumu, ka varu turpināt darbu. Savukārt pēc pieteikuma iesniegšanas salīdzināju gan kopējo skaitu, gan jaunā pieteikuma numuru. Tā pārliecinājos, ka Claude redz tieši to pieteikumu, kuru tikko iesniedzu.
## Izmantotais paraugs
Kursa paraugu “Plaukts” izmantoju dokumentācijas struktūras un prezentācijas secības izvēlei. https://plaukts-noliktava.onrender.com/prezentacija
