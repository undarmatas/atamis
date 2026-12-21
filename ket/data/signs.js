/* ============================================================================
   KET road-sign library — inline SVG, drawn to the Lithuanian standard.
   Each sign: { code, name, group, svg }.  Groups:
     ispejamieji  – warning (red triangle)
     pirmumo      – priority
     draudziamieji– prohibitory (red circle)
     nurodomieji  – mandatory (blue circle)
     informaciniai– information (blue panel)
   svg is a self-contained <svg viewBox="0 0 100 100"> string.
   ==========================================================================*/
window.KET_SIGNS = (function () {
  const RED = '#c8102e', BLUE = '#0a56a7', YEL = '#f6c500',
        BLK = '#141414', WHT = '#ffffff', GRN = '#1a7a3c';

  const S = (inner) =>
    `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="signsvg" role="img">${inner}</svg>`;

  /* --- frames --------------------------------------------------------------*/
  const warn = (pic) => S(
    `<path d="M50 6 L96 88 Q98 92 93 92 L7 92 Q2 92 4 88 Z" fill="${WHT}" stroke="${RED}" stroke-width="7" stroke-linejoin="round"/>${pic}`);
  const prohibit = (pic) => S(
    `<circle cx="50" cy="50" r="45" fill="${WHT}"/><circle cx="50" cy="50" r="45" fill="none" stroke="${RED}" stroke-width="8"/>${pic}`);
  const mandatory = (pic) => S(
    `<circle cx="50" cy="50" r="46" fill="${BLUE}"/>${pic}`);
  const info = (pic, bg = BLUE) => S(
    `<rect x="5" y="5" width="90" height="90" rx="7" fill="${bg}"/>${pic}`);
  const infoWide = (pic, bg = BLUE) => S(
    `<rect x="3" y="20" width="94" height="60" rx="6" fill="${bg}"/>${pic}`);

  /* --- reusable pictograms -------------------------------------------------*/
  // walking person, centred on (cx, feetY) area
  const person = (c, x = 50, s = 1, col = BLK) => {
    const t = `translate(${x} 0) scale(${s})`;
    return `<g transform="${t}" fill="none" stroke="${col}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="0" cy="24" r="4.2" fill="${col}" stroke="none"/>
      <path d="M0 30 L0 52 M0 36 L9 44 M0 36 L-8 45 M0 52 L-7 72 M0 52 L9 70"/></g>`;
  };

  const signs = {
    /* ===================== ĮSPĖJAMIEJI (warning) ======================= */
    perejaWarn: { code: '117', name: 'Pėsčiųjų perėja', group: 'ispejamieji',
      svg: warn(`<g transform="translate(50 8)">${person(0,0,0.92,BLK)}</g>
        <path d="M34 84 h32" stroke="${BLK}" stroke-width="4"/>`) },
    vaikai: { code: '118', name: 'Vaikai', group: 'ispejamieji',
      svg: warn(person(0,42,0.72,BLK).replace('translate(42 0)','translate(42 6)') +
        person(0,60,0.9,BLK).replace('translate(60 0)','translate(60 2)')) },
    dviratininkai: { code: '119', name: 'Dviratininkai', group: 'ispejamieji',
      svg: warn(`<g fill="none" stroke="${BLK}" stroke-width="4" stroke-linecap="round">
        <circle cx="34" cy="66" r="11"/><circle cx="66" cy="66" r="11"/>
        <path d="M34 66 L48 66 L58 50 M48 66 L60 66 L66 66"/>
        <circle cx="60" cy="42" r="4.5" fill="${BLK}" stroke="none"/></g>`) },
    keliodarbai: { code: '120', name: 'Kelio darbai', group: 'ispejamieji',
      svg: warn(`<g stroke="${BLK}" stroke-width="4" stroke-linecap="round" fill="none">
        <circle cx="42" cy="40" r="4.5" fill="${BLK}" stroke="none"/>
        <path d="M42 46 L42 60 M42 50 L54 44 M42 60 L34 76 M42 60 L52 74"/>
        <path d="M56 40 L70 52" stroke-width="5"/></g>
        <path d="M34 82 h34 l-6 -10 h-22 Z" fill="${BLK}"/>`) },
    slidu: { code: '109', name: 'Slidus kelias', group: 'ispejamieji',
      svg: warn(`<rect x="40" y="34" width="22" height="34" rx="4" fill="${BLK}"/>
        <rect x="43" y="40" width="16" height="9" fill="${WHT}"/>
        <circle cx="45" cy="70" r="4" fill="${BLK}"/><circle cx="57" cy="70" r="4" fill="${BLK}"/>
        <path d="M24 78 q6 -8 12 0 t12 0" stroke="${BLK}" stroke-width="3.4" fill="none"/>
        <path d="M64 46 q6 -8 12 0 t12 0" stroke="${BLK}" stroke-width="3.4" fill="none"/>`) },
    nelygus: { code: '110', name: 'Nelygus kelias', group: 'ispejamieji',
      svg: warn(`<path d="M22 74 q10 -30 20 0 q10 -30 20 0 q10 -30 20 0" fill="none" stroke="${BLK}" stroke-width="5" stroke-linecap="round"/>`) },
    dviKryptys: { code: '128', name: 'Eismas dviem kryptimis', group: 'ispejamieji',
      svg: warn(`<g fill="${BLK}"><path d="M40 34 l-8 12 h5 v22 h6 v-22 h5 Z"/>
        <path d="M60 78 l8 -12 h-5 v-22 h-6 v22 h-5 Z"/></g>`) },
    sviesoforasW: { code: '123', name: 'Šviesoforas', group: 'ispejamieji',
      svg: warn(`<rect x="40" y="30" width="20" height="44" rx="5" fill="${BLK}"/>
        <circle cx="50" cy="40" r="5" fill="${RED}"/><circle cx="50" cy="52" r="5" fill="${YEL}"/>
        <circle cx="50" cy="64" r="5" fill="#3fbf5f"/>`) },
    gyvunai: { code: '127', name: 'Laukiniai žvėrys', group: 'ispejamieji',
      svg: warn(`<path d="M30 74 c2 -14 6 -18 10 -22 c-2 -8 2 -14 6 -14 c1 4 3 6 6 6 c4 -4 8 -6 12 -4
        c-2 4 -1 8 -4 12 c4 6 6 14 6 22 h-6 c0 -8 -2 -12 -6 -16 c-4 4 -6 2 -10 2 c-2 6 -2 12 -2 14 Z"
        fill="${BLK}"/>`) },
    posukisKaire: { code: '101', name: 'Pavojingas posūkis (į kairę)', group: 'ispejamieji',
      svg: warn(`<path d="M56 80 V54 q0 -14 -14 -14 h-6 l0 0" fill="none" stroke="${BLK}" stroke-width="7" stroke-linecap="round"/>
        <path d="M40 30 l-14 10 l14 10 Z" fill="${BLK}"/>`) },
    posukisDesine: { code: '102', name: 'Pavojingas posūkis (į dešinę)', group: 'ispejamieji',
      svg: warn(`<path d="M44 80 V54 q0 -14 14 -14 h6" fill="none" stroke="${BLK}" stroke-width="7" stroke-linecap="round"/>
        <path d="M60 30 l14 10 l-14 10 Z" fill="${BLK}"/>`) },
    pervazaBe: { code: '131', name: 'Pervaža be užtvaro', group: 'ispejamieji',
      svg: warn(`<g fill="${BLK}"><rect x="30" y="58" width="34" height="10" rx="2"/>
        <circle cx="37" cy="72" r="4"/><circle cx="57" cy="72" r="4"/>
        <rect x="60" y="44" width="10" height="16"/><path d="M64 44 h10 v-8 h-6 Z"/>
        <rect x="34" y="48" width="8" height="10"/></g>`) },
    susiaurejimas: { code: '124', name: 'Kelio susiaurėjimas', group: 'ispejamieji',
      svg: warn(`<path d="M32 80 L44 44 M68 80 L56 44" stroke="${BLK}" stroke-width="6" fill="none" stroke-linecap="round"/>`) },
    ziedasWarn: { code: '106', name: 'Žiedinė sankryža (įspėjimas)', group: 'ispejamieji',
      svg: warn(`<g fill="none" stroke="${BLK}" stroke-width="5">
        <path d="M50 34 a20 20 0 1 0 0.1 0"/></g>
        <path d="M40 30 l-2 12 l12 -4 Z" fill="${BLK}"/><path d="M72 52 l-4 -12 l-8 10 Z" fill="${BLK}"/>
        <path d="M36 66 l12 4 l-2 -12 Z" fill="${BLK}"/>`) },

    /* ===================== PIRMUMO (priority) ========================== */
    duotiKelia: { code: '201', name: 'Duoti kelią', group: 'pirmumo',
      svg: S(`<path d="M50 88 L94 12 Q96 8 91 8 L9 8 Q4 8 6 12 Z" fill="${WHT}" stroke="${RED}" stroke-width="8" stroke-linejoin="round"/>`) },
    stop: { code: '202', name: 'STOP – nesustojus važiuoti draudžiama', group: 'pirmumo',
      svg: S(`<path d="M32 6 H68 L94 32 V68 L68 94 H32 L6 68 V32 Z" fill="${RED}"/>
        <text x="50" y="60" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="26" fill="${WHT}">STOP</text>`) },
    pagrindinis: { code: '204', name: 'Pagrindinis kelias', group: 'pirmumo',
      svg: S(`<rect x="24" y="24" width="52" height="52" transform="rotate(45 50 50)" fill="${WHT}"/>
        <rect x="30" y="30" width="40" height="40" transform="rotate(45 50 50)" fill="${YEL}"/>`) },
    pagrindinioPab: { code: '205', name: 'Pagrindinio kelio pabaiga', group: 'pirmumo',
      svg: S(`<rect x="24" y="24" width="52" height="52" transform="rotate(45 50 50)" fill="${WHT}"/>
        <rect x="30" y="30" width="40" height="40" transform="rotate(45 50 50)" fill="${YEL}"/>
        <path d="M26 74 L74 26" stroke="${BLK}" stroke-width="5"/>`) },

    /* ===================== DRAUDŽIAMIEJI (prohibitory) ================= */
    ivaziuotiDraud: { code: '301', name: 'Įvažiuoti draudžiama', group: 'draudziamieji',
      svg: S(`<circle cx="50" cy="50" r="45" fill="${RED}"/><rect x="24" y="43" width="52" height="14" rx="2" fill="${WHT}"/>`) },
    eismasDraud: { code: '302', name: 'Eismas draudžiamas', group: 'draudziamieji',
      svg: prohibit('') },
    suktiKaireDraud: { code: '321', name: 'Sukti į kairę draudžiama', group: 'draudziamieji',
      svg: prohibit(`<path d="M62 74 V52 q0 -12 -12 -12 h-8" fill="none" stroke="${BLK}" stroke-width="6" stroke-linecap="round"/>
        <path d="M46 30 l-14 10 l14 10 Z" fill="${BLK}"/>
        <path d="M22 22 L78 78" stroke="${RED}" stroke-width="8"/>`) },
    apsisuktiDraud: { code: '322', name: 'Apsisukti draudžiama', group: 'draudziamieji',
      svg: prohibit(`<path d="M62 72 V50 a12 12 0 0 0 -24 0 V60" fill="none" stroke="${BLK}" stroke-width="6" stroke-linecap="round"/>
        <path d="M38 72 l-8 -14 l16 0 Z" fill="${BLK}"/>
        <path d="M22 24 L78 76" stroke="${RED}" stroke-width="8"/>`) },
    lenktiDraud: { code: '325', name: 'Lenkti draudžiama', group: 'draudziamieji',
      svg: prohibit(`<rect x="26" y="52" width="22" height="16" rx="3" fill="${BLK}"/>
        <rect x="52" y="40" width="22" height="16" rx="3" fill="${RED}"/>
        <circle cx="31" cy="70" r="3.4" fill="${BLK}"/><circle cx="43" cy="70" r="3.4" fill="${BLK}"/>
        <circle cx="57" cy="58" r="3.4" fill="${RED}"/><circle cx="69" cy="58" r="3.4" fill="${RED}"/>`) },
    greitis50: { code: '327', name: 'Ribotas greitis (50)', group: 'draudziamieji',
      svg: prohibit(`<text x="50" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="40" fill="${BLK}">50</text>`) },
    greitis70: { code: '327', name: 'Ribotas greitis (70)', group: 'draudziamieji',
      svg: prohibit(`<text x="50" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="40" fill="${BLK}">70</text>`) },
    sustotiDraud: { code: '331', name: 'Sustoti draudžiama', group: 'draudziamieji',
      svg: S(`<circle cx="50" cy="50" r="45" fill="${BLUE}"/><circle cx="50" cy="50" r="45" fill="none" stroke="${RED}" stroke-width="8"/>
        <path d="M22 22 L78 78 M78 22 L22 78" stroke="${RED}" stroke-width="7"/>`) },
    stovetiDraud: { code: '332', name: 'Stovėti draudžiama', group: 'draudziamieji',
      svg: S(`<circle cx="50" cy="50" r="45" fill="${BLUE}"/><circle cx="50" cy="50" r="45" fill="none" stroke="${RED}" stroke-width="8"/>
        <path d="M28 72 L72 28" stroke="${RED}" stroke-width="7"/>`) },

    /* ===================== NURODOMIEJI (mandatory) ==================== */
    tiesiai: { code: '411', name: 'Leidžiama važiuoti tiesiai', group: 'nurodomieji',
      svg: mandatory(`<path d="M50 74 V34 M50 34 l-11 12 M50 34 l11 12" fill="none" stroke="${WHT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`) },
    idesine: { code: '411', name: 'Leidžiama važiuoti į dešinę', group: 'nurodomieji',
      svg: mandatory(`<path d="M36 62 h22 q8 0 8 -8 V40 M66 40 l-11 11 M66 40 l11 11" fill="none" stroke="${WHT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`) },
    ziedine: { code: '414', name: 'Žiedinė sankryža', group: 'nurodomieji',
      svg: mandatory(`<g fill="none" stroke="${WHT}" stroke-width="6"><path d="M50 30 a20 20 0 1 0 0.1 0"/></g>
        <path d="M38 28 l-2 13 l13 -5 Z" fill="${WHT}"/><path d="M74 54 l-5 -13 l-8 11 Z" fill="${WHT}"/>
        <path d="M34 66 l13 5 l-3 -13 Z" fill="${WHT}"/>`) },
    dviraciuTakas: { code: '415', name: 'Dviračių takas', group: 'nurodomieji',
      svg: mandatory(`<g fill="none" stroke="${WHT}" stroke-width="4" stroke-linecap="round">
        <circle cx="36" cy="62" r="10"/><circle cx="64" cy="62" r="10"/>
        <path d="M36 62 L49 62 L58 48 M49 62 L59 62"/><circle cx="58" cy="40" r="4" fill="${WHT}" stroke="none"/></g>`) },

    /* ===================== INFORMACINIAI (information) ================ */
    peraja: { code: '528', name: 'Pėsčiųjų perėja', group: 'informaciniai',
      svg: info(`<path d="M50 24 L78 74 H22 Z" fill="${WHT}"/>
        <g transform="translate(50 30) scale(0.8)">${person(0,0,1,BLUE)}</g>
        <path d="M40 76 h20" stroke="${BLUE}" stroke-width="3"/>`) },
    gyvenamojiZona: { code: '531', name: 'Gyvenamoji zona', group: 'informaciniai',
      svg: info(`<path d="M22 52 L36 38 L50 52 V72 H22 Z" fill="${WHT}"/>
        <rect x="52" y="58" width="26" height="12" rx="3" fill="${WHT}"/>
        <circle cx="58" cy="72" r="3.4" fill="${WHT}"/><circle cx="72" cy="72" r="3.4" fill="${WHT}"/>
        <g transform="translate(40 44) scale(0.5)">${person(0,0,1,WHT)}</g>`) },
    automagistrale: { code: '550', name: 'Automagistralė', group: 'informaciniai',
      svg: info(`<path d="M30 78 L44 30 h12 L70 78 Z" fill="none" stroke="${WHT}" stroke-width="4"/>
        <rect x="46" y="36" width="8" height="7" fill="${WHT}"/><rect x="44" y="50" width="12" height="8" fill="${WHT}"/>
        <rect x="41" y="66" width="18" height="9" fill="${WHT}"/>`, GRN) },
    vienpusis: { code: '534', name: 'Vienpusis eismas', group: 'informaciniai',
      svg: infoWide(`<path d="M22 50 H70 M70 50 l-12 -9 M70 50 l-12 9" fill="none" stroke="${WHT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`) },
  };

  return signs;
})();

