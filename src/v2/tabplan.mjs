// v13 tabernacle plan (Dec 2026): to scale (9 px = 1 cubit), east on the right so the walk reads right to left like Arabic.
// 100 x 50 cubit court with 60 pillars (one every 5 cubits), 30 x 10 tent with 48 boards, furniture in its biblical place
// (Exod 25-27, 30, 40). The classic reconstruction puts the Most Holy Place at the centre of the west half and the altar at
// the centre of the east half; Exodus does not fix those two positions, so the page says so.
// Each piece keeps the old hooks (class "it", data-it) so the existing panel script still opens its panel.
import { esc } from '../lib.mjs';

export const POS = { gate: [950, 265], altar: [725, 265], laver: [590, 265], table: [392, 233], lamp: [392, 297], incense: [347, 265], veil: [320, 265], ark: [275, 265] };
const PIN = { gate: [950, 150], altar: [725, 205], laver: [590, 215], table: [420, 186], lamp: [420, 352], incense: [357, 186], veil: [320, 352], ark: [275, 186] };

const DEFS = `<defs>
<linearGradient id="t13g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E3A1"/><stop offset=".45" stop-color="#C79A3B"/><stop offset="1" stop-color="#E8C66C"/></linearGradient>
<linearGradient id="t13b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D8A274"/><stop offset=".5" stop-color="#8E5A33"/><stop offset="1" stop-color="#B57B4C"/></linearGradient>
<linearGradient id="t13g2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B8892E"/><stop offset=".35" stop-color="#F6E3A1"/><stop offset=".7" stop-color="#C79A3B"/><stop offset="1" stop-color="#9C7428"/></linearGradient>
<linearGradient id="t13b2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7A4A2A"/><stop offset=".4" stop-color="#D8A274"/><stop offset="1" stop-color="#6E4325"/></linearGradient>
<linearGradient id="t13s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A9A9A"/><stop offset=".5" stop-color="#F2F2F2"/><stop offset="1" stop-color="#9A9A9A"/></linearGradient>
<radialGradient id="t13gl"><stop offset="0" stop-color="#FFF6D6" stop-opacity="1"/><stop offset="1" stop-color="#FFF6D6" stop-opacity="0"/></radialGradient>
<pattern id="t13sand" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#E9DFC8"/><circle cx="3" cy="4" r=".9" fill="#D6C7A6"/><circle cx="10" cy="10" r=".7" fill="#D6C7A6"/></pattern>
<pattern id="t13wv" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#F4EFE4"/><rect width="12" height="3" fill="#2F4A7A"/><rect y="3" width="12" height="2" fill="#6E3A6E"/><rect y="5" width="12" height="2" fill="#A63A2E"/></pattern>
<pattern id="t13cb" width="44" height="40" patternUnits="userSpaceOnUse"><rect width="44" height="40" fill="#2C3F6B"/><rect y="17" width="44" height="3" fill="#6E3A6E"/><rect y="21" width="44" height="2" fill="#A63A2E"/><path d="M8 12q7 -9 14 0q7 -9 14 0" fill="none" stroke="#D9B66A" stroke-width="1.4"/><circle cx="22" cy="11" r="1.8" fill="#D9B66A"/></pattern>
</defs>`;

