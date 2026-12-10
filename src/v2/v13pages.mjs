// v13 (Dec 2026): the redesigned landing sections, and the vision, who-we-are, sign-in and not-found pages.
// Design source: the «لمجد الله — website revamp» canvas. Scripture is always read from the repo (verseText), never typed.
import { config, esc, ar, verseText, refLabel } from '../lib.mjs';
import { IC, BRAND } from './ui.mjs';

const q = (ref) => esc(verseText(ref).replace(/[.،:؛,]\s*$/, ''));
const auth = () => !!(config.auth && config.auth.url && config.auth.anonKey);
const ARROW = IC.chev;

// gold drawing of the mark, used large in the hero card (draws itself, see brand.css .b13-art)
const ART = `<svg class="b13-art" viewBox="0 0 380 150" aria-hidden="true" fill="none" stroke="#D9B66A" stroke-width="1.4" stroke-linecap="round"><path d="M190 20v32M150 30l14 26M230 30l-14 26M115 52l26 18M265 52l-26 18M95 82l30 6M285 82l-30 6"/><path d="M190 138c-30-18-70-22-110-14V82c40-8 80-4 110 14M190 138c30-18 70-22 110-14V82c-40-8-80-4-110 14M190 96v42"/></svg>`;

export function homeHero() {
  const words = verseText('2Cor.3.18').replace(/[.،]\s*$/, '').split(/\s+/);
  return `<section class="b13-hero" aria-labelledby="hpT"><div class="b13-w b13-hrow">
<div class="b13-htx">
<p class="b13-ey"><i aria-hidden="true"></i>دراسة الكتاب المقدس · سفراً سفراً، وأصحاحاً أصحاحاً</p>
<h1 id="hpT">الكلمة أولاً،<br>والمسيح في قلبها</h1>
<p class="b13-lead">اقرأ الكتاب المقدس كله بعربية واضحة: النص، والفكرة، والمسيح في كل أصحاح. خطوة صغيرة كل يوم، بلا تعقيد.</p>
<div class="b13-go"><a class="b13-btn pri" href="plans/start.html">ابدأ رحلتك ${ARROW}</a><a class="b13-btn" href="bible.html">افتح الكتاب المقدس</a></div>
<button type="button" class="b13-q" data-search>${IC.search}<span>اكتب شاهداً مثل يو 3: 16، أو اسم سفر أو شخصية</span><b>ابحث</b></button>
</div>
<figure class="b13-card"><div class="b13-glow" aria-hidden="true"></div>${ART}
<blockquote class="s">«${words.map((w, i) => `<span style="animation-delay:${(1.3 + i * 0.1).toFixed(2)}s">${esc(w)}${i < words.length - 1 ? ' ' : ''}</span>`).join('')}»</blockquote>
<figcaption>${refLabel('2Cor.3.18')}</figcaption></figure>
</div></section>`;
}

