// Shared page shell and small view helpers for the v2 design.
import { config, esc, up, ar } from '../lib.mjs';
import { LI } from './icons.mjs';
export { LI };
// Fonts are self-hosted (assets/fonts, OFL): IBM Plex Sans Arabic (interface), Amiri (scripture), Inter (English & figures).

export const IC = {
  back: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  chev: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
  close: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  menu: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  up: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>',
  read: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v15H5.5A1.5 1.5 0 0 0 4 20.5zM4 20.5V5.5"/></svg>',
  list: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  map: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
  person: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="10" r="2.6"/><path d="M8.5 16c.6-1.6 2-2.4 3.5-2.4s2.9.8 3.5 2.4"/></svg>',
  home: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v15H5.5A1.5 1.5 0 0 0 4 20.5zM4 20.5V5.5"/></svg>',
  search: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
  time: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18"/><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/></svg>',
  shelf: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4v16M9 4v16M13.5 5l4 15M3 20h18"/></svg>',
  web: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="7" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M8.2 7l7.5.2M7.2 8.2l3.8 7.7M16.8 9.2L13 15.8"/></svg>',
  key: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M17 12v3.5M20 12v2.5"/></svg>',
  cross: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M6.5 8.5h11"/></svg>',
  pen: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
  pray: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M8 8h8"/><path d="M5 21h14"/></svg>',
  q: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"/></svg>',
  col: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9l9-5 9 5M5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/></svg>',
  bulb: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6V16h5.4v-.5c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3z"/></svg>',
  print: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/></svg>',
  check: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};

// Global navigation (editorial redesign, v6). One list drives the desktop sidebar, the tablet drawer and the mobile bar.
// key, href, label, Lucide icon
export const SECTIONS = [
  ['home', 'index.html', 'الرئيسية', 'home'],
  ['bible', 'bible.html', 'الكتاب المقدس', 'bible'],
  ['plans', 'plans.html', 'الخلوة والقراءة', 'sun'],
  ['explore', 'explore.html', 'استكشف', 'explore'],
  ['topics', 'topics.html', 'الدراسات والموضوعات', 'studies'],
  ['library', 'library.html', 'المكتبة', 'library'],
  ['search', 'search.html', 'البحث', 'search'],
  ['account', 'account.html', 'حسابي', 'user'],
];
const MOBILE = [['home', 'الرئيسية'], ['bible', 'الكتاب'], ['plans', 'الخلوة'], ['explore', 'استكشف'], ['account', 'حسابي']];
// Older page keys fold into the sections for the "current page" mark.
export const NAVKEY = { home: 'home', ot: 'bible', nt: 'bible', bible: 'bible', overview: 'bible', book: 'bible', plans: 'plans', today: 'plans', people: 'explore', maps: 'explore', explore: 'explore', topics: 'topics', library: 'library', search: 'search', account: 'account', login: 'account' };
export const TOPNAV = SECTIONS.map(([k, h, l]) => [h, k, l]);
export const BRAND = '<svg class="bm" viewBox="0 0 40 32" aria-hidden="true"><path d="M20 7c-4-3-10-4-16-3v22c6-1 12 0 16 3 4-3 10-4 16-3V4c-6-1-12 0-16 3z"/><path d="M20 7v22"/><path d="M8 10c3 0 6 .5 8 1.6M8 15c3 0 6 .5 8 1.6M24 11.6c2-1.1 5-1.6 8-1.6M24 16.6c2-1.1 5-1.6 8-1.6" opacity=".55"/></svg>';

// Breadcrumbs: [[label, href?], ...]
export const crumbs = (list) => list?.length ? `<nav class="bcrumbs" aria-label="مسار التنقل"><ol>${list.map(([l, h], i) => `<li>${h && i < list.length - 1 ? `<a href="${h}">${l}</a>` : `<span${i === list.length - 1 ? ' aria-current="page"' : ''}>${l}</span>`}</li>`).join('')}</ol></nav>` : '';

