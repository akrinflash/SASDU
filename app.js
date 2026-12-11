(function () {
'use strict';

// под этим именем всё лежит в памяти браузера
var KEY = 'sasdu_v2';
// старый ключ, нужен чтобы перенести данные из первой версии
var OLDKEY = 'student_assistant_v1';

// расписание: 0 это пн, 1 вт и так далее. пара = [начало, конец, предмет, группа, ауд.]
var SCH = {
0: [['08:30','10:20','MAT 156','14-P','F304'],['13:30','14:20','MDE 153','19-N','VR 2'],['14:30','16:20','MDE 003','52-P','I 103']],
1: [['08:30','10:20','MAT 137','06-L','I 303'],['10:30','12:20','CSS 105','09-N','G304'],['17:30','18:20','MDE 291','04-P','SH 1']],
2: [['15:30','17:20','MAT 137','01-N','D116']],
3: [['08:30','10:20','MDE 003','52-P','I 101'],['12:30','13:20','INF 106','09-N','G304'],['17:30','18:20','MDE 160','70-P','E302']],
4: [['08:30','10:20','MAT 156','09-N','D218'],['10:30','12:20','INF 106','15-P','F303'],['12:30','13:20','MDE 003','52-P','H 203'],['13:30','15:20','CSS 105','15-P','F302']]
};
// все надписи на двух языках. хочешь поменять текст — меняй тут
var L = {
ru: { today:'Сегодня', calendar:'Календарь', money:'Деньги', more:'Ещё', add:'Добавить', event:'Событие', plan:'План', expense:'Расход', hi:'Привет!', hello:'Привет', loginTitle:'Вход', loginSub:'Войдите, чтобы увидеть своё расписание и планы', regTitle:'Создать аккаунт', regSub:'Данные хранятся отдельно для каждого аккаунта', name:'Имя', email:'Почта', pass:'Пароль', passHint:'Минимум 8 символов', loginBtn:'Войти', regBtn:'Создать аккаунт', haveAcc:'Уже есть аккаунт?', noAcc:'Нет аккаунта?', logout:'Выйти', delacc:'Удалить аккаунт', delaccq:'Удалить аккаунт и все его данные? Это нельзя отменить.', localNote:'Аккаунт хранится только в этом браузере. На другом устройстве нужно создать новый.', errEmail:'Проверьте адрес почты', errName:'Введите имя', errPass:'Пароль должен быть не короче 8 символов', errExists:'Аккаунт с такой почтой уже есть. Войдите', errBad:'Неверная почта или пароль', errCrypto:'Браузер не поддерживает безопасный вход. Откройте сайт по https', storeWarn:'Браузер не даёт сохранять данные (приватный режим или запрет хранилища). После закрытия вкладки всё пропадёт.', next:'Следующая пара через', min:'мин', nonext:'Пар больше нет', room:'ауд.', deadlines:'Дедлайны', nodl:'Дедлайнов нет', magic:'Скоро: пришли сообщение из чата, фото или голос — агент сам создаст событие', soon:'Скоро', noclass:'Ничего нет', title:'Название', date:'Дата', time:'Время', amount:'Сумма, ₸', cat:'Категория', note:'Заметка', save:'Сохранить', close:'Закрыть', del:'Удалить', settings:'Настройки', lang:'Язык · Language', balance:'Остаток денег, ₸', payday:'Следующая стипендия', termEnd:'Последний день занятий', exp:'Экспорт данных', wipe:'Удалить все данные', wipeq:'Удалить все планы и расходы?', priv:'Данные хранятся только в вашем браузере и никуда не отправляются.', perDay:'Можно тратить в день', left:'Остаток', until:'до', spent:'Сегодня потрачено', of:'из', where:'Куда уходят деньги', last:'Последние траты', noexp:'Трат пока нет', hint:'Укажите остаток и дату стипендии в настройках', food:'Еда', transport:'Транспорт', fun:'Развлечения', other:'Другое', lClass:'Пары', lOwn:'Личное', lPlan:'Дедлайн' },
en: { today:'Today', calendar:'Calendar', money:'Money', more:'More', add:'Add', event:'Event', plan:'Plan', expense:'Expense', hi:'Hi there!', hello:'Hi', loginTitle:'Log in', loginSub:'Log in to see your schedule and plans', regTitle:'Create account', regSub:'Data is stored separately for each account', name:'Name', email:'Email', pass:'Password', passHint:'At least 8 characters', loginBtn:'Log in', regBtn:'Create account', haveAcc:'Already have an account?', noAcc:'No account yet?', logout:'Log out', delacc:'Delete account', delaccq:'Delete the account and all its data? This cannot be undone.', localNote:'The account lives only in this browser. On another device you need to create a new one.', errEmail:'Check the email address', errName:'Enter your name', errPass:'Password must be at least 8 characters', errExists:'An account with this email already exists. Log in', errBad:'Wrong email or password', errCrypto:'Your browser does not support secure login. Open the site over https', storeWarn:'Your browser blocks saving data (private mode or storage disabled). Everything will be lost when you close the tab.', next:'Next class in', min:'min', nonext:'No more classes today', room:'room', deadlines:'Deadlines', nodl:'No deadlines', magic:'Coming soon: send a chat message, photo or voice note and the agent creates the event', soon:'Soon', noclass:'Nothing planned', title:'Title', date:'Date', time:'Time', amount:'Amount, ₸', cat:'Category', note:'Note', save:'Save', close:'Close', del:'Delete', settings:'Settings', lang:'Язык · Language', balance:'Money left, ₸', payday:'Next stipend date', termEnd:'Last day of classes', exp:'Export data', wipe:'Delete all data', wipeq:'Delete all plans and expenses?', priv:'Your data stays in your browser and is never sent anywhere.', perDay:'You can spend per day', left:'Balance', until:'until', spent:'Spent today', of:'of', where:'Where the money goes', last:'Recent expenses', noexp:'No expenses yet', hint:'Set your balance and stipend date in Settings', food:'Food', transport:'Transport', fun:'Fun', other:'Other', lClass:'Classes', lOwn:'Personal', lPlan:'Deadline' }
};
// категории расходов
var CATS = ['food', 'transport', 'fun', 'other'];

// мелкие помощники: даты, id и безопасный текст
var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
var ymd = function (d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); };
var pd = function (s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); };
var uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };
var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
// R: всё хранилище (аккаунты, язык). S: данные того, кто вошёл. ui: что открыто сейчас (не сохраняется)
var R = loadRoot();
var S = null;
var storageOk = true;
try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); } catch (e) { storageOk = false; }
openSession();
var now0 = new Date();
var ui = { scr: 'home', y: now0.getFullYear(), m: now0.getMonth(), sel: ymd(now0), sheet: false, mode: 'event', sdate: ymd(now0), auth: Object.keys(R.users).length ? 'login' : 'register', err: '', form: null, busy: false };
var T = function (k) { return L[R.lang][k]; };
var loc = function () { return R.lang === 'ru' ? 'ru-RU' : 'en-US'; };
var money = function (n) { return Math.round(n).toLocaleString(loc()) + ' ₸'; };
var $ = function (id) { return document.getElementById(id); };

