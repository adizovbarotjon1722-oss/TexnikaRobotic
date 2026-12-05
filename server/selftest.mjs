// Tezkor tekshiruv: vaqtinchalik bazada serverni ishga tushirib, asosiy sahifa va API larni sinaydi.  npm test
import { spawn } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';
import crypto from 'crypto';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'texnika-test-'));
const PORT = 18000 + Math.floor(Math.random() * 1000);
const B = `http://localhost:${PORT}`;
const PW = 'SelfTest-Parol-2026';
// Soxta Telegram API: bot yuborgan xabarlarni yig'adi
const BOT = '123456:TEST-token';
const SECRET = 'selftest-webhook-secret';
const tgCalls = [];
const mock = http.createServer((req, res) => {
  let b = ''; req.on('data', (c) => { b += c; }); req.on('end', () => {
    const method = req.url.split('/').pop();
    tgCalls.push({ method, body: b.startsWith('{') ? JSON.parse(b) : {}, raw: b, url: req.url });
    res.setHeader('content-type', 'application/json');
    if (req.url === '/api/auth/login') return res.end(JSON.stringify({ data: { token: 'eskiz-test' } }));
    if (req.url === '/api/message/sms/send') return res.end(JSON.stringify({ id: 'x', status: 'waiting' }));
    res.end(JSON.stringify({ ok: true, result: method === 'getMe' ? { id: 1, username: 'texnika_test_bot' } : { message_id: 1 } }));
  });
}).listen(0);
await new Promise((r) => mock.on('listening', r));
const srv = spawn(process.execPath, ['--disable-warning=ExperimentalWarning', 'server/server.mjs'], { cwd: ROOT, env: { ...process.env, PORT: String(PORT), DATA_DIR: DATA, ADMIN_PASSWORD: PW, AI_GATEWAY_API_KEY: '', ANTHROPIC_API_KEY: '', TELEGRAM_BOT_TOKEN: BOT, TELEGRAM_CHAT_ID: '999', TELEGRAM_WEBHOOK_SECRET: SECRET, TELEGRAM_API_BASE: `http://localhost:${mock.address().port}`, ESKIZ_API_BASE: `http://localhost:${mock.address().port}`, ESKIZ_EMAIL: 'test@x.uz', ESKIZ_PASSWORD: 'p', BREVO_API_KEY: '', MAIL_FROM: '', PUBLIC_URL: '', GOOGLE_SITE_VERIFICATION: 'google65e38d401c14c6a2.html, googlea4ca72a0388aeaf9.html metaTok_1' }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((r) => srv.stdout.on('data', (d) => String(d).includes('http://') && r()));

let fail = 0;
const ok = (cond, name) => { console.log(`${cond ? '✓' : '✗'} ${name}`); if (!cond) fail++; };
const H = { Origin: B, 'Content-Type': 'application/json' };
const get = (p, h) => fetch(B + p, { headers: h, redirect: 'manual' });
const post = (p, body, h = {}) => fetch(B + p, { method: 'POST', headers: { ...H, ...h }, body: JSON.stringify(body) });

let sdb;
try {
  for (const p of ['/', '/ru/', '/en/', '/portfolio/', '/track/', '/academy/', '/en/academy/abb-irc5-operator/', '/plc/', '/ru/plc/', '/en/warranty/']) {
    const r = await get(p); const t = await r.text();
    ok(r.status === 200 && t.includes('hreflang="ru"') && r.headers.get('content-security-policy')?.includes("script-src 'self'"), `sahifa ${p}`);
  }
  ok((await get('/ru/')).headers.get('strict-transport-security') !== null, 'HSTS sarlavhasi');
  ok((await (await get('/sitemap.xml')).text()).includes('/en/academy/'), 'sitemap');
  ok((await post('/api/requests', { name: 'Test', phone: '+998901234567', message: 'x' }, { Origin: 'https://evil.example' })).status === 403, 'begona origin rad etiladi');
  ok((await post('/api/requests', { name: 'Te', phone: '1', message: '', consent: true })).status === 400, 'noto‘g‘ri forma rad etiladi');
  const cr = await (await post('/api/requests', { lang: 'en', name: 'Test User', phone: '+998901234567', equipment: 'KUKA KR210', message: 'Robot stopped with KSS error', consent: true })).json();
  ok(/^TX-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(cr.code || ''), 'ariza yaratildi');
  const tr = await (await get(`/api/track/${cr.code}`)).json();
  ok(tr.status === 'new' && !('phone' in tr) && !('name' in tr), 'kuzatuv shaxsiy ma’lumotni bermaydi');
  ok((await post('/api/diagnose', { lang: 'uz', message: 'Robot to‘xtadi, 50204 xatosi chiqyapti' })).status === 503, 'AI kalitsiz o‘chiq');
  const smsCode = () => ((tgCalls.filter((c) => c.url === '/api/message/sms/send').pop()?.raw || '').match(/kodi (\d{6})/) || [])[1];
  const nc = await post('/api/account/register', { name: 'Test Xodim', login: '+998 90 111 22 33', password: 'parol-1234', lang: 'uz' });
  ok(nc.status === 400 && (await nc.json()).error === 'need_code', 'ro‘yxat: SMS sozlanganda kod talab qilinadi');
  ok((await post('/api/account/register', { name: 'Test Xodim', login: '+998 90 111 22 33', password: '12345678', lang: 'uz' })).status === 400, 'ro‘yxat: oddiy parol rad etiladi');
  const sc = await (await post('/api/account/code', { purpose: 'register', login: '+998 90 111 22 33', lang: 'uz' })).json();
  await new Promise((r) => setTimeout(r, 200));
  const code1 = smsCode();
  ok(sc.channel === 'sms' && /^\d{6}$/.test(code1 || ''), 'ro‘yxat: SMS kod yuborildi (Eskiz)');
  ok((await post('/api/account/code', { purpose: 'register', login: '+998 90 111 22 33', lang: 'uz' })).status === 429, 'ro‘yxat: kodni 60 soniyada qayta yuborib bo‘lmaydi');
  ok((await post('/api/account/register', { name: 'Test Xodim', login: '+998 90 111 22 33', password: 'parol-1234', lang: 'uz', code: code1 === '000000' ? '111111' : '000000' })).status === 400, 'ro‘yxat: noto‘g‘ri kod rad etiladi');
  const rg = await post('/api/account/register', { name: 'Test Xodim', login: '+998 90 111 22 33', password: 'parol-1234', lang: 'uz', code: code1 });
  const UC = rg.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
  ok(rg.status === 200 && UC.includes('tx_user=') && UC.includes('tx_in=1') && rg.headers.getSetCookie()[0].includes('HttpOnly'), 'ro‘yxatdan o‘tish va sessiya');
  ok((await post('/api/academy/join', { code: 'DEMO-2026' })).status === 401, 'akademiya: kabinetga kirmasdan qo‘shilib bo‘lmaydi');
  const j = await (await post('/api/academy/join', { code: 'DEMO-2026' }, { Cookie: UC })).json();
  ok(!!j.token, 'akademiyaga qo‘shilish');
  const AJ = { Authorization: `Bearer ${j.token}` };
  const locked = await get('/api/academy/abb-irc5-operator?lang=ru', AJ);
  ok(locked.status === 403 && (await locked.json()).requires?.slug === 'industrial-safety-loto', 'kurs ketma-ketligi: avval xavfsizlik kursi');
  const course = await (await get('/api/academy/industrial-safety-loto?lang=ru', AJ)).json();
  ok(course.lessons?.length === 4 && course.lessons.every((l) => l.check && !('answer' in l.check)) && course.quiz.size === 8 && course.quiz.left === 3, 'kurs: tekshiruv savollari javobsiz');
  ok((await get('/admin/api/stats')).status === 401, 'admin API himoyalangan');
  ok((await post('/admin/login', { password: 'xato-parol-123' })).status === 401, 'noto‘g‘ri parol');
  const lr = await post('/admin/login', { password: PW });
  const cookie = lr.headers.get('set-cookie').split(';')[0]; const { csrf } = await lr.json();
  ok(!!csrf && lr.headers.get('set-cookie').includes('HttpOnly'), 'admin kirish');
  ok(lr.headers.getSetCookie().some((c) => c.startsWith('tx_adm=1') && !c.includes('HttpOnly')), 'admin: qurilma belgisi (Admin tugmasi uchun)');
  { const hm = await (await get('/')).text(), mf = await (await get('/site.webmanifest')).json();
    ok(hm.includes('class="icon-btn hdr-adm" href="/admin/" hidden') && hm.includes('class="ftr-staff" href="/admin/"'), 'sayt: admin kirish tugmasi va xodimlar havolasi');
    ok(mf.shortcuts?.some((x) => x.url === '/admin/'), 'ilova: admin panel yorlig‘i'); }
  const st = await (await get('/admin/api/stats?days=7', { Cookie: cookie })).json();
  ok(st.totals.requests === 1, 'analitika');
  ok((await post('/admin/api/texts', { lang: 'en', key: 'rs.home.h1a', value: 'Selftest heading' }, { Cookie: cookie })).status === 403, 'CSRF tokensiz rad etiladi');
  ok((await post('/admin/api/texts', { lang: 'en', key: 'rs.home.h1a', value: 'Selftest heading' }, { Cookie: cookie, 'X-CSRF': csrf })).status === 200, 'matn tahrirlandi');
  ok((await (await get('/en/')).text()).includes('Selftest heading'), 'tahrir saytda ko‘rinadi');
  const list = await (await get('/admin/api/requests', { Cookie: cookie })).json();
  ok((await post(`/admin/api/requests/${list[0].id}`, { status: 'scheduled', note: 'Tomorrow 10:00' }, { Cookie: cookie, 'X-CSRF': csrf })).status === 200, 'ariza holati yangilandi');
  const tr2 = await (await get(`/api/track/${cr.code}`)).json();
  ok(tr2.status === 'scheduled' && tr2.updates.some((u) => u.note === 'Tomorrow 10:00'), 'mijoz yangilanishni ko‘radi');

  /* 4-bosqich: raqam faqat arizadan keyin, akademiya */
  const home = await (await get('/')).text();
  ok(home.includes('tel:+998997079917') && home.includes('"telephone"'), 'raqam standart holatda ochiq (qo‘ng‘iroq tugmasi)');
  const cr4 = await (await post('/api/requests', { lang: 'uz', name: 'Raqam Sinov', phone: '+998901234500', message: 'Raqam ochilishini sinash uchun ariza', consent: true })).json();
  ok(cr4.contact?.phone && cr4.contact.phone.includes('707'), 'ariza yuborilgach raqam ochiladi');
  const { DatabaseSync } = await import('node:sqlite');
  sdb = new DatabaseSync(path.join(DATA, 'texnika.db'));
  const cid = sdb.prepare("SELECT id FROM courses WHERE slug = 'industrial-safety-loto'").get().id;
  const ls = sdb.prepare('SELECT id, data FROM lessons WHERE course_id = ? ORDER BY sort').all(cid).map((l) => ({ id: l.id, a: JSON.parse(l.data).check.answer }));
  ok((await post('/api/academy/industrial-safety-loto/quiz/start', {}, AJ)).status === 400, 'testdan oldin darslar tugatilishi kerak');
  ok((await post('/api/academy/industrial-safety-loto/done', { lesson: ls[0].id, answer: (ls[0].a + 1) % 3 }, AJ)).status === 400, 'noto‘g‘ri tekshiruv javobi rad etiladi');
  for (const l of ls) await post('/api/academy/industrial-safety-loto/done', { lesson: l.id, answer: l.a }, AJ);
  const att = await (await post('/api/academy/industrial-safety-loto/quiz/start?lang=en', {}, AJ)).json();
  ok(att.questions?.length === 8 && att.seconds > 800 && !('answer' in att.questions[0]), 'vaqtli test: 8 ta tasodifiy savol');
  const att2 = await (await post('/api/academy/industrial-safety-loto/quiz/start', {}, AJ)).json();
  ok(att2.attempt === att.attempt, 'sahifa yangilansa o‘sha urinish qaytadi');
  const items = JSON.parse(sdb.prepare('SELECT items FROM quiz_attempts WHERE token = ?').get(att.attempt).items);
  const answers = Object.fromEntries(items.map((it, k) => [k + 1, it.perm.indexOf(sdb.prepare('SELECT answer FROM quiz WHERE id = ?').get(it.id).answer)]));
  answers[2] = (answers[2] + 1) % items[1].perm.length;
  const qres = await (await post('/api/academy/industrial-safety-loto/quiz', { attempt: att.attempt, answers }, AJ)).json();
  ok(qres.passed && qres.score === 88 && qres.wrong.join() === '2' && /^\d{4}-\d{2}-\d{2}$/.test(qres.valid_until), 'test topshirildi, xato savol ko‘rsatildi');
  ok((await post('/api/academy/industrial-safety-loto/quiz', { attempt: att.attempt, answers }, AJ)).status === 400, 'urinishni qayta yuborib bo‘lmaydi');
  ok((await get('/api/academy/abb-irc5-operator', AJ)).status === 200, 'keyingi kurs ochildi');
  const cert = await (await get(`/academy/cert/${qres.cert_id}/`)).text();
  ok(cert.includes('cert-qr') && cert.includes(qres.valid_until), 'sertifikat: QR va amal muddati');
  const mtok = sdb.prepare("SELECT manager_token FROM access_codes WHERE code = 'DEMO-2026'").get().manager_token;
  const team = await get(`/academy/team/${mtok}/`); const teamt = await team.text();
  ok(team.status === 200 && teamt.includes('Test Xodim') && teamt.includes('noindex'), 'rahbar sahifasi');
  ok((await (await get(`/academy/team/${mtok}/?csv=1`)).text()).includes('Test Xodim'), 'rahbar uchun CSV');
  ok((await get('/academy/team/notarealtoken0000000000/')).status === 404, 'rahbar sahifasi kalitsiz yopiq');
  const me = await (await get('/api/academy/me', AJ)).json();
  ok(me.courses.find((c) => c.slug === 'industrial-safety-loto')?.passed === true, 'Mening kurslarim');
  ok(team.headers.get('content-security-policy').includes('https://web.telegram.org') && !team.headers.get('x-frame-options'), 'ommaviy sahifa Telegram ichida ochiladi');
  ok((await get('/admin')).headers.get('x-frame-options') === 'DENY', 'admin hech qayerga joylanmaydi');

  /* 3-bosqich: xato kodlari, uskunalar, profilaktika, hujjatlar, Telegram */
  const A = { Cookie: cookie, 'X-CSRF': csrf };
  const el = await get('/ru/errors/'); const elt = await el.text();
  ok(el.status === 200 && (elt.match(/class="err-list"/g) || []).length >= 4, 'xato kodlari ro‘yxati');
  const ei = await (await get('/en/errors/fanuc-srvo-001/')).text();
  ok(ei.includes('"FAQPage"') && ei.includes('hreflang="uz"'), 'xato kodi sahifasi (SEO)');
  ok((await (await get('/sitemap.xml')).text()).includes('/errors/abb-50204/'), 'xato kodlari sitemapda');
  ok((await post('/admin/api/errors', { brand: 'Test', code: 'T-1', severity: 'high', title: { uz: 'Sinov', ru: 'Тест', en: 'Test' }, causes: { uz: 'a\nb' }, checks: { uz: ['c'] } }, A)).status === 200, 'admin xato kodi qo‘shdi');
  ok((await get('/errors/test-t-1/')).status === 200, 'yangi kod saytda');
  ok((await post('/admin/api/customers', { company: 'Selftest Zavod', phone: '+998901112233' }, A)).status === 200, 'mijoz qo‘shildi');
  const cust = (await (await get('/admin/api/customers', { Cookie: cookie })).json())[0];
  ok(/^CL-/.test(cust.link_code) && cust.tg_link.includes('texnika_test_bot'), 'ulanish kodi va havola');
  const eqr = await (await post('/admin/api/equipment', { customer_id: cust.id, brand: 'KUKA', model: 'KR 210 R2700', serial: 'SN123', location: 'Sex 2' }, A)).json();
  const eq = await (await get(`/admin/api/equipment/${eqr.id}`, { Cookie: cookie })).json();
  ok(/^EQ-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(eq.code), 'uskuna va QR kodi');
  const qr = await get(`/admin/qr?ids=${eqr.id}`, { Cookie: cookie });
  ok(qr.status === 200 && (await qr.text()).includes('<svg'), 'QR yorliq sahifasi');
  ok((await post('/admin/api/maintenance', { equipment_id: eqr.id, title: 'Moy almashtirish', interval_days: 180, next_due: new Date(Date.now() + 864e5).toISOString().slice(0, 10) }, A)).status === 200, 'profilaktika rejasi');
  const ep = await get(`/e/${eq.code}/`); const ept = await ep.text();
  ok(ep.status === 200 && ept.includes('Moy almashtirish') && ept.includes(`value="${eq.code}"`) && ept.includes('noindex'), 'uskuna pasporti sahifasi');
  const qrReq = await (await post('/api/requests', { lang: 'uz', name: 'Operator', phone: '+998901234567', message: 'QR orqali: robot to‘xtadi', consent: true, equipment_code: eq.code })).json();
  const eq2 = await (await get(`/admin/api/equipment/${eqr.id}`, { Cookie: cookie })).json();
  ok(qrReq.code && eq2.requests.length === 1 && eq2.events.some((e) => e.kind === 'request'), 'QR ariza uskuna tarixida');
  const mt = (await (await get('/admin/api/maintenance', { Cookie: cookie })).json())[0];
  ok((await post(`/admin/api/maintenance/${mt.id}/done`, {}, A)).status === 200, 'profilaktika bajarildi');
  const dr = await (await post('/admin/api/docs', { kind: 'quote', lang: 'ru', customer_id: cust.id, items: [{ name: 'Diagnostika', qty: 1, unit: 'xizmat', price: 500000 }, { name: 'Enkoder kabeli', qty: 2, unit: 'dona', price: 250000 }], vat: 12, valid_days: 10 }, A)).json();
  const doc = await (await get(`/admin/api/docs/${dr.id}`, { Cookie: cookie })).json();
  ok(/^TK-\d{4}-0001$/.test(doc.number), 'taklif raqami');
  ok((await get(`/doc/${doc.token}/`)).status === 404, 'qoralama hujjat yopiq');
  // Mini App: imzolangan initData bilan kirish, korxonaga ulanish
  const user = JSON.stringify({ id: 5551, first_name: 'Ali', language_code: 'ru' });
  const fields = { auth_date: String(Math.floor(Date.now() / 1000)), query_id: 'Q1', user };
  const dcs = Object.keys(fields).sort().map((k) => `${k}=${fields[k]}`).join('\n');
  const hash = crypto.createHmac('sha256', crypto.createHmac('sha256', 'WebAppData').update(BOT).digest()).update(dcs).digest('hex');
  const initData = new URLSearchParams({ ...fields, hash }).toString();
  ok((await post('/api/app/auth', { initData: initData.replace(/Ali/, 'Bob') })).status === 401, 'Mini App: soxta imzo rad etiladi');
  const au = await (await post('/api/app/auth', { initData })).json();
  ok(au.token && au.admin === false && au.user.lang === 'ru', 'Mini App: kirish');
  const AU = { Authorization: `Bearer ${au.token}` };
  ok((await post('/api/app/link', { code: cust.link_code }, AU)).status === 200, 'Mini App: korxonaga ulanish');
  const meq = await (await get('/api/app/equipment', AU)).json();
  ok(meq.length === 1 && meq[0].code === eq.code, 'Mini App: uskunalar');
  ok((await get('/api/app/admin/summary', AU)).status === 403, 'Mini App: admin bo‘limi yopiq');
  ok((await post(`/admin/api/docs/${dr.id}/send`, {}, A)).status === 200 && tgCalls.some((c) => c.method === 'sendMessage' && c.body.chat_id === '5551'), 'hujjat mijozga Telegramda');
  const dp = await get(`/doc/${doc.token}/`); const dpt = await dp.text();
  ok(dp.status === 200 && dpt.includes('1 120 000') && dpt.includes('lang="ru"'), 'taklif sahifasi (QQS bilan jami)');
  ok((await post(`/api/doc/${doc.token}/accept`, {})).status === 200 && (await (await get(`/admin/api/docs/${dr.id}`, { Cookie: cookie })).json()).status === 'accepted', 'mijoz taklifni qabul qildi');
  ok((await (await get('/api/app/docs', AU)).json()).length === 1, 'Mini App: hujjatlar');
  const nr = await (await post('/api/app/requests', { message: 'Robot SRVO-062 xatosi bilan to‘xtadi', phone: '+998907776655', equipment_code: eq.code }, AU)).json();
  ok(/^TX-/.test(nr.code || ''), 'Mini App: yangi ariza');
  ok((await get(`/api/app/requests/${cr.code}`, AU)).status === 404, 'Mini App: begona ariza yopiq');
  ok((await (await get(`/api/app/requests/${nr.code}`, AU)).json()).updates.length === 1, 'Mini App: ariza tafsiloti');
  ok((await (await get('/api/app/errors?q=SRVO', AU)).json()).length >= 5, 'Mini App: xato kodlari qidiruvi');
  // Bot: mijoz xabari va holat o'zgarishi xabarnomasi
  const wh = (msg) => fetch(`${B}/api/tg/${SECRET}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Telegram-Bot-Api-Secret-Token': SECRET }, body: JSON.stringify({ update_id: 1, message: msg }) });
  ok((await fetch(`${B}/api/tg/${SECRET}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status === 404, 'webhook maxfiy kalitsiz rad etiladi');
  const from = { id: 7771, first_name: 'Vali', language_code: 'uz' };
  await wh({ message_id: 1, from, chat: { id: 7771, type: 'private' }, text: 'Stanok shpindeli qizib ketyapti, F30004 xatosi' });
  await new Promise((r) => setTimeout(r, 300));
  ok(tgCalls.some((c) => c.body.chat_id === '7771' && c.body.reply_markup?.keyboard?.[0]?.[0]?.request_contact), 'bot telefon so‘radi');
  await wh({ message_id: 2, from, chat: { id: 7771, type: 'private' }, contact: { user_id: 7771, phone_number: '998901230000' } });
  await new Promise((r) => setTimeout(r, 500));
  const botReq = tgCalls.find((c) => c.body.chat_id === '7771' && /TX-[A-Z0-9]{4}-[A-Z0-9]{4}/.test(c.body.text || ''));
  ok(!!botReq, 'bot orqali ariza yaratildi');
  const bcode = botReq && botReq.body.text.match(/TX-[A-Z0-9]{4}-[A-Z0-9]{4}/)[0];
  const all = await (await get('/admin/api/requests', { Cookie: cookie })).json();
  const bid = all.find((r) => r.code === bcode)?.id;
  await post(`/admin/api/requests/${bid}`, { status: 'in_progress', note: 'Usta yo‘lda' }, A);
  await new Promise((r) => setTimeout(r, 300));
  ok(tgCalls.some((c) => c.body.chat_id === '7771' && (c.body.text || '').includes('Usta yo‘lda')), 'mijozga holat xabari ketdi');
  ok(botReq.body.text.includes('707'), 'bot arizadan keyin muhandis raqamini berdi');

  /* 4-bosqich: Telegram sayt bilan teng */
  const cb = (data, fromId) => fetch(`${B}/api/tg/${SECRET}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Telegram-Bot-Api-Secret-Token': SECRET }, body: JSON.stringify({ update_id: 2, callback_query: { id: 'cq1', from: { id: fromId }, data, message: { message_id: 5, chat: { id: fromId } } } }) });
  ok(tgCalls.some((c) => c.method === 'sendMessage' && c.body.chat_id === '999' && c.body.reply_markup?.inline_keyboard?.[1]?.[1]?.callback_data?.startsWith('st:')), 'yangi ariza xabarida holat tugmalari');
  await cb(`st:${bid}:done`, 12345);
  await new Promise((r) => setTimeout(r, 200));
  ok((await (await get(`/api/track/${bcode}`)).json()).status === 'in_progress', 'begona foydalanuvchi tugmasi ishlamaydi');
  await cb(`st:${bid}:done`, 999);
  await new Promise((r) => setTimeout(r, 400));
  ok((await (await get(`/api/track/${bcode}`)).json()).status === 'done', 'admin tugmasi holatni o‘zgartirdi');
  const ask = tgCalls.find((c) => c.body.chat_id === '7771' && c.body.reply_markup?.inline_keyboard?.[0]?.[4]?.callback_data === `rv:${bid}:5`);
  ok(!!ask, 'bajarilgach botda baho so‘raldi');
  await cb(`rv:${bid}:5`, 7771);
  await new Promise((r) => setTimeout(r, 300));
  await wh({ message_id: 3, from, chat: { id: 7771, type: 'private' }, text: 'Tez va sifatli ishladi, rahmat!' });
  await new Promise((r) => setTimeout(r, 300));
  const revs = await (await get('/admin/api/reviews', { Cookie: cookie })).json();
  ok(revs.length === 1 && revs[0].rating === 5 && revs[0].text.includes('sifatli') && !revs[0].published, 'baho va izoh saqlandi');
  ok(tgCalls.some((c) => c.body.chat_id === '999' && c.body.reply_markup?.inline_keyboard?.[0]?.[0]?.callback_data === `rvp:${revs[0].id}`), 'adminga e’lon tugmasi bilan xabar');
  await cb(`rvp:${revs[0].id}`, 999);
  await new Promise((r) => setTimeout(r, 200));
  ok((await (await get('/')).text()).includes('Tez va sifatli ishladi'), 'baho bosh sahifada');
  const tr4 = await (await get(`/api/track/${cr4.code}`)).json();
  ok(tr4.canRate === false && (await post('/api/review', { code: cr4.code, rating: 4 })).status === 400, 'tugallanmagan arizani baholab bo‘lmaydi');
  const r4 = (await (await get('/admin/api/requests', { Cookie: cookie })).json()).find((r) => r.code === cr4.code);
  await post(`/admin/api/requests/${r4.id}`, { status: 'done' }, A);
  ok((await (await get(`/api/track/${cr4.code}`)).json()).canRate === true && (await post('/api/review', { code: cr4.code, rating: 4, text: 'Yaxshi' })).status === 201 && (await post('/api/review', { code: cr4.code, rating: 5 })).status === 409, 'saytda baholash (bir marta)');
  await wh({ message_id: 4, from, chat: { id: 7771, type: 'private' }, text: '/xato 50204' });
  await new Promise((r) => setTimeout(r, 300));
  ok(tgCalls.some((c) => c.body.chat_id === '7771' && (c.body.text || '').includes('ABB 50204')), 'bot: xato kodi bo‘yicha javob');
  const acs = await (await get('/api/app/academy', AU)).json();
  ok(acs.joined === false, 'Mini App: akademiya holati');
  ok((await post('/api/app/academy/join', { name: 'Ali Mini', code: 'XATO-KOD' }, AU)).status === 403, 'Mini App: noto‘g‘ri kod');
  const acj = await (await post('/api/app/academy/join', { name: 'Ali Mini', code: 'DEMO-2026' }, AU)).json();
  ok(!!acj.token && (await get('/api/academy/me', { Authorization: `Bearer ${acj.token}` })).status === 200, 'Mini App: akademiyaga kirish, sayt bilan bir hisob');
  const acj2 = await (await post('/api/app/academy/join', {}, AU)).json();
  ok(!!acj2.token && acj2.token !== acj.token && (await get('/api/academy/me', { Authorization: `Bearer ${acj.token}` })).status === 200, 'Mini App: ikkinchi qurilma uchun kodsiz kalit');
  ok((await (await get('/api/app/contact', AU)).json()).phone?.includes('707'), 'Mini App: ariza bergan foydalanuvchiga raqam');
  const au2 = await (await post('/api/app/auth', { initData: (() => { const f = { auth_date: String(Math.floor(Date.now() / 1000)), query_id: 'Q2', user: JSON.stringify({ id: 5552, first_name: 'Yangi' }) }; const d = Object.keys(f).sort().map((k) => `${k}=${f[k]}`).join('\n'); return new URLSearchParams({ ...f, hash: crypto.createHmac('sha256', crypto.createHmac('sha256', 'WebAppData').update(BOT).digest()).update(d).digest('hex') }).toString(); })() })).json();
  ok(!(await (await get('/api/app/contact', { Authorization: `Bearer ${au2.token}` })).json()).phone, 'Mini App: yangi foydalanuvchiga raqam yopiq');
  ok((nr.contact?.phone || '').includes('707'), 'Mini App: ariza yuborilgach raqam');
  // 5-bosqich: PLC, kafolat
  const plcHtml = await (await get('/plc/')).text();
  ok(plcHtml.includes('id="led-tool"') && plcHtml.includes('id="led-data"') && plcHtml.includes('class="rs-tbl"') && plcHtml.includes('"@type":"Service"') && plcHtml.includes('"FAQPage"'), 'PLC sahifasi: nosozliklar jadvali, LED tashxis, Service schema');
  ok(!/style="/.test(plcHtml) && plcHtml.includes('D2'), 'PLC sahifasi: inline style yo‘q, yo‘nalish kodi bor');
  const homeHtml = await (await get('/')).text();
  ok(['id="services"', 'id="process"', 'id="trust"', 'id="contact"', 'class="rs-log"', 'href="/warranty/"', 'href="/monitoring/"', 'href="/training/"'].every((x) => homeHtml.includes(x)), 'bosh sahifa: yo‘nalishlar, ish tartibi, ishonch va jurnal');
  ok((await (await get('/sitemap.xml')).text()).includes('/ru/plc/'), 'sitemap: PLC va kafolat sahifalari');
  ok((await (await get(`/api/warranty/${cr.code}`)).json()).status === 'not_done', 'kafolat: tugallanmagan ish');
  ok((await get('/api/warranty/TX-0000-0000')).status === 404, 'kafolat: noma’lum raqam');
  const wd = await (await get(`/api/warranty/${cr4.code}`)).json();
  const exp = new Date(); exp.setUTCMonth(exp.getUTCMonth() + 3);
  ok(wd.status === 'active' && wd.months === 3 && Math.abs(Date.parse(wd.until) - exp.getTime()) < 3 * 864e5 && wd.days > 85, 'kafolat: bajarilgan ishga 3 oy');
  ok((await (await get(`/api/track/${cr4.code}`)).json()).warranty?.status === 'active', 'ariza holatida kafolat muddati');
  await post('/admin/api/settings', { warrantyMonths: '12' }, A);
  { const dg = await (await get('/diagnostics/')).text();
    ok(dg.includes('id="dg-calc"') && dg.includes('400\u00a0000 so‘m') && dg.includes('1\u00a0350\u00a0000 so‘m') && dg.includes('Kelishiladi') && dg.includes('"@type":"Service"'), 'diagnostika: narx masofaga qarab (Toshkent, Samarqand, uzoq joy)');
    ok((await get('/ru/diagnostics/')).status === 200 && (await (await get('/en/diagnostics/')).text()).includes('On-site diagnostics'), 'diagnostika: 3 tilda');
    await post('/admin/api/settings', { diag_base: '500000', diag_per_km: '5000', diag_credit: 'no' }, A);
    const dg2 = await (await get('/diagnostics/')).text();
    ok(dg2.includes('500\u00a0000 so‘m') && dg2.includes('1\u00a0850\u00a0000 so‘m') && !dg2.includes('class="dg-credit"'), 'diagnostika: narx admin sozlamasidan');
    await post('/admin/api/settings', { diag_base: '', diag_per_km: '', diag_credit: 'yes' }, A);
    ok((await (await get('/sitemap.xml')).text()).includes('/diagnostics/'), 'diagnostika: sitemapda');
    const sg = await (await get('/admin/api/settings', A)).json();
    ok(sg.diag_cities_default.includes('Samarqand | Самарканд | Samarkand = 300'), 'diagnostika: admin uchun standart shaharlar');
    await post('/admin/api/settings', { diag_cities: 'Toshkent = 0\nGuliston | Гулистан | Gulistan = 120\nnoto‘g‘ri qator', diag_urgent_on: 'no', diag_table: 'no', diag_round: '50000' }, A);
    const dg3 = await (await get('/diagnostics/')).text(), dg3ru = await (await get('/ru/diagnostics/')).text();
    ok(dg3.includes('data-name="Guliston"') && !dg3.includes('Samarqand') && dg3ru.includes('data-name="Гулистан"') && !dg3.includes('id="dg-urgent"') && !dg3.includes('class="dg-tbl"') && dg3.includes('data-round="50000"'), 'diagnostika: shaharlar, shoshilinch, jadval va yaxlitlash sozlamasi');
    await post('/admin/api/settings', { diag_on: 'no' }, A);
    const home = await (await get('/')).text();
    ok((await get('/diagnostics/')).status === 404 && !home.includes('/diagnostics/') && !(await (await get('/sitemap.xml')).text()).includes('/diagnostics/'), 'diagnostika: admin o‘chirsa sahifa va havolalar yo‘qoladi');
    await post('/admin/api/settings', { diag_on: 'yes', diag_cities: '', diag_urgent_on: 'yes', diag_table: 'yes', diag_round: '' }, A);
    ok((await get('/diagnostics/')).status === 200 && (await (await get('/')).text()).includes('/diagnostics/'), 'diagnostika: qayta yoqiladi'); }
  { const w1 = await (await get('/warranty/')).text();
    ok(w1.includes('asl ehtiyot qismlar') && w1.includes('id="w-auth"'), 'ehtiyot qismlar: standart holatda ko‘rinadi');
    await post('/admin/api/settings', { parts_on: 'no' }, A);
    const w2 = await (await get('/warranty/')).text(), h2 = await (await get('/')).text(), w2ru = await (await get('/ru/warranty/')).text(), w2en = await (await get('/en/warranty/')).text();
    ok(!/ehtiyot qism/i.test(w2) && !w2.includes('id="w-auth"') && w2.includes('Kafolat va sifat nazorati') && !/ehtiyot qismga|Ehtiyot qismlar</.test(h2) && !/запчаст/i.test(w2ru) && !/genuine|spare/i.test(w2en), 'ehtiyot qismlar: admin o‘chirsa 3 tilda yashiriladi');
    await post('/admin/api/settings', { parts_on: 'yes' }, A);
    ok((await (await get('/warranty/')).text()).includes('asl ehtiyot qismlar'), 'ehtiyot qismlar: qayta yoqiladi'); }
  ok((await (await get(`/api/warranty/${cr4.code}`)).json()).months === 12 && (await (await get('/en/warranty/')).text()).includes('12-month warranty'), 'kafolat muddati admin sozlamasidan');
  await wh({ message_id: 5, from, chat: { id: 7771, type: 'private' }, text: `/kafolat ${cr4.code}` });
  await new Promise((r) => setTimeout(r, 300));
  ok(tgCalls.some((c) => c.body.chat_id === '7771' && (c.body.text || '').includes('kafolat amalda') && (c.body.text || '').includes(cr4.code)), 'bot: /kafolat buyrug‘i');
  // 6-bosqich: bo'limlar, qo'llab-quvvatlash, sahnalar
  for (const p of ['/support/', '/ru/support/', '/en/support/']) { const r = await get(p); ok(r.status === 200 && (await r.text()).includes('id="remote"'), `qo‘llab-quvvatlash sahifasi ${p}`); }
  const h6 = await (await get('/')).text();
  ok(['class="mega rs-tools"', 'href="/sensors/"', 'href="/error-proofing/"', 'href="/robots/"', 'href="/team/"'].every((x) => h6.includes(x)) && !h6.includes('hero-robot.mp4') && !/style="/.test(h6), 'bosh sahifa: menyu, video, yangi bo‘limlarga havolalar');
  ok((await (await get('/sitemap.xml')).text()).includes('/en/support/'), 'sitemap: qo‘llab-quvvatlash');
  // 12-bosqich: akkauntlar, parolni tiklash, video qo'llanmalar, dars videosi
  const wait = (ms = 300) => new Promise((r) => setTimeout(r, ms));
  for (const p of ['/account/', '/ru/account/', '/en/videos/', '/videos/']) { const r = await get(p); ok(r.status === 200 && r.headers.get('content-security-policy').includes('frame-src https://www.youtube-nocookie.com'), `sahifa ${p}`); }
  ok((await (await get('/account/')).text()).includes('id="f-register"'), 'kabinet: kirish va ro‘yxat formalari');
  ok((await (await get('/robots.txt')).text()).includes('Disallow: /account/'), 'robots: kabinet yopiq');
  { const a = await get('/google65e38d401c14c6a2.html'), b = await get('/googlea4ca72a0388aeaf9.html'), x = await get('/google0000000000000000.html');
    ok(a.status === 200 && (await a.text()).includes('google65e38d401c14c6a2.html') && b.status === 200 && x.status !== 200, 'Google: bir nechta HTML tasdiqlash fayli');
    ok((await (await get('/')).text()).includes('content="metaTok_1"'), 'Google: meta teg ham ishlaydi'); }
  ok((await post('/api/account/register', { name: 'Ikkinchi', login: '901112233', password: 'boshqa-parol-1' })).status === 409, 'akkaunt: bir telefon ikki marta ro‘yxatdan o‘tmaydi');
  ok((await post('/api/account/register', { name: 'Q', login: 'x@y', password: '123' })).status === 400, 'akkaunt: noto‘g‘ri ma’lumot rad etiladi');
  ok((await post('/api/account/login', { login: '+998901112233', password: 'xato-parol' })).status === 401, 'akkaunt: noto‘g‘ri parol');
  ok((await post('/api/account/login', { login: '90 111 22 33', password: 'parol-1234' })).status === 200, 'akkaunt: kirish (raqam istalgan ko‘rinishda)');
  const sess = await (await get('/api/academy/session', { Cookie: UC })).json();
  ok(!!sess.token && (await get('/api/academy/me', { Authorization: `Bearer ${sess.token}` })).status === 200, 'akademiya: kabinet orqali boshqa qurilmada kodsiz davom etish');
  const ur = await (await post('/api/requests', { name: 'Test Xodim', phone: '+998901112233', message: 'Kabinetdan yuborilgan ariza', consent: true }, { Cookie: UC })).json();
  ok((await (await get('/api/account/requests', { Cookie: UC })).json()).some((r) => r.code === ur.code), 'kabinet: kirgan holda yuborilgan ariza');
  const dash = await (await get('/account/', { Cookie: UC })).text();
  ok(dash.includes('Test Xodim') && dash.includes('id="f-password"') && dash.includes(ur.code), 'kabinet: boshqaruv paneli');
  const tl = await (await post('/api/account/tg-link', {}, { Cookie: UC })).json();
  ok(/^https:\/\/t\.me\/texnika_test_bot\?start=acc_/.test(tl.url || ''), 'kabinet: Telegram ulash havolasi');
  await wh({ message_id: 9, from: { id: 8881, first_name: 'Xodim' }, chat: { id: 8881, type: 'private' }, text: `/start ${tl.url.split('start=')[1]}` });
  await wait();
  ok((await (await get('/api/account/me', { Cookie: UC })).json()).tg === true, 'kabinet: Telegram ulandi');
  ok((await (await post('/api/account/forgot', { login: '+998901112233' })).json()).channel === 'sms', 'parolni tiklash so‘rovi (SMS)');
  await wait();
  const rcode = smsCode();
  ok(!!rcode && rcode !== code1, 'parolni tiklash: kod SMS orqali keldi');
  ok((await post('/api/account/reset', { login: '901112233', code: rcode === '000000' ? '111111' : '000000', password: 'yangi-parol-99' })).status === 400, 'parolni tiklash: noto‘g‘ri kod');
  ok((await post('/api/account/reset', { login: '901112233', code: rcode, password: 'yangi-parol-99' })).status === 200 && (await post('/api/account/login', { login: '901112233', password: 'yangi-parol-99' })).status === 200, 'parolni tiklash: yangi parol bilan kirish');
  ok((await get('/api/account/me', { Cookie: UC })).status === 401, 'parol tiklangach eski sessiyalar yopiladi');
  const users = await (await get('/admin/api/users', { Cookie: cookie })).json();
  const um = users.rows.find((x) => x.login === '+998901112233');
  ok(um && um.requests >= 1 && um.tg === 1 && users.total.all >= 1, 'admin: foydalanuvchilar ro‘yxati');
  const det = await (await get(`/admin/api/users/${um.id}`, { Cookie: cookie })).json();
  ok(['register', 'reset_done', 'request', 'tg_link'].every((k) => det.events.some((e) => e.kind === k)), 'admin: foydalanuvchi faolligi');
  ok((await get('/admin/api/users.csv', { Cookie: cookie })).status === 200, 'admin: foydalanuvchilar CSV');
  const tp = await (await post(`/admin/api/users/${um.id}/password`, {}, A)).json();
  ok(!!tp.password && (await post('/api/account/login', { login: '901112233', password: tp.password })).status === 200, 'admin: vaqtinchalik parol');
  await post(`/admin/api/users/${um.id}`, { blocked: true }, A);
  ok((await post('/api/account/login', { login: '901112233', password: tp.password })).status === 403, 'admin: bloklangan foydalanuvchi kira olmaydi');
  await post(`/admin/api/users/${um.id}`, { blocked: false }, A);
  const lg2 = await post('/api/account/login', { login: '901112233', password: tp.password });
  const UC2 = lg2.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
  // Video: 8 MB dan katta fayl ikki bo'lakda yuklanadi
  const CH = 8 * 1024 * 1024;
  const mp4 = Buffer.concat([Buffer.from([0, 0, 0, 0x18]), Buffer.from('ftypisom'), Buffer.alloc(CH + 4096, 7)]);
  const upH = { Origin: B, Cookie: cookie, 'X-CSRF': csrf, 'Content-Type': 'application/octet-stream' };
  ok((await fetch(`${B}/admin/api/video-upload?offset=0&total=5`, { method: 'POST', headers: upH, body: 'hello' })).status === 415, 'video: noto‘g‘ri format rad etiladi');
  const u1 = await (await fetch(`${B}/admin/api/video-upload?offset=0&total=${mp4.length}&filename=t.mp4`, { method: 'POST', headers: upH, body: mp4.subarray(0, CH) })).json();
  const u2 = await (await fetch(`${B}/admin/api/video-upload?offset=${CH}&total=${mp4.length}&name=${u1.name}`, { method: 'POST', headers: upH, body: mp4.subarray(CH) })).json();
  ok(/^[A-Za-z0-9_-]{24}\.mp4$/.test(u1.name || '') && !u1.complete && u2.complete && u2.size === mp4.length, 'video: bo‘laklab yuklash');
  ok((await post('/admin/api/videos', { title: { uz: 'Yopiq video' }, src: { file: u1.name }, access: 'users', published: true }, A)).status === 200, 'video: kutubxonaga qo‘shildi');
  ok((await post('/admin/api/videos', { title: { uz: 'Ochiq video', ru: 'Открытое видео' }, src: 'https://youtu.be/dQw4w9WgXcQ', access: 'public', published: true }, A)).status === 200, 'video: YouTube havolasi');
  ok((await post('/admin/api/videos', { title: { uz: 'Xato' }, src: 'https://example.com/v.mp4' }, A)).status === 400, 'video: noma’lum havola rad etiladi');
  const vAnon = await (await get('/videos/')).text();
  ok(vAnon.includes('youtube-nocookie.com/embed/dQw4w9WgXcQ') && vAnon.includes('vid-lock') && !vAnon.includes(u1.name), 'video: yopiq video kirmaganlarga berilmaydi');
  const vIn = await (await get('/videos/', { Cookie: UC2 })).text();
  const vsrc = (vIn.match(/\/media\/v\/[A-Za-z0-9_-]{24}\.mp4\?e=\d+&amp;s=[A-Za-z0-9_-]{32}/) || [''])[0].replace(/&amp;/g, '&');
  ok(!!vsrc && !vIn.includes('vid-lock'), 'video: kirgan foydalanuvchiga ochiq');
  const vr = await fetch(B + vsrc, { headers: { Range: 'bytes=0-99' } });
  ok(vr.status === 206 && (await vr.arrayBuffer()).byteLength === 100 && vr.headers.get('content-range') === `bytes 0-99/${mp4.length}`, 'video: Range bilan oqim');
  ok((await fetch(B + vsrc.replace(/s=./, 's=Z'))).status === 403, 'video: imzosiz havola ishlamaydi');
  const crs = await (await get('/admin/api/courses', { Cookie: cookie })).json();
  const c1 = await (await get(`/admin/api/courses/${crs.find((x) => x.slug === 'industrial-safety-loto').id}`, { Cookie: cookie })).json();
  const body = { slug: c1.slug, level: c1.level, equipment: c1.equipment, hours: c1.hours, sort: c1.sort, published: true, title: c1.data.title, summary: c1.data.summary, audience: c1.data.audience, requires: c1.data.requires, quiz_size: c1.data.quiz_size, time_limit: c1.data.time_limit, pass: c1.data.pass,
    lessons: c1.lessons.map((l, i) => ({ id: l.id, title: l.title, body: l.body, check: l.check, video: i === 0 ? { file: u1.name } : i === 1 ? { url: 'https://vimeo.com/76979871' } : null })), quiz: c1.quiz.map((q) => ({ q: q.q, options: q.options, answer: q.answer })) };
  ok((await post(`/admin/api/courses/${c1.id}`, body, A)).status === 200, 'kurs: darsga video qo‘shildi');
  const cv = await (await get('/api/academy/industrial-safety-loto?lang=uz', { Authorization: `Bearer ${sess.token}` })).json();
  ok(cv.lessons[0].video?.type === 'file' && cv.lessons[0].video.src.startsWith('/media/v/') && cv.lessons[1].video?.src.startsWith('https://player.vimeo.com/video/76979871') && !cv.lessons[2].video, 'kurs: dars videolari o‘quvchiga beriladi');
  // 13-bosqich: bosh sahifa videosi admin paneldan almashtiriladi
  const hmp4 = mp4.subarray(0, 4096);
  const u3 = await (await fetch(`${B}/admin/api/video-upload?offset=0&total=${hmp4.length}&filename=h.mp4`, { method: 'POST', headers: upH, body: hmp4 })).json();
  ok(u3.complete && (await post('/admin/api/hero', { file: u3.name, pos: 'right' }, A)).status === 200, 'bosh video: yangi video saqlandi');
  const hh = await (await get('/')).text();
  ok(hh.includes(`/media/hero/${u3.name}`) && hh.includes('hv-right') && !hh.includes('hero-robot.mp4'), 'bosh video: sahifada yangi video');
  const hr = await fetch(`${B}/media/hero/${u3.name}`, { headers: { Range: 'bytes=0-9' } });
  ok(hr.status === 206 && (await fetch(`${B}/media/hero/${u1.name}`)).status === 404, 'bosh video: faqat tanlangan video ochiq beriladi');
  ok((await post('/admin/api/hero', { file: 'x'.repeat(24) + '.mp4' }, A)).status === 400, 'bosh video: noma’lum fayl rad etiladi');
  await post('/admin/api/hero', { file: '', pos: 'top' }, A);
  ok((await (await get('/')).text()).includes('class="rs-log"') && (await fetch(`${B}/media/hero/${u3.name}`)).status === 404, 'bosh video: standart videoga qaytdi, eski fayl o‘chirildi');
  // 14-bosqich: PLC monitoring sahifasi va kalit so'zlar
  for (const [pre, word] of [['', 'sun’iy intellekt'], ['/ru', 'искусственным интеллектом'], ['/en', 'artificial intelligence']]) {
    const r = await get(`${pre}/monitoring/`);
    const mh = await r.text();
    ok(r.status === 200 && mh.includes(word) && mh.includes('"FAQPage"') && mh.includes('id="contact"') && mh.includes('id="dt-form"') && mh.includes('name="keywords"') && !/style="/.test(mh), `monitoring: ${pre || '/uz'} sahifa ochiladi`);
  }
  const hm = await (await get('/')).text();
  ok(hm.includes('href="/monitoring/"') && /name="keywords" content="[^"]*SCADA/.test(hm), 'monitoring: bosh sahifa bloki, menyu va kalit so‘zlar');
  ok((await (await get('/sitemap.xml')).text()).includes('/monitoring/'), 'monitoring: sitemap’da bor');
  // 15-bosqich: SEO sarlavha, bo‘limlarni yashirish, yangi hujjat turlari
  ok(/<h1[^>]*><span class="rs-h1k">Robot servis[^<]*PLC/.test(hm) && /<title>Robot servis[^<]*PLC[^<]*KUKA/.test(hm) && hm.includes('Otabek &amp; Barotjon') && /name="keywords" content="robot servis, robot ta’mirlash/.test(hm), 'SEO: sarlavha, H1 va kalit so‘zlar robot servis bo‘yicha, brend nomi');
  ok((await post('/admin/api/sections', { hidden: ['process', 'yomon'] }, A)).status === 200, 'bo‘limlar: saqlandi');
  const hm2 = await (await get('/')).text();
  ok(!hm2.includes('id="process"') && hm2.includes('id="trust"') && hm2.includes('id="contact"'), 'bo‘limlar: yashirilgan bo‘lim chiqmaydi');
  await post('/admin/api/sections', { hidden: [] }, A);
  ok((await (await get('/')).text()).includes('id="process"'), 'bo‘limlar: qayta ko‘rsatildi');
  const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  ok((await post('/admin/api/doc-assets', { sign: 'javascript:alert(1)' }, A)).status === 400, 'imzo: faqat rasm qabul qilinadi');
  ok((await post('/admin/api/doc-assets', { sign: png, stamp: png }, A)).status === 200, 'imzo va muhr saqlandi');
  const rr = await (await post('/admin/api/docs', { kind: 'report', lang: 'uz', customer: 'Sinov MChJ', equipment: 'KUKA KR 210', report: { symptom: 'Robot to‘xtadi', cause: 'Kabel uzilgan', work: 'Kabel almashtirildi', next_date: '2027-05-01' }, items: [{ name: 'Enkoder kabeli', qty: 1, unit: 'dona', price: 1250000 }], discount: 10 }, A)).json();
  const rdoc = await (await get(`/admin/api/docs/${rr.id}`, { Cookie: cookie })).json();
  ok(/^SH-\d{4}-\d{4}$/.test(rdoc.number) && rdoc.data.report.cause === 'Kabel uzilgan' && rdoc.data.discount === 10, 'servis hisoboti yaratildi');
  await post(`/admin/api/docs/${rr.id}/send`, {}, A);
  const rp = await (await get(`/doc/${rdoc.token}/`)).text();
  ok(rp.includes('Servis hisoboti') && rp.includes('Kabel uzilgan') && rp.includes('1 125 000') && rp.includes('Bir million bir yuz yigirma besh ming so‘m') && rp.includes('class="doc-stamp"') && !/style="/.test(rp), 'servis hisoboti sahifasi: chegirma, summa so‘z bilan, muhr');
  // 16-bosqich: yangi tuzilma, Ustalar, baholash
  for (const [pth, word] of [['/robots/', 'RAPID'], ['/ru/documents/', 'журнал'], ['/en/team/', 'Engineers'], ['/en/', 'KUKA'], ['/sensors/', 'IO-Link'], ['/ru/error-proofing/', 'poka-yoke'], ['/en/training/', 'KRL']]) {
    const r = await get(pth); const x = await r.text();
    ok(r.status === 200 && x.includes(word) && !/style="/.test(x), `yangi sahifa ${pth}`);
  }
  ok((await (await get('/sitemap.xml')).text()).includes('/ru/robots/'), 'sitemap: yangi sahifalar');
  ok((await post('/api/callback', { phone: '12', lang: 'uz' })).status === 400, 'qayta qo‘ng‘iroq: noto‘g‘ri raqam rad etiladi');
  { const r = await post('/api/callback', { phone: '+998 90 111 22 33', urgent: true, lang: 'ru' }); const d = await r.json(); ok(r.status === 201 && /^TX-/.test(d.code), 'qayta qo‘ng‘iroq: ariza yaratildi'); }
  { const hm = await (await get('/')).text(); ok(hm.includes('id="cb-form"') && hm.includes('class="m-bar"'), 'bosh sahifa: qo‘ng‘iroq formasi va mobil panel'); }
  { const r = await get('/services/siemens-s7-plc-repair/'); const h = await r.text(); ok(r.status === 200 && h.includes('lpx-ladder') && h.includes('"FAQPage"') && h.includes('id="lead-form"'), 'xizmat sahifasi: sxema, FAQ belgisi va ariza formasi'); }
  { const r = await get('/ru/services/city/samarqand/'); const h = await r.text(); ok(r.status === 200 && h.includes('Самарканд') && !/\{c\}/.test(h) && h.includes('lpx-map'), 'shahar sahifasi: nom to‘ldirilgan, xarita bor'); }
  { ok((await get('/services/nope/')).status === 404 && (await get('/services/')).status === 200, 'xizmatlar hubi bor, noto‘g‘ri manzil 404'); }
  { const sm = await (await get('/sitemap.xml')).text(); ok(sm.includes('/services/city/nukus/') && sm.includes('/en/services/kuka-robot-repair/'), 'sitemap: xizmat va shahar sahifalari'); }
  ok((await post('/api/feedback', { lang: 'uz' })).status === 400, 'baho: bo‘sh baho rad etiladi');
  ok((await post('/api/feedback', { site: 5, service: 4, text: 'Juda qulay sayt', name: 'Sinov', lang: 'uz' })).status === 201, 'baho: sayt va xizmat bahosi qabul qilindi');
  const fbl = await (await get('/admin/api/feedback', { Cookie: cookie })).json();
  ok(fbl.rows.length === 1 && fbl.summary.site === 5, 'baho: adminda ko‘rinadi');
  await post(`/admin/api/feedback/${fbl.rows[0].id}`, { published: true }, A);
  const tmr = await (await post('/admin/api/team', { name: 'Aziz Karimov', years: 12, skills: 'KUKA KR C4, Siemens S7-1500', role: { uz: 'PLC muhandisi', ru: 'Инженер ПЛК', en: 'PLC engineer' }, works: { uz: 'Qadoqlash liniyasi PLC sini tikladi' } }, A)).json();
  ok(tmr.id > 0, 'usta qo‘shildi');
  const hm3 = await (await get('/')).text();
  ok(hm3.includes('Aziz Karimov') && hm3.includes('Juda qulay sayt') && hm3.includes('id="rate-form"'), 'bosh sahifa: usta va baho ko‘rinadi');
  ok((await (await get('/team/')).text()).includes('Qadoqlash liniyasi PLC sini tikladi'), 'Ustalar sahifasi: bajargan ishlari');
  const cp = await (await post(`/admin/api/docs/${rr.id}/copy`, { kind: 'invoice' }, A)).json();
  const inv = await (await get(`/admin/api/docs/${cp.id}`, { Cookie: cookie })).json();
  ok(/^HS-/.test(inv.number) && inv.status === 'draft' && inv.data.ref === rdoc.number && inv.data.items.length === 1, 'hisobdan nusxa: to‘lov uchun hisob');
  ok(/name="keywords"/.test(await (await get('/support/')).text()) && /name="keywords"/.test(await (await get('/academy/')).text()), 'kalit so‘zlar: ichki sahifalarda');
  // 20-bosqich: kabinet, qurilmalar, qo'llanmalar, admin ikki bosqichli kirish
  {
    const lg1 = await post('/api/account/login', { login: '901112233', password: tp.password }, { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0) Chrome/120.0' });
    const C1 = lg1.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
    const lg2 = await post('/api/account/login', { login: '901112233', password: tp.password }, { 'User-Agent': 'Mozilla/5.0 (Linux; Android 14) Chrome/120.0' });
    const C2 = lg2.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
    const ss = await (await get('/api/account/sessions', { Cookie: C1 })).json();
    ok(ss.length >= 2 && ss.some((x) => x.current && x.device.includes('Windows')) && ss.some((x) => x.device.includes('Android')) && !JSON.stringify(ss).includes('127.0.0.1'), 'kabinet: qurilmalar ro‘yxati (IP yashirilgan)');
    ok((await post('/api/account/sessions', { id: 'others' }, { Cookie: C1 })).status === 200 && (await get('/api/account/me', { Cookie: C2 })).status === 401 && (await get('/api/account/me', { Cookie: C1 })).status === 200, 'kabinet: boshqa qurilmalardan chiqarish');
    const cab = await (await get('/account/', { Cookie: C1 })).text();
    ok(['class="cab"', 'data-pane="manuals"', 'data-pane="security"', 'id="dev-list"', 'cab-ni'].every((x) => cab.includes(x)) && !/style="/.test(cab), 'kabinet: yon menyu va bo‘limlar');
    const pdf = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n');
    const up = await (await fetch(B + '/admin/api/manual-upload?name=KUKA.pdf', { method: 'POST', headers: { ...A, Origin: B, 'Content-Type': 'application/octet-stream' }, body: pdf })).json();
    ok(/\.pdf$/.test(up.file || ''), 'qo‘llanma: PDF yuklandi');
    ok((await fetch(B + '/admin/api/manual-upload?name=x.pdf', { method: 'POST', headers: { ...A, Origin: B }, body: Buffer.from('<html>bad</html>') })).status === 400, 'qo‘llanma: PDF bo‘lmagan fayl rad etiladi');
    const mn = await (await post('/admin/api/manuals', { title: { uz: 'KUKA KRC4 qo‘llanmasi' }, access: 'users', published: true, file: up.file }, A)).json();
    ok(mn.id > 0, 'qo‘llanma saqlandi');
    const anon = await get(`/manuals/f/${mn.id}/`);
    ok(anon.status === 302, 'qo‘llanma: kirmagan odam ocholmaydi');
    const mine = await get(`/manuals/f/${mn.id}/`, { Cookie: C1 });
    ok(mine.status === 200 && mine.headers.get('content-type') === 'application/pdf' && mine.headers.get('content-security-policy').includes('sandbox'), 'qo‘llanma: foydalanuvchi ochadi');
    ok((await (await get('/account/', { Cookie: C1 })).text()).includes('KUKA KRC4 qo‘llanmasi') && (await (await get('/manuals/')).text()).includes('KUKA KRC4'), 'qo‘llanma: kabinet va sahifada ko‘rinadi');
    const ul = await (await get('/admin/api/users', { Cookie: cookie })).json();
    ok(ul.rows.some((u) => u.verified === 1 && u.fails >= 1) && typeof ul.total.online === 'number', 'admin: tasdiqlangan va xato urinishlar ko‘rinadi');
    ok((await (await get('/admin/api/users-activity', { Cookie: cookie })).json()).some((e) => e.kind === 'manual'), 'admin: faollik lentasi');
    // TOTP
    const b32 = (str) => { const A2 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'; let bits = 0, val = 0; const o = []; for (const ch of str) { val = (val << 5) | A2.indexOf(ch); bits += 5; if (bits >= 8) { o.push((val >>> (bits - 8)) & 255); bits -= 8; } } return Buffer.from(o); };
    const totp = (sec, st = Math.floor(Date.now() / 30000)) => { const m = Buffer.alloc(8); m.writeBigUInt64BE(BigInt(st)); const hm = crypto.createHmac('sha1', b32(sec)).update(m).digest(); const o = hm[hm.length - 1] & 15; return String((hm.readUInt32BE(o) & 0x7fffffff) % 1e6).padStart(6, '0'); };
    const f2 = await (await post('/admin/api/2fa/start', {}, A)).json();
    ok((await get('/admin/api/2fa/qr.svg', { Cookie: cookie })).headers.get('content-type').includes('svg'), 'admin 2FA: QR kod');
    ok((await post('/admin/api/2fa/enable', { code: totp(f2.secret, Math.floor(Date.now() / 30000) - 1) }, A)).status === 200, 'admin 2FA: yoqildi');
    const noOtp = await post('/admin/login', { password: PW });
    ok(noOtp.status === 401 && (await noOtp.json()).error === 'otp_required', 'admin 2FA: kodsiz kirib bo‘lmaydi');
    ok((await post('/admin/login', { password: PW, otp: '000000' })).status === 401, 'admin 2FA: noto‘g‘ri kod');
    const wOtp = await post('/admin/login', { password: PW, otp: totp(f2.secret) });
    ok(wOtp.status === 200, 'admin 2FA: parol va kod bilan kirish');
    const sec = await (await get('/admin/api/security', { Cookie: cookie })).json();
    ok(sec.totp === true && sec.log.some((x) => x.result === 'bad_otp') && sec.verify.sms === true, 'admin: xavfsizlik jurnali');
  }
} catch (e) { console.error(e); fail++; } finally {
  try { sdb?.close(); } catch {}
  srv.kill(); mock.close(); fs.rmSync(DATA, { recursive: true, force: true });
}
console.log(fail ? `\n${fail} ta tekshiruv o‘tmadi` : '\nHammasi joyida');
process.exit(fail ? 1 : 0);
