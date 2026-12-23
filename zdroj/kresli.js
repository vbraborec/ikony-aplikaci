// Kreslí ikony web appů jako SVG 512 × 512 (celoplošný barevný čtverec s přechodem, bílý piktogram uprostřed).
'use strict';
const fs = require('fs');
const path = require('path');
const VYSTUP = process.argv[2];

// Tah piktogramu: bílá, zaoblené konce.
const T = 'fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"';
const V = 'fill="#fff"';

function svetlejsi(hex, o) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((x) => Math.round(x + (255 - x) * o));
  return '#' + c.map((x) => x.toString(16).padStart(2, '0')).join('');
}

const IKONY = {
  // Registr klientů: dva lidé
  'registr': ['#0B7A75', `
    <circle cx="206" cy="196" r="50" ${T}/>
    <path d="M110 372c0-58 43-100 96-100s96 42 96 100" ${T}/>
    <circle cx="322" cy="206" r="42" ${T}/>
    <path d="M318 286c50 0 86 36 86 86" ${T}/>`],
  // Registr zaměstnanců: průkaz s osobou
  'registr-zamestnancu': ['#4A3F8C', `
    <rect x="116" y="150" width="280" height="220" rx="30" ${T}/>
    <path d="M226 132h60" ${T}/>
    <circle cx="196" cy="240" r="32" ${T}/>
    <path d="M150 324c6-28 24-42 46-42s40 14 46 42" ${T}/>
    <path d="M286 236h70M286 290h56" ${T}/>`],
  // Správa oprávnění: štít s klíčovou dírkou
  'registr-projektu': ['#37474F', `
    <path d="M256 112l124 46v86c0 80-52 136-124 160-72-24-124-80-124-160v-86z" ${T}/>
    <circle cx="256" cy="236" r="30" ${V}/>
    <path d="M256 250v66" ${T}/>`],
  // Rozcestník: ukazatel se dvěma směrovkami
  'prirucka': ['#2F4B9B', `
    <path d="M256 120v276M206 396h100" ${T}/>
    <path d="M256 150h104l34 34-34 34H256z" ${T}/>
    <path d="M256 246H152l-34 34 34 34h104z" ${T}/>`],
  // Moje projekty: deska s úkoly
  'moje-projekty': ['#D35400', `
    <rect x="140" y="132" width="232" height="268" rx="28" ${T}/>
    <path d="M216 120h80v40h-80z" ${T}/>
    <path d="M180 226l20 20 34-38M268 228h66M180 318l20 20 34-38M268 320h66" ${T}/>`],
  // Úhrady: účtenka s Kč
  'uhrady': ['#B7791F', `
    <path d="M150 116h212v284l-35-24-35 24-36-24-35 24-36-24-35 24z" ${T}/>
    <text x="256" y="292" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="104" fill="#fff">Kč</text>`],
  // Řízená dokumentace: dokument s ohnutým rohem a fajfkou
  'rizena-dokumentace': ['#8C2F6B', `
    <path d="M160 112h132l68 68v220H160z" ${T}/>
    <path d="M292 112v68h68" ${T}/>
    <path d="M206 300l34 34 68-76" ${T}/>`],
  // Kalendáře pracovišť: kalendář
  'kalendare-pracovist': ['#1D5E78', `
    <rect x="120" y="146" width="272" height="240" rx="30" ${T}/>
    <path d="M120 214h272M190 116v56M322 116v56" ${T}/>
    <circle cx="190" cy="268" r="16" ${V}/><circle cx="256" cy="268" r="16" ${V}/><circle cx="322" cy="268" r="16" ${V}/>
    <circle cx="190" cy="328" r="16" ${V}/><circle cx="256" cy="328" r="16" ${V}/>`],
  // Denní záznamy: sešit s tužkou
  'denni-zaznamy': ['#6B3FA0', `
    <rect x="136" y="122" width="200" height="270" rx="24" ${T}/>
    <path d="M136 182h-20M136 256h-20M136 330h-20" ${T}/>
    <path d="M184 190h104M184 246h80" ${T}/>
    <path d="M402 214l-92 132-38 14 6-40 92-132z" ${T}/>`],
  // Moje plány (Termíny IP): terč se šipkou
  'terminy-ip': ['#2E75B6', `
    <circle cx="246" cy="266" r="132" ${T}/>
    <circle cx="246" cy="266" r="72" ${T}/>
    <circle cx="246" cy="266" r="18" ${V}/>
    <path d="M250 262l120-120M330 142h44v44" ${T}/>`],
  // Vytíženost: sloupcový graf
  'vytizenost': ['#3949AB', `
    <path d="M120 396h272" ${T}/>
    <path d="M160 396V286M226 396V206M292 396V246M358 396V146" fill="none" stroke="#fff" stroke-width="40" stroke-linecap="round"/>`],
  // Přehled plateb: banka
  'preposilani-plateb': ['#2F6F4F', `
    <path d="M118 198l138-78 138 78z" ${T}/>
    <path d="M160 238v112M226 238v112M286 238v112M352 238v112" ${T}/>
    <path d="M118 392h276" ${T}/>`],
  // Kniha oprav: klíč
  'kniha-oprav': ['#6D4C41', `
    <path d="M330 120a74 74 0 0 0-84 98L130 334a34 34 0 0 0 48 48l116-116a74 74 0 0 0 98-84l-46 46-44-10-10-44z" ${T}/>`],
  // Docházka DS Chodov: člověk s fajfkou (příchod) a lžíce s vidličkou ne – jen docházka a oběd jako talíř
  'dochazka-strava': ['#C62828', `
    <circle cx="214" cy="190" r="56" ${T}/>
    <path d="M110 390c0-62 46-108 104-108 26 0 50 9 68 25" ${T}/>
    <path d="M300 340l36 36 70-80" ${T}/>`],
  // Výdej obědů STD Chodov: talíř, vidlička, nůž
  'obedy-dps': ['#1E6FD9', `
    <circle cx="256" cy="262" r="74" ${T}/>
    <circle cx="256" cy="262" r="34" ${T}/>
    <path d="M100 132v74M126 132v74M152 132v74" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
    <path d="M100 200c0 24 10 38 26 38s26-14 26-38M126 238v164" ${T}/>
    <path d="M396 402V132c-26 16-34 52-34 92 0 22 14 34 34 34" ${T}/>`],
  // Vojtův úkolníček: zaškrtávací políčko
  'vojtuv-ukolnicek': ['#00838F', `
    <path d="M356 256v96a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V188a32 32 0 0 1 32-32h132" ${T}/>
    <path d="M196 248l60 60 152-168" ${T}/>`],
  // Newsletter: obálka
  'newsletter': ['#C2185B', `
    <rect x="112" y="156" width="288" height="204" rx="28" ${T}/>
    <path d="M124 176l132 104 132-104" ${T}/>`],
  // Fotky: fotoaparát, v objektivu hlava a ramena
  'fotky': ['#8E3B74', `
    <path d="M142 172h52l26-40h72l26 40h52a32 32 0 0 1 32 32v144a32 32 0 0 1-32 32H142a32 32 0 0 1-32-32V204a32 32 0 0 1 32-32z" ${T}/>
    <circle cx="256" cy="272" r="74" ${T}/>
    <circle cx="256" cy="252" r="21" ${V}/>
    <path d="M214 312c4-22 21-34 42-34s38 12 42 34a58 58 0 0 1-84 0z" ${V}/>`]
};