export function homeSections({ books, EPT, people }) {
  const chapters = books.reduce((n, b) => n + b.chapters, 0);
  const paths = [
    ['plans/start.html', '1', 'جديد على الكتاب المقدس؟', 'ابدأ من هنا', 'سبعة أيام تمشي معك في القصة الكبيرة: الخلق، والسقوط، والوعد، والصليب، والقيامة.', 'ابدأ اليوم الأول'],
    ['plans.html', '2', 'تريد عادة يومية؟', 'خطة قراءة', 'أصحاح كل يوم في نحو 20 دقيقة: تقرأ، وتفهم، وتتأمل، وتصلي. وإن فاتك يوم تكمل من حيث توقفت.', 'اختر خطة'],
    ['bible.html', '3', 'تدرس سفراً معيناً؟', 'افتح الكتاب المقدس', 'لكل سفر مقدمة، ولكل أصحاح خلوة يومية ودراسة معمّقة آية بآية.', 'تصفّح الأسفار']
  ];
  const groups = [
    ['القصة', 'الكتاب كله في خط واحد، من الخلق إلى المسيح.', [['overview.html', 'النظرة العامة على الكتاب'], ['journey.html', 'القصة في مراحل'], ['tree.html', 'شجرة العائلة']]],
    ['الأماكن', 'خرائط تفاعلية تضع كل حدث في مكانه.', [['maps.html', 'الخرائط والشروح'], ['maps/paul.html', 'رحلات بولس'], ['harmony.html', 'الأناجيل جنباً إلى جنب']]],
    ['المراجع', 'أشخاص، وكلمات، وعقائد، ومكتبة مُصلَحة.', [['people.html', 'الشخصيات'], ['glossary.html', 'القاموس'], ['topics.html', 'الموضوعات'], ['library.html', 'المكتبة']]]
  ];
  const facts = [[books.length, 'سفراً'], [chapters, 'أصحاحاً'], [people, 'شخصية'], [EPT, 'درساً في النظرة العامة']];
  return {
    paths: `<section class="b13-sec" id="start" aria-labelledby="b13P"><div class="b13-w">
<header class="b13-hd"><p class="b13-k">من أين تبدأ؟</p><h2 id="b13P">ثلاثة طرق، والوجهة واحدة</h2><p>اختر ما يناسبك الآن، وتقدّمك يُحفظ تلقائياً.</p></header>
<div class="b13-g3">${paths.map(([h, n, who, t, d, cta]) => `<a class="b13-path" href="${h}"><span class="n">${ar(n)}</span><small>${who}</small><b>${t}</b><span class="d">${d}</span><span class="c">${cta} ${ARROW}</span></a>`).join('')}</div>
</div></section>`,
    band: `<section class="b13-band" aria-labelledby="b13V"><div class="b13-w">
<p class="b13-k" id="b13V">آية للتأمل</p>
<p class="s">«${q('John.3.16')}»</p>
<p class="r">${refLabel('John.3.16')} · ترجمة فاندايك</p>
<a class="b13-btn ghost" href="book/john/3.html">ادرس الأصحاح كاملاً</a>
</div></section>`,
    explore: `<section class="b13-sec" aria-labelledby="b13E"><div class="b13-w">
<header class="b13-hd row"><div><p class="b13-k">استكشف</p><h2 id="b13E">الكتاب كله في نظرة واحدة</h2></div><a class="b13-more" href="explore.html">كل الأدوات ${ARROW}</a></header>
<div class="b13-g3">${groups.map(([t, d, ls]) => `<div class="b13-grp"><h3>${t}</h3><p>${d}</p>${ls.map(([h, l]) => `<a href="${h}">${l}${ARROW}</a>`).join('')}</div>`).join('')}</div>
</div></section>`,
    facts: `<section class="b13-facts" aria-label="الموقع بالأرقام"><div class="b13-w b13-g4">${facts.map(([n, l]) => `<div><span class="b13-count" style="--to:${n}" role="img" aria-label="${ar(n)} ${l}"></span><span>${l}</span></div>`).join('')}</div></section>`,
    why: `<section class="b13-sec" aria-label="عن الموقع"><div class="b13-w b13-g2">
<a class="b13-why" href="vision.html"><small>رؤيتنا ورسالتنا</small><b>لماذا «لمجد الله»؟</b><span>لأن الكلمة أولاً، والمسيح في قلب القصة كلها. نكتب بعربية واضحة، ونعرض كل رأي بأمانة مع مصدره، بلا إعلانات.</span><em>اقرأ رؤيتنا ${ARROW}</em></a>
<a class="b13-who" href="who.html">${founderPic(140)}<span><small>من وراء الموقع</small><b>${esc(F().name)}</b><span>${esc(F().line)}</span><em>تعرّف عليّ ${ARROW}</em></span></a>
</div></section>`
  };
}

// founder details come from site.config.json "founder" (fill them there; brackets mark what is still missing)
const F = () => Object.assign({ name: '[اسمك]', line: '[جملة واحدة عنك ولماذا بدأت هذا العمل.]', role: '[دورك: مؤسس ومحرر]', city: '[مدينتك]', church: '[كنيستك أو خلفيتك]', photo: '', story: ['[الفقرة الأولى: اللحظة أو الحاجة التي جعلتك تبدأ.]', '[الفقرة الثانية: ما الذي ينقص المحتوى العربي، وكيف يحاول الموقع أن يسدّه.]', '[الفقرة الثالثة: ما الذي تتمنى أن يحدث في حياة من يقرأ هنا.]'], motive: '[جملة واحدة تلخّص دافعك]', verseRef: '', contact: '', social: '' }, config.founder || {});
const founderPic = (s) => { const f = F(); return f.photo ? `<img class="b13-pic" src="assets/${esc(f.photo)}" alt="${esc(f.name)}" width="${s}" height="${s}">` : `<span class="b13-pic" aria-hidden="true">${BRAND}</span>`; };

