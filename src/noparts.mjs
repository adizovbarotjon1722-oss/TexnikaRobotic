// Ehtiyot qismlar o'chirilganda (admin → Sozlamalar → "Ehtiyot qismlar"): sotish, yetkazish va qism kafolati haqidagi
// yozuvlar olib tashlanadi yoki qismsiz variantga almashtiriladi. Ta'mir hisobotidagi "almashtirilgan qism" kabi so'zlar qoladi.
const DROP = [['extra.items', 2], ['v2.trust.warranty', 1], ['warranty.pillars', 0], ['warranty.terms', 1], ['plans.items.1.points', 3]];
const SET = {
  uz: {
    'meta5.warrantyTitle': 'Kafolat va sifat nazorati | {brand}',
    'meta5.warrantyDesc': 'Bajarilgan ishga {wm} oy kafolat, sifat nazorati va yozma hisobot. Kafolat muddatini ariza raqami orqali onlayn tekshiring.',
    'warranty.lead': 'Ish tugagach ham javobgarmiz. Tekshirilgan sifat, yozma hisobot va yozma kafolat.',
    'warranty.homeLead': 'Ish tugagach ham javobgarmiz: sinovdan o‘tgan ish, yozma hisobot va kafolat. Kafolat muddatini ariza raqami bilan shu yerda tekshiring.',
    'warranty.pillars.2.text': 'Bajarilgan ishga {wm} oy kafolat. Sabab qaytsa, bepul tuzatamiz.',
    'why.cmp.2.2': 'Bajarilgan ishga {wm} oy',
    'plans.items.0.points.2': 'Bajarilgan ishga kafolat',
    'support.channels.3.text': '{city} va viloyatlar. Masofadan hal bo‘lmasa, joyiga chiqamiz.',
    'v3.cat.items.1.text': 'Ta’mir, RAPID va KRL dasturlarini tuzatish, mastering, backup.',
    'meta9.kw.warranty': 'ta’mirga kafolat, kafolatni tekshirish, servis kafolati, robot ta’miri kafolat'
  },
  ru: {
    'meta5.warrantyTitle': 'Гарантия и контроль качества | {brand}',
    'meta5.warrantyDesc': 'Гарантия {wm} мес. на выполненную работу, контроль качества и письменный отчёт. Проверьте срок гарантии онлайн по номеру заявки.',
    'warranty.lead': 'Отвечаем и после окончания работ. Проверенное качество, письменный отчёт и гарантия.',
    'warranty.homeLead': 'Отвечаем и после окончания работ: испытанная работа, письменный отчёт и гарантия. Проверьте срок гарантии по номеру заявки прямо здесь.',
    'warranty.pillars.2.text': '{wm} мес. гарантии на работу. Если причина вернётся, исправим бесплатно.',
    'why.cmp.2.2': '{wm} мес. на выполненную работу',
    'plans.items.0.points.2': 'Гарантия на работу',
    'support.channels.3.text': '{city} и области. Если удалённо не решается, выезжаем на место.',
    'v3.cat.items.1.text': 'Ремонт, исправление программ RAPID и KRL, мастеринг, бэкап.',
    'meta9.kw.warranty': 'гарантия на ремонт, проверка гарантии, сервисная гарантия, гарантия ремонта робота'
  },
  en: {
    'meta5.warrantyTitle': 'Warranty and quality control | {brand}',
    'meta5.warrantyDesc': '{wm}-month warranty on completed work, quality control and a written report. Check your warranty online with the request number.',
    'warranty.lead': 'We stay responsible after the job is done. Checked quality, a written report and a warranty.',
    'warranty.homeLead': 'We stay responsible after the job: tested work, a written report and a warranty. Check your warranty with the request number right here.',
    'warranty.pillars.2.text': '{wm}-month warranty on the work. If the cause comes back, we fix it free.',
    'why.cmp.2.2': '{wm} months on completed work',
    'plans.items.0.points.2': 'Warranty on the work',
    'support.channels.3.text': '{city} and the regions, when it cannot be solved remotely.',
    'v3.cat.items.1.text': 'Repair, RAPID and KRL program fixes, mastering, backup.',
    'meta9.kw.warranty': 'repair warranty, warranty check, service warranty, robot repair warranty'
  }
};
const at = (o, path) => path.split('.').reduce((x, k) => (x == null ? x : x[k]), o);
function put(o, path, v) {
  const ks = path.split('.'), last = ks.pop(), p = at(o, ks.join('.'));
  if (p && typeof p[last] === 'string') p[last] = v;
}
// t: hali to'ldirilmagan ({wm} va h.k.) matnlar nusxasi. SET avval, DROP keyin (indekslar asl tartib bo'yicha).
export function applyNoParts(t, lang) {
  for (const [k, v] of Object.entries(SET[lang] || {})) put(t, k, v);
  for (const [path, i] of DROP) { const a = at(t, path); if (Array.isArray(a) && a.length > i) a.splice(i, 1); }
  if (t.warranty) t.warranty.auth = [];
  return t;
}
