// ---------------------------------------------------------------- SETS (all new to the series). Ground at y 0; the table at the origin unless noted
const seaMat = (c = 0x2a8ab8, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.18, metalness: 0.1, envMapIntensity: 1.4, flatShading: false, ...o });
function seaPlane(sc, c, y = -0.05, s = 400, o) { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s, 60, 60), seaMat(c, o)); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; sc.add(m); return m; }
function waves(m, O, a = 0.06) { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, a * Math.sin(x * 0.35 + O * 1.4) + a * 0.6 * Math.cos(y * 0.5 + O * 1.1)); } p.needsUpdate = true; m.geometry.computeVertexNormals(); }
function flatGround(sc, col, w = 60, d = 60, y = 0, o = {}) { const m = rbox(w, 0.1, d, mat(col, { roughness: 0.95, ...o }), 0, y - 0.05, 0); m.receiveShadow = true; m.castShadow = false; sc.add(m); return m; }
function palm(x, z, s = 1, sc) { const g = grp(x, 0, z, sc); const tr = mat(0x8a6a44, { roughness: 0.9 }); for (let i = 0; i < 6; i++) g.add(cyl(0.12 - i * 0.008, 0.13 - i * 0.008, 0.62, tr, i * 0.06, 0.3 + i * 0.6, 0, 10));
  const lf = mat(0x3a8a3a, { roughness: 0.7 }); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283; const f = rbox(1.8, 0.05, 0.36, lf, Math.cos(a) * 0.8 + 0.36, 3.7, Math.sin(a) * 0.8); f.rotation.set(0, -a, -0.45); g.add(f); } g.scale.setScalar(s); return g; }
function seaGrape(x, z, sc) { const g = grp(x, 0, z, sc); const tr = mat(0x6a5038, { roughness: 0.9 }); const t1 = cyl(0.16, 0.24, 2.2, tr, 0, 1.1, 0, 10); t1.rotation.z = 0.15; g.add(t1); const t2 = cyl(0.1, 0.14, 1.4, tr, 0.4, 2.1, 0.1, 10); t2.rotation.z = -0.6; g.add(t2);
  const r = rnd(5); for (let i = 0; i < 16; i++) { const l = ball(0.55 + r() * 0.4, mat([0x3f8a3a, 0x4e9a40, 0x2f7a34][i % 3], { roughness: 0.75 }), (r() - 0.5) * 3.2, 2.5 + r() * 1.3, (r() - 0.5) * 2.4, undefined, 12); l.scale.y = 0.7; g.add(l); } return g; }
function boat(x, z, ry, col, sc) { const g = grp(x, 0, z, sc); g.rotation.y = ry; g.add(rbox(1.2, 0.5, 4.2, mat(col, { roughness: 0.6 }), 0, 0.3, 0)); g.add(rbox(1.0, 0.1, 4.0, mat(0xf4f4f0), 0, 0.58, 0)); g.add(rbox(1.24, 0.12, 4.24, mat(0xf4f4f0), 0, 0.12, 0)); return g; }
function building(sc, x, z, w, h, d, col, seed) { const b = grp(x, 0, z, sc); b.add(rbox(w, h, d, mat(col, { roughness: 0.85 }), 0, h / 2, 0)); const t = windowsTex(seed, 0.55); const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.86, h * 0.8), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, emissive: 0x332211, emissiveIntensity: 0.25 })); m.position.set(0, h * 0.5, d / 2 + 0.01); b.add(m); return b; }
function car(col, x, z, ry, sc) { const g = grp(x, 0, z, sc); g.rotation.y = ry; g.add(rbox(1.9, 0.6, 4.0, mat(col, { roughness: 0.35, metalness: 0.4 }), 0, 0.55, 0)); g.add(rbox(1.6, 0.55, 2.0, mat(0x9fc8e8, { roughness: 0.1, metalness: 0.3 }), 0, 1.1, -0.2));
  [[-0.95, 1.3], [0.95, 1.3], [-0.95, -1.3], [0.95, -1.3]].forEach(([a, b]) => { const w = cyl(0.34, 0.34, 0.25, mat(0x15151a), a, 0.34, b, 16); w.rotation.z = Math.PI / 2; g.add(w); }); return g; }