// достаём хранилище из браузера, если пусто — берём стандартное
function loadRoot() {
var d = { lang: 'ru', users: {}, data: {}, session: null };
try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) Object.assign(d, s); } catch (e) {}
return d;
}
// стандартные данные нового аккаунта
function defaults() {
return { termEnd: '2026-12-18', balance: 0, payday: ymd(new Date(Date.now() + 14 * 864e5)), items: [], exp: [] };
}
// если кто-то уже входил раньше, поднимаем его данные
function openSession() {
if (!(R.session && R.users[R.session])) { R.session = null; S = null; return; }
S = Object.assign(defaults(), R.data[R.session]);
}
// сохраняем после любого изменения
function save() {
if (S && R.session) R.data[R.session] = S;
try { localStorage.setItem(KEY, JSON.stringify(R)); storageOk = true; } catch (e) { storageOk = false; }
}

// аккаунты: пароль нигде не хранится, только его хэш (PBKDF2 + случайная соль)
function toHex(buf) { var a = new Uint8Array(buf), s = ''; for (var i = 0; i < a.length; i++) s += (a[i] < 16 ? '0' : '') + a[i].toString(16); return s; }
function fromHex(h) { var a = new Uint8Array(h.length / 2); for (var i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16); return a; }
function same(a, b) { if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
function hashPass(pass, saltHex) {
return crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']).then(function (k) {
return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: fromHex(saltHex), iterations: 150000, hash: 'SHA-256' }, k, 256);
}).then(toHex);
}
function authFail(k) { ui.err = k; ui.busy = false; render(); }
// вход и регистрация: читаем поля, проверяем, сверяем хэш
function doAuth(mode) {
if (ui.busy) return;
var g = function (id) { var el = $(id); return el ? el.value : ''; };
var email = g('a-email').trim().toLowerCase(), pass = g('a-pass'), name = g('a-name').trim();
ui.form = { name: name, email: email };
ui.err = '';
if (typeof crypto === 'undefined' || !crypto.subtle) return authFail('errCrypto');
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return authFail('errEmail');
ui.busy = true;
if (mode === 'register') {
if (!name) return authFail('errName');
if (pass.length < 8) return authFail('errPass');
if (R.users[email]) return authFail('errExists');
var salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
return hashPass(pass, salt).then(function (h) {
var first = !Object.keys(R.users).length, d = defaults();
if (first) { try { var old = JSON.parse(localStorage.getItem(OLDKEY)); if (old) { delete old.lang; d = Object.assign(d, old); } } catch (e) {} }
R.users[email] = { name: name, salt: salt, hash: h, created: Date.now() };
R.data[email] = d; R.session = email;
ui.scr = 'home'; ui.form = null; ui.busy = false;
openSession(); save(); render();
}).catch(function () { authFail('errCrypto'); });
}
var u = R.users[email];
return hashPass(pass, u ? u.salt : '00000000000000000000000000000000').then(function (h) {
if (!u || !same(h, u.hash)) return authFail('errBad');
R.session = email; ui.scr = 'home'; ui.form = null; ui.busy = false;
openSession(); save(); render();
}).catch(function () { authFail('errCrypto'); });
}

