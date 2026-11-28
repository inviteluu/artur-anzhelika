/* Заставка «Створки» (по образцу gatefold invitation): открытка из двух полосатых створок с наклейкой-сердечком.
   Касание → сердечко отклеивается, створки раскрываются к зрителю, камера подходит к детскому фото внутри.
   Проверка кадров: ?t=1.2 (кадр через 1,2 с после касания), ?skip=1, из консоли introAt(сек). */
(() => {
'use strict';
const D = window.WEDDING, FILM = window.FILM, KIDS = window.KIDS, DOODLES = window.DOODLES;
const $ = id => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const seg = (u, a, b) => clamp((u - a) / (b - a));
const eIn = t => t * t * t, eOut = t => 1 - (1 - t) ** 3;
const eIO = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const qs = new URLSearchParams(location.search);
const root = document.documentElement.style;

const gate = $('gate'), room = $('gRoom'), table = $('gTable'), seal = $('seal'), ui = $('gUi');
const panL = $('panL'), panR = $('panR');
const dims = [panL, panR].map(p => [...p.querySelectorAll('.dim')]);   // [перед, оборот]
// раскадровка, секунды после касания
const T = { seal1: .55, pan0: .3, pan1: 1.85, cam0: 1.15, cam1: 2.6, intro0: .45, intro1: 2.6, txt0: 2.0, txt1: 3.3, unlock: 2.4, end: 3.35 };
const ANGLE = 178;                   // створки ложатся почти плашмя по бокам
let W = 390, H = 844, cw = 312, ch = 433, cx = 39, cy = 205, sEnd = 3;

/* ---------- размеры открытки и стол вокруг неё ---------- */
function layout() {
  W = Math.min(innerWidth, 520); H = innerHeight;
  cw = Math.min(W * .8, H * .6 * .72); ch = cw / .72;
  cx = (W - cw) / 2; cy = (H - ch) / 2;
  root.setProperty('--cw', cw.toFixed(1) + 'px'); root.setProperty('--ch', ch.toFixed(1) + 'px');
  root.setProperty('--cx', cx.toFixed(1) + 'px'); root.setProperty('--cy', cy.toFixed(1) + 'px');
  root.setProperty('--sw', (cw / 2 / 12).toFixed(2) + 'px');            // 6 пар полос на створку — стык без разрыва
  if (gate.classList.contains('gone')) return;
  room.style.transformOrigin = `${(W / 2).toFixed(1)}px ${(cy + ch / 2).toFixed(1)}px`;
  sEnd = 1.04 * Math.max(W / cw, H / ch);
  table.setAttribute('viewBox', `0 0 ${W} ${H}`);
  table.innerHTML = drawTable();
}
function drawTable() {
  const r = v => v.toFixed(1);
  // стол с «окном» под открыткой: сквозь окно видно страницу (детское фото)
  const hole = `M0 0 H${r(W)} V${r(H)} H0 Z M${r(cx)} ${r(cy)} V${r(cy + ch)} H${r(cx + cw)} V${r(cy)} Z`;
  const pad = 8;
  const marks = DOODLES.sets.table.map(d => {
    const x = d.x / 100 * W, y = d.y / 100 * H, s = d.s * W;
    if (x + s / 2 > cx - pad && x - s / 2 < cx + cw + pad && y + s / 2 > cy - pad && y - s / 2 < cy + ch + pad) return '';
    return `<g transform="translate(${r(x - s / 2)} ${r(y - s / 2)}) rotate(${d.r || 0} ${r(s / 2)} ${r(s / 2)}) scale(${(s / 100).toFixed(4)})" fill="none" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">${DOODLES.svg(d.k, d.c, d.f)}</g>`;
  }).join('');
  return `<defs>
    <filter id="tg" x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse">
      <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 .2  0 0 0 0 .26  0 0 0 0 .36  0 0 0 .5 0"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>
    <radialGradient id="tv" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#2c4366" stop-opacity="0"/><stop offset="1" stop-color="#2c4366" stop-opacity=".16"/></radialGradient>
  </defs>
  <path d="${hole}" fill-rule="evenodd" fill="#d3e2ef"/>
  <path d="${hole}" fill-rule="evenodd" fill="#000" filter="url(#tg)" opacity=".3"/>
  <path d="${hole}" fill-rule="evenodd" fill="url(#tv)"/>
  ${marks}`;
}

/* ---------- раскадровка открытия ---------- */
function render(t) {
  // наклейка-сердечко отклеивается: подпрыгивает, поворачивается и улетает вверх
  const p = seg(t, 0, T.seal1);
  seal.style.transform = `translate(-50%,-50%) translate3d(${(eIn(p) * W * .1).toFixed(1)}px,${(-eOut(p) * ch * .08 - eIn(p) * ch * .34).toFixed(1)}px,0) ` +
    `rotate(${(-7 + 30 * eIO(p)).toFixed(2)}deg) scale(${(1 + .2 * Math.sin(p * Math.PI) + p * .12).toFixed(3)})`;
  seal.style.opacity = (1 - seg(t, .28, T.seal1)).toFixed(3);
  // створки раскрываются к зрителю
  const a = eIO(seg(t, T.pan0, T.pan1)) * ANGLE;
  panL.style.transform = `rotateY(${(-a).toFixed(2)}deg)`;
  panR.style.transform = `rotateY(${a.toFixed(2)}deg)`;
  const front = .3 * clamp(a / 90), back = .32 * (1 - clamp((a - 90) / (ANGLE - 90)));
  dims.forEach(([f, b]) => { f.style.opacity = front.toFixed(3); b.style.opacity = back.toFixed(3); });
  // камера подходит к открытке, пока окно не закроет экран
  const c = eIO(seg(t, T.cam0, T.cam1));
  room.style.transform = `scale(${(1 + (sEnd - 1) * c).toFixed(4)})`;
  ui.style.opacity = (1 - seg(t, 0, .3)).toFixed(3);
  KIDS.intro = seg(t, T.intro0, T.intro1);
  KIDS.text = seg(t, T.txt0, T.txt1);
  FILM.frame();
}
let running = false, done = false, unlocked = false, t0 = 0, frozen = false, ready = false, want = false;
function unlock() {
  if (unlocked) return;
  unlocked = true; FILM.open = true;
  document.body.classList.remove('locked'); document.body.classList.add('open');
}
function finish() {
  render(T.end); unlock(); done = true;
  gate.classList.add('gone');
  FILM.frame();
}
function loop(now) {
  if (frozen) return;
  const t = (now - t0) / 1000;
  render(t);
  if (t >= T.unlock) unlock();
  if (t < T.end) requestAnimationFrame(loop); else finish();
}
function start() {
  if (running || done) return;
  playMusic();                       // звук разрешён только в ответ на касание
  if (!ready) { want = true; return; }
  running = true;
  gate.classList.add('go');
  if (REDUCED) {
    gate.style.transition = 'opacity .7s'; gate.style.opacity = 0;
    KIDS.intro = 1; KIDS.text = 1;
    setTimeout(finish, 700);
    return;
  }
  t0 = performance.now(); requestAnimationFrame(loop);
}
// для проверки: introAt(1.2) — кадр через 1,2 с после касания
window.introAt = t => {
  frozen = true; running = true;
  if (t >= T.end) { finish(); return; }
  gate.classList.remove('gone'); gate.classList.add('go');
  render(t);
  if (t >= T.unlock) unlock();
};

gate.addEventListener('click', start);
gate.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start(); } });
gate.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
addEventListener('resize', () => { layout(); if (!done && running) FILM.frame(); });

