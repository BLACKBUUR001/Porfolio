/* ═════════ Accueil · Projets : la caméra du plan de travail ═════════
   Données : assets/js/data.js (LISTED). Styles : assets/css/board.css. */
(() => {
  const root = document.getElementById('work');
  if (!root || typeof LISTED === 'undefined') return;
  const $ = (s, c = root) => c.querySelector(s), $$ = (s, c = root) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, out = k => 1 - Math.pow(1 - k, 4);

  const FEAT = ['muridpro', 'domtrust', 'sendon', 'the-booker-hotels'];
  // place de chaque projet sur la toile : les 4 projets phares forment un trajet en losange
  const WIDE = [
    ['sunu-events', 'muridpro', 'onn', 'smart-park'],
    ['the-booker-hotels', 'the-bookers-app', 'domtrust', 'batinov'],
    ['diass-industries', 'sendon', 'cpps', 'landing-page-nt']];
  const TALL = [
    ['muridpro', 'sunu-events', 'onn'],
    ['smart-park', 'domtrust', 'the-bookers-app'],
    ['sendon', 'batinov', 'cpps'],
    ['diass-industries', 'the-booker-hotels', 'landing-page-nt']];
  const panels = $$('.pj-panel'), tabs = $$('.pj-tabs button');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('flat');
    $('#pjEndSub').textContent = 'Mobiles et web, chacun avec son étude de cas.';
    FEAT.forEach((s, i) => {
      const p = LISTED.find(x => x.slug === s); if (!p) return;
      panels[i + 1].insertAdjacentHTML('afterbegin', `<a class="pj-shot" href="${projectUrl(p)}" tabindex="-1" aria-hidden="true"><img src="${p.shot}" alt="" loading="lazy"></a>`);
    });
    return;
  }

  const stick = $('.pj-stick'), view = $('.pj-view'), world = $('.pj-world'), strip = $('.pj-strip');
  world.innerHTML = LISTED.map(p => {
    const [w, h] = p.ar.split('/').map(Number);
    return `<a class="pj-frame${FEAT.includes(p.slug) ? ' feat' : ''}${w < h ? ' tall' : ''}" data-slug="${p.slug}" href="${projectUrl(p)}" tabindex="-1" aria-label="${p.name}, ${p.desc}"${w < h ? ' style="--fb:#0d2b1d"' : ''}><img src="${p.shot}" alt="" decoding="async" draggable="false"></a>`;
  }).join('');
  const frames = $$('.pj-frame').map((el, i) => ({ el, slug: el.dataset.slug, i, p: LISTED[i] }));
  const feat = FEAT.map(s => frames.find(f => f.slug === s));

  /* ───────── trajet : vue d'ensemble → 4 projets → vue d'ensemble ───────── */
  // durées en « unités de défilement » : pause, puis vol vers l'étape suivante
  const HOLD = [.3, .8, .8, .8, .8, .7], MOVE = [1.1, .9, .9, .9, 1.2];
  const START = []; let total = 0;
  HOLD.forEach((h, i) => { START.push(total); total += h + (MOVE[i] || 0); });
  const mid = i => START[i] + HOLD[i] + MOVE[i] / 2;          // instant où l'étape i laisse la place à la suivante
  let key = [], W = 0, H = 0, cx = 0, cy = 0;

  function layout() {
    W = stick.clientWidth; H = stick.clientHeight;
    const small = innerWidth <= 900, map = small ? TALL : WIDE, cols = map[0].length, rows = map.length;
    const gut = parseFloat(getComputedStyle(strip).paddingLeft), topBar = small ? 80 : 90;
    const winH = H - strip.offsetHeight - topBar - (small ? 14 : 34), winW = W - gut * 2;
    const ar = small ? 1.08 : 1.6;
    const h = Math.min(winH, (small ? winW : winW * .74) / ar), w = h * ar, gap = small ? 26 : 70;
    cx = W / 2; cy = topBar + winH / 2;
    map.forEach((r, y) => r.forEach((slug, x) => {
      const f = frames.find(q => q.slug === slug); if (!f) return;
      f.x = x * (w + gap); f.y = y * (h + gap); f.row = y;
      Object.assign(f.el.style, { left: f.x + 'px', top: f.y + 'px', width: w + 'px', height: h + 'px' });
    }));
    const bw = cols * w + (cols - 1) * gap, bh = rows * h + (rows - 1) * gap, mx = bw / 2, my = bh / 2;
    // les panneaux de début et de fin sont plus bas : la toile peut descendre un peu
    const endH = H - topBar - (strip.offsetHeight - panels[0].parentElement.offsetHeight) - panels[5].offsetHeight - (small ? 20 : 40);
    const fit = Math.min(winW / bw, endH / bh);
    const at = f => ({ x: f.x + w / 2, y: f.y + h / 2, cy, s: 1, rx: 0, rz: 0 });
    key = [
      { x: mx, y: my, cy: topBar + endH * (small ? .57 : .5), s: small ? Math.max(fit * 1.25, winW * 1.05 / bw) : fit * 1.55, rx: 50, rz: small ? -24 : -20 },
      ...feat.map(at),
      { x: mx, y: my, cy: topBar + endH / 2, s: fit, rx: 0, rz: 0 },
    ];
  }

  /* ───────── rendu ───────── */
  const seen = (f, st) => st === 0 || st === 5 ? 1 : f === feat[st - 1] ? 1 : f.row === feat[st - 1].row ? .3 : 0;
  let at = -1, tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  function setPanel(n) {
    if (n === at) return; at = n;
    root.dataset.at = n === 0 ? 'start' : n === 5 ? 'end' : n - 1;
    panels.forEach((p, i) => { p.classList.toggle('on', i === n); p.classList.toggle('past', i < n); });
    tabs.forEach((b, i) => { b.classList.toggle('on', i === n - 1); i === n - 1 ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    frames.forEach(f => {
      const on = n >= 1 && n <= 4 && f === feat[n - 1];
      f.el.classList.toggle('on', on); f.el.classList.toggle('off', n !== 5 && !on);
      f.el.tabIndex = n === 5 ? 0 : -1;
    });
    if (n !== 5) label(null);
  }
  function draw(t, enter) {
    let i = 0; while (i < 4 && t >= START[i + 1]) i++;
    if (t >= START[5]) i = 5;
    const raw = i < 5 ? clamp((t - START[i] - HOLD[i]) / MOVE[i]) : 0, k = ease(raw);
    const a = key[i], b = key[Math.min(5, i + 1)], arc = Math.sin(Math.PI * k), hop = i >= 1 && i <= 3;
    // entre deux projets, la caméra prend de la hauteur et s'incline dans le virage
    const s = Math.exp(lerp(Math.log(a.s), Math.log(b.s), k)) * (hop ? 1 - .46 * arc : 1);
    const dir = hop ? Math.sign(b.x - a.x) : 0;
    const flat = i === 0 ? k : 1;
    const rx = lerp(a.rx, b.rx, k) + (hop ? 14 * arc : 0) + tilt.y * flat, rz = lerp(a.rz, b.rz, k) + dir * 4 * arc, ry = dir * -12 * arc + tilt.x * flat;
    world.style.transform = `translate3d(${cx}px,${lerp(a.cy, b.cy, k).toFixed(2)}px,0) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) scale3d(${s.toFixed(5)},${s.toFixed(5)},${s.toFixed(5)}) translate3d(${(-lerp(a.x, b.x, k)).toFixed(2)}px,${(-lerp(a.y, b.y, k)).toFixed(2)}px,0)`;
    frames.forEach(f => {
      // arrivée : les écrans se posent un à un sur la toile
      const d = ((f.i * 5) % 12) / 12 * .45, e = out(clamp((enter - .06 - d * .9) / .5));
      const o = clamp(lerp(seen(f, i), seen(f, Math.min(5, i + 1)), k) + arc * (hop ? .75 : 0)) * clamp(e * 1.6);
      if (f.o !== o) { f.o = o; f.el.style.opacity = o.toFixed(3); f.el.style.visibility = o < .01 ? 'hidden' : ''; }
      if (f.e !== e) { f.e = e; f.el.style.transform = e < 1 ? `translate3d(0,0,${((1 - e) * 1300).toFixed(1)}px)` : ''; }
    });
    let n = 0; while (n < 5 && t >= mid(n)) n++;
    setPanel(n);
    tabs.forEach((b2, j) => b2.style.setProperty('--f', clamp((t - mid(j)) / (mid(j + 1) - mid(j))).toFixed(4)));
  }

  /* ───────── défilement lissé, actif seulement quand la section est proche ───────── */
  let cur = null, curE = 0, raf = 0, last = 0;
  const range = () => root.offsetHeight - H;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const r = root.getBoundingClientRect(), tt = clamp(-r.top / range()) * total, te = clamp(1 - r.top / H);
    const m = 1 - Math.exp(-Math.min(64, now - last) / 110); last = now;
    const first = cur === null; if (first) { cur = tt; curE = 0; }
    const pt = cur, pe = curE, px = tilt.x, py = tilt.y;
    cur = Math.abs(tt - cur) < .0004 ? tt : lerp(cur, tt, m); curE = Math.abs(te - curE) < .0004 ? te : lerp(curE, te, m);
    tilt.x = Math.abs(tilt.tx - tilt.x) < .003 ? tilt.tx : lerp(tilt.x, tilt.tx, m * .5); tilt.y = Math.abs(tilt.ty - tilt.y) < .003 ? tilt.ty : lerp(tilt.y, tilt.ty, m * .5);
    if (first || pt !== cur || pe !== curE || px !== tilt.x || py !== tilt.y || at < 0) draw(cur, curE);
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; cur = null; at = -1; }
  }, { rootMargin: '20% 0px' }).observe(root);
  const relayout = () => { layout(); draw(cur ?? 0, curE); };
  addEventListener('resize', relayout);

  // la toile suit légèrement la souris
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    stick.addEventListener('pointermove', e => { tilt.tx = (e.clientX / innerWidth - .5) * 5; tilt.ty = (e.clientY / innerHeight - .5) * -4; });
    stick.addEventListener('pointerleave', () => { tilt.tx = tilt.ty = 0; });
  }

  // accès direct à un projet
  tabs.forEach((b, i) => b.addEventListener('click', () => {
    scrollTo({ top: root.getBoundingClientRect().top + scrollY + (START[i + 1] + HOLD[i + 1] * .4) / total * range() });
  }));

  // vue d'ensemble : le nom du projet survolé remplace le titre
  const end = $('#pjEnd'), sub = $('#pjEndSub'), endTxt = end.textContent, subTxt = sub.textContent;
  let shown = null, swap;
  function label(p) {
    if (p === shown) return; shown = p; clearTimeout(swap);
    end.style.cssText = 'transform:translateY(-118%);transition:transform .2s ease-in';
    swap = setTimeout(() => {
      end.textContent = p ? p.name : endTxt; sub.textContent = p ? p.desc : subTxt;
      end.style.cssText = 'transform:translateY(118%);transition:none'; void end.offsetWidth; end.style.cssText = '';
      end.style.transitionDelay = '0s'; end.style.transitionDuration = '.5s';
    }, 200);
  }
  frames.forEach(f => {
    const show = () => { if (at === 5) label(f.p); }, hide = () => { if (at === 5) label(null); };
    f.el.addEventListener('pointerenter', e => e.pointerType === 'mouse' && show()); f.el.addEventListener('pointerleave', hide);
    f.el.addEventListener('focus', show); f.el.addEventListener('blur', hide);
  });

  layout(); draw(0, 0);
  document.fonts && document.fonts.ready.then(relayout);
})();