// собираем всё за день: пары + свои события и планы
function rows(d) {
var k = ymd(d), w = (d.getDay() + 6) % 7, r = [];
if (k <= S.termEnd) (SCH[w] || []).forEach(function (c) { r.push({ s: c[0], e: c[1], t: c[2], sub: T('room') + ' ' + c[4] + ' · ' + c[3], c: '#2F5BFF', cls: 1 }); });
S.items.forEach(function (i) { if (i.date === k) r.push({ s: i.time || '', e: '', t: i.title, sub: T(i.type), c: i.type === 'plan' ? '#D9480F' : '#E39A1B', id: i.id }); });
return r.sort(function (a, b) { return a.s.localeCompare(b.s); });
}
// одна строка в списке: время, полоска, название
function rowHtml(r) {
return '<div class="cls"><div class="t">' + (r.s || '—') + '<small>' + r.e + '</small></div><i class="b" style="background:' + r.c + '"></i><div class="x"><b>' + esc(r.t) + '</b><span class="mut">' + esc(r.sub) + '</span></div>' +
(r.id ? '<button class="ib" data-a="del" data-v="' + r.id + '" aria-label="' + T('del') + '">✕</button>' : '') + '</div>';
}
// карточка со списком за день
function list(d) {
var r = rows(d);
return '<div class="card">' + (r.length ? r.map(rowHtml).join('') : '<p class="mut" style="padding:14px 0;margin:0">' + T('noclass') + '</p>') + '</div>';
}
// иконки (svg)
function ic(p) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
var ICON = {
home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
money: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
plus: '<path d="M12 5v14M5 12h14"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
prev: '<path d="M15 6l-6 6 6 6"/>', next: '<path d="M9 6l6 6-6 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>'
};