fs.mkdirSync(VYSTUP, { recursive: true });
let nahled = '<!doctype html><meta charset="utf-8"><body style="font-family:Segoe UI,Arial;background:#f5f6f8;margin:24px">' +
  '<div style="display:flex;flex-wrap:wrap;gap:28px">';
Object.keys(IKONY).forEach((k) => {
  const [barva, obsah] = IKONY[k];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs><linearGradient id="g-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${svetlejsi(barva, 0.18)}"/><stop offset="1" stop-color="${barva}"/></linearGradient></defs>
  <rect width="512" height="512" fill="url(#g-${k})"/>${obsah}
</svg>`;
  fs.writeFileSync(path.join(VYSTUP, k + '.svg'), svg);
  fs.writeFileSync(path.join(VYSTUP, k + '.html'),
    '<!doctype html><html><body style="margin:0;overflow:hidden">' + svg + '</body></html>');
  nahled += `<figure style="margin:0;text-align:center;font-size:13px"><div style="width:120px;height:120px;border-radius:28px;overflow:hidden">` +
    svg.replace('width="512" height="512"', 'width="120" height="120"') + `</div><figcaption>${k}</figcaption></figure>`;
});
fs.writeFileSync(path.join(VYSTUP, 'nahled.html'), nahled + '</div></body>');
console.log(Object.keys(IKONY).join(' '));