const FURN = {
  gate: '<g><rect x="946" y="175" width="8" height="180" fill="#FFFFFF"/><rect x="946" y="175" width="2" height="180" fill="#2F4A7A"/><rect x="948" y="175" width="2" height="180" fill="#6E3A6E"/><rect x="950" y="175" width="2" height="180" fill="#A63A2E"/></g>',
  altar: '<g><rect x="702.5" y="242.5" width="45" height="45" fill="url(#t13b)" stroke="#5E3B1F" stroke-width="1.2"/><path d="M708 248h34v34h-34zM708 259h34M708 270h34M719 248v34M730 248v34" fill="none" stroke="#5E3B1F" stroke-width=".8" opacity=".7"/><circle class="b13-glo" cx="725" cy="265" r="9" fill="#F2A541"/><rect x="701" y="241" width="6" height="6" fill="#5E3B1F"/><rect x="743" y="241" width="6" height="6" fill="#5E3B1F"/><rect x="701" y="283" width="6" height="6" fill="#5E3B1F"/><rect x="743" y="283" width="6" height="6" fill="#5E3B1F"/></g>',
  laver: '<g><circle cx="590" cy="265" r="12" fill="url(#t13b)" stroke="#5E3B1F" stroke-width="1.2"/><circle class="b13-wat" cx="590" cy="265" r="8" fill="#9CC2C6"/></g>',
  table: '<g><rect x="383" y="228.5" width="18" height="9" fill="url(#t13g)" stroke="#8C6A24"/><circle cx="387" cy="233" r="1.3" fill="#FFF3D6"/><circle cx="392" cy="233" r="1.3" fill="#FFF3D6"/><circle cx="397" cy="233" r="1.3" fill="#FFF3D6"/></g>',
  lamp: '<g fill="none" stroke="url(#t13g)" stroke-width="2.2"><path d="M380 297q12 -14 24 0M384 297q8 -9 16 0M392 288v13"/><circle cx="392" cy="301" r="2.2" fill="url(#t13g)" stroke="none"/></g>',
  incense: '<rect x="342.5" y="260.5" width="9" height="9" fill="url(#t13g)" stroke="#8C6A24"/>',
  veil: '<g class="b13-vt"><rect x="317" y="220" width="6" height="45" fill="#2F4A7A"/><rect x="319" y="226" width="2" height="34" fill="#A63A2E"/><circle cx="320" cy="238" r="3" fill="url(#t13g)" stroke="#D0D0D0" stroke-width="1.4"/><circle cx="320" cy="256" r="3" fill="url(#t13g)" stroke="#D0D0D0" stroke-width="1.4"/></g><g class="b13-vb"><rect x="317" y="265" width="6" height="45" fill="#2F4A7A"/><rect x="319" y="270" width="2" height="34" fill="#6E3A6E"/><circle cx="320" cy="274" r="3" fill="url(#t13g)" stroke="#D0D0D0" stroke-width="1.4"/><circle cx="320" cy="292" r="3" fill="url(#t13g)" stroke="#D0D0D0" stroke-width="1.4"/></g>',
  ark: '<g><rect x="263.75" y="258.25" width="22.5" height="13.5" fill="url(#t13g)" stroke="#8C6A24"/><path d="M266 259q9 6 9 6q0 0 9 -6" fill="none" stroke="#7E5F22"/></g>'
};

