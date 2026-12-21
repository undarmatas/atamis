# KET Teorija — vairavimo teorijos treniruoklis

Lietuviškas B kategorijos KET (kelių eismo taisyklių) mokymosi ir egzamino treniruoklis. Vienas puslapis, be priklausomybių, viskas veikia naršyklėje.

Atidaryk per lokalų serverį: `node serve.mjs` (iš projekto šaknies) → http://localhost:3000/ket/

## Režimai
- **Mokymasis** — klausimai po vieną su iškart pateikiamu teisingu atsakymu, paaiškinimu ir taisyklės nuoroda. Filtruok pagal temą arba kartok tik klaidas.
- **Egzaminas** — 30 klausimų, 30 min laikmatis, leidžiamos 2 klaidos (Regitros simuliacija). Klausimų navigatorius, žymėjimas, rezultatų peržiūra.
- **Teorija** — taisyklės pagal temas su kelio ženklų galerijomis.
- **Ženklai** — pilnas 263 oficialių Lietuvos kelio ženklų katalogas (8 grupės) su paieška pagal pavadinimą/numerį ir grupės filtru.
- **Progresas** — atsakymų statistika, įsisavinimas pagal temą, klaidų kartojimas. Saugoma `localStorage` (`ket_progress_v1`).

## Turinys
- **565 klausimai** (`data/questions.js`): 371 tekstinis, IŠSAMIAI apimantis kiekvieną B kategorijai aktualų KET 2026-01-01 punktą (visi skyriai I–XXX); 174 kelio ženklų atpažinimo (tik B kategorijos egzaminui svarbūs ženklai, su realiais paveikslėliais); **20 „Pravažiavimo eiliškumo“** klausimų su sankryžų schemomis (kas važiuoja pirmas / kokia tvarka). Kiekvienas su paaiškinimu ir KET nuoroda.
- **Pravažiavimo eiliškumas** — schemos generuojamos SVG (scratchpad `build_priority.mjs`): dešinės taisyklė, pagrindinis/šalutinis kelias, „Duoti kelią“/„STOP“ ženklai, tramvajaus pirmumas, šviesoforas, sukimas į kairę, T sankryža, žiedinė. Pirmumo logika patikrinta ranka.
- **Kelio ženklai:** 31 oficialus Lietuvos kelio ženklas kaip realūs paveikslėliai (`assets/signs/*.png`, iš Wikimedia Commons pagal KET numeraciją — žr. `assets/signs/ATTRIBUTION.txt`); keli ženklai, kurių LT neturi atskiro failo (eismas dviem kryptimis, žiedinė, greitis 50/70), lieka nupiešti kaip SVG (`data/signs.js`). `KET_SIGN_HTML(id)` pasirenka paveikslėlį, o jei jo nėra — SVG.
- **10 teorijos temų** (`data/theory.js`).
- **174 ženklų katalogas** (`data/signs_all.js`, paveikslėliai `assets/signs/all/*.png`) — tik B kategorijos egzaminui svarbūs ženklai (visi įspėjamieji/pirmumo/draudžiamieji/nukreipiamieji + svarbūs nurodomieji/informaciniai/paslaugų; papildomos lentelės ir smulkūs krypčių ženklai atmesti). Atmestų ženklų paveikslėliai lieka `assets/signs/all/`, filtras — scratchpad `filter_signs.mjs` (KEEP5/KEEP6/KEEP7 sąrašai).

## Struktūra
```
ket/
├── index.html         # visa aplikacija (CSS + JS inline), hash-router
└── data/
    ├── signs.js       # window.KET_SIGNS  — SVG ženklų biblioteka
    ├── theory.js      # window.KET_THEORY — teorijos turinys
    └── questions.js   # window.KET_QUESTIONS + window.KET_TOPICS
```

## Klausimo formatas
```js
{
  id, topic, topicName, difficulty,   // 1–3
  question, options: [...],           // 2–4 atsakymai
  correct: [0],                       // teisingų indeksai (0-based)
  multi: false,                       // true jei >1 teisingas
  explanation, ref,                   // paaiškinimas + KET punktas
  image: null | {type:'sign', id} | {type:'diagram', svg}
}
```
Naujus klausimus pridėk į `data/questions.js` masyvą — temų sąrašas (`KET_TOPICS`) valdo filtrus.

## Pastabos
- Klausimai — originalūs, parašyti pagal viešai skelbiamas KET taisykles (ne oficialūs Regitros egzamino klausimai).
- Egzamino slenkstis (30 klausimų / 2 klaidos / 30 min) — treniruoklio nustatymas, atitinkantis dabartinę Regitros tvarką.
