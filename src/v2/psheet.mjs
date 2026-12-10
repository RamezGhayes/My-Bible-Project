// v13 shared person sheet: a person opens over the current page (card, who, story) instead of sending the reader
// to the people page. Links stay real links (a[data-psheet] with href), so ctrl/cmd-click and no-script still work.
import { IC } from './ui.mjs';
import { cardTemplate } from './people.mjs';

// people: person objects from buildPeople; img: path to use for the portrait from this page (or '')
export function sheetTemplates(list) {
  const seen = new Set();
  return list.filter(({ p }) => p && !seen.has(p.id) && seen.add(p.id)).map(({ p, img }) => cardTemplate({ ...p, img: img || p.img }, {})).join('\n');
}
export const sheetHtml = (u) => `<div class="pmsheet" id="psheet" hidden role="dialog" aria-modal="true" aria-labelledby="psheet-n"><div class="pmsh-bg" data-ps-close></div>
<div class="pmsh-p"><div class="pmsh-top"><button type="button" class="pmsh-x" data-ps-close aria-label="رجوع">${IC.back}<span>رجوع</span></button><b id="psheet-n"></b></div>
<div class="pmsh-tabs" role="tablist"></div><div class="pmsh-c pin"></div>
<a class="pmsh-full" href="#">الملف الكامل في صفحة الشخصيات ${IC.chev}</a></div></div>
<script src="${u}assets/psheet.js" defer></script>`;