// theme 'modern' (homepage previews, Nov 2026): loads only fonts + v2 base + modern.css, nothing from v3/v5/editorial.
export function page({ title, depth = 0, nav = null, body, cls = '', after = '', head = '', trail = null, noSearchOverlay = false, theme = 'editorial', homeHref = 'index.html' }) {
  const M = theme === 'modern';
  const u = up(depth);
  const sec = NAVKEY[nav] || nav;
  const full = title ? `${title} · ${config.nameAr} | ${config.nameEn}` : `${config.nameAr} | ${config.nameEn} · ${config.tagline}`;
  const side = `<aside id="side" aria-label="التنقل الرئيسي">
<div class="sb-head"><a class="sb-brand" href="${u}${homeHref}">${BRAND}<span class="sb-tx"><b>${esc(config.nameAr)}</b><small>${esc(config.tagline)}</small></span></a></div>
<nav class="sb-nav"><ul>${SECTIONS.map(([k, h, l, i]) => `<li><a href="${u}${k === 'home' ? homeHref : h}"${k === sec ? ' aria-current="page"' : ''}${k === 'search' ? ' data-search-link' : ''} title="${l}">${LI(i)}<span${k === 'account' ? ' data-acct-label' : ''}>${l}</span></a></li>`).join('')}</ul></nav>
<div class="sb-foot"><p class="sb-note">النص: ${esc(config.bibleVersion)}</p><button type="button" class="sb-min" data-sbmin aria-label="طيّ القائمة الجانبية" aria-pressed="false">${LI('collapse', 'i-min')}${LI('expand', 'i-max')}<span>طيّ القائمة</span></button></div>
</aside>`;
  const top = `<header id="topbar"><div class="tb-in">
<button type="button" class="tb-ic tb-menu" data-sbopen aria-label="القائمة" aria-controls="side" aria-expanded="false">${LI('menu')}</button>
<a class="tb-brand" href="${u}${homeHref}">${BRAND}<b>${esc(config.nameAr)}</b></a>
<div class="tb-ctx">${crumbs(trail)}</div>
<button type="button" class="tb-search" data-search aria-label="بحث">${LI('search')}<span>ابحث في الكتاب والدراسات</span><kbd>/</kbd></button>
<button type="button" class="tb-ic tb-s2" data-search aria-label="بحث">${LI('search')}</button>
<a class="tb-ic tb-acc" href="${u}account.html" data-acct aria-label="حسابي"${sec === 'account' ? ' aria-current="page"' : ''}>${LI('user')}</a>
</div></header>`;
  const bnav = `<nav id="bnav" aria-label="التنقل السفلي">${MOBILE.map(([k, l]) => { const s = SECTIONS.find((x) => x[0] === k); return `<a href="${u}${k === 'home' ? homeHref : s[1]}"${k === sec ? ' aria-current="page"' : ''}>${LI(s[3])}<span>${l}</span></a>`; }).join('')}</nav>`;
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="${M ? '#F6F5F1' : '#F7F2E8'}">
<title>${esc(full)}</title>
<meta name="description" content="${esc(config.description)}">
<meta name="application-name" content="${esc(config.nameEn)}">
<meta property="og:site_name" content="${esc(config.nameAr)} | ${esc(config.nameEn)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(config.description)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_AR">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${u}assets/icon.svg" type="image/svg+xml">
<link rel="manifest" href="${u}manifest.webmanifest">
<link rel="apple-touch-icon" href="${u}assets/icon-192.png">
<link rel="preload" href="${u}assets/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${u}assets/fonts/amiri-arabic-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u}assets/fonts.css">
<link rel="stylesheet" href="${u}assets/v2.css">
${M ? `${head}
<link rel="stylesheet" href="${u}assets/modern.css">` : `<link rel="stylesheet" href="${u}assets/v3.css">
<link rel="stylesheet" href="${u}assets/v5.css">
${head}
<link rel="stylesheet" href="${u}assets/editorial.css">`}
<script>try{if(localStorage.getItem('bs:sbmin')==='1')document.documentElement.classList.add('sb-min')}catch(e){}</script>
</head>
<body class="${M ? 'me' : 'ed'} ${cls}" data-root="${u}" data-auth="${esc(JSON.stringify(config.auth || {}))}">
<a class="skip" href="#main">تخطَّ إلى المحتوى</a>
${side}
<div class="sb-scrim" data-sbclose hidden></div>
<div id="shell">
${top}
<div id="app"><main class="main" id="main" tabindex="-1">
${body}
</main></div>
</div>
${bnav}
${after}
${noSearchOverlay ? '' : `<div class="srch" id="srch" hidden role="dialog" aria-modal="true" aria-label="بحث"><div class="sbox"><div class="sin">${IC.search}<input type="search" id="sq" placeholder="ابحث عن سفر، أو أصحاح، أو شخصية، أو اكتب شاهداً مثل يو ٣: ١٦" autocomplete="off" enterkeyhint="search" aria-label="بحث"><button type="button" data-sclose aria-label="إغلاق">${IC.close}</button></div><div class="sres" id="sres"></div></div></div>`}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="${u}assets/v2.js"></script>
${M ? '' : `<script src="${u}assets/v3.js"></script>
<script src="${u}assets/v5.js"></script>
`}<script src="${u}assets/editorial.js"></script>
<script type="module" src="${u}assets/account.js"></script>
</body>
</html>`;
}

// Shared editorial components (server-rendered).
export const pageHeader = ({ eyebrow = '', title, lead = '', actions = '', cls = '' }) =>
  `<header class="phead ${cls}">${eyebrow ? `<p class="ebrow">${eyebrow}</p>` : ''}<h1>${title}</h1>${lead ? `<p class="phead-lead">${lead}</p>` : ''}${actions ? `<div class="phead-act">${actions}</div>` : ''}</header>`;
export const button = (label, href, { kind = 'primary', icon = '', attrs = '' } = {}) =>
  `<a class="btn-${kind}" href="${href}" ${attrs}>${icon ? LI(icon) : ''}<span>${label}</span></a>`;
export const sectionHead = (title, { sub = '', more = '', moreHref = '' } = {}) =>
  `<div class="sechead"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${more ? `<a class="btn-text" href="${moreHref}">${more}${LI('chevL')}</a>` : ''}</div>`;
export const featureCard = ({ href, icon, title, text, meta = '', cls = '' }) =>
  `<a class="fcard ${cls}" href="${href}"><span class="fcard-ic">${LI(icon)}</span><span class="fcard-tx"><b>${title}</b><span>${text}</span>${meta ? `<small>${meta}</small>` : ''}</span>${LI('chevL', 'fcard-go')}</a>`;
export const emptyState = ({ icon = 'bookmark', title, text, action = '' }) =>
  `<div class="empty">${LI(icon)}<b>${title}</b><p>${text}</p>${action}</div>`;

export const header = ({ back, title, end = '<span style="width:44px"></span>', backLabel = 'رجوع' }) =>
  `<header class="sh"><a class="b" href="${back}" aria-label="${backLabel}">${IC.back}</a><span class="t">${title}</span>${end}</header>`;

// Plain text from authored strings, then cut on a word boundary.
export const plain = (s) => String(s ?? '').replace(/\*\*/g, '');
export function clip(s, n) {
  const t = plain(s);
  if (t.length <= n) return t;
  return t.slice(0, n).replace(/\s+\S*$/, '') + '…';
}
export const firstSentences = (s, min = 90) => {
  const parts = plain(s).split(/(?<=[.؟!])\s+/);
  let out = '';
  for (const p of parts) { out += (out ? ' ' : '') + p; if (out.length >= min) break; }
  return out;
};
export const countWord = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n <= 10 ? `${ar(n)} ${few}` : `${ar(n)} ${many}`);
export const chWord = (n) => countWord(n, 'أصحاح واحد', 'أصحاحان', 'أصحاحات', 'أصحاحاً');
export const bkWord = (n) => countWord(n, 'سفر واحد', 'سفران', 'أسفار', 'سفراً');
export const vWord = (n) => countWord(n, 'آية واحدة', 'آيتان', 'آيات', 'آية');
export const secWord = (n) => countWord(n, 'قسم واحد', 'قسمان', 'أقسام', 'قسماً');
