/* ═════════ Accueil · Projets : la caméra du plan de travail ═════════
   Le défilement ne sert qu'à l'arrivée : la toile en 3D, puis la plongée sur un projet.
   Ensuite on change de projet au clic (projet voisin, flèches, points) ou en glissant du doigt.
   Données : assets/js/data.js (LISTED). Styles : assets/css/board.css. */
(() => {
  const root = document.getElementById('work');
  if (!root || typeof LISTED === 'undefined') return;
  const $ = (s, c = root) => c.querySelector(s), $$ = (s, c = root) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, out = k => 1 - Math.pow(1 - k, 4);

  // projets mis en avant : leur panneau est écrit dans index.html, dans cet ordre
  const FEAT = ['muridpro', 'domtrust', 'sendon', 'the-booker-hotels'];
  // ordre de navigation, en boucle : après le dernier, on revient au premier
  const ORDER = ['muridpro', 'onn', 'smart-park', 'domtrust', 'batinov', 'sendon', 'the-booker-hotels', 'the-bookers-app', 'cpps', 'diass-industries', 'landing-page-nt', 'sunu-events'];
  // place de chaque projet sur la toile de départ
  const WIDE = [
    ['sunu-events', 'muridpro', 'onn', 'smart-park'],
    ['the-booker-hotels', 'the-bookers-app', 'domtrust', 'batinov'],
    ['diass-industries', 'sendon', 'cpps', 'landing-page-nt']];
  const TALL = [
    ['sunu-events', 'muridpro', 'onn'],
    ['smart-park', 'domtrust', 'the-bookers-app'],
    ['batinov', 'sendon', 'cpps'],
    ['diass-industries', 'the-booker-hotels', 'landing-page-nt']];
  // ambiance de chaque projet : [fond, texte]
  const MOOD = {
    muridpro: ['#0d2b1d', '#fff'], domtrust: ['#1b3d74', '#fff'], sendon: ['#a81f30', '#fff'], 'the-booker-hotels': ['#f58220', '#0b0b0c'],
    'sunu-events': ['#ffc61a', '#0b0b0c'], onn: ['#2f3fa8', '#fff'], 'smart-park': ['#54c47f', '#0b0b0c'], 'the-bookers-app': ['#24573f', '#fff'],
    batinov: ['#2f6a9f', '#fff'], 'diass-industries': ['#e8703f', '#0b0b0c'], cpps: ['#0f5a3c', '#fff'], 'landing-page-nt': ['#4a3fb0', '#fff'] };
  const panels = $$('.pj-panel');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('flat');
    FEAT.forEach((s, i) => {
      const p = LISTED.find(x => x.slug === s); if (!p) return;
      panels[i + 1].insertAdjacentHTML('afterbegin', `<a class="pj-shot" href="${projectUrl(p)}" tabindex="-1" aria-hidden="true"><img src="${p.shot}" alt="" loading="lazy"></a>`);
    });
    return;
  }

  const stick = $('.pj-stick'), world = $('.pj-world'), strip = $('.pj-strip'), dots = $('.pj-dots');
  const list = ORDER.map(s => LISTED.find(p => p.slug === s)).filter(Boolean), N = list.length;
  world.innerHTML = list.map(p => {
    return `<a class="pj-frame" href="${projectUrl(p)}" tabindex="-1" aria-label="${p.name}, ${p.desc}"><picture><source media="(max-width:900px)" srcset="${p.sq}"><img src="${p.shot}" alt="" decoding="async" draggable="false"></picture><span class="pj-tag" aria-hidden="true">${p.name}</span></a>`;
  }).join('');
  const frames = $$('.pj-frame').map((el, i) => ({ el, i, p: list[i] }));
  dots.innerHTML = list.map(p => `<button type="button" aria-label="${p.name}" title="${p.name}"><i></i></button>`).join('');
  const pts = [...dots.children];

  /* ───────── textes ───────── */
  // les projets sans panneau écrit partagent deux panneaux qui se relaient
  const spare = [0, 1].map(() => {
    const el = document.createElement('article'); el.className = 'pj-panel';
    el.innerHTML = `<div><h3 class="pj-ttl"><span></span></h3><dl class="pj-facts pj-fade"><div><dt>Plateforme</dt><dd></dd></div><div><dt>Domaine</dt><dd></dd></div></dl></div>
      <div class="pj-side pj-fade"><p></p><a class="btn btn-stage">Voir l'étude de cas <span class="arr"><svg><use href="#arrow-ur"/></svg></span></a></div>`;
    panels[0].parentElement.append(el); return el;
  });
  let turn = 0;
  function panelOf(p) {
    const i = FEAT.indexOf(p.slug); if (i >= 0) return panels[i + 1];
    const el = spare[turn ^= 1], dd = $$('dd', el);
    $('.pj-ttl', el).classList.toggle('long', p.name.length > 12); $('.pj-ttl span', el).textContent = p.name;
    dd[0].textContent = p.type === 'Mobile' ? 'Application mobile' : 'Site web'; dd[1].textContent = p.desc.replace(' · ', ', ');
    $('.pj-side p', el).textContent = p.case ? p.case.tagline : p.desc; $('.btn', el).href = projectUrl(p);
    return el;
  }
  let at = null, shown = panels[0];
  // i : projet au centre, ou -1 sur la toile de départ
  function show(i) {
    if (i === at) return; at = i;
    const f = frames[i], panel = f ? panelOf(f.p) : panels[0];
    root.dataset.at = f ? f.p.slug : 'start';
    ['--stage', '--fg'].forEach((v, k) => f ? root.style.setProperty(v, MOOD[f.p.slug]?.[k] ?? ['#0b0b0c', '#fff'][k]) : root.style.removeProperty(v));
    if (panel !== shown) {
      shown.classList.replace('on', 'past');
      panel.classList.remove('past'); void panel.offsetWidth; panel.classList.add('on'); shown = panel;
    }
    pts.forEach((b, j) => { b.classList.toggle('on', j === i); j === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    frames.forEach(q => {
      const d = f ? wrap(q.i - i) : 0, near = Math.abs(d) === 1;
      q.el.classList.toggle('on', q === f); q.el.classList.toggle('near', near); q.el.classList.toggle('left', d === -1);
      q.el.classList.toggle('off', !!f && q !== f && !near); q.el.tabIndex = near ? 0 : -1;
    });
  }

  /* ───────── mise en place ───────── */
  const HOLD = .25, MOVE = 1.1, REST = .35, TOTAL = HOLD + MOVE + REST;   // unités de défilement
  const wrap = d => ((d + N / 2) % N + N) % N - N / 2;                    // plus court chemin sur la boucle
  let W = 0, H = 0, cx = 0, cy = 0, step = 0, far = null, home = null;
  function layout() {
    W = stick.clientWidth; H = stick.clientHeight;
    const small = innerWidth <= 900, map = small ? TALL : WIDE, cols = map[0].length, rows = map.length;
    const gut = parseFloat(getComputedStyle(strip).paddingLeft), topBar = small ? 80 : 90;
    const winH = H - strip.offsetHeight - topBar - (small ? 14 : 34), winW = W - gut * 2, ar = small ? .96 : 1.6;
    const h = Math.min(winH, (small ? winW * .85 : winW * .74) / ar), w = h * ar, gap = small ? 14 : 70;
    cx = W / 2; cy = topBar + winH / 2; step = w + gap;
    map.forEach((r, y) => r.forEach((slug, x) => {
      const f = frames.find(q => q.p.slug === slug); if (!f) return;
      f.x = x * step; f.y = y * (h + gap);
      Object.assign(f.el.style, { left: f.x + 'px', top: f.y + 'px', width: w + 'px', height: h + 'px' });
    }));
    const bw = cols * step - gap, bh = rows * (h + gap) - gap, fit = Math.min(winW / bw, winH / bh);
    far = { x: bw / 2, y: bh / 2, cy: topBar + winH * (small ? .57 : .5), s: small ? Math.max(fit * 1.25, winW * 1.05 / bw) : fit * 1.55, rx: 50, rz: small ? -24 : -20 };
    home = { x: frames[0].x + w / 2, y: frames[0].y + h / 2 };
  }

  /* ───────── rendu ───────── */
  const NEAR = .42, tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  let c = 0, goal = 0, fly = null;   // position sur la boucle des projets, destination, vol en cours
  function draw(t, enter, now) {
    let arc = 0, dir = 0;
    if (fly) {
      const k = clamp((now - fly.t0) / fly.d); c = lerp(fly.from, goal, 1 - Math.pow(1 - k, 3.2));
      arc = Math.sin(Math.PI * (1 - Math.pow(1 - k, 2))) * fly.a; dir = Math.sign(goal - fly.from);
      if (k === 1) { fly = null; c = goal = ((goal % N) + N) % N; arc = 0; }
    }
    // plongée : la caméra descend de la toile inclinée, les projets se rangent côte à côte
    const k = ease(clamp((t - HOLD) / MOVE)), s = Math.exp(lerp(Math.log(far.s), 0, k)) * (1 - .2 * arc * k);
    world.style.transform = `translate3d(${cx}px,${lerp(far.cy, cy, k).toFixed(2)}px,0) rotateX(${(lerp(far.rx, tilt.y, k) + 5 * arc * k).toFixed(3)}deg) rotateY(${((tilt.x - dir * 8 * arc) * k).toFixed(3)}deg) rotateZ(${lerp(far.rz, 0, k).toFixed(3)}deg) scale3d(${s.toFixed(5)},${s.toFixed(5)},${s.toFixed(5)}) translate3d(${(-lerp(far.x, home.x, k)).toFixed(2)}px,${(-lerp(far.y, home.y, k)).toFixed(2)}px,0)`;
    frames.forEach(f => {
      const d = wrap(f.i - c), a = Math.abs(d), side = a <= 1 ? lerp(1, NEAR, a) : NEAR * clamp(2 - a + arc);
      // arrivée : les écrans se posent un à un sur la toile
      const e = out(clamp((enter - .06 - ((f.i * 5) % 12) / 12 * .4) / .5)), o = lerp(1, side, k) * clamp(e * 1.6);
      if (f.o !== o) { f.o = o; f.el.style.opacity = o.toFixed(3); f.el.style.visibility = o < .01 ? 'hidden' : ''; }
      const tr = `translate3d(${((frames[0].x + d * step - f.x) * k).toFixed(2)}px,${((frames[0].y - f.y) * k).toFixed(2)}px,${((1 - e) * 1300).toFixed(1)}px)`;
      if (f.tr !== tr) f.el.style.transform = f.tr = tr;
    });
    show(k < .5 ? -1 : ((Math.round(fly ? goal : c) % N) + N) % N);
  }

  /* ───────── défilement lissé, actif seulement quand la section est proche ───────── */
  let cur = null, curE = 0, raf = 0, last = 0;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const r = root.getBoundingClientRect(), tt = clamp(-r.top / (root.offsetHeight - H)) * TOTAL, te = clamp(1 - r.top / H);
    const m = 1 - Math.exp(-Math.min(64, now - last) / 110); last = now;
    const first = cur === null; if (first) { cur = tt; curE = r.top > 0 ? 0 : 1; }
    const pt = cur, pe = curE, px = tilt.x, py = tilt.y;
    cur = Math.abs(tt - cur) < .0004 ? tt : lerp(cur, tt, m); curE = Math.abs(te - curE) < .0004 ? te : lerp(curE, te, m);
    tilt.x = Math.abs(tilt.tx - tilt.x) < .003 ? tilt.tx : lerp(tilt.x, tilt.tx, m * .5); tilt.y = Math.abs(tilt.ty - tilt.y) < .003 ? tilt.ty : lerp(tilt.y, tilt.ty, m * .5);
    if (first || fly || pt !== cur || pe !== curE || px !== tilt.x || py !== tilt.y) draw(cur, curE, now);
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; cur = null; }
  }, { rootMargin: '20% 0px' }).observe(root);
  const relayout = () => { layout(); draw(cur ?? 0, curE, performance.now()); };
  addEventListener('resize', relayout);

  /* ───────── changer de projet ───────── */
  function go(to) {
    if (at < 0) {   // depuis la toile : on choisit le projet, puis la caméra plonge dessus
      fly = null; c = goal = ((to % N) + N) % N;
      scrollTo({ top: root.getBoundingClientRect().top + scrollY + (HOLD + MOVE + REST * .3) / TOTAL * (root.offsetHeight - H), behavior: 'smooth' });
      return;
    }
    const n = Math.abs(to - c); if (n < .01) return;
    goal = to; fly = { from: c, t0: performance.now(), d: Math.min(1500, 950 + 110 * (n - 1)), a: Math.min(1, .7 + n * .1) };
  }
  const near = i => goal + wrap(i - goal), by = d => go(at < 0 ? 0 : goal + d);
  pts.forEach((b, i) => b.addEventListener('click', () => go(near(i))));
  $$('.pj-go').forEach(b => b.addEventListener('click', () => by(+b.dataset.d)));
  // un projet à côté prend la place ; le projet au centre ouvre son étude de cas
  frames.forEach(f => f.el.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || f.i === at) return;
    e.preventDefault(); go(near(f.i));
  }));
  addEventListener('keydown', e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key], r = root.getBoundingClientRect();
    if (d && at >= 0 && r.top <= 1 && r.bottom > H * .6 && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) by(d);
  });
  let sx = 0, sy = 0;
  stick.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  stick.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (at >= 0 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) by(dx < 0 ? 1 : -1);
  }, { passive: true });
  // la toile suit légèrement la souris
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    stick.addEventListener('pointermove', e => { tilt.tx = (e.clientX / innerWidth - .5) * 5; tilt.ty = (e.clientY / innerHeight - .5) * -4; });
    stick.addEventListener('pointerleave', () => { tilt.tx = tilt.ty = 0; });
  }

  layout(); draw(0, 0, 0);
  document.fonts && document.fonts.ready.then(relayout);
})();