// главная: ближайшая пара, пары на сегодня, дедлайны
function home() {
var n = new Date(), hm = p2(n.getHours()) + ':' + p2(n.getMinutes()), r = rows(n);
var nx = r.filter(function (x) { return x.cls && x.s > hm; })[0], head;
if (nx) {
var df = (+nx.s.slice(0, 2) * 60 + +nx.s.slice(3)) - (n.getHours() * 60 + n.getMinutes());
head = '<div class="mut">' + T('next') + ' ' + (df < 60 ? df + ' ' + T('min') : nx.s) + '</div><div style="font-size:22px;font-weight:600;margin-top:4px">' + esc(nx.t) + '</div><div class="mut" style="font-size:13px">' + nx.s + ' · ' + esc(nx.sub) + '</div>';
} else head = '<div style="font-size:18px;font-weight:600">' + T('nonext') + '</div>';
var dl = S.items.filter(function (i) { return i.type === 'plan' && i.date >= ymd(n); }).sort(function (a, b) { return a.date.localeCompare(b.date); }).slice(0, 4);
return '<div class="row"><div><div class="brand">SASDU</div><div class="mut" style="font-size:13px">' + n.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }) + '</div><h1>' + hello() + '</h1></div>' +
'<button class="ib" data-a="go" data-v="set" aria-label="' + T('settings') + '">' + ic(ICON.gear) + '</button></div>' +
'<div class="dark">' + head + '</div>' +
'<div class="blue"><div style="line-height:1.3">' + T('magic') + '</div></div>' +
'<div><h2 style="margin-bottom:8px">' + T('today') + '</h2>' + list(n) + '</div>' +
'<div><h2 style="margin-bottom:8px">' + T('deadlines') + '</h2>' + (dl.length ? '<div class="chips">' + dl.map(function (i) { return '<div class="chip">' + esc(i.title) + ' · ' + pd(i.date).toLocaleDateString(loc(), { day: 'numeric', month: 'short' }) + '</div>'; }).join('') + '</div>' : '<span class="mut">' + T('nodl') + '</span>') + '</div>';
}

// календарь: сетка месяца и точки под датами
function cal() {
var first = new Date(ui.y, ui.m, 1), off = (first.getDay() + 6) % 7, dim = new Date(ui.y, ui.m + 1, 0).getDate(), cells = Math.ceil((off + dim) / 7) * 7, tk = ymd(new Date()), h = '';
for (var i = 0; i < cells; i++) {
var d = new Date(ui.y, ui.m, 1 - off + i), k = ymd(d), inM = d.getMonth() === ui.m, dots = '';
if (inM) {
if (k <= S.termEnd && SCH[(d.getDay() + 6) % 7]) dots += '<i style="background:#2F5BFF"></i>';
if (S.items.some(function (x) { return x.date === k && x.type === 'event'; })) dots += '<i style="background:#E39A1B"></i>';
if (S.items.some(function (x) { return x.date === k && x.type === 'plan'; })) dots += '<i style="background:#D9480F"></i>';
}
h += '<button class="day' + (inM ? '' : ' o') + (k === tk ? ' t' : k === ui.sel ? ' s' : '') + '" data-a="day" data-v="' + k + '"><span>' + d.getDate() + '</span><div class="dots">' + dots + '</div></button>';
}
var wd = '';
for (var j = 0; j < 7; j++) wd += '<div>' + new Date(2024, 0, 1 + j).toLocaleDateString(loc(), { weekday: 'short' }) + '</div>';
return '<div class="row"><h1 style="text-transform:capitalize">' + first.toLocaleDateString(loc(), { month: 'long', year: 'numeric' }) + '</h1><div class="row"><button class="ib" data-a="mon" data-v="-1" aria-label="‹">' + ic(ICON.prev) + '</button><button class="ib" data-a="mon" data-v="1" aria-label="›">' + ic(ICON.next) + '</button></div></div>' +
'<div class="grid wd">' + wd + '</div><div class="grid" style="row-gap:2px;margin-top:-8px">' + h + '</div>' +
'<div class="row mut" style="justify-content:flex-start;gap:14px"><span><b style="color:#2F5BFF">●</b> ' + T('lClass') + '</span><span><b style="color:#E39A1B">●</b> ' + T('lOwn') + '</span><span><b style="color:#D9480F">●</b> ' + T('lPlan') + '</span></div>' +
'<div><div class="row" style="margin-bottom:8px"><h2>' + pd(ui.sel).toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }) + '</h2></div>' + list(pd(ui.sel)) + '</div>';
}

