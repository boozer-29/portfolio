// ---------------------------------------------------------------- sets
const tileTex = (a, b, n = 8) => { const t = ctex(256, 256, (g, w, h) => { const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * s, j * s, s, s); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const woodT = (base, seed) => { const t = ctex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r2 = rnd(seed); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(0,0,0,${0.05 + r2() * 0.08})`; g.fillRect(0, i * 28 + 4, w, 3); } for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${r2() * 0.05})`; g.fillRect(r2() * w, r2() * h, 30 + r2() * 60, 2); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const rainTex = (() => { const t = ctex(256, 512, (g, w, h) => { g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, w, h); const r2 = rnd(77); for (let i = 0; i < 70; i++) { const x = r2() * w, y = r2() * h, l = 10 + r2() * 40; g.strokeStyle = `rgba(220,235,255,${0.25 + r2() * 0.4})`; g.lineWidth = 1 + r2() * 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y + l); g.stroke(); } for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(230,240,255,${0.3 + r2() * 0.4})`; g.beginPath(); g.arc(r2() * w, r2() * h, 1.5 + r2() * 3, 0, 7); g.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
function rainyWindow(w, h) { const g = grp(); const out = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: ctex(64, 256, (gg, ww, hh) => { const gr = gg.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#9fb2c8'); gr.addColorStop(0.6, '#6d7f96'); gr.addColorStop(1, '#3a4656'); gg.fillStyle = gr; gg.fillRect(0, 0, ww, hh); }), toneMapped: false })); g.add(out);
  const r = rainTex.clone(); r.needsUpdate = true; r.repeat.set(w / 2, h / 2); const rain = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: r, transparent: true, depthWrite: false, toneMapped: false })); rain.position.z = 0.02; g.add(rain); g.rain = r; return g; }
const GLASS = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, metalness: 0, transmission: 0, transparent: true, opacity: 0.16, envMapIntensity: 2.2, depthWrite: false });
function signTex(txt, bg, fg, w = 512, h = 128, font = '800 70px InterW, Arial') { return ctex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 4); }); }
function signMesh(w, h, tex, glow = false) { return new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); }
function npcs(sc, list) { return list.map(([i, o]) => { const P = npc(i, o || {}); sc.add(P.root); return P; }); }

const zincTex = ctex(256, 256, (g, w, h) => { for (let x = 0; x < w; x += 16) { const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, '#8a9098'); gr.addColorStop(0.5, '#c8ccd2'); gr.addColorStop(1, '#7a8088'); g.fillStyle = gr; g.fillRect(x, 0, 16, h); }
  const r2 = rnd(11); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(${150 + r2() * 40},${70 + r2() * 30},30,${0.25 + r2() * 0.3})`; g.beginPath(); g.ellipse(r2() * w, r2() * h, 10 + r2() * 30, 6 + r2() * 40, 0, 0, 7); g.fill(); } });
const grassTex = (a, b, seed) => { const t = ctex(256, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); const r2 = rnd(seed); for (let i = 0; i < 260; i++) { g.fillStyle = r2() < 0.5 ? b : 'rgba(255,255,255,0.06)'; g.fillRect(r2() * w, r2() * h, 3 + r2() * 8, 3 + r2() * 8); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const asphaltTex = (() => { const t = ctex(256, 256, (g, w, h) => { g.fillStyle = '#3c3f44'; g.fillRect(0, 0, w, h); const r2 = rnd(4); for (let i = 0; i < 900; i++) { g.fillStyle = r2() < 0.5 ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.07)'; g.fillRect(r2() * w, r2() * h, 2, 2); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
function ground(sc, w, d, tex, rep, x = 0, z = 0) { const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }); tex.repeat.set(rep[0], rep[1]); sc.add(rbox(w, 0.2, d, m, x, -0.1, z)); }
function tree(sc, x, z, s = 1) { const g = grp(x, 0, z, sc); g.add(cyl(0.22 * s, 0.32 * s, 2.6 * s, mat(0x6a4a2a, { roughness: 0.9 }), 0, 1.3 * s, 0, 10)); const lm = mat(0x2f8a3a, { roughness: 0.8 }), lm2 = mat(0x3fa04a, { roughness: 0.8 });
  [[0, 3.0, 0, 1.4], [1.0, 2.7, 0.3, 1.0], [-1.0, 2.8, -0.2, 1.1], [0.2, 3.7, -0.3, 1.0]].forEach(([a, b, c, r], i) => g.add(ball(r * s, i % 2 ? lm : lm2, a * s, b * s, c * s, undefined, 14))); return g; }
function hedge(sc, x, z, w, d, h = 1.3) { const m = mat(0x2f7a32, { roughness: 0.95 }); sc.add(rbox(w, h, d, m, x, h / 2, z)); }
function hypeCrowdPts(n, f, seed = 3) { const r = rnd(seed), out = []; for (let i = 0; i < n * 4 && out.length < n; i++) { const p = f(r); if (p) out.push(p); } return out; }

{ // ---- THE YARD (title, Day 1, Day 23): sunny Jamaican back yard. Zinc fence along x at z -2.6 (x -8..1), the house on the right (wall z -3.6), washing line along z at x -1.6, the stove at (2.8, 0, 1.1)
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x9fd4ff); sc.fog = new THREE.Fog(0xbfe4ff, 30, 90);
  const key = lightRig(sc, { env: 0.6, sky: 0xdff2ff, ground: 0x8a7050, hemi: 0.6, keyC: 0xfff0d0, key: 1.5, keyPos: [8, 14, 10], R: 16, target: [0, 0, -1], rim: 0.5, rimC: 0xffd8a0, rimPos: [-10, 6, -10] });
  sc.add(skyDome('#5fa8e8', '#9fd4ff', '#e8f4ff', 140)); ground(sc, 60, 60, grassTex('#8a7a4a', 'rgba(70,120,40,0.5)', 3), [14, 14]);
  const zm = new THREE.MeshStandardMaterial({ map: zincTex, roughness: 0.45, metalness: 0.55, envMapIntensity: 0.9 });
  for (let x = -8; x < 1.0; x += 1.0) { const p = rbox(1.02, 1.9, 0.05, zm, x + 0.5, 0.95, -2.6); p.rotation.z = Math.sin(x * 3.1) * 0.015; sc.add(p); } for (let x = -8; x <= 1.0; x += 2) sc.add(rbox(0.1, 2.0, 0.1, mat(0x5a4030), x, 1.0, -2.68));
  const wall = mat(0x6fc4b8, { roughness: 0.9 }); sc.add(rbox(7, 3.2, 0.3, wall, 4.8, 1.6, -3.6)); sc.add(rbox(7.6, 0.25, 1.4, mat(0x8a3a2a, { roughness: 0.8 }), 4.8, 3.3, -3.2)); sc.add(rbox(0.3, 3.2, 4, wall, 1.45, 1.6, -5.4));
  sc.add(rbox(1.0, 2.1, 0.08, mat(0x7a4a2a, { roughness: 0.7 }), 3.0, 1.05, -3.43)); sc.add(rbox(1.6, 0.24, 0.8, mat(0xb0a898, { roughness: 0.9 }), 3.0, 0.12, -3.05));
  const win = grp(5.9, 1.9, -3.43, sc); win.add(rbox(1.3, 1.1, 0.06, mat(0xf2f2ee))); for (let k = 0; k < 6; k++) T(win, rbox(1.1, 0.08, 0.06, mat(0x2a8a8a), 0, -0.4 + k * 0.16, 0.04)).rotation.x = 0.5;
  tree(sc, -5.2, -1.0, 1.1); tree(sc, 7.5, 2.5, 0.9);
  const lineA = V([-1.6, 1.95, -2.2]), lineB = V([-1.6, 1.95, 2.6]); [lineA, lineB].forEach(p => sc.add(cyl(0.04, 0.04, 1.95, mat(0x9a9a9a, { metalness: 0.6 }), p.x, 0.975, p.z, 8)));
  const lpts = sag(lineA, lineB, 0.12); for (let k = 0; k < lpts.length - 1; k++) { const a = lpts[k], b = lpts[k + 1]; const s2 = cyl(0.008, 0.008, a.distanceTo(b), mat(0xeeeeee), (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, 4); s2.lookAt(b); s2.rotateX(Math.PI / 2); sc.add(s2); }
  const lineY = (z) => { const u = (z - lineA.z) / (lineB.z - lineA.z); return 1.95 - 0.12 * 4 * u * (1 - u); };
  [[-1.5, 0xe8a317], [-0.6, 0x2a5a8a], [1.6, 0xd7262e]].forEach(([z, c]) => sc.add(rbox(0.06, 0.75, 0.62, mat(c, { roughness: 0.9 }), -1.6, lineY(z) - 0.4, z)));
  const shirt = rbox(0.06, 0.75, 0.62, mat(0xf2f2f2, { roughness: 0.9 })); sc.add(shirt); const peg = rbox(0.04, 0.12, 0.05, mat(0x3a9aff, { roughness: 0.4 })); sc.add(peg);
  const stove = makeStove(); stove.position.set(2.8, 0, 1.1); sc.add(stove); const shell = makeEggShell(); sc.add(shell);
  const goat = makeGoat(); goat.position.set(4.9, 0, 1.4); goat.rotation.y = -Math.PI / 2 + 0.6; sc.add(goat);
  const crate = rbox(0.6, 0.45, 0.5, mat(0x9a6a3a, { roughness: 0.9 }), -3.2, 0.225, -1.5); sc.add(crate); const cup = makeCup(); sc.add(cup);
  const hero = makeHero(); sc.add(hero.root); const dougie = makeHype(0, { dougie: true }); sc.add(dougie.root);
  // Day 23: the hype men outside the fence (the road), heads + horns above the zinc
  const crowd = crowdInst(sc, hypeCrowdPts(160, (r) => [-8 + r() * 9, 0, -3.6 - r() * 10, Math.PI * (0.9 + r() * 0.2)], 7), { seed: 7, min: 0.8 });
  S.yard = { sc, key, hero, dougie, shirt, peg, lineY, stove, shell, goat, crate, cup, crowd };
}
{ // ---- LIBRARY (Day 3): the desk runs along z at x 0 (top 1.05); librarian at x -0.9 facing +x, hero at x 1.05 facing -x. Low bookcases behind at z -2.6; the tall aisle at x 4.2 / 6.6 runs along -z
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x2a2018);
  const key = lightRig(sc, { env: 0.5, sky: 0xfff2dc, ground: 0x5a4030, hemi: 0.5, keyC: 0xffe6c0, key: 1.0, keyPos: [4, 10, 8], R: 14, target: [2, 0, -3], rim: 0.5, rimC: 0xbfd8ff, rimPos: [-6, 6, -10] });
  const fl = new THREE.MeshStandardMaterial({ map: woodT('#8a5a32', 3), roughness: 0.6 }); fl.map.repeat.set(8, 8); sc.add(rbox(24, 0.2, 24, fl, 2, -0.1, -4));
  const wallM = mat(0xd8c8a8, { roughness: 0.9 }); sc.add(rbox(24, 5, 0.3, wallM, 2, 2.5, -16)); sc.add(rbox(0.3, 5, 24, wallM, -6, 2.5, -4)); sc.add(rbox(0.3, 5, 24, wallM, 9.5, 2.5, -4));
  const dk = new THREE.MeshStandardMaterial({ map: woodT('#5a3a22', 6), roughness: 0.55 }); sc.add(rbox(0.9, 1.0, 3.0, dk, 0, 0.5, 0)); sc.add(rbox(1.1, 0.06, 3.2, mat(0x3a2414, { roughness: 0.4 }), 0, 1.03, 0));
  const bookOnDesk = makeBook(2); bookOnDesk.rotation.z = Math.PI / 2; sc.add(bookOnDesk);
  sc.add(signMesh(1.4, 0.4, signTex('SILENCE', '#1d2420', '#f4efe2', 512, 146)).translateX(0).translateY(3.4).translateZ(-15.8));
  const shelfM = new THREE.MeshStandardMaterial({ map: woodT('#6a4428', 9), roughness: 0.7 });
  [-2.4, 0, 2.4].forEach(x => { sc.add(rbox(2.2, 1.4, 0.5, shelfM, x, 0.7, -2.6)); for (let k = 0; k < 16; k++) { const b = makeBook(k + x * 3); b.position.set(x - 0.95 + k * 0.125, 1.05, -2.6); sc.add(b); const b2 = makeBook(k + 5); b2.position.set(x - 0.95 + k * 0.125, 0.45, -2.6); sc.add(b2); } });
  // the tall aisle: two shelf walls along z, books instanced on 5 levels each
  [4.2, 6.6].forEach(x => { sc.add(rbox(0.5, 3.0, 14, shelfM, x, 1.5, -8)); for (let y = 0.3; y < 3; y += 0.58) sc.add(rbox(0.6, 0.05, 14, shelfM, x, y, -8)); });
  const NB = 400, books = new THREE.InstancedMesh(rgeo(0.09, 0.32, 0.24), new THREE.MeshStandardMaterial({ roughness: 0.7 }), NB); books.frustumCulled = false; books.castShadow = true; sc.add(books);
  const BD = [...Array(NB)].map((_, i) => { const side = i % 2, lvl = Math.floor(i / 2) % 5, k = Math.floor(i / 10); const x = side ? 6.6 - 0.28 : 4.2 + 0.28, z = -1.2 - k * 0.33; books.setColorAt(i, new THREE.Color(BOOKC[(i * 7) % BOOKC.length])); return { x, y: 0.3 + lvl * 0.58 + 0.185, z, side, ph: (i * 1.37) % 1 }; });
  practical(sc, 5.4, 4.2, -4, 0xffd8a0, { i: 10, d: 12, r: 0.16, bokeh: 1.0 }); practical(sc, 5.4, 4.2, -10, 0xffd8a0, { i: 10, d: 12, r: 0.16 }); practical(sc, 0, 3.8, 0.5, 0xffe0b0, { i: 8, d: 9, r: 0.14 });
  const hero = makeHero(); sc.add(hero.root); const lib = makeLibrarian(); sc.add(lib.root);
  const hypes = [0, 1, 2, 3].map(i => { const P = i ? makeHype(i) : makeHype(0, { dougie: true }); sc.add(P.root); return P; });
  S.library = { sc, key, hero, lib, hypes, books, BD, bookOnDesk };
}
{ // ---- OFFICE (Day 5): desk along z at x 0 (top 0.78); interviewer at x -1.0 facing +x, hero at x 1.1 facing -x; the door in the right wall (x 3.6) at z 0.7
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0xd8dde4);
  const key = lightRig(sc, { env: 0.6, sky: 0xf2f6ff, ground: 0x6a6a70, hemi: 0.6, keyC: 0xfff6e8, key: 1.1, keyPos: [3, 9, 7], R: 10, target: [0.5, 0, 0], rim: 0.4, rimC: 0xcfe0ff, rimPos: [-6, 5, -6] });
  sc.add(rbox(20, 0.2, 16, mat(0x5a6a7a, { roughness: 0.95 }), 0, -0.1, 0));
  const wm = mat(0xeef0f2, { roughness: 0.9 }); sc.add(rbox(20, 4, 0.3, wm, 0, 2, -3.2)); sc.add(rbox(0.3, 4, 16, wm, -4.2, 2, 0)); sc.add(rbox(0.3, 4, 3.4, wm, 3.75, 2, -1.75)); sc.add(rbox(0.3, 4, 6, wm, 3.75, 2, 4.4)); sc.add(rbox(0.3, 1.5, 1.6, wm, 3.75, 3.25, 0.65));
  const door = grp(3.75, 0, -0.15, sc); door.add(rbox(0.08, 2.4, 1.55, mat(0x8a6a4a, { roughness: 0.6 }), 0, 1.2, 0.78)); door.add(ball(0.05, GOLD, -0.08, 1.15, 1.4));
  const vw = signMesh(3.2, 1.6, ctex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7fb8ec'); gr.addColorStop(1, '#d8ecff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const r2 = rnd(5); for (let i = 0; i < 14; i++) { g.fillStyle = ['#6a7a8a', '#8a9aaa', '#5a6a7a'][i % 3]; const bw = 20 + r2() * 30, bh = 60 + r2() * 150; g.fillRect(i * 38, h - bh, bw, bh); } }), true); vw.position.set(-1.2, 2.2, -3.03); sc.add(vw);
  sc.add(rbox(3.4, 0.12, 0.12, mat(0xffffff), -1.2, 3.05, -3.0)); sc.add(rbox(3.4, 0.12, 0.12, mat(0xffffff), -1.2, 1.35, -3.0));
  const desk = mat(0xe8e2d8, { roughness: 0.4 }); sc.add(rbox(1.0, 0.06, 2.0, desk, 0, 0.75, 0)); sc.add(rbox(0.9, 0.7, 0.06, desk, 0, 0.37, -0.95)); sc.add(rbox(0.9, 0.7, 0.06, desk, 0, 0.37, 0.95));
  const cv = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.42), new THREE.MeshStandardMaterial({ map: cvTex, roughness: 0.9 })); cv.rotation.x = -Math.PI / 2; cv.position.set(0.1, 0.785, 0.2); sc.add(cv);
  const hired = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.14), new THREE.MeshBasicMaterial({ map: hiredTex, transparent: true, depthWrite: false })); hired.rotation.set(-Math.PI / 2, 0, 0.15); hired.position.set(0.1, 0.79, 0.15); sc.add(hired);
  const stamp = grp(0, 0, 0, sc); stamp.add(cyl(0.05, 0.05, 0.14, mat(0x6a3a1a), 0, 0.12, 0, 10)); stamp.add(rbox(0.16, 0.05, 0.1, mat(0x222222), 0, 0.02, 0));
  const plant = grp(-3.4, 0, -2.4, sc); plant.add(cyl(0.3, 0.24, 0.6, mat(0xd8d2c4), 0, 0.3, 0, 14)); for (let k = 0; k < 5; k++) plant.add(ball(0.32, mat(0x2f8a3a, { roughness: 0.8 }), Math.cos(k) * 0.22, 0.95 + (k % 2) * 0.25, Math.sin(k) * 0.22, undefined, 10));
  const chairI = makeChair(); chairI.position.set(-1.0, 0, 0); chairI.rotation.y = Math.PI / 2; sc.add(chairI); const chairH = makeChair(0x3a3a44); sc.add(chairH);
  const hero = makeHero(); sc.add(hero.root); const iv = makeInterviewer(); sc.add(iv.root);
  const hypes = [0, 1, 2].map(i => { const P = i ? makeHype(i + 3) : makeHype(0, { dougie: true }); sc.add(P.root); return P; });
  const crowd = crowdInst(sc, [...Array(13)].map((_, i) => [0, 0, 0, -Math.PI / 2]), { seed: 9, min: 0 });
  S.office = { sc, key, hero, iv, hypes, crowd, door, chairH, chairI, hired, stamp, cv };
}
{ // ---- DRIVING-TEST CAR PARK (Day 8): asphalt, bays along x at z -2.5 (cars face +z), hedges at z -7.5 and x ±10. The learner car starts at (-3.2, 0, 2.6)
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0xa8d4f4); sc.fog = new THREE.Fog(0xc8e4f8, 30, 90);
  const key = lightRig(sc, { env: 0.6, sky: 0xe6f2ff, ground: 0x505860, hemi: 0.65, keyC: 0xfff2d8, key: 1.35, keyPos: [10, 16, 12], R: 18, target: [0, 0, -1], rim: 0.5, rimC: 0xffd8b0, rimPos: [-12, 8, -14] });
  sc.add(skyDome('#5fa0e0', '#a8d4f4', '#e8f2ff', 140)); ground(sc, 70, 60, asphaltTex, [14, 12]);
  for (let x = -8; x <= 8; x += 2.6) sc.add(rbox(0.12, 0.02, 4.6, mat(0xf2f2ee), x, 0.011, -3.6)); sc.add(rbox(16.2, 0.02, 0.12, mat(0xf2f2ee), 0, 0.011, -5.9));
  const box = ctex(128, 64, (g, w, h) => { g.fillStyle = '#f2e23a'; g.fillRect(0, 0, w, h); }); sc.add(rbox(2.4, 0.02, 0.12, mat(0xf2e23a), -1.3 + 1.3, 0.012, -1.3));
  hedge(sc, 0, -7.6, 26, 1.4, 1.5); hedge(sc, -10.5, -1, 1.4, 14, 1.5); hedge(sc, 10.5, -1, 1.4, 14, 1.5); tree(sc, -12, -9, 1.2); tree(sc, 12.5, -9, 1.1); tree(sc, 3, -11, 1.3);
  const parked = [[7.2, 0x2f5fb0]].map(([x, c]) => { const g = makeLearnerCar(c); g.position.set(x, 0, -3.6); sc.add(g); return g; });
  const sign = signMesh(1.6, 0.6, signTex('TEST CENTRE', '#1f4fd6', '#ffffff', 512, 190)); sign.position.set(-6.5, 2.4, -6.7); sc.add(sign); sc.add(cyl(0.05, 0.05, 2.2, mat(0x888888), -6.5, 1.1, -6.8, 8));
  const car = makeLearnerCar(); sc.add(car); const hero = makeHero(); sc.add(hero.root); const ex = makeExaminer(); sc.add(ex.root); const dougie = makeHype(0, { dougie: true }); sc.add(dougie.root);
  // the crowd's spots: between the start and the bay, clear of every car footprint (the car is carried over their heads)
  // clear() also keeps a lane in front of the bay free for the examiner close-up
  const clear = (x, z) => !(Math.abs(x + 3.2) < 1.75 && Math.abs(z - 1.0) < 2.35) && !(Math.abs(x - 1.1) < 1.75 && Math.abs(z + 3.6) < 2.35) && !(Math.abs(x - 7.2) < 1.75 && Math.abs(z + 3.6) < 2.35) && !(Math.abs(x + 4.6) < 1.3 && Math.abs(z + 3.0) < 1.3) && !(Math.abs(x - 1.4) < 1.4 && z > -1.3);
  const pts = hypeCrowdPts(128, (r) => { const x = -8.6 + r() * 17.2, z = -6.4 + r() * 11; return clear(x, z) ? [x, 0, z, Math.atan2(-1 - x, -1.3 - z)] : null; }, 12);
  const crowd = crowdInst(sc, pts, { seed: 12, min: 0.8 }); // each runs in from the hedge whose straight path to its spot misses the waiting learner car and the parked car
  const hitsCar = (a, b) => { for (let u = 0; u <= 1; u += 0.05) { const x = lerp(a[0], b[0], u), z = lerp(a[2], b[2], u); if ((Math.abs(x + 3.2) < 1.75 && Math.abs(z - 1.0) < 2.35) || (Math.abs(x - 7.2) < 1.75 && Math.abs(z + 3.6) < 2.35) || (Math.abs(x + 4.6) < 1.0 && Math.abs(z + 3.0) < 1.0)) return true; } return false; };
  crowd.D.forEach(d => { d.home = [...d.p]; d.from = [[d.p[0], 0, -7.6], [-10.6, 0, d.p[2]], [10.6, 0, d.p[2]]].find(f => !hitsCar(f, d.p)) || [d.p[0], 0, -7.6]; });
  S.carpark = { sc, key, car, hero, ex, dougie, crowd, parked };
}
{ // ---- DENTIST (Day 13): the chair at the origin, seat facing +z; the window in the back wall (z -2.6) shows the frozen street crowd outside; the dentist stands at x 1.1
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x0e1a24);
  const key = lightRig(sc, { env: 0.55, sky: 0xeaf6ff, ground: 0x506070, hemi: 0.55, keyC: 0xf0f8ff, key: 0.9, keyPos: [3, 8, 6], R: 12, target: [0, 0, -3], rim: 0.6, rimC: 0xbfe8ff, rimPos: [-4, 6, -10] });
  sc.add(rbox(12, 0.2, 10, new THREE.MeshStandardMaterial({ map: tileTex('#dfe8ee', '#c8d4dc', 8), roughness: 0.3 }), 0, -0.1, 1));
  const wm = mat(0xd8f0ee, { roughness: 0.9 }); sc.add(rbox(1.6, 3.6, 0.2, wm, -2.4, 1.8, -2.6)); sc.add(rbox(1.6, 3.6, 0.2, wm, 2.4, 1.8, -2.6)); sc.add(rbox(3.2, 0.9, 0.2, wm, 0, 0.45, -2.6)); sc.add(rbox(3.2, 0.7, 0.2, wm, 0, 3.25, -2.6));
  sc.add(rbox(0.2, 3.6, 8, wm, -3.2, 1.8, 1.2)); sc.add(rbox(0.2, 3.6, 8, wm, 3.2, 1.8, 1.2));
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), GLASS.clone()); pane.position.set(0, 1.9, -2.58); sc.add(pane); sc.add(rbox(0.08, 2.0, 0.12, mat(0xffffff), 0, 1.9, -2.55));
  const street = new THREE.MeshStandardMaterial({ map: asphaltTex.clone(), roughness: 0.95 }); street.map.repeat.set(6, 10); sc.add(rbox(40, 0.2, 40, street, 0, -0.1, -24));
  for (let k = 0; k < 6; k++) sc.add(rbox(5, 6 + (k % 3) * 2, 5, mat([0xe8c8a0, 0xa8c8e8, 0xe8a8a8][k % 3], { roughness: 0.9 }), -12 + k * 5, 3 + (k % 3), -40));
  const chair = makeDentalChair(); sc.add(chair); const lamp = makeLamp(); lamp.position.set(-1.2, 0, -0.2); sc.add(lamp); lamp.head.position.set(0.8, 1.4, 0.2);
  const bowl = grp(-1.3, 0, -0.9, sc); bowl.add(cyl(0.04, 0.04, 0.9, mat(0xdfe6ee, { metalness: 0.6 }), 0, 0.45, 0, 8)); bowl.add(cyl(0.18, 0.1, 0.12, mat(0xffffff, { roughness: 0.15 }), 0, 0.96, 0, 18));
  const spit = ball(0.035, mat(0xcfefff, { roughness: 0.02, transparent: true, opacity: 0.8 }), 0, 0, 0, undefined, 10); sc.add(spit);
  const hero = makeHero(); sc.add(hero.root); const dn = makeDentist(); sc.add(dn.root);
  const pts = hypeCrowdPts(700, (r) => [-14 + r() * 28, 0, -4.2 - r() * 26, Math.PI * (0.95 + r() * 0.1)], 21);
  const crowd = crowdInst(sc, pts, { seed: 21, min: 0.72 });
  const shards = debrisPool(sc, 40, [mat(0xcfefff, { roughness: 0.02, transparent: true, opacity: 0.6 })]);
  practical(sc, 0, 3.3, 0.5, 0xf8fbff, { i: 7, d: 8, r: 0.12 });
  S.dentist = { sc, key, chair, lamp, bowl, spit, hero, dn, crowd, pane, shards };
}
{ // ---- NATIONAL STADIUM (Day 16): the pitch centred on the origin (centre circle r 9.15), stands in an oval ring (radius 34..58 x, 46..70 z) packed with hype men
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x0a0c1a); sc.fog = new THREE.Fog(0x0a0c1a, 80, 220);
  const key = lightRig(sc, { env: 0.5, sky: 0xd8e4ff, ground: 0x203020, hemi: 0.55, keyC: 0xf4f8ff, key: 1.5, keyPos: [20, 40, 25], R: 30, target: [0, 0, 0], rim: 0.9, rimC: 0xff6ad8, rimPos: [-30, 20, -30] });
  const pitch = ctex(512, 512, (g, w, h) => { for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#2e8a3a' : '#35993f'; g.fillRect(0, i * h / 10, w, h / 10); } g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3; g.strokeRect(20, 20, w - 40, h - 40); g.beginPath(); g.moveTo(20, h / 2); g.lineTo(w - 20, h / 2); g.stroke(); g.beginPath(); g.arc(w / 2, h / 2, 46, 0, 7); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2, h / 2, 3, 0, 7); g.fill(); });
  sc.add(rbox(68, 0.2, 105, new THREE.MeshStandardMaterial({ map: pitch, roughness: 0.9 }), 0, -0.1, 0)); sc.add(rbox(160, 0.2, 200, mat(0x2a2a30), 0, -0.15, 0));
  const standM = mat(0x2a2e3a, { roughness: 0.8 }); const pts = [];
  for (let row = 0; row < 14; row++) { const rx = 40 + row * 1.6, rz = 58 + row * 1.6, y = row * 0.85; const n = Math.round(2 * Math.PI * Math.sqrt((rx * rx + rz * rz) / 2) / 0.9);
    for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; pts.push([Math.cos(a) * rx, y, Math.sin(a) * rz, Math.atan2(-Math.cos(a) * rx, -Math.sin(a) * rz)]); } }
  for (let row = 0; row < 14; row++) { const g = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 4, 96), standM); g.rotation.x = Math.PI / 2; g.scale.set(40 + row * 1.6, 58 + row * 1.6, 30); g.position.y = row * 0.85 - 0.2; sc.add(g); }
  const bowlM = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 96, 1, true), mat(0x1a1d28, { side: THREE.DoubleSide, roughness: 0.9 })); bowlM.scale.set(64, 16, 82); bowlM.position.y = 8; sc.add(bowlM);
  const crowd = crowdInst(sc, pts, { seed: 31, min: 0.5, noShadow: true });
  const towers = [[-45, -60], [45, -60], [-45, 60], [45, 60]].map(([x, z]) => { const g = grp(x, 0, z, sc); g.add(cyl(0.6, 0.9, 34, mat(0x5a5a62), 0, 17, 0, 8)); const bank = rbox(6, 3, 0.6, mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 3 }), 0, 35, 0); bank.lookAt(0, 0, 0); g.add(bank); const sp = sprite(glowTex('rgba(255,255,255,1)', 'rgba(220,235,255,0.4)'), 16, { add: true }); sp.position.y = 35; g.add(sp); return g; });
  [[0xff3ad8, -20], [0x3ae8ff, 20]].forEach(([c, x]) => { const l = new THREE.SpotLight(c, 600, 90, 0.5, 0.5, 1.2); l.position.set(x, 30, 20); l.target.position.set(0, 0, 0); sc.add(l, l.target); });
  const hero = makeHero(); sc.add(hero.root); const hypes = [0, 1, 2, 3].map(i => { const P = i ? makeHype(i + 5) : makeHype(0, { dougie: true }); sc.add(P.root); return P; });
  S.stadium = { sc, key, crowd, towers, hero, hypes };
}
{ // ---- CITY (Day 20): Kingston-style grid (blocks 9 x 9, streets 5 wide). The hero on the corner at the origin; rooftops carry black water tanks whose lids pop
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x8fc4f0); sc.fog = new THREE.Fog(0xb8dcf8, 60, 260);
  const key = lightRig(sc, { env: 0.6, sky: 0xe6f2ff, ground: 0x6a6050, hemi: 0.65, keyC: 0xfff0d0, key: 1.4, keyPos: [30, 50, 30], R: 70, target: [0, 0, -20], rim: 0.5, rimC: 0xffd0a0, rimPos: [-30, 20, -40] });
  sc.add(skyDome('#4f98e0', '#8fc4f0', '#e8f2ff', 300)); ground(sc, 400, 400, asphaltTex.clone(), [80, 80], 0, -60);
  const r = rnd(41), COLS = [0xf2d28a, 0x8ad2c8, 0xf2a8a0, 0xf4f0e6, 0xa8c8f0, 0xe8b860, 0xc8e8a0]; const tanks = [], lids = [];
  for (let gx = -7; gx <= 7; gx++) for (let gz = -14; gz <= 1; gz++) { const x = gx * 14 + 7, z = gz * 14 - 7; if (Math.abs(x) < 8 && Math.abs(z) < 8 && gz === 0) continue; const h = 4 + r() * 8;
    const b = rbox(9, h, 9, mat(COLS[Math.floor(r() * COLS.length)], { roughness: 0.9 }), x, h / 2, z); sc.add(b); sc.add(rbox(9.2, 0.3, 9.2, mat(0xe8e2d8), x, h + 0.15, z));
    for (let k = 0; k < 2; k++) { const tx = x - 2.5 + k * 4, tz = z + (r() - 0.5) * 4; const t = cyl(0.9, 0.9, 1.6, mat(0x15151a, { roughness: 0.5 }), tx, h + 1.1, tz, 14); sc.add(t); const lid = cyl(0.95, 0.95, 0.15, mat(0x2a2a30, { roughness: 0.5 }), tx, h + 1.98, tz, 14); sc.add(lid); lids.push({ m: lid, base: V([tx, h + 1.98, tz]), d: Math.hypot(tx, tz), ph: r() }); } }
  const pts = []; for (let i = 0; i < 4200; i++) { const onX = r() < 0.5, line = Math.round((r() - 0.5) * 14) * 14, along = (r() - 0.5) * 210 - 50; const p = onX ? [along, 0, line + (r() - 0.5) * 4] : [line + (r() - 0.5) * 4, 0, along];
    if (Math.hypot(p[0], p[2]) < 7) continue; pts.push([...p, r() * 6.28]); }
  const crowd = crowdInst(sc, pts, { seed: 41, min: 0.6, noShadow: true });
  const ring = makeRing(sc); ring.dome.material.uniforms.c.value = new THREE.Color(0xfff2c0);
  const hero = makeHero(); sc.add(hero.root); const hypes = [0, 1, 2].map(i => { const P = i ? makeHype(i + 2) : makeHype(0, { dougie: true }); sc.add(P.root); return P; });
  sc.add(rbox(3.6, 0.16, 30, mat(0xb8b0a0), -4, 0.08, 0)); sc.add(rbox(30, 0.16, 3.6, mat(0xb8b0a0), 0, 0.08, -4));
  S.city = { sc, key, crowd, lids, ring, hero, hypes };
}
{ // ---- THE ISLAND from above (Day 23): an island ~60 x 26 in a blue sea; every road packed with hype men; the extras stand chest-deep in a ring round the coast
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x8fc8f0); sc.fog = new THREE.Fog(0xa8d8f8, 120, 420);
  const key = lightRig(sc, { env: 0.6, sky: 0xe6f6ff, ground: 0x2a6a8a, hemi: 0.7, keyC: 0xfff4dc, key: 1.4, keyPos: [60, 90, 40], R: 80, target: [0, 0, 0] });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshStandardMaterial({ color: 0x1f8ac0, roughness: 0.15, metalness: 0.1, envMapIntensity: 1.2 })); sea.rotation.x = -Math.PI / 2; sea.position.y = 0; sc.add(sea);
  const isl = ball(1, mat(0x3fa04a, { roughness: 0.95 }), 0, -1.2, 0, undefined, 64); isl.scale.set(62, 6, 26); sc.add(isl); const beach = ball(1, mat(0xf2e0a8, { roughness: 0.95 }), 0, -1.6, 0, undefined, 64); beach.scale.set(64.5, 5, 28); sc.add(beach);
  const hills = [[-20, 4, 0, 14, 5, 8], [10, 6, -3, 18, 7, 9], [30, 3, 4, 10, 4, 6]]; hills.forEach(([x, y, z, a, b, c]) => { const h = ball(1, mat(0x2f8a3a, { roughness: 0.95 }), x, y - 3, z, undefined, 32); h.scale.set(a, b, c); sc.add(h); });
  const r = rnd(51), pts = [];
  const isY = (x, z) => { const k = 1 - (x * x) / (62 * 62) - (z * z) / (26 * 26); return k > 0 ? -1.2 + 6 * Math.sqrt(k) : null; };
  for (let i = 0; i < 2600; i++) { const road = Math.floor(r() * 3); let x, z; if (road === 0) { x = (r() - 0.5) * 110; z = Math.sin(x * 0.06) * 6; } else if (road === 1) { z = (r() - 0.5) * 40; x = -22 + z * 0.3; } else { z = (r() - 0.5) * 40; x = 18 - z * 0.4; }
    const y = isY(x, z); if (y == null || y < 0.5) continue; pts.push([x, y - 0.1, z, r() * 6.28]); }
  for (let i = 0; i < 1800; i++) { const a = r() * Math.PI * 2, k = 1.06 + r() * 0.12; pts.push([Math.cos(a) * 64.5 * k, -1.4, Math.sin(a) * 28 * k, Math.atan2(-Math.cos(a), -Math.sin(a))]); }
  const crowd = crowdInst(sc, pts, { seed: 51, min: 0.55, noShadow: true, s: 1.0 });
  S.island = { sc, key, crowd };
}
{ // ---- BALCONY STREET at dusk (END): the building front along x at z -3 with a balcony at (0, 3.2, -2.4); the sleeping army lies in the street (z 0..16); Dougie dozes against the wall at (2.4, 0, -2.5)
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x3a2a48); sc.fog = new THREE.Fog(0x4a3050, 25, 90);
  const key = lightRig(sc, { env: 0.35, sky: 0xffb08a, ground: 0x2a2030, hemi: 0.45, keyC: 0xffa070, key: 1.1, keyPos: [-18, 8, 10], R: 22, target: [0, 0, 2], rim: 0.7, rimC: 0x8a9aff, rimPos: [12, 8, -12] });
  sc.add(skyDome('#2a2050', '#a85a7a', '#ffb070', 140)); ground(sc, 80, 60, asphaltTex.clone(), [16, 12], 0, 8); sc.add(rbox(60, 0.16, 3.2, mat(0xa8a098), 0, 0.08, -1.6));
  const fac = [0xe8b8a0, 0xb8d8e0, 0xf2d890, 0xd8b8e8]; for (let k = -3; k <= 3; k++) { sc.add(rbox(6, 9, 1, mat(fac[(k + 3) % 4], { roughness: 0.9 }), k * 6, 4.5, -3.6));
    for (const y of [1.6, 4.6, 7.4]) for (const dx of [-1.6, 1.6]) { if (k === 0 && y === 4.6) continue; const lit = (k * 3 + dx + y) % 2 > 0; sc.add(rbox(1.0, 1.3, 0.06, mat(lit ? 0xffd28a : 0x2a3040, lit ? { emissive: 0xffb050, emissiveIntensity: 1.2 } : {}), k * 6 + dx, y, -3.08)); } }
  sc.add(rbox(2.6, 0.14, 1.2, mat(0xd8d2c8), 0, 3.1, -2.5)); for (let x = -1.2; x <= 1.21; x += 0.3) sc.add(cyl(0.025, 0.025, 0.8, mat(0x2a2a2a, { metalness: 0.6 }), x, 3.57, -1.95, 6)); sc.add(rbox(2.6, 0.05, 0.05, mat(0x2a2a2a, { metalness: 0.6 }), 0, 3.97, -1.95));
  sc.add(rbox(1.2, 2.0, 0.08, mat(0x5a3a2a), 0, 4.2, -3.06)); [-4, 5].forEach(x => practical(sc, x, 3.6, -2.9, 0xffc070, { i: 8, d: 10, r: 0.15, bokeh: 1.2 }));
  const pts = hypeCrowdPts(420, (r) => { const p = [-22 + r() * 44, 0, 0.6 + r() * 16, Math.PI + (r() - 0.5) * 0.5]; return Math.hypot(p[0] - 0.6, p[2] - 0.4) < 3.2 ? null : p; }, 61);
  const crowd = crowdInst(sc, pts, { seed: 61, min: 1.1 });
  const hero = makeHero(); sc.add(hero.root); const dougie = makeHype(0, { dougie: true }); sc.add(dougie.root); const baby = makeBaby(); sc.add(baby.root);
  S.street = { sc, key, crowd, hero, dougie, baby };
}
