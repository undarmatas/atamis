/* ============================================================================
   KET theory — study material grouped by topic. Rendered by the Theory view.
   Block types: p (paragraph) · h (sub-heading) · list (ul) · table (2-col)
                signs (sign gallery by id) · note (highlighted callout)
   Grounded in KET (2026-01-01 redakcija). References are to KET points.
   ==========================================================================*/
window.KET_THEORY = [
  {
    id: 'zenklai', title: 'Kelio ženklai', icon: '⚠',
    summary: 'Penkios pagrindinės ženklų grupės ir ką kiekviena reiškia.',
    blocks: [
      { t: 'p', c: 'Kelio ženklai skirstomi į grupes pagal formą ir spalvą. Forma ir spalva iš karto pasako ženklo pobūdį — dar prieš perskaitant simbolį.' },
      { t: 'h', c: 'Įspėjamieji ženklai' },
      { t: 'p', c: 'Baltas trikampis su raudonu apvadu. Įspėja apie pavojų kelyje. Pamatęs tokį ženklą, sumažink greitį ir būk pasirengęs stabdyti.' },
      { t: 'signs', ids: ['perejaWarn', 'vaikai', 'slidu', 'gyvunai', 'sviesoforasW', 'dviKryptys'] },
      { t: 'h', c: 'Pirmumo ženklai' },
      { t: 'p', c: 'Nustato važiavimo pirmumą sankryžose ir siaurose kelio vietose. „Duoti kelią“ ir „STOP“ — patys svarbiausi.' },
      { t: 'signs', ids: ['duotiKelia', 'stop', 'pagrindinis', 'pagrindinioPab'] },
      { t: 'h', c: 'Draudžiamieji ženklai' },
      { t: 'p', c: 'Baltas (arba mėlynas) skritulys su raudonu apvadu. Įveda draudimą arba apribojimą — pavyzdžiui, greičio, sustojimo ar manevro.' },
      { t: 'signs', ids: ['ivaziuotiDraud', 'greitis50', 'lenktiDraud', 'sustotiDraud', 'stovetiDraud', 'apsisuktiDraud'] },
      { t: 'h', c: 'Nurodomieji ženklai' },
      { t: 'p', c: 'Mėlynas skritulys su baltu simboliu. Nurodo privalomą važiavimo kryptį ar eismo būdą.' },
      { t: 'signs', ids: ['tiesiai', 'idesine', 'ziedine', 'dviraciuTakas'] },
      { t: 'h', c: 'Informaciniai ženklai' },
      { t: 'p', c: 'Mėlyna (ar žalia) plokštė. Informuoja apie eismo tvarką, objektus ar zonas.' },
      { t: 'signs', ids: ['peraja', 'gyvenamojiZona', 'automagistrale', 'vienpusis'] },
      { t: 'note', c: 'Įsimink logiką: trikampis = įspėja, skritulys su raudonu apvadu = draudžia, mėlynas skritulys = nurodo (liepia), mėlyna plokštė = informuoja.' },
    ],
  },
  {
    id: 'greitis', title: 'Važiavimo greitis', icon: '🚗',
    summary: 'Leistinas greitis pagal kelio tipą ir saugus atstumas.',
    blocks: [
      { t: 'p', c: 'Vairuotojas privalo važiuoti tokiu greičiu, kad galėtų kontroliuoti automobilį ir bet kada sustabdyti. Greitį reikia derinti prie kelio, oro, matomumo ir eismo sąlygų — leistina riba nėra rekomendacija važiuoti būtent tiek.' },
      { t: 'h', c: 'Didžiausias leistinas greitis (B kategorija)' },
      { t: 'table', rows: [
        ['Gyvenvietėse', '50 km/h'],
        ['Gyvenamojoje zonoje', '20 km/h'],
        ['Stovėjimo aikštelėse', '20 km/h'],
        ['Keliuose su asfalto/betono danga', '90 km/h'],
        ['Kituose keliuose (žvyras ir pan.)', '70 km/h'],
        ['Greitkeliuose', '110–120 km/h*'],
        ['Automagistralėse', '110–130 km/h*'],
      ] },
      { t: 'p', c: '* Automagistralėse balandžio–spalio mėn. — iki 130 km/h, lapkričio–kovo mėn. — iki 110 km/h. Greitkeliuose atitinkamai iki 120 ir 110 km/h.' },
      { t: 'h', c: 'Saugus atstumas' },
      { t: 'list', items: [
        'Iki priekyje važiuojančios transporto priemonės palik tokį atstumą, kad išvengtum susidūrimo, jei ji staiga stabdytų.',
        'Praktinė taisyklė: metrais išlaikyk bent tiek, kolek yra pusė greičio (pvz. 90 km/h → ~45 m), arba laikykis „2 sekundžių“ taisyklės.',
        'Esant slidžiai dangai ar blogam matomumui atstumą didink.',
      ] },
      { t: 'note', c: 'Greitis ribojamas ir ženklu „Ribotas greitis“. Ženklo reikšmė galioja nuo jo iki artimiausios sankryžos arba ženklo, panaikinančio ribojimą.' },
      { t: 'signs', ids: ['greitis50', 'greitis70'] },
    ],
  },
  {
    id: 'sankryzos', title: 'Sankryžos ir pirmumas', icon: '➕',
    summary: 'Kas ką praleidžia reguliuojamose ir nereguliuojamose sankryžose.',
    blocks: [
      { t: 'p', c: 'Sankryža — vieta, kur kertasi, jungiasi ar išsišakoja keliai. Pirmumo tvarka priklauso nuo to, ar sankryža reguliuojama (šviesoforu / reguliuotoju), ir nuo kelių reikšmės (pagrindinis ar šalutinis).' },
      { t: 'h', c: 'Reguliuojama sankryža' },
      { t: 'list', items: [
        'Vadovaukis šviesoforo signalais arba reguliuotojo nurodymais — jie viršesni už pirmumo ženklus ir ženklinimą.',
        'Sukdamas į kairę ar į dešinę privalai praleisti pėsčiuosius ir dviratininkus, kertančius kelią, į kurį suki.',
        'Degant žaliam, bet susidarius spūsčiai, nevažiuok į sankryžą, jei būsi priverstas joje sustoti ir trukdyti skersinį eismą.',
      ] },
      { t: 'h', c: 'Nereguliuojama sankryža' },
      { t: 'list', items: [
        'Yra pagrindinis ir šalutinis kelias: važiuojantis šalutiniu praleidžia važiuojančius pagrindiniu.',
        'Lygiareikšmių kelių sankryžoje galioja „dešinės ranka“ taisyklė — praleidi tą, kuris artėja iš dešinės.',
        'Sukdamas į kairę arba apsisukdamas, praleidi priešpriešiais tiesiai ir į dešinę važiuojančias transporto priemones.',
        'Žiedinėje sankryžoje (su ženklu „Žiedinė“) pirmumą paprastai turi jau važiuojantys ratu — įvažiuojantis praleidžia.',
      ] },
      { t: 'note', c: 'Tramvajus turi pirmumą prieš bemotores ir motorines TP tik esant vienodoms sąlygoms (lygiareikšmiai keliai arba tas pats šviesoforo signalas), išskyrus išvažiavimą iš depo.' },
    ],
  },
  {
    id: 'signalai', title: 'Šviesoforai ir reguliuotojas', icon: '🚦',
    summary: 'Šviesoforo signalų reikšmės ir reguliuotojo gestai.',
    blocks: [
      { t: 'h', c: 'Šviesoforo signalai' },
      { t: 'table', rows: [
        ['Žalias', 'Eismas leidžiamas'],
        ['Žalias mirksintis', 'Dar leidžiama, bet netrukus užsidegs geltonas'],
        ['Geltonas', 'Eismas draudžiamas (išskyrus, kai negali saugiai sustoti)'],
        ['Geltonas mirksintis', 'Nereguliuojama sankryža — važiuok atsargiai'],
        ['Raudonas', 'Eismas draudžiamas'],
        ['Raudonas + geltonas', 'Netrukus užsidegs žalias, bet dar draudžiama'],
      ] },
      { t: 'p', c: 'Papildomoje sekcijoje (rodyklėje) degantis žalias leidžia važiuoti tik rodoma kryptimi. Jei rodyklė nedega, ta kryptimi važiuoti draudžiama.' },
      { t: 'h', c: 'Reguliuotojo signalai' },
      { t: 'list', items: [
        'Ranka pakelta aukštyn — visų eismo dalyvių eismas draudžiamas (nebaigus kirsti sankryžos — užbaik).',
        'Rankos ištiestos į šonus arba nuleistos: iš kairės ir dešinės pusės — leidžiama važiuoti tiesiai ir į dešinę; iš krūtinės ir nugaros pusės — eismas draudžiamas.',
        'Dešinė ranka ištiesta į priekį: iš kairės — leidžiama visomis kryptimis; iš krūtinės — tik į dešinę; iš dešinės ir nugaros — draudžiama.',
      ] },
      { t: 'note', c: 'Reguliuotojo signalai viršesni už šviesoforą ir ženklus. Jei reguliuotojas reguliuoja eismą, šviesoforo (net raudono) reikia nepaisyti ir vykdyti reguliuotojo nurodymus.' },
    ],
  },
  {
    id: 'lenkimas', title: 'Lenkimas', icon: '↔',
    summary: 'Kada lenkti draudžiama ir kaip lenkti saugiai.',
    blocks: [
      { t: 'p', c: 'Lenkimas — pralenkimas išvažiuojant į priešpriešinio eismo juostą. Prieš pradėdamas įsitikink, kad juosta laisva pakankamu atstumu ir tavęs nelenkia iš paskos.' },
      { t: 'h', c: 'Lenkti draudžiama' },
      { t: 'list', items: [
        'Reguliuojamose sankryžose ir nereguliuojamose sankryžose važiuojant šalutiniu keliu.',
        'Pėsčiųjų perėjose.',
        'Geležinkelio pervažose ir arčiau kaip 100 m prieš jas.',
        'Stataus kilimo pabaigoje, pavojinguose posūkiuose ir kur ribotas matomumas.',
        'Kai priekyje važiuojantis jau lenkia arba rodo posūkį į kairę.',
      ] },
      { t: 'note', c: 'Lenkiamas vairuotojas negali kliudyti lenkimui didindamas greitį. Baigęs lenkti, grįžk į savo juostą netrukdydamas aplenktajam.' },
      { t: 'signs', ids: ['lenktiDraud'] },
    ],
  },
  {
    id: 'stovejimas', title: 'Sustojimas ir stovėjimas', icon: '🅿',
    summary: 'Skirtumas tarp sustojimo ir stovėjimo bei kur tai draudžiama.',
    blocks: [
      { t: 'p', c: 'Sustojimas — trumpas TP sustabdymas įlaipinti/išlaipinti keleivius ar pakrauti krovinį. Stovėjimas — TP sustabdymas ilgesniam laikui dėl kitų priežasčių.' },
      { t: 'h', c: 'Sustoti ir stovėti draudžiama' },
      { t: 'list', items: [
        'Pėsčiųjų perėjose ir arčiau kaip 5 m prieš jas.',
        'Sankryžose ir arčiau kaip 5 m nuo kertamos važiuojamosios dalies krašto (išskyrus kai kuriuos atvejus).',
        'Ten, kur TP užstotų kelio ženklus ar šviesoforą kitiems.',
        'Geležinkelio pervažose ir arčiau kaip 50 m nuo jų.',
        'Ant dviračių takų ir tako pėstiesiems.',
      ] },
      { t: 'note', c: 'Stovėti papildomai draudžiama ten, kur galioja ženklas „Stovėti draudžiama“, o sustoti ir stovėti — kur galioja „Sustoti draudžiama“.' },
      { t: 'signs', ids: ['sustotiDraud', 'stovetiDraud'] },
    ],
  },
  {
    id: 'pestieji', title: 'Pėstieji ir perėjos', icon: '🚶',
    summary: 'Vairuotojo pareigos pėstiesiems.',
    blocks: [
      { t: 'list', items: [
        'Nereguliuojamoje pėsčiųjų perėjoje privalai sulėtinti greitį arba sustoti ir praleisti į perėją įžengusius ar ketinančius pereiti pėsčiuosius.',
        'Draudžiama lenkti ar apvažiuoti prieš perėją sustojusią (sulėtinusią) TP — pirmiau įsitikink, kad prieš ją nėra pėsčiųjų.',
        'Sukdamas į kitą kelią privalai praleisti pėsčiuosius ir dviratininkus, kertančius tą kelią.',
        'Ypač atsargus būk su vaikais, senyvais žmonėmis ir akluoju (balta lazdele su raudonais žiedais).',
        'Privalai praleisti pro sustojusį geltoną autobusą su įjungta avarine ar ženklu „Vaikų vežimas“ lipančius vaikus, kai to reikalauja ženklinimas.',
      ] },
      { t: 'signs', ids: ['perejaWarn', 'peraja', 'vaikai'] },
    ],
  },
  {
    id: 'sauga', title: 'Sauga: diržai, vaikai, šviesos', icon: '🔒',
    summary: 'Saugos diržai, vaikų vežimas ir žibintų naudojimas.',
    blocks: [
      { t: 'h', c: 'Saugos diržai ir vaikai' },
      { t: 'list', items: [
        'Prisisegti privalo vairuotojas ir visi keleiviai, jei TP įrengti saugos diržai.',
        'Žemesni kaip 135 cm ūgio vaikai vežami tik pagal ūgį ir svorį parinktoje vaikų tvirtinimo sistemoje (kėdutėje).',
        'Draudžiama vežti keleivius vietose, neįrengtose sėdėti (pvz. atvirame bagažo skyriuje).',
      ] },
      { t: 'h', c: 'Žibintų naudojimas' },
      { t: 'list', items: [
        'Važiuojant privaloma įjungti artimąsias šviesas arba dienos žibintus visą parą.',
        'Tolimąsias šviesas privalu perjungti į artimąsias, kad neapakintum priešpriešiais važiuojančių ar priekyje važiuojančių vairuotojų.',
        'Priekinius rūko žibintus naudok tik esant blogam matomumui (rūkui, snygiui, liūčiai).',
        'Avarinę signalizaciją įjunk sustojus draudžiamoje vietoje dėl gedimo, vilkimo metu ir po eismo įvykio.',
      ] },
    ],
  },
  {
    id: 'specialus', title: 'Pervažos, automagistralės, zonos', icon: '🛣',
    summary: 'Geležinkelio pervažos, automagistralės ir gyvenamosios zonos ypatumai.',
    blocks: [
      { t: 'h', c: 'Geležinkelio pervaža' },
      { t: 'list', items: [
        'Artėdamas įsitikink, kad nesiartina traukinys; užtvarui leidžiantis ar mirksint raudonam — privalai sustoti.',
        'Draudžiama stoti ant pervažos, lenkti ir apvažiuoti eilėje laukiančias TP.',
        'Užstrigus ant pervažos — išlaipink žmones ir imkis priemonių traukiniui sustabdyti.',
      ] },
      { t: 'h', c: 'Automagistralė ir greitkelis' },
      { t: 'list', items: [
        'Draudžiama stoti (išskyrus specialias aikšteles), apsisukti, važiuoti atbulai ir važiuoti skiriamąja juosta.',
        'Draudžiamas lėtaeigių TP, dviračių ir pėsčiųjų eismas.',
        'Į srautą įsilieji greitėjimo juosta, praleisdamas jau važiuojančias TP.',
      ] },
      { t: 'h', c: 'Gyvenamoji zona' },
      { t: 'list', items: [
        'Greitis — ne didesnis kaip 20 km/h.',
        'Pėstieji turi pirmumą ir gali eiti visu keliu, bet negali be reikalo trukdyti TP.',
        'Draudžiama ilgalaikė stovėjimas su veikiančiu varikliu ir mokomasis važiavimas.',
      ] },
      { t: 'signs', ids: ['pervazaBe', 'automagistrale', 'gyvenamojiZona'] },
    ],
  },
  {
    id: 'ivykiai', title: 'Eismo įvykiai ir automobilio būklė', icon: '🛠',
    summary: 'Ką daryti po įvykio ir kada automobilį eksploatuoti draudžiama.',
    blocks: [
      { t: 'h', c: 'Įvykus eismo įvykiui' },
      { t: 'list', items: [
        'Nedelsdamas sustok, įjunk avarinę signalizaciją ir pastatyk avarinio sustojimo ženklą.',
        'Nejudink nieko su įvykiu susijusio, jei nukentėjo žmonės; suteik pirmąją pagalbą ir iškviesk pagalbą (112).',
        'Draudžiama vartoti alkoholį ar kitas svaigiąsias medžiagas, kol bus nustatytas blaivumas.',
        'Jei nukentėjusiųjų nėra ir dėl aplinkybių nesiginčijama — galima įforminti eismo įvykį be policijos (deklaracija).',
      ] },
      { t: 'h', c: 'Kada eksploatuoti draudžiama' },
      { t: 'list', items: [
        'Neveikia darbinė stabdžių sistema arba vairo mechanizmas.',
        'Tamsiuoju paros metu ar blogo matomumo sąlygomis nedega priekiniai ar galiniai žibintai.',
        'Per didelis padangų dėvėjimasis arba pažeidimai; neveikia priekinio stiklo valytuvas vairuotojo pusėje.',
      ] },
      { t: 'note', c: 'Automobilyje privaloma turėti avarinio sustojimo ženklą, gesintuvą, pirmosios pagalbos rinkinį ir šviesą atspindinčią liemenę.' },
    ],
  },
];