// деньги: лимит в день = (остаток + потрачено сегодня) / дней до стипендии
function moneyScr() {
var n = new Date(), tk = ymd(n), days = Math.max(1, Math.ceil((pd(S.payday) - pd(tk)) / 864e5));
var spent = S.exp.filter(function (e) { return e.date === tk; }).reduce(function (a, e) { return a + e.amt; }, 0);
var lim = Math.max(0, S.balance + spent) / days, pct = lim ? Math.min(100, spent / lim * 100) : 0;
var mk = tk.slice(0, 7), by = {}, max = 1;
S.exp.forEach(function (e) { if (e.date.slice(0, 7) === mk) { by[e.cat] = (by[e.cat] || 0) + e.amt; max = Math.max(max, by[e.cat]); } });
var bars = CATS.filter(function (c) { return by[c]; }).map(function (c) { return '<div><div class="row"><span>' + T(c) + '</span><b>' + money(by[c]) + '</b></div><div class="tr"><i style="width:' + by[c] / max * 100 + '%"></i></div></div>'; }).join('');
var last = S.exp.slice(-5).reverse().map(function (e) { return '<div class="cls"><div class="x"><b>' + esc(e.note || T(e.cat)) + '</b><span class="mut">' + T(e.cat) + ' · ' + e.date + '</span></div><b>' + money(e.amt) + '</b></div>'; }).join('');
return '<h1 style="min-height:44px;display:flex;align-items:center">' + T('money') + '</h1>' +
'<div class="dark"><div class="mut">' + T('perDay') + '</div><div style="font-size:36px;font-weight:700">' + money(lim) + '</div><div class="mut" style="font-size:13px">' + T('left') + ' ' + money(S.balance) + ' · ' + T('until') + ' ' + pd(S.payday).toLocaleDateString(loc(), { day: 'numeric', month: 'long' }) + '</div><div class="bar"><i style="width:' + pct + '%"></i></div><div class="mut" style="margin-top:8px">' + T('spent') + ' ' + money(spent) + ' ' + T('of') + ' ' + money(lim) + '</div></div>' +
(S.balance <= 0 && !S.exp.length ? '<p class="mut" style="margin:0">' + T('hint') + '</p>' : '') +
'<div class="card pad"><h2 style="margin-bottom:14px">' + T('where') + '</h2><div class="bars">' + (bars || '<span class="mut">' + T('noexp') + '</span>') + '</div></div>' +
(last ? '<div><h2 style="margin-bottom:8px">' + T('last') + '</h2><div class="card">' + last + '</div></div>' : '');
}

// вход и регистрация (то, что видно, пока не вошёл)
function authScr() {
var reg = ui.auth === 'register', f = ui.form || {};
var field = function (id, label, type, val, ac, extra) { return '<label>' + label + '<input id="' + id + '" type="' + type + '" value="' + esc(val || '') + '" autocomplete="' + ac + '"' + (extra || '') + '></label>'; };
return '<div class="row"><div class="brand">SASDU</div><div class="lg">' + ['ru', 'en'].map(function (l) { return '<button data-a="lang" data-v="' + l + '"' + (R.lang === l ? ' class="on"' : '') + '>' + l.toUpperCase() + '</button>'; }).join('') + '</div></div>' +
'<div><h1>' + T(reg ? 'regTitle' : 'loginTitle') + '</h1><p class="mut" style="margin:6px 0 0;font-size:14px">' + T(reg ? 'regSub' : 'loginSub') + '</p></div>' +
'<form class="card pad" data-f="' + (reg ? 'register' : 'login') + '" style="display:flex;flex-direction:column;gap:14px" novalidate>' +
(reg ? field('a-name', T('name'), 'text', f.name, 'name', ' maxlength="40"') : '') +
field('a-email', T('email'), 'email', f.email, 'email', ' inputmode="email" autocapitalize="off"') +
field('a-pass', T('pass'), 'password', '', reg ? 'new-password' : 'current-password') +
(reg ? '<span class="mut">' + T('passHint') + '</span>' : '') +
(ui.err ? '<div class="err" role="alert">' + T(ui.err) + '</div>' : '') +
'<button class="btn" type="submit">' + T(reg ? 'regBtn' : 'loginBtn') + '</button></form>' +
'<div class="row" style="justify-content:center;gap:4px"><span class="mut" style="font-size:14px">' + T(reg ? 'haveAcc' : 'noAcc') + '</span><button class="link" data-a="authmode" data-v="' + (reg ? 'login' : 'register') + '">' + T(reg ? 'loginBtn' : 'regBtn') + '</button></div>' +
'<p class="mut" style="margin:0;text-align:center">' + T('localNote') + '</p>';
}
// карточка аккаунта в настройках
function accountCard() {
var u = R.users[R.session];
return '<div class="card pad row"><div style="min-width:0"><b>' + esc(u.name) + '</b><div class="mut" style="overflow-wrap:anywhere">' + esc(R.session) + '</div></div><button class="sm" data-a="logout">' + T('logout') + '</button></div>';
}
// привет с именем
function hello() { var u = R.users[R.session]; return T('hello') + (u ? ', ' + esc(u.name) : '') + '!'; }

