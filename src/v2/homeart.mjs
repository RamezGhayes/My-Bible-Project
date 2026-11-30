// Flat illustrations for the home page cards (viewBox 320 x 200). Our own drawings in the site palette.
// Rules: geometric and quiet, no people's faces, never any depiction of Christ.
const C = { ink: '#17191E', navy: '#1F2A44', crim: '#8C2F1E', gold: '#C9A45C', gold2: '#E6CF98', sand: '#EFE3C8', paper: '#FAF7F2', sage: '#3B5E47', sage2: '#7FA287', sky: '#DCE6EE', sea: '#5F8FB0', sea2: '#2F5D7C', clay: '#B8653A' };
const svg = (label, inner) => `<svg class="hp-art" viewBox="0 0 320 200" role="img" aria-label="${label}">${inner}</svg>`;

export const ART = {
  // an open Bible on a reading stand
  bible: svg('كتاب مقدس مفتوح', `
<rect x="0" y="150" width="320" height="50" fill="${C.sand}"/>
<path d="M120 196h80l-12-58h-56z" fill="${C.clay}"/><path d="M132 138h56l-4-10h-48z" fill="#9A5530"/>
<path d="M160 70c-22-12-52-15-78-10v66c26-5 56-2 78 10z" fill="${C.paper}"/>
<path d="M160 70c22-12 52-15 78-10v66c-26-5-56-2-78 10z" fill="#fff"/>
<path d="M160 70v66" stroke="${C.gold}" stroke-width="2"/>
<g stroke="${C.ink}" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"><path d="M96 78h48M96 90h50M96 102h44M96 114h48"/><path d="M176 80h50M176 92h46M176 104h50M176 116h40"/></g>
<path d="M200 66v40l6-5 6 5V62" fill="${C.crim}"/>
<circle cx="262" cy="46" r="16" fill="${C.gold2}"/><path d="M262 20v8M262 64v8M236 46h8M280 46h8" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>`),

  // sunrise over hills, a cup: the daily quiet time
  today: svg('شروق الشمس فوق التلال', `
<rect width="320" height="200" fill="#F6E7CF"/>
<circle cx="160" cy="132" r="46" fill="${C.gold}"/>
<g stroke="${C.gold}" stroke-width="4" stroke-linecap="round"><path d="M160 64v-16M108 84l-11-11M212 84l11-11M90 128H74M230 128h16"/></g>
<path d="M0 140c40-24 80-24 120-6s80 18 120 0 60-16 80-10v76H0z" fill="${C.sage2}"/>
<path d="M0 166c50-18 110-18 160-4s110 12 160-4v42H0z" fill="${C.sage}"/>
<path d="M236 150h40v22a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16z" fill="${C.paper}"/><path d="M276 158h6a7 7 0 0 1 0 14h-6" fill="none" stroke="${C.paper}" stroke-width="4"/>
<path d="M248 140c-4-6 4-8 0-14M260 140c-4-6 4-8 0-14" stroke="${C.paper}" stroke-width="3" stroke-linecap="round" fill="none"/>`),

  // a winding road with milestones: the overview series
  road: svg('طريق متعرج بعلامات', `
<rect width="320" height="200" fill="#E7ECF3"/>
<path d="M0 120l60-40 50 30 60-56 70 50 80-40v136H0z" fill="#BCC8D8"/>
<path d="M150 200c0-30 90-30 90-58s-110-22-110-50 70-24 70-44" fill="none" stroke="${C.paper}" stroke-width="22" stroke-linecap="round"/>
<path d="M150 200c0-30 90-30 90-58s-110-22-110-50 70-24 70-44" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="8 10" stroke-linecap="round"/>
<g><circle cx="196" cy="172" r="9" fill="${C.crim}"/><circle cx="232" cy="136" r="9" fill="${C.navy}"/><circle cx="148" cy="98" r="9" fill="${C.sage}"/><circle cx="192" cy="56" r="9" fill="${C.clay}"/></g>
<path d="M200 48V16" stroke="${C.ink}" stroke-width="3"/><path d="M200 16h26l-7 8 7 8h-26z" fill="${C.crim}"/>`),

  // a folded map with a pin and compass: explore
  map: svg('خريطة مطوية ودبوس', `
<rect width="320" height="200" fill="#E3EBE4"/>
<path d="M70 40l60-16 60 16 60-16v136l-60 16-60-16-60 16z" fill="${C.paper}"/>
<path d="M130 24v136M190 40v136" stroke="${C.ink}" stroke-opacity=".12" stroke-width="2"/>
<path d="M70 110c30-10 40 20 70 6s40-30 70-10 30 10 40 4v46l-60 16-60-16-60 16z" fill="#CFDCE4"/>
<path d="M92 70c24 6 40 30 64 22s34-30 60-18 24 30 30 32" fill="none" stroke="${C.crim}" stroke-width="3" stroke-dasharray="6 7" stroke-linecap="round"/>
<path d="M226 62c0-14 22-14 22 0 0 12-11 22-11 22s-11-10-11-22z" fill="${C.crim}"/><circle cx="237" cy="62" r="4" fill="${C.paper}"/>
<circle cx="98" cy="146" r="16" fill="${C.navy}"/><path d="M98 134l5 12-5 12-5-12z" fill="${C.gold2}"/>`),

  // a signpost: start here
  start: svg('لافتة طريق', `
<rect width="320" height="200" fill="#F3E6DC"/>
<path d="M0 162c60-12 120-12 180-4s100 6 140 0v42H0z" fill="#D9BBA4"/>
<rect x="154" y="44" width="10" height="132" rx="3" fill="${C.ink}"/>
<path d="M164 56h76l14 14-14 14h-76z" fill="${C.crim}"/>
<path d="M154 98H90l-14 14 14 14h64z" fill="${C.navy}"/>
<path d="M180 70h44M100 112h40" stroke="${C.paper}" stroke-width="4" stroke-linecap="round"/>
<circle cx="60" cy="50" r="14" fill="${C.gold2}"/>`),

  // a calendar page with a small sun: one chapter a day
  daily: svg('ورقة تقويم', `
<rect width="320" height="200" fill="#EFE9F3"/>
<rect x="104" y="36" width="112" height="132" rx="12" fill="#fff"/>
<path d="M104 48a12 12 0 0 1 12-12h88a12 12 0 0 1 12 12v22H104z" fill="#4B3D63"/>
<rect x="130" y="26" width="8" height="22" rx="4" fill="${C.ink}"/><rect x="182" y="26" width="8" height="22" rx="4" fill="${C.ink}"/>
<g fill="#4B3D63" fill-opacity=".18"><rect x="120" y="86" width="16" height="14" rx="3"/><rect x="144" y="86" width="16" height="14" rx="3"/><rect x="168" y="86" width="16" height="14" rx="3"/><rect x="120" y="108" width="16" height="14" rx="3"/><rect x="168" y="108" width="16" height="14" rx="3"/><rect x="192" y="108" width="16" height="14" rx="3"/><rect x="120" y="130" width="16" height="14" rx="3"/><rect x="144" y="130" width="16" height="14" rx="3"/></g>
<rect x="144" y="108" width="16" height="14" rx="3" fill="${C.crim}"/>
<circle cx="250" cy="150" r="20" fill="${C.gold}"/><path d="M250 118v8M250 174v8M218 150h8M274 150h8" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>`),

  // a dictionary page with Arabic letters: the glossary
  glossary: svg('صفحة قاموس', `
<rect width="320" height="200" fill="#E6EEF0"/>
<path d="M90 40h120a10 10 0 0 1 10 10v116H100a10 10 0 0 1-10-10z" fill="#fff"/>
<path d="M90 156a10 10 0 0 0 10 10h120" fill="none" stroke="${C.sea2}" stroke-width="4"/>
<text x="196" y="96" font-family="'Noto Naskh Arabic',serif" font-size="44" fill="${C.sea2}" text-anchor="end">أ ب</text>
<g stroke="${C.ink}" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"><path d="M112 118h84M112 132h72M112 146h80"/></g>
<circle cx="244" cy="70" r="22" fill="none" stroke="${C.crim}" stroke-width="6"/><path d="M260 86l20 20" stroke="${C.crim}" stroke-width="8" stroke-linecap="round"/>`),

  // creation: sun, moon, stars, land, a tree, water
  genesis: svg('الشمس والقمر والنجوم والأرض', `
<rect width="320" height="200" fill="#17203A"/>
<rect y="0" width="160" height="200" fill="#F4E2B8"/>
<circle cx="96" cy="58" r="24" fill="${C.gold}"/>
<path d="M232 44a22 22 0 1 0 22 30 18 18 0 1 1-22-30z" fill="${C.gold2}"/>
<g fill="${C.paper}"><circle cx="200" cy="30" r="2.5"/><circle cx="276" cy="24" r="2"/><circle cx="290" cy="70" r="2.5"/><circle cx="186" cy="80" r="2"/><circle cx="250" cy="96" r="1.8"/></g>
<path d="M0 140c60-20 120-20 180 0s100 14 140 6v54H0z" fill="${C.sage}"/>
<path d="M0 172c80-14 160-14 320 0v28H0z" fill="${C.sea}"/>
<rect x="64" y="108" width="8" height="34" fill="#6B4A2E"/><circle cx="68" cy="100" r="22" fill="${C.sage2}"/>`),

  // the sea parted, a dry path between two walls of water
  exodus: svg('البحر منشق وطريق يابس', `
<rect width="320" height="200" fill="#F1DCC0"/>
<circle cx="160" cy="40" r="18" fill="${C.gold}" opacity=".85"/>
<path d="M0 60c30-8 60 6 80 0s30 8 40 0l12 140H0z" fill="${C.sea2}"/>
<path d="M320 60c-30-8-60 6-80 0s-30 8-40 0l-12 140h132z" fill="${C.sea2}"/>
<path d="M0 84c30-8 60 6 80 0s30 8 42 0M320 84c-30-8-60 6-80 0s-30 8-42 0" stroke="${C.sea}" stroke-width="8" fill="none"/>
<path d="M132 200l14-120h28l14 120z" fill="#D8BC8E"/>
<g stroke="#B99A68" stroke-width="3" stroke-linecap="round"><path d="M156 110v8M164 132v8M154 156v8M166 178v8"/></g>`),

  // a star over a small town at night: the birth narratives (no figure is drawn)
  nativity: svg('نجم فوق بلدة صغيرة', `
<rect width="320" height="200" fill="#1F2A44"/>
<g fill="${C.paper}" opacity=".7"><circle cx="40" cy="30" r="2"/><circle cx="90" cy="60" r="1.6"/><circle cx="270" cy="40" r="2"/><circle cx="240" cy="80" r="1.5"/><circle cx="30" cy="90" r="1.5"/></g>
<path d="M160 22l6 18 18 6-18 6-6 18-6-18-18-6 18-6z" fill="${C.gold2}"/>
<path d="M160 70v40" stroke="${C.gold2}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 5"/>
<path d="M0 150c60-14 120-14 180-6s100 8 140 0v56H0z" fill="#2C3A5C"/>
<g fill="#C9B58A"><rect x="98" y="122" width="40" height="34"/><path d="M94 124l24-20 24 20z" fill="#A8925F"/><rect x="146" y="112" width="48" height="44"/><path d="M142 114l28-22 28 22z" fill="#A8925F"/><rect x="202" y="128" width="34" height="28"/></g>
<g fill="${C.gold}"><rect x="112" y="134" width="10" height="12"/><rect x="164" y="128" width="12" height="14"/><rect x="214" y="138" width="9" height="10"/></g>`)
};