/* ---------------------------------------------------------------------------
   Official Lithuanian sign graphics (Wikimedia Commons, KET numbering) attach
   as .img; the drawn SVG above stays as a fallback for any key without a file.
   KET_SIGN_HTML(id) is what the app renders.
   ------------------------------------------------------------------------- */
(function () {
  var M = {"perejaWarn":"perejaWarn.png","vaikai":"vaikai.png","dviratininkai":"dviratininkai.png","keliodarbai":"keliodarbai.png","slidu":"slidu.png","nelygus":"nelygus.png","sviesoforasW":"sviesoforasW.png","gyvunai":"gyvunai.png","posukisKaire":"posukisKaire.png","posukisDesine":"posukisDesine.png","pervazaBe":"pervazaBe.png","susiaurejimas":"susiaurejimas.png","ziedasWarn":"ziedasWarn.png","duotiKelia":"duotiKelia.png","stop":"stop.png","pagrindinis":"pagrindinis.png","pagrindinioPab":"pagrindinioPab.png","ivaziuotiDraud":"ivaziuotiDraud.png","eismasDraud":"eismasDraud.png","suktiKaireDraud":"suktiKaireDraud.png","apsisuktiDraud":"apsisuktiDraud.png","lenktiDraud":"lenktiDraud.png","sustotiDraud":"sustotiDraud.png","stovetiDraud":"stovetiDraud.png","tiesiai":"tiesiai.png","idesine":"idesine.png","dviraciuTakas":"dviraciuTakas.png","peraja":"peraja.png","gyvenamojiZona":"gyvenamojiZona.png","automagistrale":"automagistrale.png","vienpusis":"vienpusis.png"};
  var BASE = 'assets/signs/';
  for (var k in M) { if (window.KET_SIGNS[k]) window.KET_SIGNS[k].img = BASE + M[k]; }
  window.KET_SIGN_HTML = function (id) {
    var s = window.KET_SIGNS[id];
    if (!s) return '';
    if (s.img) return '<img class="signimg" src="' + s.img + '" alt="' + String(s.name || '').replace(/"/g, '') + '" loading="lazy">';
    return s.svg;
  };
})();
