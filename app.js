/* Содержимое и анимации от прокрутки: всё из data.js. Без IntersectionObserver и без CSS-переходов на «тяжёлых»
   свойствах, поэтому одинаково идёт на телефоне и в Edge без окна.
   Сцена (sticky): детский листок «Узнаёте?» с фото → листок уезжает вверх → на столе конверт:
   клапан открывается, приглашение выезжает и ложится по центру. Дальше обычной прокруткой: фото-карточки и письмо,
   отрывной календарь (sticky), программа-гармошка, карточка ответа, подвал. */
(() => {
'use strict';
const D = window.WEDDING, UI = D.ui;
const $ = id => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (u, a, b) => clamp((u - a) / (b - a));
const eIn = t => t * t * t, eOut = t => 1 - (1 - t) ** 3;
const eIO = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const p2 = n => String(n).padStart(2, '0');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- даты и имена ---------- */
const dt = new Date(D.date);
const prev = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() - 1);   // листок накануне — его отрывают
D._ = {
  first: D.groom, second: D.bride,
  dateDots: `${p2(dt.getDate())} · ${p2(dt.getMonth() + 1)} · ${dt.getFullYear()}`,
  dateCity: `${p2(dt.getDate())} · ${p2(dt.getMonth() + 1)} · ${dt.getFullYear()}${D.city ? ' · ' + D.city : ''}`,
  dateLong: D.dateLong,
  day: String(dt.getDate()), month: UI.months[dt.getMonth()], year: String(dt.getFullYear()),
  prevDay: String(prev.getDate()), prevMonth: UI.months[prev.getMonth()], prevYear: String(prev.getFullYear())
};

/* ---------- тексты, фото, рисунки ---------- */
const get = path => path.split('.').reduce((o, k) => o == null ? o : o[k], D);
const words = v => String(v).split(/\s+/).filter(Boolean).map(w => `<span class="w">${esc(w)}</span>`).join(' ');
document.querySelectorAll('[data-t]').forEach(el => {
  const v = get(el.dataset.t);
  if (v == null) return;
  if (el.hasAttribute('data-words')) el.innerHTML = words(v);
  else if (el.hasAttribute('data-br')) el.innerHTML = String(v).split('\n').map(esc).join('<br>');
  else el.textContent = v;
});
document.querySelectorAll('[data-ph]').forEach(el => { const v = get(el.dataset.ph); if (v != null) el.placeholder = v; });
document.querySelectorAll('[data-val]').forEach(el => { const v = get(el.dataset.val); if (v != null) el.value = v; });
const BASE = window.ASSET_BASE || '';   // hy/index.html лежит в подпапке, фото берёт из ../img
document.querySelectorAll('img[data-photo]').forEach(img => { const s = D.photos[img.dataset.photo]; if (s) img.src = BASE + s; });
document.querySelectorAll('.doodles').forEach(box => window.DOODLES.fill(box));
document.title = `${D._.first} & ${D._.second} — ${UI.docTitle}`;

// случайные числа с постоянным зерном: края бумаги одинаковые при каждом открытии
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// рваный край детского листка
(function tearEdge() {
  let d = 'M0 0 L0 12', x = 0;
  while (x < 400) { x = Math.min(400, x + 5 + rnd() * 9); d += ` L${x.toFixed(1)} ${(6 + rnd() * 14).toFixed(1)}`; }
  d += ' L400 0 Z';
  $('tearPath').setAttribute('d', d);
  $('tearSh').setAttribute('d', d);
  $('tearSh').setAttribute('transform', 'translate(0 5)');
})();
// неровный «хлопковый» край карточек
document.querySelectorAll('[data-deckle]').forEach(el => {
  const a = parseFloat(el.dataset.deckle) || 1.2, pts = [], j = () => (rnd() * a).toFixed(2);
  const side = (n, f) => { for (let i = 0; i <= n; i++) pts.push(f(i / n)); };
  side(40, t => `${(t * 100).toFixed(2)}% ${j()}px`);
  side(70, t => `calc(100% - ${j()}px) ${(t * 100).toFixed(2)}%`);
  side(40, t => `${(100 - t * 100).toFixed(2)}% calc(100% - ${j()}px)`);
  side(70, t => `${j()}px ${(100 - t * 100).toFixed(2)}%`);
  el.style.clipPath = `polygon(${pts.join(',')})`;
});

/* ---------- программа-гармошка ---------- */
const SK = window.SKETCHES;
const ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 L9 3 M4.5 3 H9 V7.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
const mapUrl = ev => ev.map || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([ev.place, ev.city].filter(Boolean).join(', '));
$('acc').innerHTML = D.program.map(ev => {
  const k = SK[ev.icon] || SK.hall;
  return `<article class="fold paper"><i class="crease"></i>
    <div>
      <p class="time">${esc(ev.time)}</p>
      <p class="ev caps">${esc(ev.title)}</p>
      <p class="pl">${esc(ev.place)}${ev.city ? '<br>' + esc(ev.city) : ''}</p>
      ${ev.map || ev.place ? `<a class="map" href="${esc(mapUrl(ev))}" target="_blank" rel="noopener">${esc(UI.mapButton)}${ARROW}</a>` : ''}
    </div>
    <div class="sk"><svg class="sketch" viewBox="${k.vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${k.svg}</svg></div>
    <i class="shade"></i>
  </article>`;
}).join('');
document.querySelectorAll('.sketch path, .sketch circle').forEach(el => el.setAttribute('pathLength', '1'));

/* ---------- таймер ---------- */
const cEls = {};
document.querySelectorAll('[data-c]').forEach(b => cEls[b.dataset.c] = b);
function countdown() {
  const s = Math.max(0, Math.floor((dt - Date.now()) / 1000));
  const v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  for (const k in v) cEls[k].textContent = k === 'd' ? v[k] : p2(v[k]);
}
countdown(); setInterval(countdown, 1000);

// имена на приглашении подгоняются под ширину карточки
function fitLines(lines, width, cap) {
  lines.forEach(l => { l.style.fontSize = '100px'; });
  const w = Math.max(...lines.map(l => l.offsetWidth));
  const fs = Math.min(cap, 100 * width / w).toFixed(1) + 'px';
  lines.forEach(l => { l.style.fontSize = fs; });
}

/* ---------- сцена ---------- */
const root = document.documentElement.style;
const film = $('film'), stage = $('stage');
const sheet = $('sheet'), pMain = $('pMain'), kAsk = $('kAsk'), kTell = $('kTell'), kCue = $('kCue'), ddA = $('ddA');
const tellW = [...kTell.querySelectorAll('.w')];
const envFront = $('envFront'), flap = $('flap'), cardMove = $('cardMove'), holdCue = $('holdCue');
const L = 3.7;                       // длина сцены в экранах (высота .film = (L + 1) экрана)
let SW = 390, SH = 844, filmTop = 0, filmLen = 1;
let EW = 340, EH = 226, IW = 284, IH = 460, envX = 25, envY0 = 340, cardX = 53;
const FILM = window.FILM = { open: true };
const KIDS = window.KIDS = { intro: 1, text: 1 };   // gate.js ставит 0 и ведёт до 1 при раскрытии створок

function show(el, o) { el.style.opacity = o.toFixed(3); el.style.visibility = o <= 0.001 ? 'hidden' : ''; }
// надпись «пишется» слева направо
function write(el, q) { el.style.clipPath = q >= 1 ? '' : `inset(-30% ${((1 - q) * 100).toFixed(1)}% -30% -2%)`; }
// слова «выпрыгивают» по одному, с лёгким наклоном, как наклейки
function popWords(list, p) {
  const k = p * list.length;
  list.forEach((w, i) => {
    const q = clamp(k - i);
    w.style.opacity = q.toFixed(3);
    w.style.transform = q >= 1 ? '' : `translate3d(0,${((1 - eOut(q)) * 14).toFixed(1)}px,0) rotate(${((1 - q) * -4).toFixed(1)}deg)`;
  });
}

function sheetFrame(u) {
  // детское фото и надписи появляются при раскрытии створок
  const s = lerp(1.1, 1, eOut(KIDS.intro));
  pMain.style.transform = `translate(-50%,-50%) rotate(-3deg) scale(${s.toFixed(4)})`;
  write(kAsk, seg(KIDS.text, 0, .45));
  popWords(tellW, seg(KIDS.text, .3, 1));
  show(ddA, KIDS.intro);
  show(kCue, FILM.open ? KIDS.text * (1 - seg(u, 0, .12)) : 0);
  // при прокрутке детский листок целиком уезжает вверх рваным краем, под ним — конверт на столе
  const lift = eIn(seg(u, .3, 1.15));
  sheet.style.transform = lift > 0 ? `translate3d(0,${(-lift * (SH + 44)).toFixed(1)}px,0)` : '';
  sheet.style.visibility = lift >= 1 ? 'hidden' : '';
}

function envelopeFrame(u) {
  // клапан открывается к зрителю; после 90° он уходит за приглашение
  const a = eIO(seg(u, 1.2, 1.75)) * 180;
  // приглашение выезжает из конверта, затем конверт уходит вниз, а приглашение ложится по центру
  const rise = eIO(seg(u, 1.65, 2.6)), settle = eIO(seg(u, 2.45, 3.2));
  const envY = envY0 + settle * (SH - envY0 + EH * .7 + 40);   // уходит целиком, вместе с открытым клапаном
  const riseY = envY0 + lerp(EH * .08, EH * .34 - IH, rise);
  const cardY = lerp(riseY, (SH - IH) / 2 - SH * .01, settle);
  envFront.style.transform = `translate3d(${envX.toFixed(1)}px,${envY.toFixed(1)}px,0)`;
  flap.style.transform = `translate3d(${envX.toFixed(1)}px,${envY.toFixed(1)}px,0) perspective(${(EW * 2.6).toFixed(0)}px) rotateX(${a.toFixed(2)}deg)`;
  flap.style.zIndex = a < 90 ? 5 : 2;
  cardMove.style.transform = `translate3d(${cardX.toFixed(1)}px,${cardY.toFixed(1)}px,0)`;
  // часть приглашения ниже конверта не видна (она ещё внутри)
  const hidden = cardY + IH - (envY + EH);
  cardMove.style.clipPath = hidden > .5 ? `inset(-80px -80px ${hidden.toFixed(1)}px -80px)` : '';
  show(holdCue, Math.max(seg(u, 1.02, 1.2) * (1 - seg(u, 1.25, 1.45)), seg(u, 3.2, 3.5)));
}

function filmFrame(u) {
  sheetFrame(u);
  envelopeFrame(u);
}

/* ---------- блоки ниже: появление, календарь, гармошка ---------- */
const slides = [...document.querySelectorAll('.slide')], rv = [...document.querySelectorAll('.rv')];
const folds = [...$('acc').children], dateSec = $('datesec'), calTop = $('calTop'), count = $('count');
let slideTop = [], rvTop = [], foldTop = [], dateTop = 0, dateLen = 1, progTop = 0, progH = 0, maxY = 1e9;
const absTop = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };

function measure() {
  SW = stage.clientWidth; SH = stage.clientHeight;
  EW = Math.min(SW * .88, 380); EH = EW * .665;
  IW = Math.min(EW * .84, 312); IH = Math.min(IW * 1.6, SH * .8);
  envX = (SW - EW) / 2; envY0 = SH * .53 - EH / 2; cardX = (SW - IW) / 2;
  root.setProperty('--ew', EW.toFixed(1) + 'px'); root.setProperty('--eh', EH.toFixed(1) + 'px');
  root.setProperty('--iw', IW.toFixed(1) + 'px'); root.setProperty('--ih', IH.toFixed(1) + 'px');
  fitLines([...document.querySelectorAll('.inv-names .nm')], IW * .84, 38);
  filmTop = absTop(film); filmLen = Math.max(1, film.offsetHeight - stage.offsetHeight);
  dateTop = absTop(dateSec); dateLen = Math.max(1, dateSec.offsetHeight - SH);
  progTop = absTop($('prog')); progH = $('prog').offsetHeight;
  slideTop = slides.map(absTop); rvTop = rv.map(absTop); foldTop = folds.map(absTop);   // в кадре только читаем кэш
  maxY = document.documentElement.scrollHeight - innerHeight;
}

// у блоков на последнем экране прокрутки не хватает: дотягиваем появление к концу страницы
const endBoost = (q, top, y) => top > maxY ? Math.max(q, clamp(1 - (maxY - y) / (SH * .35))) : q;
function belowFrame(y) {
  // карточки въезжают сбоку или снизу, с поворотом, и ложатся на стол под своим углом
  slides.forEach((el, i) => {
    const q = REDUCED ? 1 : endBoost(clamp((y + SH * .95 - slideTop[i]) / (SH * .38)), slideTop[i], y), e = eOut(q);
    const from = parseFloat(el.dataset.from) || 0, r = parseFloat(el.dataset.r) || 0;
    el.style.opacity = clamp(q * 1.6).toFixed(3);
    el.style.transform = `translate3d(${(from * (1 - e) * SW * .55).toFixed(1)}px,${((1 - e) * (from ? 20 : 60)).toFixed(1)}px,0) rotate(${(r + from * (1 - e) * 10).toFixed(2)}deg)`;
  });
  rv.forEach((el, i) => {
    const q = REDUCED ? 1 : endBoost(clamp((y + SH * .92 - rvTop[i]) / (SH * .24)), rvTop[i], y);
    el.style.opacity = q.toFixed(3);
    el.style.transform = q >= 1 ? '' : `translate3d(0,${((1 - eOut(q)) * 30).toFixed(1)}px,0)`;
  });
  // отрывной календарь: листок накануне повисает на углу и падает, под ним — наш день
  const p = clamp((y - dateTop) / dateLen), pt = REDUCED ? 1 : seg(p, .1, .55);
  const rot = 24 * eOut(seg(pt, 0, .45)) + 30 * eIn(seg(pt, .4, 1));
  calTop.style.transform = `translate3d(${(eIn(seg(pt, .4, 1)) * SW * .18).toFixed(1)}px,${(eIn(seg(pt, .35, 1)) * SH * .95).toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg)`;
  show(calTop, 1 - seg(pt, .8, 1));
  const qc = REDUCED ? 1 : seg(p, .45, .7);
  count.style.opacity = qc.toFixed(3);
  count.style.transform = qc >= 1 ? '' : `translate3d(0,${((1 - eOut(qc)) * 24).toFixed(1)}px,0)`;
  // гармошка: каждая створка раскрывается вниз от предыдущей; рисунок дорисовывается
  folds.forEach((f, i) => {
    const q = REDUCED ? 1 : clamp((y + SH * .82 - foldTop[i]) / (SH * .34)), e = eOut(q);
    const end = i % 2 ? -7 : 7, start = i === 0 ? -50 : -90;
    f.style.transform = `rotateX(${lerp(start, end, e).toFixed(2)}deg)`;
    f.style.opacity = (i === 0 ? q : q > 0 ? 1 : 0).toFixed(3);
    f.querySelector('.shade').style.opacity = (1 - e * .7).toFixed(3);
    f.style.setProperty('--d', (1 - e).toFixed(3));
  });
}