// настройки: аккаунт, язык, остаток, даты, экспорт и удаление
function settings() {
return '<h1 style="min-height:44px;display:flex;align-items:center">' + T('settings') + '</h1>' +
accountCard() +
'<div><div class="mut" style="margin-bottom:8px">' + T('lang') + '</div><div style="display:flex;flex-direction:column;gap:2px">' +
['ru', 'en'].map(function (l) { return '<button class="opt' + (R.lang === l ? ' on' : '') + '" data-a="lang" data-v="' + l + '">' + (l === 'ru' ? 'Русский' : 'English') + (R.lang === l ? '<span style="color:#2F5BFF">✓</span>' : '') + '</button>'; }).join('') + '</div></div>' +
'<label>' + T('balance') + '<input type="number" inputmode="decimal" data-k="balance" value="' + S.balance + '"></label>' +
'<label>' + T('payday') + '<input type="date" data-k="payday" value="' + S.payday + '"></label>' +
'<label>' + T('termEnd') + '<input type="date" data-k="termEnd" value="' + S.termEnd + '"></label>' +
'<button class="btn g" data-a="export">' + T('exp') + '</button><button class="btn g" style="color:#B3350A" data-a="wipe">' + T('wipe') + '</button><button class="btn g" style="color:#B3350A" data-a="delacc">' + T('delacc') + '</button>' +
'<p class="mut" style="margin:0">' + T('priv') + '</p>';
}

// окно «добавить» по кнопке +
function sheetHtml() {
var m = ui.mode, f;
if (m === 'expense') f = '<label>' + T('amount') + '<input id="f-amt" type="number" inputmode="decimal" min="0"></label><label>' + T('cat') + '<select id="f-cat">' + CATS.map(function (c) { return '<option value="' + c + '">' + T(c) + '</option>'; }).join('') + '</select></label><label>' + T('note') + '<input id="f-note" maxlength="60"></label>';
else f = '<label>' + T('title') + '<input id="f-title" maxlength="80"></label><label>' + T('date') + '<input id="f-date" type="date" value="' + ui.sdate + '"></label>' + (m === 'event' ? '<label>' + T('time') + '<input id="f-time" type="time"></label>' : '');
return '<div class="sh" role="dialog" aria-modal="true"><div class="row"><h2 style="font-size:20px">' + T('add') + '</h2><button class="ib" style="background:var(--bg)" data-a="close" aria-label="' + T('close') + '">' + ic(ICON.x) + '</button></div>' +
'<div style="display:flex;gap:8px">' + ['event', 'plan', 'expense'].map(function (k) { return '<button class="opt' + (m === k ? ' on' : '') + '" style="justify-content:center;padding:0 6px;background:var(--bg)" data-a="mode" data-v="' + k + '">' + T(k) + '</button>'; }).join('') + '</div>' + f +
'<button class="btn" data-a="save">' + T('save') + '</button></div>';
}