export function visionBody(S) {
  // Every figure on this page is counted from the content at build time (src/build.mjs), so it is always current.
  const A = ar, pc = (x, y) => (y ? Math.round((x / y) * 100) : 0);
  const [otC, otDv, otDp, otV] = S.T.ot, [ntC, ntDv, ntDp, ntV] = S.T.nt;
  const allC = otC + ntC, allDv = otDv + ntDv, allDp = otDp + ntDp, allV = otV + ntV;
  const values = [
    ['الكلمة أولاً', 'نبدأ دائماً بالنص كما هو، ونربطه بشواهده. المنهج في كل أصحاح: اقرأ، لاحظ، افهم، طبّق.'],
    ['المسيح في المركز', 'نقرأ كل أصحاح في ضوء القصة كلها، ونسأل: كيف يشير هذا النص إلى المسيح وعمله؟'],
    ['الوضوح قبل كل شيء', 'فصحى مبسّطة دافئة، وكلمات فاندايك الصعبة مشروحة في القاموس، وخطوة صغيرة كل يوم.'],
    ['الأمانة للمصادر', 'لا ننسب لأحد رأياً ليس في نص كلامه، ونعرض الرأي المخالف بحجته، مع اسم صاحبه ومصدره.'],
    ['مجاناً للجميع', 'لا إعلانات، ولا محتوى مدفوع، ولا بيع لبياناتك. الكلمة عطية، ونقدّمها كذلك.']
  ];
  const bar = (lab, x, y, note) => `<div class="b13-pg"><div class="t"><b>${lab}</b><span>${A(x)} من ${A(y)}${note ? ` · ${note}` : ''}</span></div><div class="b" role="img" aria-label="${A(pc(x, y))}٪"><i style="--w:${pc(x, y)}%"></i></div></div>`;
  const steps = [
    ['النص', `ترجمة فاندايك (${A(1865)})، محفوظة كاملة داخل الموقع. كل آية تظهر في الموقع تُقرأ من هذا النص نفسه، ولا تُكتب باليد.`],
    ['المفسرون', 'نقرأ ما كتبه كالفن، وماثيو هنري، وجون جيل، وكايل وديلتش على الأصحاح نفسه، من نصوصهم الأصلية المتاحة ملكيةً عامة.'],
    ['الكتابة', 'خلوة يومية لكل أصحاح، ودراسة معمّقة تغطي كل آية: الكلمات العبرية واليونانية، واستخدام العهد الجديد، والعقيدة، ومسائل الخلاف.'],
    ['الفحص الآلي', 'قبل نشر أي صفحة يُفحص كل اقتباس كتابي حرفاً بحرف مقابل نص فاندايك، وكل عبارة منسوبة لمفسر مقابل نص كلامه الأصلي. لا يُنشر شيء لا يجتاز الفحص.']
  ];
  const sources = [
    ['جون كالفن', 'تفاسيره على أسفار الكتاب', 'مُصلَح'],
    ['ماثيو هنري', 'التفسير الكامل للكتاب المقدس', 'مُصلَح'],
    ['جون جيل', 'شرح الكتاب المقدس', 'مُصلَح'],
    ['كايل وديلتش', 'تفسير العهد القديم', 'لوثري'],
    ['إقرار إيمان وستمنستر', 'المرجع العقائدي لترتيب الموضوعات', 'مُصلَح'],
    ['STEPBible (تندل هاوس)', 'قائمة أسماء العلم ومراجعها وصلات العائلة، لأطلس الشخصيات', 'CC BY']
  ];
  const faq = [
    ['هل الموقع مجاني حقاً؟', 'نعم، بالكامل. لا اشتراك ولا إعلانات ولا محتوى مخفي خلف حساب. الحساب اختياري، وملاحظاتك تُحفظ في متصفحك.'],
    ['ما معنى «من منظور مُصلَح»؟', 'نقرأ الكتاب في خط الإصلاح البروتستانتي: الكتاب وحده سلطة نهائية، والخلاص بالنعمة وحدها بالإيمان وحده، في المسيح وحده، لمجد الله وحده. ونرجع في ترتيب العقائد إلى إقرار وستمنستر.'],
    ['وماذا عن الآراء الأخرى؟', 'نعرضها بأمانة وبحجة أصحابها. حين يخالف مفسرٌ القراءة المُصلَحة ننقل رأيه كما قاله، ثم نضع ملحوظة هادئة توضح الفرق.'],
    ['لماذا ترجمة فاندايك؟', 'لأنها الترجمة العربية الأوسع انتشاراً بين الكنائس الإنجيلية، ونصها ملكية عامة يمكن عرضه كاملاً بلا قيود.'],
    ['لماذا لا توجد صور للمسيح؟', 'اختيار مقصود: لا نصوّر المسيح في الكلام أو الصور، ونترك النص يقدّمه كما قدّم نفسه.'],
    ['وجدت خطأ، ماذا أفعل؟', 'نرحب بكل تصحيح. راسلنا من صفحة «من وراء الموقع»، ونراجع الملحوظة على النص والمصادر.']
  ];
  return `<section class="b13-vh"><div class="b13-w">
<p class="b13-lat" dir="ltr">Soli Deo Gloria</p>
<h1>كل شيء لمجد الله وحده</h1>
<p class="b13-lead">من هذه العبارة جاء اسمنا، وبها نقيس كل صفحة: هل تقود القارئ إلى الكلمة، وإلى المسيح فيها؟</p>
<figure class="b13-vq"><blockquote>«${esc(S.verse)}»</blockquote><figcaption>${esc(S.verseRef)}</figcaption></figure>
</div></section>
<section class="b13-sec"><div class="b13-w b13-g2">
<article class="b13-vm dk"><small>الرؤية</small><h2>أن يقرأ كل ناطق بالعربية الكتاب المقدس كله، ويفهمه، ويرى المسيح في كل صفحة منه.</h2></article>
<article class="b13-vm"><small>الرسالة</small><h2>نقدّم دراسة أمينة وواضحة لكل سفر وكل أصحاح، مجاناً وبلا إعلانات، بعربية بسيطة ومن منظور مُصلَح، مع ذكر مصدر كل رأي.</h2></article>
</div></section>
<section class="b13-sec b13-alt"><div class="b13-w">
<header class="b13-hd"><p class="b13-k">الموقع اليوم</p><h2>ما أُنجز حتى الآن</h2><p>أرقام تُحسب تلقائياً من محتوى الموقع عند كل نشر.</p></header>
<div class="b13-nums">
<div><span class="b13-count" style="--to:66" role="img" aria-label="${A(66)}"></span><small>سفراً</small></div>
<div><span class="b13-count" style="--to:${allDv}" role="img" aria-label="${A(allDv)}"></span><small>خلوة يومية، لكل أصحاح خلوة</small></div>
<div><span class="b13-count" style="--to:${allDp}" role="img" aria-label="${A(allDp)}"></span><small>أصحاحاً بدراسة معمّقة آية بآية</small></div>
<div><span class="b13-count" style="--to:${S.people}" role="img" aria-label="${A(S.people)}"></span><small>شخصية ببطاقة تعريف</small></div>
<div><span class="b13-count" style="--to:${S.lessons}" role="img" aria-label="${A(S.lessons)}"></span><small>درساً في النظرة العامة</small></div>
<div><span class="b13-count" style="--to:${S.topics}" role="img" aria-label="${A(S.topics)}"></span><small>موضوعاً عقائدياً</small></div>
</div>
<div class="b13-pgs">
<h3>التقدم في الدراسة المعمّقة</h3>
${bar('العهد الجديد', ntDp, ntC)}
${bar('العهد القديم', otDp, otC)}
${bar('الخلوة اليومية', allDv, allC)}
${bar('أصوات المفسرين', allV, allC, 'آراء المفسرين على الأصحاح بنصوصهم')}
</div>
<div class="b13-next"><b>ما نعمل عليه الآن</b><p>استكمال الدراسة المعمّقة لأسفار العهد القديم: التكوين من الأصحاح 28، ثم أستير والجامعة ونشيد الأنشاد، ثم باقي الأسفار بترتيبها. ومعها أصوات المفسرين للتكوين والرؤيا.</p></div>
</div></section>
<section class="b13-sec"><div class="b13-w">
<header class="b13-hd"><p class="b13-k">المنهج</p><h2>كيف تُكتب كل صفحة؟</h2></header>
<ol class="b13-steps">${steps.map(([t, d], i) => `<li data-rv style="--d:${(i * 0.08).toFixed(2)}s"><span class="n">${A(i + 1)}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
<div class="b13-tags"><b>حين يختلف المفسرون</b><p>لا نخفي الخلاف. كل مسألة في الدراسة المعمّقة تحمل وسماً واضحاً، ونعرض حجة كل رأي.</p>
<div><span class="dtag agreed">متفق عليه</span><span class="dtag likely">راجح</span><span class="dtag debated">مختلف عليه</span></div></div>
</div></section>
<section class="b13-sec b13-alt"><div class="b13-w">
<header class="b13-hd"><p class="b13-k">المصادر</p><h2>على من نعتمد؟</h2><p>مصادر ملكية عامة أو برخصة مفتوحة، تُقرأ من نصوصها الأصلية، ومذكور اسم كل مصدر حيث يُستعمل.</p></header>
<div class="b13-srcs">${sources.map(([n, w, t]) => `<div data-rv><b>${n}</b><span>${w}</span><em class="${t === 'مُصلَح' ? '' : 'lu'}">${t}</em></div>`).join('')}</div>
</div></section>
<section class="b13-sec"><div class="b13-w">
<header class="b13-hd"><p class="b13-k">ما نلتزم به</p><h2>خمسة مبادئ</h2></header>
<ol class="b13-vals">${values.map(([t, d], i) => `<li><span class="n">${A(i + 1)}</span><b>${t}</b><span>${d}</span></li>`).join('')}</ol>
</div></section>
<section class="b13-sec b13-alt"><div class="b13-w b13-faqw">
<header class="b13-hd"><p class="b13-k">أسئلة شائعة</p><h2>قبل أن تبدأ</h2></header>
<div class="b13-faq">${faq.map(([q, a2]) => `<details><summary>${q}</summary><p>${a2}</p></details>`).join('')}</div>
</div></section>
<section class="b13-sec"><div class="b13-w">
<div class="b13-cta"><div><b>ابدأ اليوم</b><span>خلوة قصيرة لأصحاح واحد، أو خطة قراءة تمشي معك يوماً بيوم.</span></div><div class="b13-go"><a class="b13-btn pri" href="bible.html">افتح الكتاب المقدس</a><a class="b13-btn" href="plans.html">خطط القراءة</a><a class="b13-btn" href="who.html">من وراء الموقع</a></div></div>
</div></section>`;
}

export function whoBody() {
  const f = F();
  const vr = f.verseRef ? `<figure class="b13-fv"><blockquote class="s">«${q(f.verseRef)}»</blockquote><figcaption>${refLabel(f.verseRef)}</figcaption></figure>` : '';
  return `<section class="b13-sec"><div class="b13-w b13-whoh">
<div class="b13-htx"><p class="b13-k">من وراء «لمجد الله»</p><h1>أهلاً، أنا ${esc(f.name)}</h1><p class="b13-lead">${esc(f.line)}</p>
<p class="b13-tags"><span>${esc(f.city)}</span><span>${esc(f.role)}</span><span>${esc(f.church)}</span></p></div>
<div class="b13-whop">${f.photo ? `<img src="assets/${esc(f.photo)}" alt="${esc(f.name)}" width="440" height="550">` : `<span class="b13-ph" aria-hidden="true">${BRAND}</span>`}${vr}</div>
</div></section>
<section class="b13-sec b13-alt"><div class="b13-w b13-story"><div><p class="b13-k">القصة</p><h2>لماذا بدأتُ هذا العمل</h2></div>
<div>${f.story.map((p) => `<p>${esc(p)}</p>`).join('')}<p class="b13-mot">"${esc(f.motive)}"</p></div></div></section>
<section class="b13-sec"><div class="b13-w"><header class="b13-hd"><p class="b13-k">بشفافية</p><h2>ما تحتاج أن تعرفه</h2></header>
<div class="b13-g3">
<a class="b13-path" href="about.html"><b>ما نؤمن به وكيف نكتب</b><span class="d">منظور مُصلَح، والكلمة أولاً، وكل رأي بمصدره.</span><span class="c">منهجنا ${ARROW}</span></a>
<a class="b13-path" href="vision.html"><b>رؤيتنا ورسالتنا</b><span class="d">لماذا يوجد الموقع، وما الذي نلتزم به.</span><span class="c">رؤيتنا ${ARROW}</span></a>
<a class="b13-path" href="about.html#privacy"><b>خصوصيتك</b><span class="d">بلا إعلانات، وملاحظاتك على جهازك.</span><span class="c">الخصوصية ${ARROW}</span></a>
</div>
${f.contact ? `<div class="b13-cta dk"><div><b>لنتواصل</b><span>سؤال عن نص، أو تصحيح، أو رغبة في المساعدة؟</span></div><div class="b13-go"><a class="b13-btn gold" href="${esc(f.contact)}">راسلني</a>${f.social ? `<a class="b13-btn ghost" href="${esc(f.social)}">تابعني</a>` : ''}</div></div>` : ''}
</div></section>`;
}

export function notFoundBody() {
  return `<section class="b13-sec b13-c b13-404"><div class="b13-w">
<span class="b13-pic" aria-hidden="true">${BRAND}</span>
<p class="b13-k">الصفحة غير موجودة</p>
<h1>لم نجد هذه الصفحة</h1>
<p class="b13-lead">ربما تغيّر الرابط، أو كُتب بشكل مختلف. ابحث عن السفر أو الأصحاح، أو ابدأ من أحد الأقسام.</p>
<div class="b13-go"><button type="button" class="b13-btn pri" data-search>${IC.search} ابحث في الموقع</button><a class="b13-btn" href="/index.html">الرئيسية</a></div>
<p class="b13-links"><a href="/bible.html">الكتاب المقدس</a><a href="/plans.html">خطط القراءة</a><a href="/explore.html">استكشف</a><a href="/overview.html">النظرة العامة</a></p>
</div></section>
<script>(function(){var m=location.pathname.match(/book\\/([a-z0-9-]+)\\/(\\d+)/),p=document.querySelector('.b13-lead');if(m&&p){var a=document.createElement('a');a.setAttribute('hr'+'ef','/book/'+m[1]+'.html');a.textContent='افتح صفحة هذا السفر';p.append(' ',a,'.')}})()</script>`;
}

// Sign in: the full form only when sign-in is turned on (site.config.json auth); otherwise an honest "optional, coming" page.
export function loginBody(original) {
  if (auth()) return original;
  return `<section class="lg" data-login><div class="lgart b13-lgart" aria-hidden="true"><div><p>«${q('2Cor.3.17')} ${q('2Cor.3.18')}»</p><small>${refLabel('2Cor.3.17-18')}</small></div></div>
<div class="lgbox"><div class="lgout"><span class="lgk">${BRAND}</span><h1>الحساب اختياري</h1>
<p class="lgs">كل شيء في الموقع متاح بدون حساب، ويُحفظ تقدّمك وملاحظاتك على هذا الجهاز.</p>
<ul class="b13-perks"><li>${IC.check}تقدّمك في خطط القراءة على كل أجهزتك</li><li>${IC.check}ملاحظاتك وتأملاتك في مكان واحد</li><li>${IC.check}تذكير لطيف بخلوتك اليومية، إن أردت</li></ul>
<p class="lgs">هذه المزايا تأتي مع الحساب حين يُفعَّل قريباً.</p>
<a class="b13-btn pri" href="index.html">المتابعة بدون حساب ${ARROW}</a></div></div></section>`;
}

// Topics: one topic traced as a gold thread across the 66 books, from the topic's own key texts (content/topics).
import { books as ALLB, parseRef, refHref } from '../lib.mjs';
export function topicThread(topicById, depth = 0) {
  const ids = ['glory', 'covenant', 'promise', 'atonement', 'justification'].filter((id) => topicById[id]);
  const X = (o) => 1148 - (o - 1) * 17.4; // Genesis on the right
  const bars = ALLB.map((b) => { const h = 10 + ((b.order * 29) % 17); return `<rect x="${(X(b.order) - 6).toFixed(1)}" y="${202 - h}" width="12" height="${h}" rx="2" fill="${b.testament === 'ot' ? '#7E6A45' : '#E6DFCF'}"/>`; }).join('');
  const one = (id, k) => {
    const t = topicById[id];
    const nodes = [...t.keys].map((r) => ({ r, p: parseRef(r) })).sort((a, b) => a.p.book.order - b.p.book.order || a.p.ch - b.p.ch).map(({ r, p }, i) => ({ r, i, x: X(p.book.order), y: 130 - (i % 3) * 38 }));
    let d = `M${nodes[0].x},${nodes[0].y}`;
    for (let i = 1; i < nodes.length; i++) { const a = nodes[i - 1], b = nodes[i], m = ((a.x + b.x) / 2).toFixed(1); d += ` C${m},${a.y} ${m},${b.y} ${b.x},${b.y}`; }
    const svg = `<svg class="b13-th" viewBox="0 0 1160 236" role="img" aria-label="${esc(t.ar)}: ${nodes.length} نصوص مفتاحية عبر الكتاب المقدس"><g>${bars}</g><path class="b13-thp" d="${d}"/>${nodes.map((n) => `<line x1="${n.x}" y1="${n.y}" x2="${n.x}" y2="186" stroke="#D9B66A" stroke-dasharray="2 3" opacity=".5"/><circle class="b13-thn" style="animation-delay:${(n.i * 0.25).toFixed(2)}s" cx="${n.x}" cy="${n.y}" r="11"/><text x="${n.x}" y="${n.y + 4}">${ar(n.i + 1)}</text>`).join('')}<text class="e" x="1160" y="230">التكوين</text><text class="s" x="0" y="230">الرؤيا</text></svg>`;
    const cards = nodes.map((n) => { const tx = verseText(n.r); return `<a href="${refHref(n.r, depth)}"><b>${ar(n.i + 1)} · ${refLabel(n.r)}</b><span>${esc(tx.length > 90 ? tx.slice(0, 90).replace(/\s+\S*$/, '') + '…' : tx)}</span></a>`; }).join('');
    return `<div class="b13-thw" data-thread="${id}"${k ? ' hidden' : ''}>${svg}<div class="b13-thc">${cards}</div><a class="b13-more" href="topics/${id}.html">صفحة الموضوع: ${esc(t.ar)} ${IC.chev}</a></div>`;
  };
  return `<section class="b13-thread" aria-labelledby="b13T"><div class="b13-thh"><div><p class="b13-k">خيط عبر الكتاب</p><h2 id="b13T">تتبّع موضوعاً من التكوين إلى الرؤيا</h2></div>
<div class="b13-tabs" role="tablist" aria-label="اختر موضوعاً">${ids.map((id, k) => `<button type="button" role="tab" aria-selected="${k ? 'false' : 'true'}" data-thread-tab="${id}">${esc(topicById[id].ar)}</button>`).join('')}</div></div>
${ids.map(one).join('')}
<script>(function(){var s=document.currentScript.parentNode;[].forEach.call(s.querySelectorAll('[data-thread-tab]'),function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-thread-tab');[].forEach.call(s.querySelectorAll('[data-thread-tab]'),function(o){o.setAttribute('aria-selected',o===b?'true':'false')});[].forEach.call(s.querySelectorAll('[data-thread]'),function(w){var on=w.getAttribute('data-thread')===id;w.hidden=!on;if(on){var p=w.querySelector('.b13-thp');p.style.animation='none';void p.getBoundingClientRect();p.style.animation=''}})})})})();</script>
</section>`;
}

// Overview: the 74 lessons as one strip (a bar per lesson, coloured by part); pick a part to open its lessons.
export function overviewStrip(PARTS, EPISODES) {
  let k = 0;
  const groups = PARTS.map(([a, b, t, sub, c], i) => {
    const ticks = [];
    for (let n = a; n <= b; n++, k++) ticks.push(`<i style="height:${46 + ((k * 37) % 50)}%;animation-delay:${k * 18}ms" data-ep="${n}"></i>`);
    return `<button type="button" class="b13-ovg" style="--c:${c};flex:${b - a + 1}" data-ovp="${i}" aria-pressed="${i ? 'false' : 'true'}" aria-label="الجزء ${ar(i + 1)}: ${esc(t)}">${ticks.join('')}</button>`;
  }).join('');
  const details = PARTS.map(([a, b, t, sub, c], i) => {
    const eps = EPISODES.filter((e) => e.n >= a && e.n <= b);
    return `<div class="b13-ovd" data-ovd="${i}"${i ? ' hidden' : ''}><div class="b13-ovc" style="--c:${c}"><span class="n">${ar(i + 1)}</span><small>الجزء ${ar(i + 1)} من ${ar(PARTS.length)} · الدروس ${ar(a)}${b > a ? '–' + ar(b) : ''}</small><b>${esc(t)}</b><span>${esc(sub)}</span><a class="b13-btn" href="overview/ep-${a}.html">ابدأ هذا الجزء</a></div>
<ol class="b13-ovl">${eps.map((e) => `<li><a href="overview/ep-${e.n}.html" data-ep="${e.n}"><em>${ar(e.n)}</em><b>${esc(e.title)}</b><small>${ar(e.mins)} دقيقة</small></a></li>`).join('')}</ol></div>`;
  }).join('');
  return `<section class="b13-ov" aria-labelledby="b13O"><div class="b13-ovs"><p id="b13O"><b>خط السلسلة</b> · كل خط درس، واللون جزؤه. اضغط جزءاً لتفتحه.</p><div class="b13-ovr">${groups}</div></div>${details}
<script>(function(){var s=document.currentScript.parentNode;[].forEach.call(s.querySelectorAll('[data-ovp]'),function(b){b.addEventListener('click',function(){var i=b.getAttribute('data-ovp');[].forEach.call(s.querySelectorAll('[data-ovp]'),function(o){o.setAttribute('aria-pressed',o===b?'true':'false')});[].forEach.call(s.querySelectorAll('[data-ovd]'),function(d){d.hidden=d.getAttribute('data-ovd')!==i})})})})();</script></section>`;
}

// ---------- Explore hub (v13, Dec 10): one illustrated card per tool, grouped, with a live count where there is one ----------
// Drawings are simple line art in the brand gold; they move a little on hover. No figures of people, no depiction of Christ.
const EXI = {
  overview: `<svg viewBox="0 0 240 120" aria-hidden="true"><g class="ln">${[18, 30, 22, 44, 36, 28, 52, 40, 26, 58, 34, 46, 30, 38, 62, 42, 24, 48].map((h, i) => `<rect x="${12 + i * 12.4}" y="${100 - h}" width="8" height="${h}" rx="2" style="--i:${i}"/>`).join('')}</g><path class="base" d="M8 102H232"/></svg>`,
  journey: `<svg viewBox="0 0 240 120" aria-hidden="true"><path class="ln draw" d="M14 86C50 86 52 34 90 34S128 86 164 86 196 40 226 40"/>${[[14, 86], [90, 34], [164, 86], [226, 40]].map(([x, y], i) => `<circle class="dot" cx="${x}" cy="${y}" r="6" style="--i:${i}"/>`).join('')}</svg>`,
  tree: `<svg viewBox="0 0 240 120" aria-hidden="true"><path class="ln draw" d="M120 14V44M120 44H60V70M120 44H180V70M60 70H34V100M60 70H86V100M180 70V100"/>${[[120, 14], [60, 70], [180, 70], [34, 100], [86, 100], [180, 100]].map(([x, y], i) => `<circle class="dot" cx="${x}" cy="${y}" r="6" style="--i:${i}"/>`).join('')}</svg>`,
  maps: `<svg viewBox="0 0 240 120" aria-hidden="true"><path class="ln" d="M20 24H220V100H20Z" stroke-dasharray="3 6"/><path class="ln draw" d="M46 84L70 60 104 72 132 42 170 56 198 34"/><path class="pin" d="M198 20c-7 0-12 5-12 11 0 9 12 19 12 19s12-10 12-19c0-6-5-11-12-11z"/><circle cx="198" cy="31" r="4" class="hole"/></svg>`,
  paul: `<svg viewBox="0 0 240 120" aria-hidden="true"><path class="ln wave" d="M10 96q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0"/><path class="ln draw" d="M24 70C70 30 140 30 210 60" stroke-dasharray="4 6"/><g class="ship"><path d="M100 54h34l-6 10h-22z"/><path class="ln" d="M117 54V30l14 18h-14"/></g></svg>`,
  harmony: `<svg viewBox="0 0 240 120" aria-hidden="true">${[0, 1, 2, 3].map((i) => `<g style="--i:${i}"><rect class="col" x="${22 + i * 52}" y="16" width="40" height="88" rx="6"/><path class="ln" d="M${30 + i * 52} ${34 + i * 3}h24M${30 + i * 52} ${46 + i * 3}h18"/></g>`).join('')}<path class="ln hl" d="M14 ${62}H226"/></svg>`,
  people: `<svg viewBox="0 0 240 120" aria-hidden="true">${[[60, 60, 22], [120, 52, 28], [180, 60, 22], [90, 92, 14], [150, 92, 14]].map(([x, y, r], i) => `<circle class="ring" cx="${x}" cy="${y}" r="${r}" style="--i:${i}"/>`).join('')}</svg>`,
  topics: `<svg viewBox="0 0 240 120" aria-hidden="true"><path class="ln draw" d="M16 90C46 20 80 100 120 50S190 20 224 70"/>${[[16, 90], [70, 62], [120, 50], [172, 34], [224, 70]].map(([x, y], i) => `<circle class="dot" cx="${x}" cy="${y}" r="5" style="--i:${i}"/>`).join('')}</svg>`,
  glossary: `<svg viewBox="0 0 240 120" aria-hidden="true"><path class="ln" d="M120 28C100 18 64 16 40 22V100C64 94 100 96 120 106 140 96 176 94 200 100V22C176 16 140 18 120 28ZM120 28V106"/><path class="ln draw" d="M56 44h46M56 58h40M138 44h46M138 58h34M138 72h40"/></svg>`,
  network: `<svg viewBox="0 0 240 120" aria-hidden="true">${[[120, 60, 140, 26], [120, 60, 70, 30], [120, 60, 186, 74], [120, 60, 58, 90], [120, 60, 160, 102], [70, 30, 40, 20], [186, 74, 214, 50], [140, 26, 186, 74], [58, 90, 30, 104]].map(([a, b, c, d]) => `<path class="ln" d="M${a} ${b}L${c} ${d}"/>`).join('')}${[[120, 60, 10], [140, 26, 5], [70, 30, 6], [186, 74, 6], [58, 90, 5], [160, 102, 5], [40, 20, 4], [214, 50, 4], [30, 104, 4]].map(([x, y, r], i) => `<circle class="dot" cx="${x}" cy="${y}" r="${r}" style="--i:${i}"/>`).join('')}</svg>`,
  library: `<svg viewBox="0 0 240 120" aria-hidden="true"><path class="base" d="M20 104H220"/>${[[30, 50, 18], [52, 36, 14], [70, 58, 20], [94, 30, 16], [114, 46, 14], [132, 40, 22], [158, 56, 16], [178, 34, 18], [200, 52, 12]].map(([x, h, w], i) => `<rect class="bk" x="${x}" y="${104 - h - 30}" width="${w}" height="${h + 30}" rx="2" style="--i:${i}"/>`).join('')}</svg>`
};
export function exploreBody({ people = 0, topics = 0, gloss = 0, episodes = 0 } = {}) {
  const A = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const T = {
    overview: ['overview.html', 'نظرة عامة على الكتاب المقدس', 'الأسفار الستة والستون في صفحة تفاعلية، ثم القصة كلها في صفحات مصوّرة.', episodes ? `${A(episodes)} صفحة` : ''],
    journey: ['journey.html', 'القصة في مراحل', 'تاريخ الفداء على خط واحد، من الخلق إلى الخليقة الجديدة.', ''],
    tree: ['tree.html', 'شجرة العائلة', 'نسب المسيح من آدم، جيلاً بعد جيل.', ''],
    maps: ['maps.html', 'الخرائط والشروح', 'المسكن، والضربات، ويوم الكفارة، والخروج، مرسومة ومشروحة.', ''],
    paul: ['maps/paul.html', 'رحلات بولس', 'خريطة تفاعلية تتبع الرسول محطة بعد محطة.', ''],
    harmony: ['harmony.html', 'الأناجيل جنباً إلى جنب', 'الحدث الواحد كما رواه متى ومرقس ولوقا ويوحنا.', ''],
    people: ['people.html', 'الشخصيات', 'بطاقة لكل شخص في الأصحاحات المدروسة، وأين يظهر.', people ? `${A(people)} شخصية` : ''],
    topics: ['topics.html', 'الموضوعات', 'العقائد الكتابية بترتيب إقرار وستمنستر، وخيط كل عقيدة عبر الكتاب.', topics ? `${A(topics)} موضوعاً` : ''],
    glossary: ['glossary.html', 'القاموس', 'كلمات فاندايك الصعبة، بمعناها ومصدرها.', gloss ? `${A(gloss)} كلمة` : ''],
    network: ['atlas.html', 'أطلس الشخصيات', 'خريطة كبيرة لكل الشخصيات بترتيب ظهورها، ومن ارتبط بمن: بالعائلة أو الزواج أو حدث جمعهما.', ''],
    library: ['library.html', 'المكتبة', 'كتب ومراجع مُصلَحة لمن يريد أن يتوسع.', '']
  };
  const card = (k, big) => { const [h, t, d, n] = T[k]; return `<a class="b13-xc${big ? ' big' : ''}" href="${h}" data-rv><span class="art">${EXI[k]}</span><span class="tx"><b>${t}</b><span>${d}</span><span class="ft">${n ? `<em>${n}</em>` : '<em></em>'}<i aria-hidden="true">←</i></span></span></a>`; };
  const G = [
    ['story', 'القصة', 'الكتاب كله في خط واحد، من الخلق إلى المسيح.', ['overview', 'journey', 'tree']],
    ['places', 'الأماكن', 'خرائط وشروح مصوّرة تضع كل حدث في مكانه.', ['maps', 'paul', 'harmony']],
    ['refs', 'المراجع', 'أشخاص، وكلمات، وعقائد، ومكتبة مُصلَحة.', ['network', 'people', 'topics', 'glossary', 'library']]
  ];
  return `<section class="b13-xh"><div class="b13-w"><p class="b13-k">إحدى عشرة أداة حول النص</p><h1>استكشف</h1><p class="b13-lead">أدوات تساعدك على رؤية الكتاب كله: قصته، وأماكنه، وأشخاصه، وعقائده.</p>
<nav class="b13-gl" aria-label="الأقسام">${G.map(([id, g]) => `<a href="#x-${id}"><i></i>${g}</a>`).join('')}</nav></div></section>
${G.map(([id, g, gd, ks], gi) => `<section class="b13-xg" id="x-${id}"><div class="b13-w"><header><span class="n">${A(gi + 1)}</span><div><h2>${g}</h2><p>${gd}</p></div></header>
<div class="b13-xgrid${ks.length === 5 ? ' five' : ''}">${ks.map((k, i) => card(k, i === 0 && (gi === 0 || k === 'network'))).join('')}</div></div></section>`).join('')}`;
}
