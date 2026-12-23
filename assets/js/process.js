/* ═════════ Process : une section par étape ═════════
   Chaque section a sa scène 2D (canvas) : les formes entrent quand la section monte à l'écran,
   puis le défilement joue l'animation de l'étape, de la pose A à la pose B.
   Styles : assets/css/process.css */
(() => {
  const root = document.getElementById('process'), nav = root.querySelector('.mp-nav');
  let ctx = root.querySelector('canvas').getContext('2d');
  if (!ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.add('flat'); return; }

  /* ───────── outils ───────── */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const pop = k => { if (k <= 0) return 0; if (k >= 1) return 1; const c = 1.4; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
  const rgba = c => { if (Array.isArray(c)) return c; const n = parseInt(c.slice(1, 7), 16); return [n >> 16, n >> 8 & 255, n & 255, c.length > 7 ? parseInt(c.slice(7), 16) / 255 : 1]; };
  const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${(c[3] * a).toFixed(3)})`;
  // passer par la couleur de l'autre quand l'une est transparente : pas de gris au milieu
  const mix = (a, b, k) => { const p = a[3] < .01 ? b : a, q = b[3] < .01 ? a : b; return [lerp(p[0], q[0], k), lerp(p[1], q[1], k), lerp(p[2], q[2], k), lerp(a[3], b[3], k)]; };

  // couleur d'une forme : passage court et éclairci, sinon noir vers jaune donne du kaki
  const lum = c => (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255;
  const tint = (a, b, k) => { if (k <= 0) return a; if (k >= 1) return b; const m = mix(a, b, smooth(.25, .75, k)), g = a[3] > .3 && b[3] > .3 ? Math.sin(Math.PI * smooth(.25, .75, k)) * Math.abs(lum(a) - lum(b)) * .75 : 0; return [lerp(m[0], 255, g), lerp(m[1], 255, g), lerp(m[2], 255, g), m[3]]; };

  const INK = '#141416', Y = '#ffc61a', W = '#ffffff', NONE = '#ffffff00', GREY = '#e8e6e0', DASH = '#9a9aa6';
  const BUTTER = '#ffe48a', PEACH = '#ffc9ad', GREEN = '#cbe5ae', LILAC = '#cfc2f7', BLUE = '#b7cff8', CORAL = '#ff9670', MINT = '#74cf8b', VIOLET = '#7a5cf5', RED = '#ff4d6d';

  /* ───────── les poses ─────────
     Repère de 760 × 700, centre en 0,0. Formes 0 à 2 : grandes surfaces ; 3 à 26 : éléments (E0 à E23). */
  const q = (x, y, w, h, r, fill, o = {}) => ({ x, y, w, h, r, rot: 0, a: 1, sh: 0, f: 0, da: 0, ...o, fill: rgba(fill), st: rgba(o.st || NONE) });
  const soft = P => P.map(s => ({ ...s, r2: s.h <= 24 || (Math.abs(s.w - s.h) < 2 && s.r >= s.w / 2 - 1) ? s.r : s.r * (s.w > 180 && s.h > s.w * 1.8 ? .8 : .55) }));
  const pose = (bodies, els) => [...bodies, ...Array.from({ length: 24 }, (_, i) => els[i] || q(0, 0, 10, 10, 5, NONE, { a: 0 }))];

  // 0 · des idées dans tous les sens
  const P0 = pose([
    q(-196, -128, 200, 200, 100, Y, { f: 12 }), q(182, -178, 164, 164, 42, INK, { rot: .2, f: 10 }), q(150, 176, 268, 118, 59, CORAL, { rot: -.17, f: 14 })], [
    q(-330, -278, 86, 86, 20, LILAC, { rot: -.2, f: 16 }), q(-60, -272, 120, 26, 13, INK, { rot: .1, f: 12 }), q(38, -196, 66, 66, 33, BLUE, { f: 18 }), q(318, -290, 76, 26, 13, Y, { rot: -.3, f: 14 }),
    q(-300, 82, 148, 104, 22, GREEN, { rot: .14, f: 12 }), q(-206, 236, 130, 40, 20, INK, { rot: -.12, f: 13 }), q(-92, 158, 78, 78, 39, PEACH, { f: 17 }), q(322, -40, 66, 118, 20, BUTTER, { rot: .16, f: 13 }),
    q(18, 292, 96, 24, 12, LILAC, { rot: .18, f: 16 }), q(304, 288, 58, 58, 29, INK, { f: 15 }), q(-352, -60, 40, 40, 20, CORAL, { f: 20 }), q(-338, 292, 60, 60, 16, Y, { rot: .4, f: 17 }),
    q(182, -178, 78, 12, 6, W, { rot: .2, f: 10 }), q(172, -148, 46, 12, 6, '#ffffff88', { rot: .2, f: 10 }), q(-104, 300, 34, 34, 17, NONE, { st: INK, f: 18 }), q(362, 118, 34, 34, 17, NONE, { st: INK, f: 17 }),
    q(150, 176, 132, 14, 7, W, { rot: -.17, f: 14 }), q(-330, 74, 60, 12, 6, INK, { rot: .14, f: 12 }), q(-292, 102, 92, 10, 5, '#14141644', { rot: .14, f: 12 }), q(70, -306, 28, 28, 14, CORAL, { f: 20 }),
    q(238, 32, 26, 26, 8, VIOLET, { rot: .5, f: 20 }), q(60, 78, 22, 22, 11, INK, { f: 20 }), q(-150, -10, 24, 24, 12, W, { f: 20 }), q(-24, 226, 24, 24, 7, BLUE, { rot: .3, f: 19 })]);

  // 1 · découvrir : les notes, en vrac puis rangées
  const NOTES = [['Brief', 'Gagner du temps', GREEN], ['Brief', 'Un service clair', GREEN], ['Brief', 'Être sur mobile', GREEN],
    ['Interview', 'Trouver vite', BUTTER], ['Interview', 'Tout au même endroit', BUTTER], ['Interview', 'Être rassuré', BUTTER],
    ['Audit', 'Trop d\'étapes', PEACH], ['Audit', 'Navigation confuse', PEACH], ['Audit', 'Textes trop longs', PEACH]];
  const MESS = [[-252, -248, -.12], [226, 224, .1], [-30, -92, .07], [40, -262, .09], [-206, 66, -.1], [268, 22, -.08], [262, -196, .13], [6, 158, .05], [-262, 254, .08]];
  const COLS = [-250, 0, 250], note = (i, x, y, rot, f, sh) => q(x, y, 214, 132, 18, NOTES[i][2], { rot, f, sh, t: NOTES[i][1], tag: NOTES[i][0] });
  const heads = a => ({ 9: q(-250, -292, 150, 40, 20, INK, { a, t: 'Objectifs', tc: W }), 10: q(0, -292, 150, 40, 20, INK, { a, t: 'Besoins', tc: W }), 11: q(250, -292, 150, 40, 20, INK, { a, t: 'Freins', tc: W }) });
  const P1a = pose(COLS.map(x => q(x, 20, 236, 560, 28, '#1414160c', { a: 0 })), Object.assign(MESS.map(([x, y, r], i) => note(i, x, y, r, 6, 1)), heads(0)));
  const P1b = pose(COLS.map(x => q(x, 22, 238, 560, 30, '#14141610')), Object.assign(MESS.map((_, i) => note(i, COLS[i / 3 | 0], -148 + (i % 3) * 152, 0, 0, .5)), heads(1)));

  // 2 · définir : benchmark, persona, parcours
  const JX = [-290, -145, 0, 145, 290], JY = [212, 256, 196, 150, 122], MOOD = [.1, -1, .2, .7, 1], JC = [BUTTER, CORAL, BUTTER, GREEN, MINT];
  const define = (g, seen) => pose([
    q(-242, -170, 272, 340, 32, W, { sh: 1 }), q(146, -170, 466, 340, 32, W, { sh: 1 }), q(0, 186, 758, 316, 32, W, { sh: 1 })],
    Object.assign([0, 0, 0], {
      4: q(-242, -248, 116, 116, 58, Y), 3: q(-242, -164, 128, 18, 9, INK), 5: q(-242, -136, 88, 12, 6, GREY),
      1: q(-242, -88, 196, 10, 5, GREY), 7: q(-242, -46, 196, 10, 5, GREY), 12: q(-242 + lerp(-80, 52, g), -88, 30, 30, 15, INK), 13: q(-242 + lerp(-80, -20, g), -46, 30, 30, 15, CORAL),
      ...Object.fromEntries([[0, .42, GREY], [2, .6, GREY], [6, .5, GREY], [8, 1, Y], [9, .72, LILAC]].map(([e, v, c], i) => { const h = lerp(24, 210 * v, g); return [e, q(-6 + i * 76, -44 - h / 2, 52, h, 16, c)]; })),
      10: q(-20, -302, 96, 16, 8, INK), 11: q(338, -302, 54, 16, 8, GREY),
      ...Object.fromEntries(JX.map((x, i) => [14 + i, q(x, JY[i], lerp(12, 46, seen), lerp(12, 46, seen), 23, JC[i], { st: INK })])),
      ...Object.fromEntries(JX.map((x, i) => [19 + i, q(x, 306, 84, 10, 5, GREY)])),
    }));
  const P2a = define(0, 0), P2b = define(1, 1);

  // 3 et 4 · trois écrans : [forme, x, y, l, h, rayon, couleur] par rapport au centre du téléphone (205 × 420)
  const SCREENS = [
    [[0, -45, -168, 84, 14, 7, INK], [1, 70, -168, 32, 32, 16, Y], [2, 0, -88, 173, 104, 20, Y], [3, -30, -102, 84, 14, 7, INK], [12, -46, 24, 81, 96, 16, PEACH], [13, 46, 24, 81, 96, 16, LILAC], [15, -20, 104, 133, 14, 7, GREY], [20, 0, 164, 173, 46, 23, INK]],
    [[4, 0, -108, 173, 148, 22, BLUE], [5, -30, -8, 113, 16, 8, INK], [6, 60, -8, 52, 28, 14, Y], [7, 0, 26, 173, 10, 5, GREY], [8, -22, 46, 129, 10, 5, GREY], [14, -68, 92, 36, 36, 18, CORAL], [16, 26, 92, 121, 34, 17, GREY], [21, 0, 164, 173, 46, 23, INK]],
    [[9, 0, -112, 84, 84, 42, MINT], [10, 0, -42, 120, 16, 8, INK], [11, 0, -16, 150, 10, 5, GREY], [17, 0, 56, 173, 96, 18, BUTTER], [18, -34, 36, 80, 12, 6, INK], [19, -14, 72, 120, 10, 5, '#d8b23c'], [22, 0, 124, 90, 10, 5, GREY], [23, 0, 164, 173, 46, 23, Y]]];
  const phone = (cx, cy, k, n, wire) => Object.fromEntries(SCREENS[n].map(([e, x, y, w, h, r, c]) => [e, q(cx + x * k, cy + y * k, w * k, h * k, r * k, wire ? NONE : c, wire ? { st: DASH, da: 1 } : {})]));
  const body = (cx, cy, k, wire) => q(cx, cy, 205 * k, 420 * k, 30 * k, W, wire ? { st: DASH, da: 1 } : { sh: 1.4 });
  const PX = [-256, 0, 256], K3 = 1.16;
  const P3 = wire => pose(PX.map(x => body(x, 0, K3, wire)), Object.assign({}, ...PX.map((x, n) => phone(x, 0, K3, n, wire))));
  const P3a = P3(true), P3b = P3(false);

  const FX = [-276, 0, 276], FY = [-34, 16, -34], K4 = .94;
  const P4 = () => pose(FX.map((x, n) => body(x, FY[n], K4)), Object.assign({}, ...FX.map((x, n) => phone(x, FY[n], K4, n))));
  const P4a = P4(), P4b = P4();
  // l'itération : après les tests, le prix grandit et le bouton ressort
  Object.assign(P4b[3 + 6], q(FX[1] + 50 * K4, FY[1] - 8 * K4, 74 * K4, 38 * K4, 19 * K4, Y)); Object.assign(P4b[3 + 5], q(FX[1] - 40 * K4, FY[1] - 8 * K4, 92 * K4, 16 * K4, 8 * K4, INK));
  Object.assign(P4b[3 + 21], q(FX[1], FY[1] + 162 * K4, 182 * K4, 58 * K4, 29 * K4, Y));

  // 5 · livrer : l'écran annoté, les tokens, la mise en ligne
  const LX = -222, K5 = 1.32, CODE = [[4, 5, 104, 78, BLUE, Y], [6, 7, 76, 120, BLUE, CORAL], [8, 14, 128, 62, BLUE, MINT], [16, 21, 92, 96, BLUE, LILAC]];
  const deliver = done => pose([body(LX, 0, K5), q(178, -168, 386, 330, 28, '#1d1d22', { st: '#ffffff1c' }), q(178, 176, 386, 304, 28, '#1d1d22', { st: '#ffffff1c' })], Object.assign(phone(LX, 0, K5, 0), ...CODE.map(([a, b, w1, w2, c1, c2], i) => ({
    [a]: q(40 + w1 / 2, -216 + i * 48, w1, 16, 8, c1), [b]: q(40 + w1 + 20 + w2 / 2, -216 + i * 48, w2, 16, 8, c2) })), {
    17: q(178, 128, 320, 14, 7, '#ffffff1f'), 10: q(62, 192, 88, 46, 23, '#ffffff1c', { t: 'SVG', tc: W }), 11: q(162, 192, 88, 46, 23, '#ffffff1c', { t: 'PNG', tc: W }), 22: q(262, 192, 88, 46, 23, '#ffffff1c', { t: 'PDF', tc: W }),
    23: q(96, 270, done ? 156 : 60, 52, 26, done ? '#28c84033' : '#28c84000', { a: done ? 1 : 0, t: '     En ligne', tc: '#8be8a8' }), 9: q(48, 270, done ? 14 : 2, done ? 14 : 2, 7, '#28c840', { a: 0 }) }));
  const P5a = deliver(false), P5b = deliver(true);

  // 6 · la vue d'ensemble : cinq cartes sur la ligne
  const CX = [-304, -152, 0, 152, 304], CY = [-34, 10, -34, 10, -34], card = i => q(CX[i], CY[i], 138, 196, 24, W, { sh: 1, f: 4 });
  const on = (i, x, y, w, h, r, c, o = {}) => q(CX[i] + x, CY[i] + y, w, h, r, c, { f: 4, ...o }), LY = 196;
  const P6 = pose([card(0), card(1), card(2)], {
    0: on(0, -22, -44, 58, 52, 10, GREEN, { rot: -.1 }), 1: on(0, 22, 4, 58, 52, 10, BUTTER, { rot: .08 }), 2: on(0, -18, 50, 58, 52, 10, PEACH, { rot: -.05 }),
    3: on(1, 0, -42, 62, 62, 31, Y), 12: on(1, 0, 16, 76, 12, 6, INK), 13: on(1, 0, 40, 92, 10, 5, GREY), 8: on(1, 0, 60, 60, 10, 5, GREY),
    5: on(2, 0, -44, 96, 60, 14, NONE, { st: DASH, da: 1 }), 6: on(2, -26, 22, 44, 48, 12, BLUE), 7: on(2, 26, 22, 44, 48, 12, LILAC), 14: on(2, 0, 66, 96, 20, 10, INK),
    4: card(3), 15: on(3, -26, -26, 42, 78, 12, VIOLET), 18: on(3, 26, 26, 42, 78, 12, LILAC),
    17: card(4), 19: on(4, 0, -26, 72, 72, 36, MINT), 20: on(4, 0, 40, 92, 14, 7, INK), 22: on(4, 0, 64, 60, 10, 5, GREY),
    ...Object.fromEntries([9, 10, 11, 16, 21].map((e, i) => [e, q(CX[i], LY, 34, 34, 17, W, { st: INK })])), 23: q(304, 40, 10, 10, 5, NONE, { a: 0 }) });

  /* ───────── la ligne ───────── */
  const M = 240, line = (f, o) => ({ w: 6, c: rgba(INK), a: 1, z: 2, d: 1, ...o, c: rgba(o.c || INK), p: Array.from({ length: M + 1 }, (_, i) => f(i / M)) });
  const scribble = u => { const A = Math.pow(clamp(1 - u / .8), 1.15); return [-350 + 700 * u + A * 118 * Math.sin(u * 47), 10 + A * (150 * Math.cos(u * 39 + .6) + 40 * Math.sin(u * 83))]; };
  const loop = (cx, cy, rx, ry, turns, from) => u => { const a = from + u * turns * Math.PI * 2, r = 1 + (u - .5) * .09; return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]; };
  const curve = (X, V) => u => { const x = lerp(X[0], X[4], u), i = Math.min(3, Math.floor(u * 4)), k = u * 4 - i; return [x, lerp(V[i], V[i + 1], k * k * (3 - 2 * k))]; };
  const flat = (x0, x1, y) => u => [lerp(x0, x1, u), y];
  const link = (() => { // écran 1 → écran 2 → écran 3 ; le trajet passe derrière les téléphones
    const e = 205 * K4 / 2, a = [FX[0] + e - 6, FY[0] - 82], b = [-e + 6, FY[1] - 60], c = [e - 6, FY[1] + 154], d = [FX[2] - e + 6, FY[2] - 100];
    const s = (p, r, k) => [lerp(p[0], r[0], k), lerp(p[1], r[1], k * k * k * (k * (6 * k - 15) + 10))];
    return u => u < .4 ? s(a, b, u / .4) : u < .6 ? s(b, c, (u - .4) / .2) : s(c, d, (u - .6) / .4); })();
  const LINES = [
    line(scribble, { w: 7 }), line(loop(-20, -10, 330, 250, 1.6, 2.4), { w: 5, c: CORAL, a: 0, d: 1 }), line(loop(0, 4, 122, 84, 1.86, 2.2), { w: 5, c: '#f0651f' }),
    line(curve(JX, [212, 212, 212, 212, 212]), { w: 5, z: 1 }), line(curve(JX, JY), { w: 5, z: 1 }),
    line(flat(-376, 376, 282), { w: 3, c: '#b9b9c4', z: 0 }), line(flat(-376, 376, 282), { w: 3, c: '#b9b9c4', z: 0 }),
    line(link, { w: 5, c: VIOLET, z: 0 }), line(link, { w: 5, c: VIOLET, z: 0 }),
    line(flat(18, 338, 128), { w: 14, c: Y, d: .02 }), line(flat(18, 338, 128), { w: 14, c: Y, d: 1 }), line(flat(-376, 376, LY), { w: 6, z: 1 })];
  const POSES = [P0, P1a, P1b, P2a, P2b, P3a, P3b, P4a, P4b, P5a, P5b, P6].map(soft);
  const CUR = [[54, 74], [-140, 116], [66, 50], [120, 250], [318, 158], [-330, -120], [330, 210], [FX[0] + 24, FY[0] - 60], [-14, FY[1] + 172], [-120, -70], [304, 226], [330, 236]];

  /* ───────── les sections ─────────
     n = 0 : ouverture ; 1 à 5 : étapes, poses 2n-1 → 2n ; 6 : vue d'ensemble */
  const scenes = [...root.querySelectorAll('.ps')].map((el, n) => {
    const canvas = el.querySelector('canvas');
    return { n, el, canvas, ctx: canvas.getContext('2d'), stick: el.querySelector('.ps-stick'), panel: el.querySelector('.mp-panel'), live: false, hi: { key: null, k: 0, set: null } };
  });
  const SPREAD = [0, .55, .55, .7, .55, .55];

  let vw = 1, vh = 1, small = false, K = 1, ox = 0, oy = 0, dpr = 1;
  function size() {
    small = innerWidth <= 900; dpr = Math.min(devicePixelRatio || 1, 2);
    for (const s of scenes) {
      s.vw = s.stick.clientWidth; s.vh = s.stick.clientHeight;
      const R = s.el.classList.contains('ps-r'), foot = s.n ? 40 : 118;
      if (small) { const top = 74, free = s.panel.getBoundingClientRect().top - s.stick.getBoundingClientRect().top - top - 18; s.K = Math.min((s.vw - 24) / 772, free / 716); s.ox = s.vw / 2; s.oy = top + free / 2; }
      else { s.K = Math.min(s.vw * .56 / 780, (s.vh - 76 - foot) / 716); s.ox = s.vw * (R ? .31 : .69); s.oy = 76 + (s.vh - 76 - foot + 8) / 2; }
      if (s.live) alloc(s);
    }
    tagW = tagEl.offsetLeft + tagEl.offsetWidth; track();
  }
  // la mémoire d'une scène n'est réservée que lorsqu'elle est proche de l'écran
  function alloc(s) {
    s.canvas.width = Math.round(s.vw * dpr); s.canvas.height = Math.round(s.vh * dpr);
    const g = document.createElement('canvas'), n = Math.round(26 * dpr), c = g.getContext('2d'); g.width = g.height = n; c.beginPath(); c.arc(n / 2, n / 2, 1.1 * dpr, 0, 7); c.fill(); s.dots = s.ctx.createPattern(g, 'repeat');
  }

  /* ───────── dessin ───────── */
  const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.max(0, Math.min(r, w / 2, h / 2))); };
  const font = (s, w = 600) => { ctx.font = `${w} ${s}px Inter, -apple-system, sans-serif`; };
  const text = (s, x, y, c, al = 'left') => { ctx.fillStyle = c; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); };
  function words(s, x, y, max, lh) { const out = []; let l = ''; for (const w of s.split(' ')) { const n = l ? l + ' ' + w : w; if (l && ctx.measureText(n).width > max) { out.push(l); l = w; } else l = n; } out.push(l); out.forEach((t, i) => ctx.fillText(t, x, y + i * lh)); }
  const cur = Array.from({ length: 27 }, () => ({}));
  let hi = scenes[0].hi;   // livrable survolé : ses formes ressortent
  const GROUPS = {
    '0-0': [0, 3, 4, 5, 12], '0-1': [1, 6, 7, 8, 13], '0-2': [2, 9, 10, 11, 14],
    '1-0': [1, 3, 5, 9, 11, 12, 13, 14], '1-1': [0, 4, 6, 7, 8, 10, 15, 16], '1-2': [2, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 'line'],
    '2-0': [0, 1, 2], '2-1': [...Array(27).keys()], '2-2': ['chips'],
    '3-0': [...Array(27).keys(), 'line'], '3-1': ['talk'], '3-2': [1, 8, 9, 24],
    '4-0': [0, 3, 4, 5, 6, 15, 16, 18, 23, 'spec'], '4-1': [1, 7, 8, 9, 10, 11, 17, 19, 24, 'code'], '4-2': [2, 12, 13, 14, 20, 25, 26, 'line', 'ship'] };
  const lit = id => hi.set && !hi.set.has(id) ? 1 - .72 * hi.k : 1;

  function shape(s, id, pa, pb, k) {
    const al = s.a * lit(id); if (al < .004 || s.w < .5) return;
    ctx.save(); ctx.translate(s.x, s.y); if (s.rot) ctx.rotate(s.rot); if (s.sc !== 1) ctx.scale(s.sc, s.sc); ctx.globalAlpha = al;
    const x = -s.w / 2, y = -s.h / 2;
    // ombre douce en trois couches : bien moins coûteuse qu'un flou
    if (s.sh > .02) for (let i = 1; i < 5; i++) { ctx.fillStyle = `rgba(40,30,10,${(.026 * Math.min(1, s.sh)).toFixed(3)})`; rr(x - i * 2 + 3, y + i * 5, s.w + i * 4 - 6, s.h + i * 2.5, s.r + i * 3); ctx.fill(); }
    rr(x, y, s.w, s.h, s.r);
    if (s.fill[3] > .004) { ctx.fillStyle = css(s.fill); ctx.fill(); }
    if (s.st[3] > .01) { ctx.strokeStyle = css(s.st); ctx.lineWidth = s.da > .5 ? 2 : 3; ctx.setLineDash(s.da > .5 ? [7, 6] : []); ctx.stroke(); ctx.setLineDash([]); }
    // texte porté par la forme : il s'efface avant qu'elle change de rôle
    const same = pa.t === pb.t, src = same || k < .5 ? pa : pb, ta = same ? 1 : k < .5 ? clamp(1 - k * 3.4) : clamp(k * 3.4 - 2.4);
    if (src.t && ta > .01) {
      ctx.globalAlpha = al * ta;
      if (src.tag) { font(16, 600); text(src.tag, x + 18, y + 28, 'rgba(20,20,22,.55)'); font(23, 600); ctx.fillStyle = INK; words(src.t, x + 18, y + 62, s.w - 30, 28); }
      else { font(20, 600); text(src.t, 0, 1, src.tc || INK, 'center'); }
    }
    ctx.restore();
  }
  let pts = [], L = null;
  function wire() {
    const al = L.a * lit('line'), n = Math.max(1, L.d * M); if (al < .01 || L.d < .005) return;
    ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = css(L.c); ctx.lineWidth = L.w; ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); const e = Math.floor(n);
    for (let i = 1; i < e; i++) ctx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    const f = n - e, a = pts[e], b = pts[Math.min(M, e + 1)]; ctx.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); ctx.stroke(); ctx.restore();
  }
  const chip = (x, y, w, h, a, c = W, r = h / 2) => { if (small) r *= .6; ctx.globalAlpha = a; for (let i = 1; i < 4; i++) { ctx.fillStyle = 'rgba(40,30,10,.03)'; rr(x - w / 2 - i * 2 + 2, y - h / 2 + i * 5, w + i * 4 - 4, h + i * 2, r); ctx.fill(); } ctx.fillStyle = c; rr(x - w / 2, y - h / 2, w, h, r); ctx.fill(); };
  const tick = (x, y, k, r, c = W) => { if (k <= 0) return; ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = r * .2; ctx.lineCap = ctx.lineJoin = 'round'; const a = [x - r * .42, y + r * .04], b = [x - r * .1, y + r * .34], d = [x + r * .44, y - r * .32], k1 = clamp(k * 2.4), k2 = clamp(k * 1.7 - .7); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(lerp(a[0], b[0], k1), lerp(a[1], b[1], k1)); if (k2 > 0) ctx.lineTo(lerp(b[0], d[0], k2), lerp(b[1], d[1], k2)); ctx.stroke(); ctx.restore(); };

  /* ───────── ce qui n'appartient qu'à une étape ───────── */
  function extras(n, l, vis, now) {
    let v = n === 2 ? vis : 0;
    if (v > .01) { // persona, titres, humeurs
      const A = cur[3 + 4];
      ctx.save(); ctx.globalAlpha = v * lit(7); ctx.beginPath(); ctx.arc(A.x, A.y, A.w / 2, 0, 7); ctx.clip(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(A.x, A.y + 74, 54, 0, 7); ctx.fill(); ctx.fillStyle = '#8a5638'; ctx.beginPath(); ctx.arc(A.x, A.y - 2, 26, 0, 7); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(A.x, A.y - 8, 27, Math.PI, 0); ctx.quadraticCurveTo(A.x + 14, A.y - 20, A.x - 27, A.y - 8); ctx.fill(); ctx.restore();
      ctx.save(); font(20); JX.forEach((x, i) => { const k = smooth(.3 + i * .1, .5 + i * .1, l) * v * lit(17 + i); if (k <= 0) return; const s = cur[3 + 14 + i], m = MOOD[i]; ctx.globalAlpha = k; ctx.strokeStyle = ctx.fillStyle = INK; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(s.x - 7, s.y - 5, 2.4, 0, 7); ctx.arc(s.x + 7, s.y - 5, 2.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(s.x - 8, s.y + 8 - m * 2); ctx.quadraticCurveTo(s.x, s.y + 8 + m * 6, s.x + 8, s.y + 8 - m * 2); ctx.stroke(); }); ctx.restore();
      ctx.save(); ctx.globalAlpha = v * lit('line'); font(22); text('Parcours utilisateur', -346, 66, INK); ctx.restore();
    }
    v = n === 3 ? vis : 0;
    if (v > .01) { // grille, sélection, design system
      const w = 205 * K3;
      ctx.save(); ctx.globalAlpha = v; font(20, 500); ['Accueil', 'Détail', 'Confirmation'].forEach((s, i) => text(s, PX[i] - w / 2 + 6, -262, '#8b8b96'));
      const g = v * (1 - smooth(.25, .6, l)) * lit(1); if (g > .01) { ctx.globalAlpha = g * .1; ctx.fillStyle = RED; PX.forEach(x => { for (let i = 0; i < 4; i++) { rr(x - w / 2 + 18 + i * (w - 36 + 10) / 4, -243, (w - 36 - 30) / 4, 486, 0); ctx.fill(); } }); }
      // la sélection suit le curseur et saute d'un bloc à l'autre
      const S = [[0, -88, 173, 104], [0, -108, 173, 148], [0, 56, 173, 96]], m = l < .3 ? 0 : l < .62 ? 1 : 2, k = smooth([0, .3, .62][m], [.06, .37, .69][m], l) * (1 - smooth(.86, .95, l)), b = S[m];
      if (k > 0) { const x = PX[m] + b[0] * K3, y = b[1] * K3, bw = b[2] * K3 + 10, bh = b[3] * K3 + 10; ctx.globalAlpha = v * k; ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2.5; rr(x - bw / 2, y - bh / 2, bw, bh, 4); ctx.stroke(); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([i, j]) => { ctx.fillStyle = W; rr(x + i * bw / 2 - 5, y + j * bh / 2 - 5, 10, 10, 2); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = '#3b82f6'; rr(x - 48, y + bh / 2 + 10, 96, 28, 8); ctx.fill(); font(17); text(`${b[2] * 2 - 3} × ${b[3] * 2}`, x, y + bh / 2 + 25, W, 'center'); }
      const c = lit('chips'), p1 = pop(smooth(.55, .72, l)), p2 = pop(smooth(.65, .82, l)), p3 = pop(smooth(.75, .92, l));
      const at = (x, y, k, f) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = 1; ctx.translate(x, y + Math.sin(now * 1.3 + x) * 4); ctx.scale(k, k); f(Math.min(1, k) * v * c); ctx.restore(); };
      at(-262, 292, p1, a => { chip(0, 0, 208, 76, a); [INK, Y, CORAL, LILAC, BLUE].forEach((q, i) => { ctx.fillStyle = q; ctx.beginPath(); ctx.arc(-68 + i * 34, 0, 20, 0, 7); ctx.fill(); ctx.strokeStyle = W; ctx.lineWidth = 4; ctx.stroke(); }); });
      at(0, 292, p2, a => { chip(0, 0, 196, 76, a); font(38, 700); text('Aa', -72, 1, INK); font(20, 500); text('Inter', 0, 1, '#6e6e73'); });
      at(260, 292, p3, a => { chip(0, 0, 220, 76, a); ctx.fillStyle = INK; rr(-90, -22, 112, 44, small ? 12 : 22); ctx.fill(); font(18); text('Bouton', -34, 1, W, 'center'); ctx.fillStyle = Y; rr(36, -16, 58, 32, 16); ctx.fill(); ctx.fillStyle = W; ctx.beginPath(); ctx.arc(78, 0, 12, 0, 7); ctx.fill(); });
      ctx.restore();
    }
    // la coche de l'écran de confirmation
    const ck = n === 3 ? smooth(.6, .82, l) * vis : n === 4 ? vis : 0; if (ck > 0) { ctx.globalAlpha = lit(12); tick(cur[12].x, cur[12].y, ck, cur[12].w / 2); }
    v = n === 4 ? vis : 0;
    if (v > .01) { // toucher, trajet, retours des testeurs
      const ring = (x, y, a, b) => { const k = clamp((l - a) / (b - a)); if (k <= 0 || k >= 1) return; ctx.globalAlpha = v * (1 - k); ctx.strokeStyle = VIOLET; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, 14 + k * 54, 0, 7); ctx.stroke(); };
      ctx.save(); ring(FX[0] + 24, FY[0] - 66, .02, .2); ring(-14, FY[1] + 166, .5, .68);
      [[0, 0], [M * .6, 1], [M * .4, 2], [M, 3]].forEach(([i, n]) => { const p = pts[Math.round(i)]; ctx.globalAlpha = v * lit('line'); ctx.fillStyle = n % 3 ? VIOLET : VIOLET; ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 7); ctx.fill(); ctx.strokeStyle = W; ctx.lineWidth = 3; ctx.stroke(); });
      const run = l < .5 ? smooth(.12, .36, l) * .4 : .6 + smooth(.58, .8, l) * .4, show = (l > .1 && l < .4) || (l > .56 && l < .84); if (show) { const p = pts[Math.round(run * M)]; ctx.globalAlpha = v; ctx.fillStyle = 'rgba(122,92,245,.25)'; ctx.beginPath(); ctx.arc(p[0], p[1], 20, 0, 7); ctx.fill(); ctx.fillStyle = Y; ctx.beginPath(); ctx.arc(p[0], p[1], 10, 0, 7); ctx.fill(); }
      const say = (x, y, w, s, c, k, ok) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(now * 1.2 + x) * 4); ctx.scale(k, k); const a = Math.min(1, k) * v * lit('talk'); chip(0, 0, w, 64, a, W, 32); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(-w / 2 + 32, 0, 22, 0, 7); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-w / 2 + 32, -4, 8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(-w / 2 + 32, 18, 14, Math.PI * 1.08, Math.PI * 1.92); ctx.fill(); font(20); text(s, -w / 2 + 66, 1, INK); if (ok > 0) { ctx.fillStyle = MINT; ctx.beginPath(); ctx.arc(w / 2 - 4, -28, 17 * pop(ok), 0, 7); ctx.fill(); tick(w / 2 - 4, -28, ok, 17); } ctx.restore(); };
      say(-252, 262, 216, 'C\'est clair !', BUTTER, pop(smooth(.16, .3, l)), smooth(.3, .4, l));
      say(4, 296, 216, 'Et le prix ?', PEACH, pop(smooth(.3, .44, l)), smooth(.7, .82, l));
      say(262, 262, 186, 'J\'ai fini', LILAC, pop(smooth(.78, .9, l)), smooth(.88, 1, l));
      ctx.restore();
    }
    v = n === 5 ? vis : 0;
    if (v > .01) { // cotes, tokens, avancement
      const u = lit('spec'); ctx.save(); font(17, 700);
      const cote = (x1, y1, x2, y2, s, k) => { if (k <= 0) return; const hz = y1 === y2; ctx.globalAlpha = v * u * Math.min(1, k * 2); ctx.strokeStyle = RED; ctx.lineWidth = 2.5; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = (x2 - x1) / 2 * k, dy = (y2 - y1) / 2 * k; ctx.beginPath(); ctx.moveTo(mx - dx, my - dy); ctx.lineTo(mx + dx, my + dy); [[-1], [1]].forEach(([i]) => { const X = mx + dx * i, Y0 = my + dy * i; ctx.moveTo(X - (hz ? 0 : 7), Y0 - (hz ? 7 : 0)); ctx.lineTo(X + (hz ? 0 : 7), Y0 + (hz ? 7 : 0)); }); ctx.stroke(); const w = ctx.measureText(s).width + 16; ctx.fillStyle = RED; rr(mx - w / 2, my - 13, w, 26, 8); ctx.fill(); text(s, mx, my + 1, W, 'center'); };
      const X = x => LX + x * K5, Yy = y => y * K5;
      cote(X(-86.5), Yy(-28), X(86.5), Yy(-28), '343', ease(clamp(l * 4))); cote(X(-102.5), Yy(24), X(-86.5), Yy(24), '16', ease(clamp(l * 4 - .5))); cote(X(118), Yy(-140), X(118), Yy(-36), '208', ease(clamp(l * 4 - 1))); cote(X(118), Yy(141), X(118), Yy(187), '92', ease(clamp(l * 4 - 1.5)));
      ctx.globalAlpha = v * lit('code'); font(20); text('tokens.css', 18, -290, W); font(18, 500); text('Handoff', 340, -290, '#8d8d97', 'right'); ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(-15, -262, 386, 2, 0); ctx.fill();
      ctx.globalAlpha = v * lit('ship'); font(20); text('Développement', 18, 74, W); text(`${Math.round(clamp(L.d) * 100)} %`, 338, 74, W, 'right');
      const live = smooth(.62, .74, l); if (live > 0) { ctx.globalAlpha = v * live * lit('ship'); ctx.fillStyle = `rgba(40,200,64,${(.22 + .12 * Math.sin(now * 3)).toFixed(3)})`; ctx.beginPath(); ctx.arc(48, 270, 14, 0, 7); ctx.fill(); ctx.fillStyle = '#28c840'; ctx.beginPath(); ctx.arc(48, 270, 7, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    v = n === 6 ? vis : 0;
    if (v > .01) { ctx.save(); ctx.globalAlpha = v; font(17, 700); CX.forEach((x, i) => text(i + 1, x, LY + 1, INK, 'center')); tick(cur[22].x, cur[22].y, v, 34); ctx.restore(); }
  }
  /* ───────── le curseur : un seul pour toute la page, il passe d'une section à la suivante ───────── */
  const mouse = document.createElement('div'); mouse.className = 'mp-cur'; mouse.setAttribute('aria-hidden', 'true');
  mouse.innerHTML = '<svg viewBox="-1.5 -1.5 20 20"><path d="M0 0 5.5 17 9 9.4 16.6 6Z"/></svg><b>Blackbuur</b>'; root.append(mouse);
  const tagEl = mouse.querySelector('b'); let tagW = 0, from = -1, was = null, gapX = 0, gapY = 0;
  function pointer(dt) {
    let at = null, on = 0, base = -1;
    for (const s of scenes) {
      if (!s.live || !s.cur) continue; const c = s.cur; if (!at) base = s.n; const k = at ? smooth(0, 1, s.e) : 1;
      const x = c.x, y = s.stick.getBoundingClientRect().top + c.y;
      // le trajet s'arrondit un peu, comme un vrai geste de la main
      at = at ? { x: lerp(at.x, x, k), y: lerp(at.y, y, k) + Math.sin(Math.PI * k) * 46, a: lerp(at.a, c.a, k), p: lerp(at.p, c.p, k) } : { x, y, a: c.a, p: c.p }; if (k > .5) on = s.n;
    }
    if (!at) { mouse.style.opacity = 0; return; }
    // la section de départ vient de sortir de l'écran : on rattrape l'écart en douceur, sans saut
    if (base !== from && was) { gapX = was.x - at.x; gapY = was.y - at.y; } from = base;
    const fade = Math.exp(-dt * 6); at.x += gapX *= fade; at.y += gapY *= fade; was = at;
    mouse.style.opacity = at.a.toFixed(3); mouse.classList.toggle('w', on === 6);
    mouse.style.transform = `translate3d(${at.x.toFixed(2)}px,${at.y.toFixed(2)}px,0) scale(${(1 - at.p * .13).toFixed(3)})`;
    tagEl.style.transform = `translateX(${Math.min(0, innerWidth - 10 - at.x - tagW).toFixed(1)}px)`;   // l'étiquette reste dans l'écran
  }

  /* ───────── une image d'une section ─────────
     e : entrée de la section (0 à 1) ; p : avancée une fois la section calée (0 à 1) */
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 }; let birth = 0;
  const LAG = POSES.map((P, a) => P.map((s, i) => clamp(a === 1 ? ((i * 5) % 9) / 9 : i < 3 ? 0 : ((i * 7) % 24) / 24 * .7 + (s.x + 380) / 760 * .3)));
  function frame(sc, e, p, now) {
    ({ ctx, vw, vh, K, ox, oy, hi } = sc);
    const n = sc.n, step = n > 0 && n < 6, ia = step ? n * 2 - 1 : n ? 11 : 0, ib = step ? n * 2 : ia, A = POSES[ia], B = POSES[ib];
    const l = clamp(p / .88), raw = step ? clamp((l * 1.45 - .1) / 1.05) : 0, sp = SPREAD[n] || 0, born = (now - birth) / 1.1, vis = smooth(.72, 1, e);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, sc.canvas.width, sc.canvas.height);
    // grille de points, comme dans l'outil de design
    if (n !== 5) { ctx.globalAlpha = .1; sc.dots.setTransform(new DOMMatrix().translate(tilt.x * -4 * dpr, tilt.y * -4 * dpr)); ctx.fillStyle = sc.dots; ctx.fillRect(0, 0, sc.canvas.width, sc.canvas.height); ctx.globalAlpha = 1; }
    const z = K * dpr; ctx.setTransform(z, 0, 0, z, (ox + tilt.x * 10) * dpr, (oy + tilt.y * 8) * dpr);

    for (let j = 0; j < 27; j++) {
      const a = A[j], b = B[j], s = cur[j], k = ia === ib ? 0 : ease(clamp((raw - LAG[ia][j] * sp) / (1 - sp)));
      s.x = lerp(a.x, b.x, k); s.y = lerp(a.y, b.y, k); s.w = lerp(a.w, b.w, k); s.h = lerp(a.h, b.h, k); s.r = small ? lerp(a.r2, b.r2, k) : lerp(a.r, b.r, k); s.rot = lerp(a.rot, b.rot, k);
      s.a = lerp(a.a, b.a, k); s.sh = lerp(a.sh, b.sh, k); s.da = lerp(a.da, b.da, k); s.fill = tint(a.fill, b.fill, k); s.st = mix(a.st, b.st, k); s.k = k; s.sc = 1;
      const f = lerp(a.f, b.f, k); if (f > .05) { s.x += Math.sin(now * .7 + j * 1.9) * f * .7 - tilt.x * f * 1.4 * (1 + j % 3 * .5); s.y += Math.cos(now * .85 + j * 2.3) * f * .8 - tilt.y * f * (1 + j % 3 * .5); }
      if (n === 0) { if (born < 1.8) s.sc = pop(clamp(born * 1.3 - j * .035)); s.y -= p * f * 11; s.rot += p * (j % 2 ? .5 : -.5); }
      else if (e < 1) { // les surfaces d'abord, puis leur contenu, de gauche à droite
        const w = j < 3 ? j * .12 : .3 + LAG[ia][j] * .3, q = clamp((e - w) / .4), o = 1 - Math.pow(1 - q, 3);
        s.y += (1 - o) * (j < 3 ? 150 : 90); s.x += (1 - o) * (j % 2 ? 46 : -46) * (j < 3 ? 0 : 1); s.rot += (1 - o) * (j % 2 ? .22 : -.22) * (j < 3 ? .3 : 1); s.sc = lerp(j < 3 ? .92 : .4, 1, pop(q)); s.a *= clamp(q * 2.2);
      }
      if (hi.k > .01 && hi.set?.has(j)) s.sc *= 1 + .03 * hi.k;
    }
    // la ligne de l'étape
    const la = LINES[ia], lb = LINES[ib], lk = ia === ib ? 0 : ease(clamp(raw * 1.12 - .06));
    pts = la.p.map((q, j) => { const r = lb.p[j], w = n === 0 ? Math.sin(now * 1.1 + j * .12) * 5 * (1 - j / M) : 0; return [lerp(q[0], r[0], lk) + w, lerp(q[1], r[1], lk) + w * .7 - (n ? 0 : p * 60)]; });
    L = { w: lerp(la.w, lb.w, lk), c: mix(la.c, lb.c, lk), a: lerp(la.a, lb.a, lk), d: lerp(la.d, lb.d, lk), z: la.z };
    if (n === 0) L.d *= ease(clamp(born * .62 - .1)); else L.d *= smooth(.45, 1, e);
    if (n === 1) { L.d = smooth(.62, 1, raw); L.a = 1; pts = lb.p; L.c = lb.c; L.z = 2; }

    if (L.z === 0) wire(); for (let j = 0; j < 3; j++) shape(cur[j], j, A[j], B[j], cur[j].k);
    if (L.z === 1) wire(); for (let j = 3; j < 27; j++) if (n !== 1 || j !== 7) shape(cur[j], j, A[j], B[j], cur[j].k);
    if (n === 1) shape(cur[7], 7, A[7], B[7], cur[7].k);   // la note tenue par le curseur passe devant
    if (L.z === 2) wire();
    // le curseur
    const ck = ease(raw), pa = CUR[ia], pb = CUR[ib]; let px = lerp(pa[0], pb[0], ck), py = lerp(pa[1], pb[1], ck), press = 0;
    if (n === 0) { px += Math.sin(now * .8) * 10; py += Math.cos(now) * 8; }
    if (n === 1) { px = cur[7].x + 66; py = cur[7].y + 50; press = 1; }
    if (n === 3) { px = lerp(-330, 330, raw); py = lerp(-120, small ? 128 : 210, ck) + Math.sin(raw * Math.PI * 3) * 46; }
    if (n === 4) { const m = smooth(.2, .48, l); px = lerp(pa[0], pb[0], m); py = lerp(pa[1], pb[1], m); press = Math.max(1 - Math.abs(l - .06) * 16, 1 - Math.abs(l - .53) * 16, 0); }
    extras(n, l, vis, now);
    sc.e = e; sc.cur = { x: ox + tilt.x * 10 + px * K, y: oy + tilt.y * 8 + py * K, a: (1 - hi.k * .7) * (n ? 1 : clamp(born * 2 - 1.4)), p: clamp(press) };
    ctx.globalAlpha = 1;
  }

  /* ───────── sommaire de l'ouverture : un gribouillis qui se redresse ───────── */
  const steps = scenes.slice(1, 6);
  nav.innerHTML = `<svg aria-hidden="true"><path/><path/></svg>` + steps.map((s, i) => { const t = s.el.querySelector('h2').textContent; return `<a href="#etape-${i + 1}" aria-label="Étape ${i + 1} : ${t}"><i></i>${t}</a>`; }).join('');
  const [base, ink] = nav.querySelectorAll('path');
  function track() {
    const w = nav.clientWidth, H = small ? 11 : 17, d = [];
    for (let i = 0; i <= 420; i++) { const u = i / 420, a = H * clamp(1 - u / .62) * smooth(0, .05, u), th = u * 2 * Math.PI * (small ? 8 : 17); d.push((i ? 'L' : 'M') + (u * w - a * 1.7 * Math.pow(clamp(1 - u / .42), .7) * Math.sin(th)).toFixed(1) + ' ' + (24 - a * Math.cos(th)).toFixed(1)); }
    base.setAttribute('d', d.join('')); ink.setAttribute('d', d.join('')); ink.setAttribute('pathLength', 1);
  }

  /* ───────── interactions ───────── */
  steps.forEach(s => {
    let off; const h = s.hi, set = k => { h.key = k; if (k) h.set = new Set(GROUPS[k]); };
    s.el.querySelectorAll('.mp-out li').forEach(li => {
      li.addEventListener('pointerenter', e => e.pointerType === 'mouse' && set(li.dataset.o)); li.addEventListener('pointerleave', () => set(null));
      li.addEventListener('click', () => { set(li.dataset.o); clearTimeout(off); off = setTimeout(() => set(null), 1600); });
    });
  });
  // vue d'ensemble : toucher une carte ramène à sa section
  const end = scenes[6], cardAt = e => { const r = end.canvas.getBoundingClientRect(), x = (e.clientX - r.left - end.ox) / end.K, y = (e.clientY - r.top - end.oy) / end.K; return Math.abs(y - 40) < 190 ? CX.findIndex(c => Math.abs(c - x) < 74) : -1; };
  end.canvas.addEventListener('click', e => { const i = cardAt(e); if (i >= 0) steps[i].el.scrollIntoView(); });
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tilt.tx = e.clientX / innerWidth * 2 - 1; tilt.ty = e.clientY / innerHeight * 2 - 1; if (e.target === end.canvas) end.canvas.style.cursor = cardAt(e) >= 0 ? 'pointer' : ''; }, { passive: true });

  /* ───────── boucle : seules les sections visibles sont dessinées ───────── */
  let Y0 = null, vel = 0, raf = 0, last = 0;
  function loopOn(ms) {
    raf = requestAnimationFrame(loopOn); const dt = Math.min(.05, (ms - last) / 1000 || .016), now = ms / 1000; last = ms;
    if (Y0 === null) Y0 = scrollY; if (!birth) birth = now;
    for (let k = 0; k < 2; k++) { vel += ((scrollY - Y0) * 90 - vel * 19) * dt / 2; Y0 += vel * dt / 2; }   // ressort amorti : aucun à-coup
    const f = 1 - Math.exp(-dt * 3); tilt.x += (tilt.tx - tilt.x) * f; tilt.y += (tilt.ty - tilt.y) * f;
    for (const s of scenes) {
      s.hi.k += ((s.hi.key ? 1 : 0) - s.hi.k) * (1 - Math.exp(-dt * 9)); if (!s.live) continue;
      const real = s.el.getBoundingClientRect().top, top = real + scrollY - Y0, run = s.el.offsetHeight - s.vh;
      if (!s.shown && real < s.vh * .5) { s.shown = true; s.panel.classList.add('on'); }
      frame(s, clamp((s.vh * .82 - top) / (s.vh * .72)), s.n ? clamp(-top / Math.max(1, run)) : clamp(-top / s.vh), now);
    }
    pointer(dt);
  }
  scenes[0].shown = true; scenes[0].panel.classList.add('on');   // le titre n'attend pas la scène
  size(); addEventListener('resize', size); document.fonts?.ready.then(size);
  const io = new IntersectionObserver(es => {
    es.forEach(e => { const s = scenes.find(q => q.el === e.target); s.live = e.isIntersecting; if (s.live) alloc(s); else s.canvas.width = s.canvas.height = 0; });
    const any = scenes.some(s => s.live); if (any && !raf) { last = performance.now(); Y0 = null; vel = 0; raf = requestAnimationFrame(loopOn); } else if (!any && raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { rootMargin: '5% 0px' });
  scenes.forEach(s => io.observe(s.el));
})();
