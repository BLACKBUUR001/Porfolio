/* ═════════ Process : la carte pliée ═════════
   Une carte en papier de cinq volets, dépliée par le défilement. Chaque objet est un livrable.
   Three.js est chargé à la demande ; s'il manque, la page reste lisible (.flat). */
const root = document.getElementById('map'), canvas = root.querySelector('canvas');
const panels = [...root.querySelectorAll('.mp-panel')], nav = root.querySelector('.mp-nav');
const NAMES = panels.slice(1, 6).map(p => p.querySelector('h2').textContent);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

let T = null;
if (!calm) try { T = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js'); } catch { /* hors ligne */ }
let gl = null;
if (T) try { gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { /* pas de WebGL */ }
if (gl) start(); else root.classList.add('flat');

function start() {
  /* ── défilement → position s : 0 intro, 1 à 5 étapes, 6 vue d'ensemble ── */
  const HOLD = [.2, .6, .6, .6, .6, .6, .7], MOVE = [1.4, 1.35, 1.35, 1.35, 1.35, 1.6];
  const AT = []; let LEN = 0;
  HOLD.forEach((h, i) => { AT.push(LEN); LEN += h + (MOVE[i] || 0); });
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const io = t => t * t * t * (t * (6 * t - 15) + 10), step = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const back = t => { const c = 1.05; return t <= 0 ? 0 : t >= 1 ? 1 : 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  const toS = u => { for (let i = 6; i >= 0; i--) if (u >= AT[i]) return i + (MOVE[i] ? io(clamp((u - AT[i] - HOLD[i]) / MOVE[i])) : 0); return 0; };
  const scrollU = () => clamp(-root.getBoundingClientRect().top / (root.offsetHeight - innerHeight)) * LEN;
  const goTo = i => scrollTo({ top: root.getBoundingClientRect().top + scrollY + (AT[i] + HOLD[i] * .45) / LEN * (root.offsetHeight - innerHeight), behavior: 'smooth' });

  /* ── matière ── */
  const INK = '#37343f', Y = '#ffcb45', W = '#fffaf1';
  const LAND = ['#a9c9a4', '#aed0d2', '#efc4aa', '#c9bce4', '#4b4862'];
  const SKY = ['#f5f1e8', '#e9f1e1', '#e1edf0', '#f8e9de', '#ece7f4', '#ffe3a0', '#ffdc82'].map(c => new T.Color(c));
  const mats = {}, mat = c => mats[c] || (mats[c] = new T.MeshStandardMaterial({ color: c, roughness: .72 }));
  const mesh = (g, c) => { const m = new T.Mesh(g, typeof c === 'string' ? mat(c) : c); m.castShadow = m.receiveShadow = true; return m; };
  const at = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); return o; };
  const grp = (...a) => { const g = new T.Group(); if (a.length) g.add(...a); return g; };
  const box = (w, h, d, c) => mesh(new T.BoxGeometry(w, h, d), c);
  const cyl = (a, b, h, c, n = 28) => mesh(new T.CylinderGeometry(a, b, h, n), c);
  const ball = (r, c) => mesh(new T.SphereGeometry(r, r < .1 ? 8 : 22, r < .1 ? 6 : 16), c);
  // plaque aux coins ronds, posée debout, base à y = 0
  function slab(w, h, d, r, c) {
    const s = new T.Shape(), x = -w / 2;
    s.moveTo(x + r, 0); s.lineTo(x + w - r, 0); s.quadraticCurveTo(x + w, 0, x + w, r); s.lineTo(x + w, h - r); s.quadraticCurveTo(x + w, h, x + w - r, h);
    s.lineTo(x + r, h); s.quadraticCurveTo(x, h, x, h - r); s.lineTo(x, r); s.quadraticCurveTo(x, 0, x + r, 0);
    const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3, curveSegments: 6 });
    g.translate(0, 0, -d / 2); return mesh(g, c);
  }

  /* ── les volets ── */
  const PW = 10, PD = 13, TH = .16;
  const scene = new T.Scene(), map = new T.Group(); scene.add(map);
  /* ── la route ── */
  const P = (x, z) => new T.Vector3(x, 0, z);
  const WAY = [
    [P(0, 3.4), P(2.4, 2.9), P(5, .6), P(7.6, -.4), P(10, .4)],
    [P(0, .4), P(2.4, 1.4), P(5, .9), P(7.5, -.5), P(10, .8)],
    [P(0, .8), P(2.2, 1.8), P(5, .6), P(7.6, .2), P(10, 1.6)],
    [P(0, 1.6), P(1.4, 1.9), P(3, 2.5), P(5, 2.6), P(7, 2.4), P(8.6, 1.2), P(10, .6)],
    [P(0, .6), P(2, 1.8), P(4, 1.9), P(5.6, 1.2), P(6.6, .5)],
  ].map(p => new T.CatmullRomCurve3(p, false, 'centripetal'));

  /* ── le relief : des collines qui laissent passer la route, les plis et les objets ── */
  const SPOT = [
    [[2.5, -3.2, 1.7], [7.4, -3.4, 1.3], [7.3, 4, 1.7]],
    [[2.7, -3.4, 2.3], [7.3, -3.3, 2.1], [6.6, 3.7, 1.2], [2.5, 4.5, 3.3]],
    [[2.8, -3.5, 2.1], [7.2, -3, 1.9], [6.7, 3.9, 1.6]],
    [[4.6, -2.2, 1.7], [8.3, -3, 1.5], [7.6, 4.4, 1.6]],
    [[2.2, -2.6, 1.6], [3.4, 4.4, 2.4], [7.9, -.7, 1.9], [5.4, -3.6, .6]],
  ];
  const AMP = [2.5, 2, 2.4, 2.1, 1.7], GX = 60, GZ = 78;
  const rnd = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = step(0, 1, x - i), b = step(0, 1, y - j); return lerp(lerp(rnd(i, j), rnd(i + 1, j), a), lerp(rnd(i, j + 1), rnd(i + 1, j + 1), a), b); };
  const HGT = WAY.map((c, i) => {
    const pts = c.getSpacedPoints(60), h = new Float32Array((GX + 1) * (GZ + 1));
    for (let b = 0; b <= GZ; b++) for (let a = 0; a <= GX; a++) {
      const x = a / GX * PW, z = (b / GZ - .5) * PD; let d = 99;
      for (const p of pts) d = Math.min(d, Math.hypot(p.x - x, p.z - z));
      let m = step(.8, 3, d) * step(0, 1.5, x) * step(0, 1.5, PW - x) * step(0, .9, PD / 2 - Math.abs(z));
      for (const [sx, sz, r] of SPOT[i]) m *= step(r * .62, r * 1.45, Math.hypot(sx - x, sz - z));
      const n = noise(x * .42 + i * 9.3, z * .42 + 5) * .72 + noise(x * 1.1 + i * 4, z * 1.1) * .28;
      h[b * (GX + 1) + a] = AMP[i] * m * step(.12, .95, n);
    }
    return h;
  });
  const hAt = (i, x, z) => {
    const u = clamp(x / PW) * GX, w = clamp(z / PD + .5) * GZ, a = Math.min(GX - 1, Math.floor(u)), b = Math.min(GZ - 1, Math.floor(w)), h = HGT[i], k = GX + 1;
    return lerp(lerp(h[b * k + a], h[b * k + a + 1], u - a), lerp(h[(b + 1) * k + a], h[(b + 1) * k + a + 1], u - a), w - b);
  };
  // couleur du sol : teinte par altitude, grain du papier, courbes de niveau suivant le vrai relief
  function land(c, i) {
    const w = 480, h = 624, k = document.createElement('canvas'); k.width = w; k.height = h;
    const x = k.getContext('2d'), im = x.createImageData(w, h), n = parseInt(c.slice(1), 16), R = n >> 16, G = n >> 8 & 255, B = n & 255;
    for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) {
      const X = a / w * PW, Z = (b / h - .5) * PD, H = hAt(i, X, Z), f = H / .3, l = Math.abs(f - Math.round(f)), slope = Math.max(.03, Math.abs(hAt(i, X + .06, Z) - H) + Math.abs(hAt(i, X, Z + .06) - H));
      const line = H > .12 ? 1 - step(0, 1, l * .3 / slope * 2.2) : 0;
      const g = (noise(X * .9 + 3, Z * .9) - .5) * 13 + (rnd(a, b) - .5) * 7, up = Math.min(1, H / 2) * 30 + line * 18, o = (b * w + a) * 4;
      im.data[o] = R + g + up; im.data[o + 1] = G + g + up; im.data[o + 2] = B + g + up * .8; im.data[o + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  const paper = mat('#fffdf6');
  const vol = LAND.map((c, i) => {
    const g = new T.Group(), top = new T.MeshStandardMaterial({ map: land(c, i), roughness: .95 });
    const b = new T.Mesh(new T.BoxGeometry(PW, TH, PD), [paper, paper, top, paper, paper, paper]);
    b.position.set(PW / 2, -TH / 2, 0); b.receiveShadow = b.castShadow = true; b.userData.step = i + 1;
    g.add(b); map.add(g);
    const geo = new T.PlaneGeometry(PW, PD, GX, GZ); geo.rotateX(-Math.PI / 2); geo.translate(PW / 2, 0, 0);
    const p = geo.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, HGT[i][k]); geo.computeVertexNormals();
    const hill = new T.Mesh(geo, top); hill.position.y = .012; hill.castShadow = hill.receiveShadow = true; g.add(hill); g.userData.hill = hill;
    return g;
  });

  function ribbon(curve, w, y, m) {
    const N = 260, pos = [], idx = [];
    for (let i = 0; i <= N; i++) {
      const p = curve.getPointAt(i / N), t = curve.getTangentAt(i / N), nx = -t.z, nz = t.x;
      if (i === 0 || i === N) { pos.push(p.x, y, p.z - w / 2, p.x, y, p.z + w / 2); if (nz < 0) pos.splice(-6, 6, p.x, y, p.z + w / 2, p.x, y, p.z - w / 2); }
      else pos.push(p.x - nx * w / 2, y, p.z - nz * w / 2, p.x + nx * w / 2, y, p.z + nz * w / 2);
      if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    g.setAttribute('normal', new T.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3));
    const r = new T.Mesh(g, m); r.receiveShadow = true; return r;
  }
  const road = new T.MeshStandardMaterial({ color: '#fff8e8', roughness: .95, side: T.DoubleSide }), verge = new T.MeshStandardMaterial({ color: '#7d6b52', transparent: true, opacity: .16, side: T.DoubleSide, depthWrite: false }), done = [INK, INK, INK, INK, Y].map(c => new T.MeshStandardMaterial({ color: c, side: T.DoubleSide }));
  const roadNight = new T.MeshStandardMaterial({ color: '#66637a', side: T.DoubleSide });
  const trail = WAY.map((c, i) => { vol[i].add(ribbon(c, 1.5, .025, verge), ribbon(c, 1.15, .04, i === 4 ? roadNight : road)); const t = ribbon(c, .34, .06, done[i]); vol[i].add(t); return t; });

  /* ── les objets : un par livrable (props[étape][0..2]), le reste est décor ── */
  const pops = [], props = [[], [], [], [], []], idle = [];
  function put(i, o, x, z, delay, slot) {
    const g = grp(o); g.position.set(x, .02, z); g.visible = false; vol[i].add(g);
    const p = { g, o, i, delay, hop: 0, y: slot === undefined ? hAt(i, x, z) : 0 }; pops.push(p); if (slot !== undefined) props[i][slot] = p; return o;
  }
  // arbres à étages et bosquets, légèrement irréguliers, bercés par le vent
  const wind = (o, k) => { idle.push(t => { o.rotation.z = Math.sin(t * 1.1 + k) * .035; o.rotation.x = Math.sin(t * .8 + k * 2) * .02; }); return o; };
  const tree = (h, c = '#84b07c') => wind(grp(at(cyl(.08, .13, .6, '#a9835f', 10), 0, .25), ...[0, 1, 2].map(k => at(cyl(.02, h * (.4 - k * .085), h * .52, c, 22), Math.sin(h * 9 + k) * .03, .5 + h * (.24 + k * .25)))), h * 7);
  const lump = (r, c, q) => { const g = new T.SphereGeometry(r, 20, 14), p = g.attributes.position, w = new T.Vector3(); for (let k = 0; k < p.count; k++) { w.fromBufferAttribute(p, k); const d = 1 + (noise(w.x / r * 1.7 + q, w.y / r * 1.7 + w.z / r * 1.3 + 7) - .5) * .28; p.setXYZ(k, w.x * d, w.y * d, w.z * d); } g.computeVertexNormals(); return mesh(g, c); };
  const round = (r, c) => wind(grp(at(cyl(.08, .13, .9, '#a9835f', 10), 0, .4), at(lump(r, c, r * 9), 0, .7 + r * .7), at(lump(r * .68, c, r * 5), r * .62, .55 + r * .5, r * .2), at(lump(r * .58, c, r * 3), -r * .62, .6 + r * .42, r * .25)), r * 11);
  const pawn = (c, k = 1) => { const g = grp(at(cyl(.2, .52, 1.25, c), 0, .62), at(ball(.42, '#ffe0c2'), 0, 1.55)); g.scale.setScalar(k); return g; };
  const mist = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#dfe6f0', emissiveIntensity: .28 });
  const cloud = (x, y, z, i, k = 1) => { const c = grp(at(ball(.62, mist), 0, 0), at(ball(.48, mist), .66, -.1), at(ball(.44, mist), -.64, -.12), at(ball(.4, mist), .28, .3), at(ball(.3, mist), 1.12, -.2), at(ball(.26, mist), -1.06, -.22)); c.scale.set(k, k * .8, k); c.children.forEach(m => m.receiveShadow = false); at(c, 0, y, 0); put(i, c, x, z, .3); idle.push(t => { c.position.x = Math.sin(t * .5 + x) * .5; }); };

  // herbes et fleurs semées sur le relief
  const seeds = []; const leaf = new T.ConeGeometry(.05, .3, 5).translate(0, .13, 0), bud = new T.SphereGeometry(.075, 6, 5).translate(0, .2, 0);
  [['#93bd84', '#fff3c9', '#f3b9a6'], ['#96c4bd', '#fffaf1', '#ffdc82'], ['#dba486', '#fff0d8', '#f7d9a0'], ['#a99ad0', '#b7a4e0', '#e7dcf7'], ['#67637f', '#ffdc82', '#fffaf1']].forEach((cs, i) => {
    const pts = WAY[i].getSpacedPoints(40), M = new T.Matrix4(), Q = new T.Quaternion(), S = new T.Vector3(), V = new T.Vector3(), up = new T.Vector3(0, 1, 0), all = [];
    for (let k = 0; all.length < 230 && k < 900; k++) {
      const x = .25 + rnd(k, i + 1) * 9.5, z = (rnd(k + 50, i + 7) - .5) * 12.4;
      if (noise(x * .8 + i * 3, z * .8) < .42 || pts.some(p => Math.hypot(p.x - x, p.z - z) < .95) || SPOT[i].some(([a, b, r]) => Math.hypot(a - x, b - z) < r * .8)) continue;
      all.push([x, hAt(i, x, z), z, .7 + rnd(k, 3) * .8]);
    }
    cs.forEach((c, j) => {
      const mine = all.filter((_, k) => (k % 5 < 3 ? 0 : k % 5 - 2) === j), m = new T.InstancedMesh(j ? bud : leaf, mat(c), mine.length);
      mine.forEach(([x, y, z, k], q) => m.setMatrixAt(q, M.compose(V.set(x, y, z), Q.setFromAxisAngle(up, q), S.setScalar(k)))); m.receiveShadow = true; vol[i].add(m); seeds.push([m, i]);
    });
  });
  // 1 Découvrir : brief
  // 1 Découvrir : brief, interviews, audit
  { const c = grp(slab(2.5, 3.3, .16, .25, '#cda077'), at(slab(2.1, 2.8, .05, .08, W), 0, .18, .13), at(slab(1, .42, .22, .12, INK), 0, 3.05, .08));
    [2.35, 1.9, 1.45, 1].forEach((y, k) => { c.add(at(slab(k % 2 ? 1 : 1.25, .13, .03, .05, k === 0 ? Y : '#c9c9cf'), k % 2 ? -.02 : .1, y, .2)); c.add(at(slab(.18, .18, .03, .05, '#84b07c'), -.78, y - .03, .2)); });
    c.rotation.x = -.14; put(0, c, 2.5, -3.2, 0, 0);
    const mic = grp(at(cyl(.75, .85, .18, INK), 0, .09), at(cyl(.09, .09, 1.5, '#8e8e98', 12), 0, .85), at(cyl(.62, .62, .9, Y), 0, 2.1), at(ball(.62, '#d9d9e0'), 0, 2.6), at(ball(.62, Y), 0, 1.68), at(cyl(.66, .66, .14, INK), 0, 2.45));
    mic.rotation.z = -.08; put(0, mic, 7.4, -3.4, .1, 1);
    const glass = new T.MeshStandardMaterial({ color: '#dff6ff', transparent: true, opacity: .5 });
    const lens = grp(at(mesh(new T.TorusGeometry(1.05, .16, 14, 44), INK)), at(mesh(new T.CircleGeometry(1, 40), glass)), at(cyl(.15, .19, 1.7, Y, 18), 0, -2.05));
    lens.children[1].castShadow = false; at(lens, 0, 2.9, 0); lens.rotation.set(-.35, 0, .5); const lg = grp(lens); put(0, lg, 7.2, 4, .2, 2); idle.push(t => { lg.rotation.y = Math.sin(t * .9) * .22; lg.position.y = Math.sin(t * 1.3) * .12; });
    [[.8, -5.4, 1.7], [4.6, -5.2, 2], [5.5, -4.4, 1.4], [9.2, -5.3, 1.9], [.8, -.6, 1.3], [1.7, 5.4, 1.5], [3.1, 5.1, 1.1], [9.3, 2.6, 1.2]].forEach(([x, z, h], k) => put(0, tree(h, k % 3 ? '#84b07c' : '#689a70'), x, z, .05 * k));
    cloud(5.2, 4.6, -5, 0, .9); }
  // 2 Définir : benchmark, personas, parcours
  { const b = grp(); [[1.5, W], [2.4, Y], [3.7, INK], [2.9, '#eda186']].forEach(([h, c], k) => b.add(at(slab(.72, h, .72, .1, c), k * .95 - 1.4, 0, 0))); put(1, b, 2.7, -3.4, 0, 0);
    put(1, grp(at(pawn(Y, 1.25), 0, 0, .2), at(pawn('#eda186'), -1.3, 0, -.3), at(pawn(W), 1.3, 0, -.3)), 7.3, -3.3, .1, 1);
    const sign = (y, r, c, d) => { const s = new T.Shape(); s.moveTo(-1, 0); s.lineTo(.75, 0); s.lineTo(1.15, .3); s.lineTo(.75, .6); s.lineTo(-1, .6); s.closePath(); const m = mesh(new T.ExtrudeGeometry(s, { depth: .12, bevelEnabled: false }), c); at(m, d * .3, y, .1); const g = grp(m); g.rotation.y = r; return g; };
    put(1, grp(at(cyl(.11, .11, 3.4, INK, 14), 0, 1.7), at(ball(.2, Y), 0, 3.45), sign(2.55, .15, Y, 1), sign(1.75, Math.PI - .3, W, 1)), 6.6, 3.7, .2, 2);
    [[.8, -5.4, .55], [5, -5.3, .7], [9.2, -5, .5], [.7, 2.9, .45], [4.9, 5.4, .5], [9.2, 4.6, .55]].forEach(([x, z, r], k) => put(1, round(r, k % 2 ? '#86b9c9' : '#e9f1e6'), x, z, .05 * k));
    const shore = k => { const s = new T.Shape(); for (let a = 0; a <= 60; a++) { const t = a / 60 * Math.PI * 2, r = k * (1 + .12 * Math.sin(t * 2 + 1) + .07 * Math.sin(t * 3)); s[a ? 'lineTo' : 'moveTo'](Math.cos(t) * r * 1.75, Math.sin(t) * r * 1.2); } return new T.ShapeGeometry(s, 1).rotateX(-Math.PI / 2); };
    const water = new T.Mesh(shore(1), new T.MeshStandardMaterial({ color: '#7fb9cd', roughness: .12, metalness: .1 })), sand = new T.Mesh(shore(1.16), mat('#f6e8cd')); water.receiveShadow = sand.receiveShadow = true;
    const sail = new T.Shape(); sail.moveTo(0, 0); sail.quadraticCurveTo(.62, .3, 0, 1.25); const boat = grp(at(slab(.95, .2, .32, .09, '#cda077'), 0, 0), at(cyl(.025, .025, 1.4, '#a9835f', 8), 0, .85), at(mesh(new T.ShapeGeometry(sail, 12), new T.MeshStandardMaterial({ color: W, side: T.DoubleSide })), .05, .38));
    put(1, grp(at(sand, 0, .03, 0), at(water, 0, .05, 0), boat), 2.5, 4.5, .1); idle.push(t => { boat.position.set(Math.sin(t * .35) * .75, .05 + Math.sin(t * 1.6) * .025, Math.cos(t * .35) * .3); boat.rotation.z = Math.sin(t * 1.2) * .06; boat.rotation.y = Math.cos(t * .35) * .4; });
    cloud(5, 4.9, -4.6, 1, 1); cloud(9, 3.9, -5.6, 1, .7); }
  // 3 Concevoir : wireframes, maquettes, design system
  { const f = grp(slab(3.6, 2.7, .14, .2, W), at(slab(3.2, .3, .05, .08, INK), 0, 2.2, .12), at(slab(1.5, 1.15, .05, .1, '#f5d2c4'), -.82, .85, .12), at(slab(1.4, .16, .05, .06, '#b9b9c2'), .82, 1.8, .12), at(slab(1.4, .16, .05, .06, '#d8d8de'), .82, 1.45, .12), at(slab(.85, .32, .05, .14, Y), .55, .88, .12), at(slab(3.2, .4, .05, .08, '#ececf0'), 0, .22, .12)); f.rotation.x = -.1; put(2, f, 2.8, -3.5, 0, 0);
    const pen = grp(at(cyl(.3, .03, .75, '#f3d3a4', 6), 0, .37), at(cyl(.31, .31, 2.7, Y, 6), 0, 2.1), at(cyl(.32, .32, .26, '#c8c8d0', 18), 0, 3.55), at(cyl(.3, .3, .36, '#eda0a6', 18), 0, 3.85), at(cyl(.1, .02, .22, INK, 6), 0, .11)); pen.rotation.set(-.1, 0, -.38);
    const squig = ribbon(new T.CatmullRomCurve3([P(-2.4, .5), P(-1.8, -.2), P(-1.3, .6), P(-.7, -.2), P(0, .1)]), .16, .05, done[0]); put(2, grp(pen, squig), 7.5, -3, .1, 1); idle.push(t => { pen.rotation.y = Math.sin(t * 1.6) * .12; });
    const tri = cyl(.72, .72, .8, '#9ccbe0', 3); tri.rotation.set(Math.PI / 2, 0, 0); tri.rotation.y = Math.PI;
    put(2, grp(at(slab(1.2, 1.2, 1.1, .16, INK), -.7, 0, 0), at(slab(1.2, 1.2, 1.1, .16, Y), .7, 0, 0), at(ball(.62, W), -.7, 1.86, 0), at(tri, .7, 1.64, 0)), 6.7, 3.9, .2, 2);
    [[1.2, 4.7, .6, '#f4d3c0'], [2.5, 5.4, .45, W], [.8, -5.6, .6, W], [5.2, -5.4, .6, '#f4d3c0'], [9.3, 4.9, .5, W]].forEach(([x, z, r, c], k) => put(2, round(r, c), x, z, .05 * k));
    const bal = grp(); for (let k = 0; k < 10; k++) bal.add(mesh(new T.LatheGeometry([[0, 0], [.22, .08], [.55, .55], [.92, 1.15], [1, 1.65], [.82, 2.15], [.42, 2.48], [0, 2.56]].map(p => new T.Vector2(...p)), 5, k / 10 * Math.PI * 2, Math.PI / 5), k % 2 ? W : Y));
    bal.add(at(slab(.42, .34, .42, .08, '#cda077'), 0, -.72, 0), ...[[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]].map(([a, b]) => at(cyl(.012, .012, .5, '#a9835f', 5), a, -.2, b))); bal.scale.setScalar(.85);
    put(2, bal, 5, -4.6, .3); idle.push(t => { bal.position.set(Math.sin(t * .3) * .9, 4.3 + Math.sin(t * .7) * .25, 0); bal.rotation.y = t * .15; });
    cloud(6, 5, -5.2, 2, .9); }
  // 4 Prototyper : prototype, tests, itérations
  { const s = new T.Shape(); s.moveTo(-.42, -.55); s.lineTo(.62, 0); s.lineTo(-.42, .55); s.closePath();
    const ph = grp(slab(2.5, 4.7, .3, .42, INK), at(slab(2.2, 4.4, .05, .32, W), 0, .15, .2), at(slab(.8, .16, .04, .07, INK), 0, 4.2, .26), at(slab(1.8, .85, .04, .16, '#e4dcf3'), 0, .4, .26));
    const disc = cyl(.85, .85, .16, Y, 40); disc.rotation.x = Math.PI / 2; ph.add(at(disc, 0, 2.6, .3), at(mesh(new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }), INK), -.03, 2.6, .38)); ph.children.at(-1).scale.setScalar(.72); ph.rotation.x = -.1; put(3, ph, 4.6, -2.2, 0, 0);
    idle.push(t => { const k = 1 + Math.sin(t * 2.4) * .05; disc.scale.set(k, 1, k); });
    put(3, grp(at(pawn('#eda186'), -.5, 0, 0), at(pawn(W, .9), .7, 0, .35), at(pawn(Y, .85), .1, 0, -1)), 8.3, -3, .1, 1);
    const it = grp(); [0, 1].forEach(k => { const a = mesh(new T.TorusGeometry(1, .17, 12, 40, Math.PI * .78), k ? W : Y), h = cyl(0, .4, .62, k ? W : Y, 20), e = Math.PI * .78; at(h, Math.cos(e) - .2, Math.sin(e) - .22, 0); h.rotation.z = e; const g = grp(a, h); g.rotation.z = k * Math.PI; it.add(g); });
    const its = grp(at(it, 0, 1.65)); put(3, its, 7.6, 4.4, .2, 2); idle.push(t => { it.rotation.z = -t * .7; });
    [[1, -5.2, .6, W], [1.2, -2.6, .5, '#cbbde6'], [1.6, 4.9, .6, '#cbbde6'], [3, 5.4, .45, W], [9.3, -5.4, .5, '#cbbde6']].forEach(([x, z, r, c], k) => put(3, round(r, c), x, z, .05 * k));
    cloud(7, 5.2, -5.4, 3, .8); }
  // 5 Livrer : colis, code, fusée
  let rocket, flame, puffs = [];
  { put(4, grp(slab(1.9, 1.5, 1.8, .1, '#dcb383'), at(box(.4, 1.62, 1.92, Y), 0, .77, 0), at(slab(.7, .45, .04, .06, W), -.5, .3, .96)), 2.2, -2.6, 0, 0);
    const bar = (l, x, y, r, c = W) => { const b = slab(.26, l, .26, .1, c); b.geometry.translate(0, -l / 2, 0); b.rotation.z = r; return at(b, x, y, 0); };
    put(4, grp(at(slab(4.1, .22, .9, .08, '#55526a'), 0, 0, 0), bar(1.15, -1.3, 1.65, -.75), bar(1.15, -1.3, .92, .75), bar(1.9, 0, 1.3, -.28, Y), bar(1.15, 1.3, 1.65, .75), bar(1.15, 1.3, .92, -.75)), 3.4, 4.4, .1, 1);
    const hull = mesh(new T.LatheGeometry([[.42, 0], [.62, .5], [.72, 1.1], [.7, 1.7], [.55, 2.3], [.3, 2.8], [0, 3.15]].map(p => new T.Vector2(...p)), 36), W); hull.material = new T.MeshStandardMaterial({ color: W, side: T.DoubleSide });
    const nose = mesh(new T.LatheGeometry([[.57, 2.27], [.32, 2.8], [0, 3.2]].map(p => new T.Vector2(...p)), 36), Y);
    const port = mesh(new T.TorusGeometry(.26, .08, 12, 28), INK), eye = cyl(.25, .25, .06, '#9ccbe0', 28); eye.rotation.x = Math.PI / 2;
    rocket = grp(hull, nose, at(port, 0, 1.6, .7), at(eye, 0, 1.6, .68));
    for (let k = 0; k < 3; k++) { const f = slab(.7, 1, .12, .14, '#eda186'); f.geometry.translate(.75, 0, 0); f.rotation.y = k * Math.PI * 2 / 3 + .5; rocket.add(at(f, 0, -.1, 0)); }
    flame = grp(at(mesh(new T.ConeGeometry(.4, 1.5, 20), Y), 0, -.75), at(mesh(new T.ConeGeometry(.24, .9, 20), W), 0, -.45)); flame.children.forEach(m => { m.rotation.x = Math.PI; m.castShadow = false; m.material = new T.MeshBasicMaterial({ color: m.material.color }); }); rocket.add(flame);
    at(rocket, 0, .55, 0); const pad = grp(at(cyl(1.35, 1.5, .28, '#66637a', 40), 0, .14), at(cyl(1, 1, .06, Y, 40), 0, .3));
    for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28, p = at(ball(.5, W), Math.cos(a) * .9, .4, Math.sin(a) * .9); p.scale.setScalar(.001); puffs.push([p, a]); pad.add(p); }
    put(4, grp(pad, rocket), 7.9, -.7, .2, 2);
    for (let k = 0; k < 16; k++) { const s = ball(.07, k % 3 ? W : Y); s.material = new T.MeshBasicMaterial({ color: k % 3 ? W : Y }); s.castShadow = false; at(s, 0, 1.6 + (k * 1.7) % 3.4, 0); put(4, s, (k * 3.7) % 9.4 + .3, -5.8 + (k * 2.3) % 3, .02 * k); idle.push(t => s.scale.setScalar(.7 + .6 * Math.abs(Math.sin(t * 1.4 + k)))); }
    const fl = new T.PlaneGeometry(1.5, .9, 12, 1), fm = new T.Mesh(fl, new T.MeshStandardMaterial({ color: '#eda186', side: T.DoubleSide })); fm.castShadow = true; at(fm, .8, 2.5, 0);
    put(4, grp(at(cyl(.07, .07, 3, W, 10), 0, 1.5), fm), 5.4, -3.6, .15); idle.push(t => { const p = fl.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getX(k) * 3 - t * 5) * .12 * (p.getX(k) + .75)); p.needsUpdate = true; }); }

  /* ── le repère : le lion ── */
  const pin = new T.Group(), head = new T.Group(); scene.add(pin); pin.add(head); head.rotation.order = 'YXZ';
  { const drop = mesh(new T.LatheGeometry([[0, 0], [.16, .3], [.62, 1.15], [.86, 1.7], [.92, 2.1], [.82, 2.52], [.55, 2.85], [.2, 3], [0, 3.02]].map(p => new T.Vector2(...p)), 40), Y); head.add(drop);
    const face = new T.Mesh(new T.CircleGeometry(.72, 48), new T.MeshBasicMaterial({ color: '#fff', toneMapped: false })); at(face, 0, 2.08, .95); head.add(face);
    const img = new Image(); img.onload = () => { const k = document.createElement('canvas'); k.width = k.height = 512; const x = k.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 512); const h = 370, w = h * 268.46 / 361.68; x.drawImage(img, 256 - w / 2, 71, w, h); const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; face.material.map = t; face.material.needsUpdate = true; }; img.src = '/assets/img/logo-icon.svg'; }

  /* ── lumière et caméra ── */
  { // ciel doux : éclaire les creux et se reflète sur l'eau
    const sky = new T.Scene(), g = new T.SphereGeometry(50, 32, 24), p = g.attributes.position, col = new Float32Array(p.count * 3), a = new T.Color('#fdf8f2'), b = new T.Color('#d3e1ef'), d = new T.Color('#e6dacb'), c = new T.Color();
    for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 50; c.copy(a).lerp(y > 0 ? b : d, Math.abs(y)); col.set([c.r, c.g, c.b], k * 3); }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); sky.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    const lamp = new T.Mesh(new T.SphereGeometry(9, 20, 14), new T.MeshBasicMaterial({ color: new T.Color(9, 8, 6.6) })); lamp.position.set(-22, 32, 12); sky.add(lamp);
    const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(sky, .04).texture; scene.environmentIntensity = .82; pm.dispose(); }
  gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1;
  const sun = new T.DirectionalLight('#fff3e2', 2.1); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 4; sun.shadow.blurSamples = 8; scene.add(sun, sun.target);
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.VSMShadowMap;
  const small0 = innerWidth <= 900;
  const cam = new T.PerspectiveCamera(28, 1, 1, 400);
  // la table : reçoit l'ombre de la carte au début et à la fin
  const floor = new T.Mesh(new T.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), new T.ShadowMaterial({ color: '#6b5636', opacity: 0 })); floor.receiveShadow = true; scene.add(floor);
  let fine = small0 ? 1.75 : 2, slow = 0, seen = 0;
  let vw = 1, vh = 1, small = false;
  function size() {
    vw = canvas.clientWidth; vh = canvas.clientHeight; small = innerWidth <= 900;
    gl.setPixelRatio(Math.min(devicePixelRatio, fine)); gl.setSize(vw, vh, false); cam.aspect = vw / vh; cam.updateProjectionMatrix();
  }

  // pliage pour la position s ; renvoie les centres de volets
  const mid = vol.map(() => new T.Vector3());
  function fold(s, t) {
    let x = 0, y = 0; const end = clamp(s - 5);
    vol.forEach((g, i) => {
      const o = io(clamp((s - i) * 1.45)), shut = lerp(54 + Math.sin(t * .8 + i * .5) * 2, 80, clamp(s * 1.5));
      const a = lerp(lerp(shut, 5, o), 15, io(end)) * Math.PI / 180, sg = i % 2 ? -1 : 1;
      g.position.set(x, y, 0); g.rotation.z = sg * a;
      const dx = Math.cos(a) * PW, dy = Math.sin(a) * PW * sg;
      mid[i].set(x + dx / 2, y + dy / 2, 0); x += dx; y += dy;
    });
    let low = 0; vol.forEach(g => { low = Math.min(low, g.position.y); }); floor.position.y = Math.min(low, y) - TH - .05;
    floor.material.opacity = .26 * Math.max(1 - step(0, .5, s), step(5.5, 6, s)); floor.visible = floor.material.opacity > .003;
    return x;
  }

  /* ── une image ── */
  const look = new T.Vector3(), pos = new T.Vector3(), v = new T.Vector3(), tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  // cadrages : lacet, plongée (degrés), largeur et hauteur à faire tenir
  const VIEW = i => i === 0 ? { yaw: small ? 6 : 3, pit: 40, w: 31, h: 21 } : i === 6 ? (small ? { yaw: 58, pit: 38, w: 31, h: 27 } : { yaw: 22, pit: 42, w: 46, h: 27 })
    : { yaw: i % 2 ? -16 : -24, pit: 37, w: 14.5, h: 14 };
  const centre = (i, wide) => i === 0 ? v.set(wide / 2, 4, 0).clone() : i === 6 ? v.set(wide / 2, 1.2, 0).clone() : mid[i - 1].clone().add(v.set(0, 1.2, 0));
  function dist(q) {
    const tv = Math.tan(cam.fov * Math.PI / 360), uw = small ? .98 : .6, uh = small ? .5 : .82;
    return Math.max(q.w / (2 * tv * cam.aspect * uw), q.h / (2 * tv * uh));
  }
  let at0 = -1, sky0 = ''; const c0 = new T.Color(), stick = root.querySelector('.mp-stick');
  function panel(n) {
    if (n === at0) return; at0 = n; root.dataset.at = n;
    panels.forEach((p, i) => { p.classList.toggle('on', i === n); p.classList.toggle('past', i < n); });
    btns.forEach((b, i) => { b.classList.toggle('on', i + 1 === n); b.toggleAttribute('aria-current', i + 1 === n); });
  }
  function frame(s, t) {
    const wide = fold(s, t); map.updateMatrixWorld(true);
    const i = Math.min(5, Math.floor(s)), k = s - i, a = VIEW(i), b = VIEW(i + 1), hop = Math.sin(k * Math.PI);
    look.copy(centre(i, wide)).lerp(centre(i + 1, wide), k);
    const yaw = (lerp(a.yaw, b.yaw, k) + tilt.x * 6 + Math.sin(t * .22) * 1.6) * Math.PI / 180, pit = (lerp(a.pit, b.pit, k) - tilt.y * 4 - hop * 4) * Math.PI / 180, d = lerp(dist(a), dist(b), k) * (1 + hop * .14);
    pos.set(Math.sin(yaw) * Math.cos(pit), Math.sin(pit), Math.cos(yaw) * Math.cos(pit)).multiplyScalar(d);
    cam.position.copy(look).add(pos); cam.lookAt(look);
    // la carte laisse la place au texte : à gauche sur grand écran, en bas sur téléphone
    cam.setViewOffset(vw, vh, small ? 0 : -vw * (s > 5 ? lerp(.17, .15, k) : .17), small ? vh * .2 : -vh * .0, vw, vh);
    sun.target.position.copy(look); sun.position.copy(look).add(v.set(lerp(-3, -13, clamp(s)), 26, 15));
    const r = lerp(i === 0 || i === 6 ? 30 : 15, i + 1 === 6 ? 30 : 15, k), sc = sun.shadow.camera;
    if (Math.abs(sc.right - r) > .01) { sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 1; sc.far = 80; sc.updateProjectionMatrix(); }

    const far = i => s < 5.02 && s - i > 2.05;
    const rise = i => io(clamp((s - i - .3) / .6));
    vol.forEach((g, i) => { const e = rise(i); g.userData.hill.scale.y = Math.max(.001, e); g.userData.hill.visible = e > 0; });
    seeds.forEach(([m, i]) => { const e = rise(i); m.visible = e > .01 && !far(i); m.scale.y = Math.max(.001, e); });
    // les objets se redressent comme dans un livre pop-up
    pops.forEach(p => {
      const q = clamp((s - p.i - .4 - p.delay * .7) / .46); p.g.visible = q > 0 && !far(p.i); if (!p.g.visible) return;
      const e = back(q); p.g.scale.set(lerp(.6, 1, e), Math.max(.001, e), lerp(.6, 1, e)); p.g.rotation.x = (1 - e) * -1.1;
      p.hop = Math.max(0, p.hop - dt * 1.5); const h = p.hop; p.g.position.y = .02 + p.y * rise(p.i) + Math.abs(Math.sin(h * Math.PI * 2)) * h * 1.1;
    });
    idle.forEach(f => f(t));

    // le repère avance d'un arrêt au suivant
    const q = clamp(s - .5, 0, 4.999), n = Math.min(4, Math.floor(q)), f = clamp(q - n, 0, 1), g = vol[n];
    trail.forEach((m, j) => m.geometry.setDrawRange(0, Math.round(260 * clamp(q - j) * (j === 4 ? .86 : 1)) * 6));
    WAY[n].getPointAt(n === 4 ? f * .86 : f, v); g.localToWorld(v); pin.position.copy(v);
    const show = back(clamp((s - .45) / .3)); pin.visible = show > 0;
    pin.scale.setScalar(Math.max(.001, show * lerp(1, 1.35, clamp(s - 5)))); const run = 4 * (s % 1) * (1 - s % 1); head.position.y = .16 + (Math.sin(t * 1.7) + 1) * .09 + (s > .5 ? run * .5 : 0);
    head.rotation.x = -.42; head.rotation.y = Math.atan2(cam.position.x - v.x, cam.position.z - v.z); head.rotation.z = (s > .5 && s < 5 ? -run * .16 : 0) + Math.sin(t * 1.3) * .03;

    // décollage sur la vue d'ensemble
    const fly = clamp((s - 5.25) / .75), idleFly = Math.sin(t * 1.5) * .25 * fly;
    rocket.position.y = .55 + fly * fly * 5.2 + idleFly; rocket.rotation.z = -fly * .22; flame.visible = fly > .01; flame.scale.set(1, .8 + Math.sin(t * 38) * .16 + fly * .5, 1);
    puffs.forEach(([p, a], j) => { const e = Math.sin(clamp(fly * 1.4) * Math.PI * .75); p.scale.setScalar(Math.max(.001, e * (.8 + (j % 3) * .25))); p.position.set(Math.cos(a) * (.7 + fly * 1.1), .4, Math.sin(a) * (.7 + fly * 1.1)); });
    c0.copy(SKY[i]).lerp(SKY[i + 1], k); const css = '#' + c0.getHexString(); if (css !== sky0) stick.style.setProperty('--sky', sky0 = css);
    panel(Math.round(s)); nav.style.setProperty('--p', clamp((s - 1) / 5).toFixed(4));
    gl.render(scene, cam);
  }

  /* ── repères, survols, clics ── */
  nav.innerHTML = NAMES.map((n, i) => `<button type="button" aria-label="Étape ${i + 1} : ${n}"><i></i>${n}</button>`).join('');
  const btns = [...nav.children]; btns.forEach((b, i) => b.addEventListener('click', () => goTo(i + 1)));
  root.querySelectorAll('.mp-out li').forEach(li => { const [i, k] = li.dataset.o.split('-'), hop = () => { props[i][k].hop = 1; }; li.addEventListener('pointerenter', hop); li.addEventListener('click', hop); });
  const ray = new T.Raycaster(), m2 = new T.Vector2();
  const pick = e => { const r = canvas.getBoundingClientRect(); m2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(m2, cam); const h = ray.intersectObjects(vol, true).find(h => h.object.visible); if (!h) return null; let o = h.object; while (o && !vol.includes(o)) { const p = pops.find(p => p.g === o); if (p) return { p, i: p.i }; o = o.parent; } return { i: vol.indexOf(o) }; };
  canvas.addEventListener('click', e => { const h = pick(e); if (!h) return; if (at0 === 6 || at0 === 0) goTo(h.i + 1); else if (h.p) h.p.hop = 1; else if (h.i + 1 !== at0) goTo(h.i + 1); });
  let probe = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return; tilt.tx = e.clientX / innerWidth * 2 - 1; tilt.ty = e.clientY / innerHeight * 2 - 1;
    if (e.target !== canvas || performance.now() - probe < 90) return; probe = performance.now(); const h = pick(e); canvas.classList.toggle('hit', !!h && (at0 === 6 || at0 === 0 || !!h.p));
  }, { passive: true });

  /* ── boucle, seulement quand la carte est à l'écran ── */
  let u = null, vel = 0, raf = 0, last = 0, dt = .016;
  function tick(now) {
    raf = requestAnimationFrame(tick);
    // appareil modeste : on baisse la finesse plutôt que la fluidité
    if (last && ++seen > 30) { slow += ((now - last > 21 ? 1 : 0) - slow) * .04; if (slow > .5 && fine > 1) { fine = Math.max(1, Math.min(fine, devicePixelRatio) - .3); slow = 0; seen = 0; size(); } }
    dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    const to = scrollU(); if (u === null) u = to;
    // ressort amorti : la caméra accélère et freine sans à-coup
    for (let k = 0; k < 2; k++) { vel += ((to - u) * 42 - vel * 13) * dt / 2; u += vel * dt / 2; }
    tilt.x += (tilt.tx - tilt.x) * (1 - Math.exp(-dt * 2.4)); tilt.y += (tilt.ty - tilt.y) * (1 - Math.exp(-dt * 2.4));
    frame(toS(u), now / 1000);
  }
  size(); new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(tick); } }).observe(root);
  canvas.addEventListener('webglcontextlost', () => { cancelAnimationFrame(raf); root.classList.add('flat'); });
  requestAnimationFrame(() => root.classList.add('ready'));
  if (/^#etape-[1-5]$/.test(location.hash)) goTo(+location.hash.slice(-1));
}