export function tabPlan(S) {
  const pillars = [];
  for (let i = 0; i < 20; i++) { pillars.push([50 + i * 45, 40]); pillars.push([950 - i * 45, 490]); }
  for (let i = 0; i < 10; i++) { pillars.push([950, 40 + i * 45]); pillars.push([50, 490 - i * 45]); }
  const boards = [];
  for (let i = 1; i < 20; i++) { const x = (230 + i * 13.5).toFixed(1); boards.push(`M${x} 217v6M${x} 307v6`); }
  const items = S.filter((s) => POS[s.id]).map((s, i) => {
    const [x, y] = POS[s.id], [px, py] = PIN[s.id];
    return `<g class="it" data-it="${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}">${FURN[s.id] || ''}<line x1="${x}" y1="${y}" x2="${px}" y2="${py}" stroke="#15171F" stroke-width="1" opacity=".45"/><circle class="b13-pin" cx="${px}" cy="${py}" r="13"/><text class="b13-pn" x="${px}" y="${py + 4}">${i + 1}</text><circle cx="${x}" cy="${y}" r="24" fill="transparent"/></g>`;
  }).join('');
  return `<figure class="b13-tab"><svg class="tplan b13t" viewBox="0 0 1000 540" role="img" aria-label="مخطط المسكن من أعلى بمقياس حقيقي: الدار 100 في 50 ذراعاً، والباب في الشرق">${DEFS}
<rect width="1000" height="540" fill="url(#t13sand)"/>
<g class="b13-dim"><path d="M50 20H950M50 14v12M950 14v12M975 40V490M969 40h12M969 490h12"/><text x="500" y="15">100 ذراع (نحو 45 م)</text><text x="993" y="270" transform="rotate(-90 993 265)">50 ذراعاً</text></g>
<rect x="50" y="40" width="900" height="450" fill="#F8F2E4"/><rect x="50" y="40" width="900" height="450" fill="none" stroke="#FFFFFF" stroke-width="7"/><rect x="46.5" y="36.5" width="907" height="457" fill="none" stroke="#B9AD92"/>
${pillars.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="url(#t13b)" stroke="#E6E6E6" stroke-width="1.2"/>`).join('')}
<rect x="320" y="220" width="180" height="90" fill="#F1E2B6"/><rect x="230" y="220" width="90" height="90" fill="#E9CF86"/><circle class="b13-glo" cx="275" cy="265" r="58" fill="url(#t13gl)"/>
<path d="M500 220H230V310H500" fill="none" stroke="url(#t13g)" stroke-width="5"/><path d="${boards.join('')}" stroke="#8C6A24"/>
<rect x="497" y="220" width="6" height="90" fill="#FFFFFF"/><rect x="497" y="220" width="2" height="90" fill="#2F4A7A"/><rect x="499" y="220" width="2" height="90" fill="#6E3A6E"/><rect x="501" y="220" width="2" height="90" fill="#A63A2E"/>
${[222, 244, 265, 286, 308].map((y) => `<circle cx="500" cy="${y}" r="3.2" fill="url(#t13g)" stroke="#8E5A33" stroke-width="1.4"/>`).join('')}
<polyline points="950,265 725,265 590,265 500,265 392,233 392,297 347,265 320,265 275,265" fill="none" stroke="#15171F" stroke-width="1.4" stroke-dasharray="3 6" opacity=".35"/>
${items}
<g class="b13-walk" style="transform:translate(950px,265px)"><circle r="16" fill="#F6E3A1" opacity=".55"/><circle r="5" fill="#15171F" stroke="#FFFDF8" stroke-width="2"/></g>
<g class="b13-zl"><text x="262" y="384">قدس الأقداس · 10×10</text><text x="410" y="384">القدس · 20×10</text><text x="725" y="470">الدار</text></g>
<g class="b13-zl s"><path d="M90 522V502M85 508l5-8 5 8z"/><text x="100" y="516">الشمال</text><rect x="160" y="509" width="90" height="6"/><rect class="w" x="160" y="509" width="45" height="6"/><text x="262" y="516">10 أذرع ≈ 4.5 م</text><text x="950" y="528" text-anchor="start">الشرق · الباب</text></g>
</svg>
<figcaption><button type="button" class="b13-btn pri" data-tab-play>▶ امشِ الطريق</button><span>مقياس حقيقي: 9 بكسل لكل ذراع. موضع الخيمة داخل الدار حسب الترتيب التقليدي، فالخروج لا يحدده بالضبط.</span></figcaption>
<script>(function(){var f=document.currentScript.closest('.b13-tab'),w=f.querySelector('.b13-walk'),P=${JSON.stringify(POS)},o=${JSON.stringify(S.map((s) => s.id).filter((id) => POS[id]))},cur=0,t=null;
function go(id){var p=P[id];if(!p)return;cur=o.indexOf(id);w.style.transform='translate('+p[0]+'px,'+p[1]+'px)';f.classList.toggle('torn',id==='ark');[].forEach.call(f.querySelectorAll('.it'),function(g){g.classList.toggle('on',g.getAttribute('data-it')===id)})}
document.addEventListener('click',function(e){var g=e.target.closest('[data-it],[data-it-go]');if(g)go(g.getAttribute('data-it')||g.getAttribute('data-it-go'))});
var b=f.querySelector('[data-tab-play]');b.addEventListener('click',function(){if(t){clearInterval(t);t=null;b.textContent='▶ امشِ الطريق';return}if(cur>=o.length-1)cur=-1;b.textContent='❚❚ إيقاف';t=setInterval(function(){cur++;var g=f.querySelector('.it[data-it="'+o[cur]+'"]');if(g)g.dispatchEvent(new MouseEvent('click',{bubbles:true}));if(cur>=o.length-1){clearInterval(t);t=null;b.textContent='↺ أعد الطريق'}},2200)});go(o[0])})();</script>
</figure>`;
}

// side elevations shown in each station's panel (viewBox 360 x 220, on ink)
const EL = {
  gate: '<rect x="10" y="120" width="70" height="80" fill="#F4EFE4"/><rect x="280" y="120" width="70" height="80" fill="#F4EFE4"/><rect x="80" y="120" width="200" height="80" fill="url(#t13wv)"/>' + [10, 80, 147, 213, 280, 343].map((x) => `<rect x="${x - 3}" y="112" width="7" height="88" fill="#8A6A44"/><rect x="${x - 5}" y="108" width="11" height="6" fill="url(#t13s)"/><rect x="${x - 5}" y="194" width="11" height="8" fill="url(#t13b2)"/>`).join(''),
  altar: '<path class="b13-fl" d="M160 116q-6 -18 8 -34q-2 14 8 18q6 -14 2 -26q18 16 10 42z" fill="#F2A541"/><rect x="110" y="116" width="140" height="84" fill="url(#t13b2)" stroke="#4A2C16"/><path d="M110 116l-6 -14l14 4zM250 116l6 -14l-14 4z" fill="url(#t13b2)"/><rect x="110" y="150" width="140" height="16" fill="#5E3B1F"/><path d="M114 150l12 16M138 150l12 16M162 150l12 16M186 150l12 16M210 150l12 16M234 150l12 16M138 150l-12 16M162 150l-12 16M186 150l-12 16M210 150l-12 16M234 150l-12 16" stroke="#B57B4C" stroke-width=".8"/><line x1="84" y1="158" x2="276" y2="158" stroke="url(#t13b2)" stroke-width="5" stroke-linecap="round"/>',
  laver: '<path d="M150 200h60l-8 -14h-44z" fill="url(#t13b2)"/><rect x="172" y="146" width="16" height="40" fill="url(#t13b2)"/><path d="M118 120h124q-8 30 -62 30q-54 0 -62 -30z" fill="url(#t13b2)"/><ellipse cx="180" cy="120" rx="62" ry="9" fill="#6E4325"/><ellipse class="b13-wat" cx="180" cy="121" rx="56" ry="6" fill="#9CC2C6"/>',
  table: Array.from({ length: 12 }, (_, k) => `<rect x="${k % 2 ? 186 : 130}" y="${105 - Math.floor(k / 2) * 8}" width="44" height="8" rx="4" fill="#D9B07A" stroke="#8E5A33" stroke-width=".8"/>`).join('') + '<path d="M142 56h20l-3 6h-14zM198 56h20l-3 6h-14z" fill="url(#t13g2)"/><rect x="100" y="118" width="160" height="8" fill="url(#t13g2)"/><rect x="106" y="126" width="9" height="74" fill="url(#t13g2)"/><rect x="245" y="126" width="9" height="74" fill="url(#t13g2)"/><rect x="106" y="150" width="148" height="7" fill="url(#t13g2)" opacity=".85"/><line x1="84" y1="172" x2="276" y2="172" stroke="url(#t13g2)" stroke-width="4" stroke-linecap="round"/>',
  lamp: '<g fill="none" stroke="url(#t13g2)" stroke-linecap="round"><path d="M164 200h32l-6 -10h-20z" fill="url(#t13g2)" stroke="none"/><path d="M180 190V78" stroke-width="6"/><path d="M180 130Q150 130 150 80M180 150Q120 150 120 80M180 170Q90 170 90 80M180 130Q210 130 210 80M180 150Q240 150 240 80M180 170Q270 170 270 80" stroke-width="5"/></g>' + [90, 120, 150, 180, 210, 240, 270].map((x, k) => `<ellipse cx="${x}" cy="78" rx="9" ry="4" fill="url(#t13g2)"/><path class="b13-fl" style="animation-delay:${(k * 0.12).toFixed(2)}s" d="M${x} 74q-5 -8 0 -16q5 8 0 16z" fill="#FFD36B"/>`).join(''),
  incense: '<path class="b13-sm" d="M180 96q-10 -12 0 -24q10 -12 0 -24" fill="none" stroke="#E9E2D0" stroke-width="3" stroke-linecap="round"/><path class="b13-sm" style="animation-delay:1.4s" d="M170 96q-8 -10 2 -20q8 -10 -2 -22" fill="none" stroke="#E9E2D0" stroke-width="2" stroke-linecap="round"/><rect x="155" y="100" width="50" height="100" fill="url(#t13g2)"/><path d="M155 100l-5 -10l10 3zM205 100l5 -10l-10 3z" fill="url(#t13g2)"/><rect x="152" y="104" width="56" height="5" fill="#F6E3A1"/><line x1="126" y1="122" x2="234" y2="122" stroke="url(#t13g2)" stroke-width="4" stroke-linecap="round"/>',
  veil: '<g class="b13-hr"><rect x="180" y="40" width="140" height="160" fill="url(#t13cb)"/><rect x="314" y="34" width="8" height="166" fill="url(#t13g2)"/><rect x="246" y="34" width="8" height="166" fill="url(#t13g2)"/></g><g class="b13-hl"><rect x="40" y="40" width="140" height="160" fill="url(#t13cb)"/><rect x="38" y="34" width="8" height="166" fill="url(#t13g2)"/><rect x="106" y="34" width="8" height="166" fill="url(#t13g2)"/></g><rect class="b13-tear" x="177" y="40" width="6" height="160" fill="#FFF6D6"/><g fill="url(#t13s)"><rect x="34" y="196" width="16" height="6"/><rect x="102" y="196" width="16" height="6"/><rect x="242" y="196" width="16" height="6"/><rect x="310" y="196" width="16" height="6"/></g>',
  ark: '<circle class="b13-glo" cx="180" cy="92" r="70" fill="url(#t13gl)"/><path d="M120 112q-4 -24 6 -36q30 -10 50 14q-26 -6 -40 6q-10 8 -16 16z" fill="url(#t13g2)"/><path d="M240 112q4 -24 -6 -36q-30 -10 -50 14q26 -6 40 6q10 8 16 16z" fill="url(#t13g2)"/><rect x="114" y="98" width="12" height="16" rx="4" fill="url(#t13g2)"/><rect x="234" y="98" width="12" height="16" rx="4" fill="url(#t13g2)"/><rect x="100" y="112" width="160" height="8" fill="url(#t13g2)"/><rect x="104" y="120" width="152" height="70" fill="url(#t13g2)"/><line x1="80" y1="176" x2="280" y2="176" stroke="url(#t13g2)" stroke-width="4" stroke-linecap="round"/>'
};
export const elevation = (s) => EL[s.id] ? `<svg class="b13-el" viewBox="0 0 360 220" role="img" aria-label="رسم تفصيلي: ${esc(s.name)}"><rect width="360" height="220" fill="#15171F"/><line x1="10" y1="200" x2="350" y2="200" stroke="#D9B66A" opacity=".4"/>${EL[s.id]}</svg>` : '';