/* ---------- музыка: файл уже обрезан с нужного места, играет по кругу ---------- */
const musicBtn = $('music');
let audio = null, userPaused = false;
function playMusic() {
  if (!audio || !audio.paused) return;
  audio.play().then(() => musicBtn.classList.remove('off')).catch(() => musicBtn.classList.add('off'));
}
if (D.music) {
  audio = new Audio((window.ASSET_BASE || '') + D.music); audio.loop = true; audio.preload = 'auto';
  musicBtn.hidden = false; musicBtn.classList.add('off');
  document.body.classList.add('has-music');
  musicBtn.addEventListener('click', () => {
    if (audio.paused) { userPaused = false; playMusic(); } else { userPaused = true; audio.pause(); musicBtn.classList.add('off'); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!audio.paused) audio.pause(); } else if (running && !userPaused) playMusic();
  });
}

/* ---------- запуск ---------- */
scrollTo(0, 0);
KIDS.intro = 0; KIDS.text = 0; FILM.open = false;
layout();
FILM.frame();
const kidsImg = document.querySelector('#pMain img');
const onReady = () => { if (ready) return; ready = true; if (want) start(); };
if (kidsImg.complete && kidsImg.naturalWidth) onReady(); else { kidsImg.addEventListener('load', onReady); kidsImg.addEventListener('error', onReady); }
setTimeout(onReady, 2500);          // фото грузится долго или не пришло — створки всё равно открываются
if (qs.has('skip')) window.introAt(99);
else if (qs.has('t')) window.introAt(parseFloat(qs.get('t')) || 0);
})();
