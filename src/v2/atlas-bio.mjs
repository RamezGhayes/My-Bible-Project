// A short Arabic description of a person, made only from TIPNR's own fixed fields (role, period, tribe or people)
// and from the verses: nothing is written from memory. Fields with no Arabic match here are simply left out.
const TIME = { 'Divided Monarchy': 'زمن انقسام المملكة', 'Exile and Return': 'زمن السبي والعودة', 'Egypt and Wilderness': 'زمن مصر والبرية', 'United Monarchy': 'زمن المملكة الموحدة', 'the Patriarchs': 'زمن الآباء', 'the New Testament': 'زمن العهد الجديد', Conquest: 'زمن دخول الأرض', "before Israel's Monarchy": 'زمن القضاة، قبل قيام المملكة', 'before the Flood': 'زمن ما قبل الطوفان' };
const ROLE = { Man: ['رجل', 'امرأة'], Woman: ['امرأة', 'امرأة'], Levite: ['لاوي', 'لاوية'], Warrior: ['محارب', 'محاربة'], King: ['ملك', 'ملكة'], Queen: ['ملكة', 'ملكة'], Priest: ['كاهن', 'كاهنة'], 'High Priest': ['رئيس كهنة', 'رئيسة'], Prophet: ['نبي', 'نبية'], Prophetess: ['نبية', 'نبية'], Judge: ['قاضٍ', 'قاضية'], Apostle: ['رسول', 'رسولة'], Singer: ['مغنٍّ في بيت الرب', 'مغنية'], Pharaoh: ['فرعون، ملك مصر', 'ملكة'], Emperor: ['ملك عظيم', 'ملكة'], Tetrarch: ['رئيس ربع', 'رئيسة'], Governor: ['والٍ', 'والية'], Ruler: ['حاكم', 'حاكمة'], Prince: ['رئيس', 'رئيسة'], Giant: ['من الجبابرة', 'من الجبابرة'], Edomite: ['أدومي', 'أدومية'], Arabian: ['عربي', 'عربية'], Ammonite: ['عموني', 'عمونية'], Moabite: ['موآبي', 'موآبية'], Persian: ['فارسي', 'فارسية'], Syrian: ['أرامي', 'أرامية'], Midianite: ['مدياني', 'مديانية'], Egyptian: ['مصري', 'مصرية'], Ishmaelite: ['إسماعيلي', 'إسماعيلية'], Canaanite: ['كنعاني', 'كنعانية'] };
const TRIBE = { Judah: 'يهوذا', Levi: 'لاوي', Benjamin: 'بنيامين', Asher: 'أشير', Simeon: 'شمعون', Manasseh: 'منسى', Gad: 'جاد', Reuben: 'رأوبين', Ephraim: 'أفرايم', Issachar: 'يساكر', Naphtali: 'نفتالي', Zebulun: 'زبولون', Dan: 'دان' };
const LAND = { Edom: 'أدوم', Canaan: 'كنعان', Egypt: 'مصر', Arabia: 'بلاد العرب', Ammon: 'عمون', Syria: 'أرام', Moab: 'موآب', Mesopotamia: 'بلاد ما بين النهرين', Persia: 'فارس', Persian: 'فارس', Assyria: 'أشور', Italy: 'إيطاليا', Midian: 'مديان', Philistia: 'أرض الفلسطينيين', Cush: 'كوش', Sinai: 'سيناء', Israel: 'إسرائيل' };
export function bioOf(p) {
  const f = p.g === 'f' ? 1 : 0, d = p.d || '';
  let role = '', time = '';
  const m = /^(.*?)(?:\s+living)?\s+(?:at the time of\s+|at the time\s+)?(before Israel's Monarchy|before the Flood|the Patriarchs|Egypt and Wilderness|Conquest|United Monarchy|Divided Monarchy|Exile and Return|the New Testament)\b/.exec(d);
  const head = (m ? m[1] : d).replace(/\s+living$/, '').trim();
  if (m) time = TIME[m[2]] || '';
  const r = ROLE[head] || (/'s (son|daughter|brother|sister|wife|father|husband|compatriot|warrior|servant|nephew|uncle|relative|adversary)/.test(head) ? ROLE[f ? 'Woman' : 'Man'] : null);
  role = r ? r[f] : f ? 'امرأة' : 'رجل';
  let from = '';
  const tr = (p.tr || '').trim(), tm = /^Tribe of (\w+)(\(\?\))?/.exec(tr);
  if (tm && TRIBE[tm[1]]) from = `من سبط ${TRIBE[tm[1]]}${tm[2] ? ' على الأرجح' : ''}`;
  else if (tr === 'Early Patriarch') from = 'من الآباء الأوائل';
  else if (LAND[tr]) from = `من ${LAND[tr]}`;
  // no echo: «لاوي من سبط لاوي», «مدياني من مديان»
  if (from && (head === 'Levite' || (ROLE[head] && LAND[tr] && !['Man', 'Woman', 'King', 'Queen', 'Warrior', 'Priest', 'Prophet', 'Judge'].includes(head)))) from = '';
  return [role, from, time ? `من ${time}` : ''].filter(Boolean).join('، ');
}