// перерисовываем страницу, зовём после любого действия
function render() {
document.documentElement.lang = R.lang;
var warn = storageOk ? '' : '<div class="warn" role="alert">' + T('storeWarn') + '</div>';
if (!S) {
$('app').innerHTML = warn + authScr();
$('nav').hidden = true; $('nav').innerHTML = '';
ui.sheet = false; $('sheet').hidden = true; $('sheet').innerHTML = '';
return;
}
$('nav').hidden = false;
var map = { home: home, cal: cal, money: moneyScr, set: settings };
$('app').innerHTML = warn + map[ui.scr]();
var tabs = [['home', 'today'], ['cal', 'calendar'], null, ['money', 'money'], ['set', 'more']];
$('nav').innerHTML = tabs.map(function (t) {
if (!t) return '<button class="plus" data-a="sheet" aria-label="' + T('add') + '">' + ic(ICON.plus) + '</button>';
return '<button class="tab' + (ui.scr === t[0] ? ' on' : '') + '" data-a="go" data-v="' + t[0] + '">' + ic(ICON[t[0] === 'set' ? 'more' : t[0]]) + T(t[1]) + '</button>';
}).join('');
$('sheet').hidden = !ui.sheet;
$('sheet').innerHTML = ui.sheet ? sheetHtml() : '';
}

// проверяем форму и записываем событие, план или расход
function saveForm() {
var g = function (id) { return $(id); };
if (ui.mode === 'expense') {
var amt = Number(g('f-amt').value);
if (!(amt > 0)) return false;
S.exp.push({ id: uid(), amt: amt, cat: g('f-cat').value, note: g('f-note').value.trim(), date: ymd(new Date()) });
S.balance -= amt;
} else {
var t = g('f-title').value.trim(), d = g('f-date').value;
if (!t || !d) return false;
S.items.push({ id: uid(), type: ui.mode, title: t, date: d, time: ui.mode === 'event' ? g('f-time').value : '' });
}
save(); ui.sheet = false;
return true;
}

// все нажатия тут. у кнопок есть data-a, по нему понимаем что делать
document.addEventListener('click', function (e) {
if (e.target.id === 'sheet') { ui.sheet = false; render(); return; }
var b = e.target.closest('[data-a]');
if (!b) return;
var a = b.dataset.a, v = b.dataset.v;
if (a === 'go') { ui.scr = v; ui.sheet = false; window.scrollTo(0, 0); }
else if (a === 'sheet') { ui.sheet = true; ui.mode = 'event'; ui.sdate = ui.scr === 'cal' ? ui.sel : ymd(new Date()); }
else if (a === 'close') ui.sheet = false;
else if (a === 'mode') ui.mode = v;
else if (a === 'save') { if (!saveForm()) return; }
else if (a === 'day') { ui.sel = v; var d = pd(v); ui.y = d.getFullYear(); ui.m = d.getMonth(); }
else if (a === 'mon') { var nd = new Date(ui.y, ui.m + Number(v), 1); ui.y = nd.getFullYear(); ui.m = nd.getMonth(); }
else if (a === 'lang') { R.lang = v; save(); }
else if (a === 'authmode') { ui.auth = v; ui.err = ''; }
else if (a === 'logout') { R.session = null; S = null; ui.scr = 'home'; ui.auth = 'login'; ui.err = ''; ui.form = null; ui.sheet = false; save(); }
else if (a === 'delacc') { if (!confirm(T('delaccq'))) return; var em = R.session; delete R.users[em]; delete R.data[em]; R.session = null; S = null; ui.scr = 'home'; ui.auth = 'register'; ui.err = ''; ui.form = null; save(); }
else if (a === 'del') { S.items = S.items.filter(function (i) { return i.id !== v; }); save(); }
else if (a === 'wipe') { if (!confirm(T('wipeq'))) return; S.items = []; S.exp = []; S.balance = 0; save(); }
else if (a === 'export') {
var l = document.createElement('a');
l.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
l.download = 'student-assistant-data.json'; l.click();
return;
}
render();
});
// отправка формы входа или регистрации (в том числе по enter)
document.addEventListener('submit', function (e) {
e.preventDefault();
var m = e.target.dataset && e.target.dataset.f;
if (m) doAuth(m);
});
// поля настроек сохраняются сразу, как только поменял
document.addEventListener('change', function (e) {
var k = e.target.dataset && e.target.dataset.k;
if (!k) return;
S[k] = k === 'balance' ? Number(e.target.value) || 0 : e.target.value || S[k];
save(); render();
});
// первый запуск
render();
})();
