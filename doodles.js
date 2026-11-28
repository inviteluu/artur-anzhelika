/* Детские рисунки «мелком» для первой части: сердечки, звёзды, облака, цветы.
   Каждый рисунок — в квадрате 100×100, линия дрожит и крошится фильтром #crayon из index.html.
   DOODLES.svg(вид, цвет, заливка) — разметка внутри <svg viewBox="0 0 100 100">;
   DOODLES.sets — где какие рисунки стоят (x, y — центр в % экрана, s — размер в долях ширины, r — поворот). */
window.DOODLES = (() => {
  const C = {
    coral: '#e5566d', pink: '#f09aac', sky: '#6fa5d6', butter: '#e8bf45',
    mint: '#76b886', lilac: '#a98fdc', white: '#ffffff', ink: '#3b4661'
  };
  const P = {
    heart: 'M50 86 C30 70 10 56 12 34 C14 18 32 12 44 24 C47 27 49 30 50 33 C52 28 56 22 62 19 C76 13 90 22 88 38 C86 58 66 72 50 86 Z',
    star: 'M50 8 L61 38 L93 39 L67 58 L77 90 L50 71 L23 90 L33 58 L7 39 L39 38 Z',
    sparkle: 'M50 6 C53 36 64 47 94 50 C64 53 53 64 50 94 C47 64 36 53 6 50 C36 47 47 36 50 6 Z',
    swirl: 'M50 50 C50 44 58 44 58 50 C58 60 42 60 42 50 C42 36 66 36 66 50 C66 68 34 68 34 50 C34 28 76 28 76 50',
    cloud: 'M24 68 C10 68 9 48 24 47 C23 30 46 25 53 40 C59 28 81 32 78 49 C93 49 93 68 78 68 Z',
    squiggle: 'M6 50 C16 30 26 70 36 50 S56 30 66 50 S86 70 96 50',
    qmark: 'M34 30 C34 12 66 10 67 30 C68 45 50 47 50 62 M50 80 L50 82',
    arrow: 'M12 82 C28 38 56 22 86 30 M72 17 L87 30 L74 44'
  };
  function flower(c) {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const a = (i * 72 - 90) * Math.PI / 180, x = 50 + Math.cos(a) * 21, y = 46 + Math.sin(a) * 21;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" stroke="${c}"/>`;
    }
    return s + `<circle cx="50" cy="46" r="8" fill="${C.butter}" stroke="${C.butter}"/><path d="M50 72 C48 82 52 90 50 98" stroke="${C.mint}"/>`;
  }
  function sun(c) {
    let s = `<circle cx="50" cy="50" r="17" stroke="${c}" fill="${c}" fill-opacity=".35"/>`;
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, x1 = 50 + Math.cos(a) * 27, y1 = 50 + Math.sin(a) * 27;
      s += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${(50 + Math.cos(a) * 40).toFixed(1)} ${(50 + Math.sin(a) * 40).toFixed(1)}" stroke="${c}"/>`;
    }
    return s;
  }
  function rainbow() {
    return [[C.coral, 40], [C.butter, 31], [C.sky, 22]].map(([c, r]) =>
      `<path d="M${50 - r} 78 A${r} ${r} 0 0 1 ${50 + r} 78" stroke="${c}"/>`).join('') +
      `<path d="M4 80 C10 70 22 72 22 80 Z" stroke="${C.sky}" fill="#fff"/><path d="M78 80 C78 72 90 70 96 80 Z" stroke="${C.sky}" fill="#fff"/>`;
  }
  function balloon(c) {
    return `<path d="M50 12 C30 12 22 30 26 46 C30 60 42 68 50 70 C58 68 70 60 74 46 C78 30 70 12 50 12 Z" stroke="${c}" fill="${c}" fill-opacity=".3"/>
      <path d="M46 75 L50 70 L54 75 Z" stroke="${c}"/><path d="M50 75 C44 84 56 88 48 98" stroke="${C.ink}" stroke-width="2.4"/>
      <path d="M38 28 C41 23 45 21 49 21" stroke="#fff"/>`;
  }
  const dots = c => `<circle cx="22" cy="60" r="5" fill="${c}" stroke="${c}"/><circle cx="50" cy="38" r="5" fill="${c}" stroke="${c}"/><circle cx="78" cy="62" r="5" fill="${c}" stroke="${c}"/>`;

  function svg(kind, color, fill) {
    const c = C[color] || color || C.coral;
    let inner;
    if (kind === 'flower') inner = flower(c);
    else if (kind === 'sun') inner = sun(c);
    else if (kind === 'rainbow') inner = rainbow();
    else if (kind === 'balloon') inner = balloon(c);
    else if (kind === 'dots') inner = dots(c);
    else inner = `<path d="${P[kind] || P.heart}" stroke="${c}"${fill ? ` fill="${c}" fill-opacity="${fill}"` : ''}/>`;
    return `<g filter="url(#crayon)">${inner}</g>`;
  }

  // x, y — центр рисунка в % экрана; s — размер в долях ширины колонки; r — поворот; f — заливка (прозрачность)
  const sets = {
    // экран с детским фото (вокруг полароида, мимо надписей)
    a: [
      { k: 'star', c: 'butter', x: 9, y: 5.5, s: .09, r: -12, f: .35 },
      { k: 'cloud', c: 'sky', x: 80, y: 5, s: .14 },
      { k: 'heart', c: 'coral', x: 88, y: 19, s: .07, r: 14, f: .25 },
      { k: 'sparkle', c: 'sky', x: 9, y: 20, s: .06 },
      { k: 'heart', c: 'pink', x: 7, y: 44, s: .06, r: -16, f: .5 },
      { k: 'swirl', c: 'lilac', x: 92, y: 42, s: .075 },
      { k: 'flower', c: 'pink', x: 7, y: 63, s: .085 },
      { k: 'sparkle', c: 'butter', x: 92, y: 62, s: .055 },
      { k: 'sun', c: 'butter', x: 86, y: 92, s: .12 },
      { k: 'squiggle', c: 'mint', x: 12, y: 93, s: .15 },
      { k: 'dots', c: 'sky', x: 30, y: 95.5, s: .06 }
    ],
    // листок с вопросом «кем мы станем»
    q: [
      { k: 'qmark', c: 'coral', x: 15, y: 24, s: .11, r: -12 },
      { k: 'star', c: 'butter', x: 84, y: 21, s: .085, r: 10, f: .35 },
      { k: 'dots', c: 'pink', x: 44, y: 16, s: .07 },
      { k: 'sparkle', c: 'sky', x: 66, y: 29, s: .05 },
      { k: 'rainbow', x: 22, y: 79, s: .2 },
      { k: 'heart', c: 'coral', x: 55, y: 74, s: .06, r: 8, f: .5 },
      { k: 'qmark', c: 'sky', x: 85, y: 70, s: .09, r: 14 },
      { k: 'balloon', c: 'lilac', x: 76, y: 87, s: .11, r: 6 }
    ],
    // стол под створками (голубой): белые и пастельные значки по краям
    table: [
      { k: 'star', c: 'white', x: 9, y: 6, s: .07, r: -10, f: .6 },
      { k: 'heart', c: 'coral', x: 88, y: 7, s: .06, r: 12, f: .3 },
      { k: 'sparkle', c: 'white', x: 72, y: 3.5, s: .045 },
      { k: 'dots', c: 'white', x: 25, y: 3.5, s: .06 },
      { k: 'sparkle', c: 'butter', x: 5, y: 33, s: .05 },
      { k: 'heart', c: 'pink', x: 95, y: 40, s: .05, r: 10, f: .6 },
      { k: 'star', c: 'butter', x: 5, y: 62, s: .05, r: 8, f: .5 },
      { k: 'sparkle', c: 'white', x: 95, y: 70, s: .045 },
      { k: 'cloud', c: 'white', x: 12, y: 93, s: .14, f: .5 },
      { k: 'heart', c: 'coral', x: 84, y: 95, s: .06, r: -8, f: .3 },
      { k: 'star', c: 'white', x: 62, y: 96.5, s: .05, r: 14, f: .6 }
    ]
  };

  // HTML-вариант: значки в контейнере .doodles[data-set]
  function fill(box) {
    const list = sets[box.dataset.set] || [];
    box.innerHTML = list.map(d =>
      `<i class="dd" style="left:${d.x}%;top:${d.y}%;--s:calc(var(--colw) * ${d.s});transform:translate(-50%,-50%) rotate(${d.r || 0}deg)">` +
      `<svg viewBox="0 0 100 100" aria-hidden="true">${svg(d.k, d.c, d.f)}</svg></i>`).join('');
  }
  return { colors: C, svg, sets, fill };
})();