function frame() {
  const y = scrollY, u = clamp((y - filmTop) / filmLen) * L;
  if (y < filmTop + filmLen + SH) filmFrame(u);
  belowFrame(y);
}
FILM.frame = frame;
FILM.filmAt = u => { scrollTo(0, Math.round(filmTop + u / L * filmLen)); frame(); };
window.storyFrame = frame;          // phone-shots.ps1 вызывает его после каждой прокрутки
window.filmAt = FILM.filmAt;
window.dateAt = p => { scrollTo(0, Math.round(dateTop + p * dateLen)); frame(); };
window.progAt = p => { scrollTo(0, Math.round(progTop + p * Math.max(0, progH - SH))); frame(); };

let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { ticking = false; frame(); });
}, { passive: true });
addEventListener('resize', () => { measure(); frame(); });
document.querySelectorAll('img').forEach(img => img.addEventListener('load', () => { measure(); frame(); }));
if (document.fonts) document.fonts.ready.then(() => { measure(); frame(); });
measure(); frame();

/* ---------- анкета: ответы приходят письмом на D.rsvp.email через formsubmit.co ---------- */
const form = $('rsvpForm'), errEl = $('formErr');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const fd = new FormData(form);
  const name = String(fd.get('name') || '').trim(), attend = fd.get('attend');
  if (!name || !attend) { errEl.textContent = UI.errFill; errEl.hidden = false; return; }
  if (fd.get('_honey')) return;                       // скрытое поле заполняют только спам-боты
  errEl.hidden = true;
  const btn = form.querySelector('button'), label = btn.textContent;
  btn.disabled = true; btn.textContent = UI.sending;
  const cnt = String(fd.get('count') || '').trim();
  const body = {
    [UI.mail.name]: name, [UI.mail.attend]: attend, [UI.mail.side]: fd.get('side') || '—',
    [UI.mail.count]: cnt || (attend === UI.attendYes ? '1' : '—'),
    _subject: D.rsvp.subject, _template: 'table', _captcha: 'false'
  };
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(D.rsvp.email), {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body)
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || (String(j.success) === 'false' && !/activat/i.test(j.message || ''))) throw new Error(j.message || r.status);
    form.hidden = true; $('rsvpDone').hidden = false;
    measure(); frame();
  } catch (err) {
    errEl.textContent = UI.errSend; errEl.hidden = false;
    btn.disabled = false; btn.textContent = label;
  }
});
})();