// ===== BEACH: a wobbly wooden table under a sea-grape tree, fishing boats, late-afternoon backlight =====
{ const sc = new THREE.Scene(); sc.background = new THREE.Color(0xf2c890); sc.fog = new THREE.Fog(0xf6d8a8, 30, 120);
  const key = lightRig(sc, { env: 0.6, sky: 0xffe8c8, ground: 0xd8b880, hemi: 0.75, keyC: 0xffd8a0, key: 1.7, keyPos: [-6, 7, -12], R: 9, target: [0, 0, 0], rim: 0.6, rimC: 0xfff0d0, rimPos: [8, 6, 10] });
  sc.add(skyDome('#7ab0e0', '#f6c890', '#ffe0b0', 160));
  flatGround(sc, 0xe8d0a0, 80, 30, 0, { roughness: 1 }).position.z = 4; const sea = seaPlane(sc, 0x2a9ab8, -0.06); sea.position.z = -40;
  seaGrape(-2.6, -1.6, sc); palm(4.5, -4, 1.1, sc); palm(-6.5, -6, 0.9, sc);
  boat(-4.5, -9, 0.5, 0x2a7ad8, sc); boat(3.8, -11, -0.3, 0xe8a020, sc); boat(9, -14, 0.2, 0x2ab87a, sc);
  const k = tableFour(sc, { col: 0xa8784a }); const pel = makePelican(); sc.add(pel); pel.visible = false;
  S.beach = { sc, key, sea, pel, ...k };
}
// ===== BUS: the back of a city bus (interior); the four on the back seats, a plywood board across their knees =====
{ const sc = new THREE.Scene(); sc.background = new THREE.Color(0xbfe4ff);
  const key = lightRig(sc, { env: 0.75, sky: 0xeaf6ff, ground: 0x8a8a80, hemi: 0.9, keyC: 0xfff4e0, key: 1.0, keyPos: [6, 8, 2], R: 8, target: [0, 0, 0], rim: 0.4, rimC: 0xcfe8ff, rimPos: [-6, 4, 6] });
  const L = 12, Wd = 2.6, Hh = 2.5, z0 = -1.6;   // the bus runs along z: the back wall at z0, the driver end at z0 + L
  const shell = grp(0, 0, 0, sc); shell.add(rbox(Wd, 0.1, L, mat(0x4a4a50), 0, -0.05, z0 + L / 2)); shell.add(rbox(Wd, 0.1, L, mat(0xe8e8e0), 0, Hh, z0 + L / 2));
  shell.add(rbox(Wd, Hh, 0.1, mat(0xf2c23a), 0, Hh / 2, z0 - 0.05));
  for (const sx of [-1, 1]) { shell.add(rbox(0.1, 0.9, L, mat(0xf2c23a), sx * Wd / 2, 0.45, z0 + L / 2)); shell.add(rbox(0.1, 0.4, L, mat(0xf2c23a), sx * Wd / 2, Hh - 0.2, z0 + L / 2));
    const win = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.2), new THREE.MeshBasicMaterial({ color: 0xcfeeff, toneMapped: false })); win.position.set(sx * (Wd / 2 - 0.02), 1.5, z0 + L / 2); win.rotation.y = -sx * Math.PI / 2; shell.add(win); }
  const rw = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.9), new THREE.MeshBasicMaterial({ color: 0xd8f0ff, toneMapped: false })); rw.position.set(0, 1.65, z0 + 0.01); shell.add(rw);
  for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) { const zz = z0 + 2.6 + i * 1.4; shell.add(rbox(0.85, 0.12, 0.5, mat(0x2a4a8a), sx * 0.8, 0.45, zz)); shell.add(rbox(0.85, 0.6, 0.1, mat(0x2a4a8a), sx * 0.8, 0.8, zz - 0.25)); }
  for (let i = 0; i < 4; i++) shell.add(cyl(0.025, 0.025, Hh, mat(0xd8d8d8, { metalness: 0.8, roughness: 0.3 }), (i % 2 ? 0.45 : -0.45), Hh / 2, z0 + 3.3 + i * 2.2, 8));
  // the four: hero and Bigga face each other across the aisle; a plywood board on their knees (no legs)
  const k = tableFour(sc, { c: [0, 0, 0.1], col: 0xc8a878, noLegs: true, ty: 0.7, ts: 0.55, noStools: true, seats: { hero: [0.06, -0.98, 0], des: [0, 0.98, Math.PI], pearl: [1.02, 0, -Math.PI / 2], bigga: [-1.08, 0, Math.PI / 2] } });
  k.benches = [['hero', 0.06, -0.98], ['des', 0, 0.98], ['pearl', 1.02, 0], ['bigga', -1.08, 0]].map(([w, x, z]) => { const b = rbox(0.5, 0.34, 0.5, mat(0x2a4a8a, { roughness: 0.8 }), x, 0.17, z); b.scale.y = { bigga: 0.94, des: 0.84 }[w] || 1; b.position.y = 0.17 * b.scale.y; sc.add(b); return b; });
  const riders = [0, 1, 2].map(i => { const P = extra(i + 3); sc.add(P.root); return P; });
  S.bus = { sc, key, shell, riders, z0, L, ...k };
}
// ===== STREET: the bus from outside (the wheelie), a Kingston street =====
{ const sc = new THREE.Scene(); sc.background = new THREE.Color(0x9fd0f4); sc.fog = new THREE.Fog(0xbfe0f8, 40, 150);
  const key = lightRig(sc, { env: 0.6, sky: 0xdff2ff, ground: 0x8a8070, hemi: 0.7, keyC: 0xfff0d0, key: 1.6, keyPos: [10, 14, 8], R: 14, target: [0, 0, 0], rim: 0.5, rimC: 0xffe0b0, rimPos: [-10, 6, -10] });
  sc.add(skyDome('#5fa8e8', '#9fd0f4', '#e8f4ff', 180)); flatGround(sc, 0x55555c, 200, 12); flatGround(sc, 0xb8b0a0, 200, 30, 0.08).position.z = -21;
  for (let i = -8; i < 8; i++) sc.add(rbox(2, 0.02, 0.18, mat(0xf4f4f0), i * 5, 0.01, 0));
  [[-30, 0xe8c87a], [-18, 0x7ab8e8], [-6, 0xe88a7a], [6, 0xa8d87a], [18, 0xf4e0b0], [30, 0xd8a8e8]].forEach(([x, c], i) => building(sc, x, -12, 10, 6 + (i % 3) * 3, 6, c, i + 2));
  const bus = grp(0, 0, 2.2, sc); const body = grp(0, 0, 0, bus); bus.body = body;   // pivots on the rear axle (x = -4.3)
  body.add(rbox(11, 2.6, 2.6, mat(0xf2c23a, { roughness: 0.45 }), 0, 1.75, 0)); body.add(rbox(11.02, 0.5, 2.62, mat(0x2a7a3a, { roughness: 0.5 }), 0, 1.0, 0));
  const glass = mat(0x2a3a4a, { roughness: 0.05, metalness: 0.4 }); for (let i = 0; i < 7; i++) body.add(rbox(1.2, 0.9, 2.64, glass, -4.2 + i * 1.45, 2.3, 0)); body.add(rbox(0.06, 1.3, 2.3, mat(0x9fc8e8, { roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.55 }), 5.52, 2.1, 0));
  bus.wheels = [[-3.6, 1.2], [-3.6, -1.2], [3.6, 1.2], [3.6, -1.2]].map(([x, z]) => { const w = cyl(0.55, 0.55, 0.4, mat(0x15151a), x, 0.55, z, 18); w.rotation.x = Math.PI / 2; body.add(w); return w; });
  const drv = makeDriver(); body.add(drv.root); drv.root.position.set(4.6, 0.55, -0.4); drv.root.rotation.y = Math.PI / 2;
  [[-20, 0xd83a3a, 4.5], [24, 0x3a6ad8, -2.5]].forEach(([x, c, z]) => car(c, x, z, Math.PI / 2, sc));
  S.street = { sc, key, bus, drv };
}
// ===== HALL: a nine-night wake in a church hall at night. Mr Ellis's photo on an easel, candles, curry goat on trestle tables =====
{ const sc = new THREE.Scene(); sc.background = new THREE.Color(0x1a1410);
  const key = lightRig(sc, { env: 0.35, sky: 0xffd8a8, ground: 0x3a2a1a, hemi: 0.45, keyC: 0xffd0a0, key: 0.8, keyPos: [3, 7, 6], R: 9, target: [0, 0, -1], rim: 0.35, rimC: 0xffb070, rimPos: [-6, 4, -6] });
  flatGround(sc, 0x7a5030, 20, 20); sc.add(rbox(20, 5, 0.2, mat(0xe8dcc0, { roughness: 0.9 }), 0, 2.5, -4)); sc.add(rbox(0.2, 5, 20, mat(0xe0d4b8, { roughness: 0.9 }), -6, 2.5, 0));
  for (let i = 0; i < 3; i++) sc.add(rbox(1.2, 2.2, 0.1, mat(0x6a3a2a), -4 + i * 4, 2.6, -3.88)).children;
  const ellisTex = ctex(256, 320, (g, w, h) => { g.fillStyle = '#c8a878'; g.fillRect(0, 0, w, h); g.fillStyle = '#6a8ab0'; g.fillRect(14, 14, w - 28, h - 28); g.fillStyle = '#5a3622'; g.fillRect(78, 70, 100, 110); g.fillStyle = '#2a1a10'; g.fillRect(78, 60, 100, 26); g.fillStyle = '#fff'; g.fillRect(98, 110, 18, 14); g.fillRect(140, 110, 18, 14); g.fillStyle = '#111'; g.fillRect(104, 112, 8, 10); g.fillRect(146, 112, 8, 10);
    g.fillStyle = '#fff'; g.fillRect(104, 150, 48, 10); g.fillStyle = '#2a4a8a'; g.fillRect(60, 180, 136, 110); g.fillStyle = '#111'; g.font = '700 22px InterW, Arial'; g.textAlign = 'center'; g.fillText('MR ELLIS', w / 2, h - 22); });
  const easel = grp(2.1, 0, -1.6, sc); [[-0.3, 0.15], [0.3, 0.15], [0, -0.35]].forEach(([x, z]) => { const l = rbox(0.05, 1.9, 0.05, mat(0x5a3a22), x, 0.95, z); l.rotation.x = z < 0 ? -0.2 : 0.1; easel.add(l); });
  const photo = grp(0, 1.25, 0.2, easel); photo.add(rbox(0.66, 0.82, 0.05, mat(0x8a6a3a, { metalness: 0.4, roughness: 0.4 }))); const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.72), new THREE.MeshStandardMaterial({ map: ellisTex, roughness: 0.7 })); pic.position.z = 0.03; photo.add(pic);
  const candles = [[1.4, -1.3], [2.8, -1.3], [1.7, -0.9], [2.5, -0.9], [-2.2, -2.6], [-1.2, -2.6], [3.6, -2.5]].map(([x, z], i) => { const g = grp(x, 0, z, sc); g.add(cyl(0.09, 0.09, 0.08, mat(0x8a6a3a, { metalness: 0.5 }), 0, 0.82, 0, 12)); g.add(rbox(0.28, 0.78, 0.28, mat(0x4a2a1a), 0, 0.39, 0)); g.add(cyl(0.04, 0.04, 0.26, mat(0xf4ecd8), 0, 0.99, 0, 10));
    g.flame = practical(sc, x, 1.18, z, 0xffb050, { r: 0.035, i: 2.2, d: 4, bokeh: 0.35 }); return g; });
  const trestles = [[-3, 0.8], [-3, 2.6]].map(([x, z]) => { const t = grp(x, 0, z, sc); t.add(rbox(2.4, 0.06, 0.9, mat(0xf4f4f0), 0, 0.78, 0)); [[-1, -0.35], [1, -0.35], [-1, 0.35], [1, 0.35]].forEach(([a, b]) => t.add(rbox(0.05, 0.76, 0.05, mat(0x888888, { metalness: 0.6 }), a, 0.38, b))); return t; });
  const plates = []; trestles.forEach(t => { for (let i = 0; i < 4; i++) { const p = grp(t.position.x - 0.9 + i * 0.6, 0.82, t.position.z, sc); p.add(cyl(0.16, 0.13, 0.025, mat(0xffffff, { roughness: 0.3 }), 0, 0, 0, 18)); p.add(ball(0.09, mat(0xa8542a), 0, 0.03, 0, undefined, 10)).children; p.home = p.position.clone(); plates.push(p); } });
  const mourners = [0, 1, 2, 3].map(i => { const P = extra(i, { hood: 0x15151a, hoodD: 0x15151a }); sc.add(P.root); return P; });
  const pst = makePastor(); sc.add(pst.root);
  const k = tableFour(sc, { c: [0, 0, 0.2], col: 0x6a4a2a });
  S.hall = { sc, key, photo, easel, candles, plates, mourners, pst, ...k };
}
// ===== AIRPORT: the tarmac by the runway; the table on a baggage cart; planes waiting in a line =====
function jet(sc, x, z, ry, s = 1, col = 0xf4f4f6) { const g = grp(x, 0, z, sc); g.rotation.y = ry; const m = mat(col, { roughness: 0.35, metalness: 0.2 }), tail = mat(0x1a8a4a, { roughness: 0.4 });
  const f = cyl(1.3, 1.3, 26, m, 0, 2.6, 0, 20); f.rotation.x = Math.PI / 2; g.add(f); const nose = cone(1.3, 3, m, 0, 2.6, 14.5, 20); nose.rotation.x = Math.PI / 2; g.add(nose);
  g.add(rbox(28, 0.3, 4.4, m, 0, 2.2, 0)); g.add(rbox(0.3, 4.2, 3.2, tail, 0, 5.4, -11.5)); g.add(rbox(9, 0.25, 2.2, m, 0, 3.0, -11.6));
  for (const sx of [-1, 1]) { const e = cyl(0.9, 0.9, 3.4, mat(0xd8d8dc, { metalness: 0.6, roughness: 0.3 }), sx * 6.5, 1.3, 1.2, 18); e.rotation.x = Math.PI / 2; g.add(e); }
  g.add(rbox(2.4, 0.5, 0.1, mat(0x15202a, { roughness: 0.05 }), 0, 3.3, 14.2)); g.scale.setScalar(s); return g; }
{ const sc = new THREE.Scene(); sc.background = new THREE.Color(0xa8d8f8); sc.fog = new THREE.Fog(0xc8e8ff, 60, 260);
  const key = lightRig(sc, { env: 0.65, sky: 0xe8f6ff, ground: 0x7a7a72, hemi: 0.75, keyC: 0xfff4dc, key: 1.6, keyPos: [12, 16, 6], R: 10, target: [0, 0, 0], rim: 0.5, rimC: 0xffe8c8, rimPos: [-10, 6, -12] });
  sc.add(skyDome('#4a98e0', '#a8d8f8', '#eaf6ff', 300)); flatGround(sc, 0x5a5a60, 400, 400); flatGround(sc, 0x3a3a40, 400, 24, 0.02).position.z = -18;
  for (let i = -20; i < 20; i++) sc.add(rbox(6, 0.02, 0.5, mat(0xf4f4f0), i * 12, 0.04, -18));
  const planes = [jet(sc, -6, -40, Math.PI / 2 - 0.2, 0.9), jet(sc, 30, -46, Math.PI / 2, 0.9, 0xf4e8e0), jet(sc, 68, -52, Math.PI / 2, 0.9)];
  const cart = grp(0, 0, 0.1, sc); cart.add(rbox(1.5, 0.12, 1.5, mat(0x2a6ad8, { roughness: 0.5 }), 0, 0.3, 0)); [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]].forEach(([x, z]) => { const w = cyl(0.13, 0.13, 0.1, mat(0x15151a), x, 0.13, z, 12); w.rotation.z = Math.PI / 2; cart.add(w); });
  const bagC = [0xd83a3a, 0x2a2a30, 0x3a8a5a, 0xe8a020, 0x7a3ab0, 0x2a6ad8]; const bags = [...Array(10)].map((_, i) => { const b = grp(2.6 + (i % 3) * 0.75, 0, -1.4 + Math.floor(i / 3) * 0.8, sc); const h = 0.5 + (i % 2) * 0.15; b.add(rbox(0.6, h, 0.28, mat(bagC[i % 6], { roughness: 0.5 }), 0, h / 2, 0)); b.add(rbox(0.2, 0.06, 0.06, mat(0x111111), 0, h + 0.03, 0)); b.home = b.position.clone(); return b; });
  const clothes = [...Array(24)].map((_, i) => { const c = rbox(0.34, 0.02, 0.26, mat([0xffffff, 0xff6ad8, 0x3ab8ff, 0xffd23a, 0x6aff8a][i % 5], { roughness: 0.9 })); c.visible = false; sc.add(c); return c; });
  const k = tableFour(sc, { col: 0x8a8a90, metal: true });
  S.airport = { sc, key, planes, bags, clothes, cart, ...k };
}
// ===== FARM: a misty Blue Mountains coffee farm; the table on a terrace; the valley falls away behind =====
{ const sc = new THREE.Scene(); sc.background = new THREE.Color(0xc8d8d0); sc.fog = new THREE.Fog(0xd0dcd4, 14, 90);
  const key = lightRig(sc, { env: 0.6, sky: 0xeaf4ee, ground: 0x4a5a3a, hemi: 0.85, keyC: 0xfff0dc, key: 1.2, keyPos: [6, 12, 8], R: 9, target: [0, 0, 0], rim: 0.5, rimC: 0xdff0ff, rimPos: [-8, 6, -10] });
  sc.add(skyDome('#8ab0c8', '#c8d8d0', '#e8eee8', 200)); flatGround(sc, 0x6a5a3a, 14, 10);
  const slope = rbox(60, 0.4, 60, mat(0x5a7a3a, { roughness: 0.95 }), 0, -8, -32); slope.rotation.x = -0.3; sc.add(slope);
  [[-30, -70, 22], [10, -80, 30], [40, -64, 20], [-60, -60, 26]].forEach(([x, z, h]) => { const m = cone(h * 0.9, h, mat(0x4a6a4a, { roughness: 1 }), x, h / 2 - 12, z, 7); sc.add(m); });
  const bushPts = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) bushPts.push([-12 + c * 3 + (r % 2) * 1.5, -4.5 - r * 3.2]);
  const bush = new THREE.InstancedMesh(new THREE.SphereGeometry(0.7, 10, 8), mat(0x2f6a2a, { roughness: 0.8 }), bushPts.length); const mtx = new THREE.Matrix4();
  bushPts.forEach(([x, z], i) => { const y = Math.tan(0.3) * (z + 3) - 0.1; mtx.compose(V([x, y + 0.5, z]), new THREE.Quaternion(), V([1, 0.9, 1])); bush.setMatrixAt(i, mtx); }); bush.castShadow = bush.receiveShadow = true; sc.add(bush);
  const NB = 420; const beans = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 6, 5), mat(0x5a2a14, { roughness: 0.5 }), NB); beans.castShadow = true; sc.add(beans); beans.visible = false;
  const k = tableFour(sc, { col: 0x8a5a32 });
  S.farm = { sc, key, bush, bushPts, beans, NB, ...k };
}
// ===== SQUARE: Half Way Tree, Kingston: the clock tower, shops, traffic. The ground is a grid of paving slabs that can ripple =====
{ const sc = new THREE.Scene(); sc.background = new THREE.Color(0xa8d0f0); sc.fog = new THREE.Fog(0xc8e0f4, 40, 160);
  const key = lightRig(sc, { env: 0.6, sky: 0xe0f0ff, ground: 0x8a8070, hemi: 0.75, keyC: 0xfff0d8, key: 1.6, keyPos: [10, 15, 9], R: 12, target: [0, 0, 0], rim: 0.5, rimC: 0xffe0b8, rimPos: [-10, 6, -10] });
  sc.add(skyDome('#5aa0e0', '#a8d0f0', '#eaf4ff', 200)); flatGround(sc, 0x6a6a70, 200, 200, -0.02);
  const N = 22, step = 1.4; const slabs = new THREE.InstancedMesh(rgeo(1.34, 0.12, 1.34), mat(0xc8b8a0, { roughness: 0.9 }), N * N); slabs.receiveShadow = true; sc.add(slabs);
  const slabPts = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) slabPts.push([(i - N / 2) * step, (j - N / 2) * step]);
  const tower = grp(-5, 0, -7, sc); tower.add(rbox(2.2, 9, 2.2, mat(0xe8dcc0, { roughness: 0.8 }), 0, 4.5, 0)); tower.add(rbox(2.6, 0.5, 2.6, mat(0xb85a3a), 0, 9.2, 0)); tower.add(cone(1.6, 1.6, mat(0xb85a3a), 0, 10.2, 0, 4));
  const clockTex = ctex(128, 128, (g, w, h) => { g.fillStyle = '#fbfbf6'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 5; g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.fillStyle = '#111'; g.fillRect(64 + Math.cos(a) * 48 - 3, 64 + Math.sin(a) * 48 - 3, 6, 6); } });
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.85, 32), new THREE.MeshStandardMaterial({ map: clockTex, roughness: 0.5 })); face.position.set(0, 7.6, 1.12); tower.add(face);
  const hands = [0.7, 0.5].map((l, i) => { const p = grp(0, 7.6, 1.15, tower); p.add(rbox(0.07, l, 0.03, mat(0x111111), 0, l / 2, 0)); return p; });
  [[-16, -14, 0xe8a87a], [-4, -18, 0x7ab8d8], [8, -15, 0xf4e0a0], [20, -14, 0xa8d87a], [16, 6, 0xe8c8f0], [-18, 4, 0xf0b8a0]].forEach(([x, z, c], i) => building(sc, x, z, 9, 7 + (i % 3) * 3, 6, c, i + 9));
  const cars = [[6, -4, 0.3, 0xd83a3a], [-8, 3, -1.2, 0x2a6ad8], [9, 5, 1.6, 0xf4f4f4], [-10, -3, 0.5, 0x2aa86a]].map(([x, z, ry, c]) => { const g = car(c, x, z, ry, sc); g.home = g.position.clone(); return g; });
  const k = tableFour(sc, { col: 0x9aa0a8, metal: true });
  const spare = makeTable({ col: 0x7a4a2a }); sc.add(spare); spare.visible = false;
  S.square = { sc, key, slabs, slabPts, tower, hands, cars, spare, ...k };
}
// ===== COAST: a coast road; the land cracks along x = 0 and the two halves drift apart with the sea between =====
{ const sc = new THREE.Scene(); sc.background = new THREE.Color(0x9fd0f0); sc.fog = new THREE.Fog(0xc0e0f4, 40, 200);
  const key = lightRig(sc, { env: 0.6, sky: 0xe0f0ff, ground: 0x6a7a5a, hemi: 0.75, keyC: 0xfff0d8, key: 1.6, keyPos: [-8, 14, 10], R: 12, target: [0, 0, 0], rim: 0.6, rimC: 0xffe0b8, rimPos: [10, 6, -10] });
  sc.add(skyDome('#4a98e0', '#9fd0f0', '#e8f6ff', 220)); const sea = seaPlane(sc, 0x1a7ab0, -1.2);
  const land = [-1, 1].map(sx => { const g = grp(0, 0, 0, sc); g.add(rbox(40, 2.4, 60, mat(0x7a8a4a, { roughness: 0.95 }), sx * 20.02, -1.2, -10)); g.add(rbox(40, 0.06, 7, mat(0x4a4a50, { roughness: 0.85 }), sx * 20.02, 0.03, 0));
    for (let i = 0; i < 8; i++) g.add(rbox(2, 0.02, 0.18, mat(0xf4f4f0), sx * (2 + i * 5), 0.07, 0));
    g.add(rbox(40, 2.3, 0.4, mat(0x5a4a3a), sx * 20, -1.2, 20.1)); palm(sx * 9, -6, 1.1, g); palm(sx * 15, -9, 0.9, g); return g; });
  const crackTex2 = ctex(64, 512, (g, w, h) => { g.fillStyle = '#0a0806'; g.beginPath(); g.moveTo(w / 2, 0); for (let y = 0; y <= h; y += 32) g.lineTo(w / 2 + (Math.sin(y * 0.09) * 18), y); for (let y = h; y >= 0; y -= 32) g.lineTo(w / 2 + (Math.sin(y * 0.09) * 18) + 6, y); g.fill(); });
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 60), new THREE.MeshBasicMaterial({ map: crackTex2, transparent: true, depthWrite: false })); crack.rotation.x = -Math.PI / 2; crack.position.set(0, 0.075, -10); crack.renderOrder = 3; sc.add(crack);
  const k = tableFour(sc, { col: 0xa8784a, legsIn: true, seats: { hero: [-0.62, -1.04, 0], bigga: [-1.12, 0.35, Math.PI / 2], pearl: [1.04, -0.3, -Math.PI / 2], des: [0.48, 1.0, Math.PI] } });
  S.coast = { sc, key, sea, land, crack, ...k };
}
// ===== NIGHT SEA: a small chunk of island floating on a calm sea; the full Moon low; the table taped back together =====
{ const sc = new THREE.Scene(); sc.background = new THREE.Color(0x070b1c); sc.fog = new THREE.Fog(0x0a1028, 40, 220);
  const key = lightRig(sc, { env: 0.35, sky: 0x8aa8ff, ground: 0x1a2030, hemi: 0.55, keyC: 0xc8d8ff, key: 1.0, keyPos: [5, 8, 9], R: 8, target: [0, 0, 0], rim: 0.9, rimC: 0x8ab0ff, rimPos: [-6, 10, -14] });
  const sea = seaPlane(sc, 0x0a1a3a, -0.5, 400, { roughness: 0.12 });
  const rock = grp(0, 0, 0, sc); rock.add(cyl(3.4, 2.6, 1.6, mat(0x4a3e34, { roughness: 1 }), 0, -0.82, 0, 9)); rock.add(cyl(3.42, 3.42, 0.12, mat(0x3a5a2a, { roughness: 1 }), 0, -0.05, 0, 9));
  const moon = grp(-6, 26, -120, sc); moon.add(new THREE.Mesh(new THREE.SphereGeometry(9, 32, 20), new THREE.MeshBasicMaterial({ color: 0xf4f0dc, toneMapped: false, fog: false })));
  const mg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,250,220,0.9)', 'rgba(200,210,255,0.25)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); mg.scale.setScalar(60); moon.add(mg); moon.home = moon.position.clone();
  const starG = new THREE.BufferGeometry(); const sp = []; const r = rnd(7); for (let i = 0; i < 600; i++) { const a = r() * 6.283, e = 0.08 + r() * 1.3; sp.push(Math.cos(a) * Math.cos(e) * 300, Math.sin(e) * 300, Math.sin(a) * Math.cos(e) * 300); } starG.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  sc.add(new THREE.Points(starG, new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, sizeAttenuation: false, fog: false })));
  const ring = makeRing(sc, false);
  const k = tableFour(sc, { col: 0x8a5a32 }); k.table.halves.forEach((h, i) => { h.add(rbox(0.12, 0.012, 1.0, mat(0xb8b8b0, { roughness: 0.5 }), (i ? 1 : -1) * 0.02, k.table.ty + 0.002, 0)); });   // duct tape down the join
  const lantern = practical(sc, 0.95, 1.25, -0.45, 0xffc070, { r: 0.06, i: 9, d: 7, bokeh: 0.4 });
  S.night = { sc, key, sea, rock, moon, ring, lantern, ...k };
}
