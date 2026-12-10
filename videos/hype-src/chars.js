// ---------------------------------------------------------------- SCENES (Hype men: all new sets and characters)
const S = {};
const Q = (x, y, z, o = 'YXZ') => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, o));
const sag = (a, b, s, n = 20) => [...Array(n)].map((_, i) => { const u = i / (n - 1); return a.clone().lerp(b, u).add(V([0, -s * 4 * u * (1 - u), 0])); });
const ctex = (w, h, draw) => canvasTex(w, h, draw);

// ---------------------------------------------------------------- characters (all new to the series)
function makeHero() { return makeRig({}); }
// the hype men: matching neon-green tracksuits with white stripes, bucket hats, an air horn in the right hand. Dougie (the original) wears a yellow hat + gold chain
const NEON = 0x39e65a, NEOND = 0x1f9a3a;
function bucketHat(P, col) { const m = mat(col, { roughness: 0.85 }); P.head.add(cyl(0.44, 0.48, 0.05, m, 0, 0.72, 0.02, 20)); P.head.add(cyl(0.34, 0.37, 0.22, m, 0, 0.84, 0.0, 18)); }
function makeHorn() { const g = grp(); g.add(cyl(0.065, 0.065, 0.2, mat(0xe8e8ea, { metalness: 0.6, roughness: 0.3 }), 0, 0, 0, 14)); g.add(cyl(0.02, 0.02, 0.06, mat(0x222222), 0, 0.13, 0, 8)); const h = cone(0.09, 0.26, mat(0xe8243c, { roughness: 0.35 }), 0, 0.29, 0, 18); h.rotation.x = Math.PI; g.add(h); return g; }
function makeHype(i, o = {}) {
  const skins = [0x8a5a3c, 0x6b4128, 0xc8946c, 0x5a3622, 0xa06a48], hairs = [0x15100d, 0x1a1210, 0x2a1d17];
  const P = makeRig({ hood: NEON, hoodD: NEON, pants: NEON, skin: o.skin ?? skins[i % skins.length], hair: hairs[i % hairs.length], noHood: true, shoe: 0xf4f4f4 });
  const wm = mat(0xffffff, { roughness: 0.7 }); P.arms.forEach((A, k) => A.sh.add(rbox(0.04, 0.36, 0.28, wm, (k ? 1 : -1) * 0.115, -0.19, 0))); P.legs.forEach((L, k) => L.thigh.add(rbox(0.04, 0.42, 0.32, wm, (k ? 1 : -1) * 0.145, -0.21, 0)));
  P.spine.add(rbox(0.06, 0.62, 0.02, wm, 0, 0.38, 0.238));
  bucketHat(P, o.dougie ? 0xffd23a : 0x15151a);
  P.horn = makeHorn(); P.horn.position.set(0, -0.5, 0.06); P.arms[1].el.add(P.horn);
  if (o.dougie) { const ch = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 8, 28), GOLD); ch.position.set(0, 0.6, 0.2); ch.rotation.x = 1.25; P.spine.add(ch); P.spine.add(ball(0.05, GOLD, 0, 0.44, 0.27, undefined, 10)); }
  return P;
}
// hype poses: horn up and blasting (arm 1 = right, -z = outward), the other fist pumping; never in front of the face
const HYPE = (O, ph = 0, k = 1) => ({ ...idle(O, ph), bob: Math.abs(Math.sin(O * 9 + ph)) * 0.06 * k, spineX: -0.08, headX: -0.12, arms: [[-2.3 - 0.35 * Math.sin(O * 9 + ph) * k, 0, 0.55, 0.3], [-2.6, 0, -0.5, 0.15]] });
// glasses with clear lenses (the librarian, the interviewer): thin frames, a lens plane that can crack
const crackTex = ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 3; g.beginPath(); for (const [a, b, c, d] of [[64, 64, 10, 20], [64, 64, 118, 30], [64, 64, 30, 118], [64, 64, 120, 100], [64, 64, 70, 4], [40, 40, 12, 56], [90, 50, 122, 66]]) { g.moveTo(a, b); g.lineTo(c, d); } g.stroke(); });
function specs(P, col = 0x2a1d17) { const g = grp(0, 0, 0, P.head); const fm = mat(col, { roughness: 0.3 }); P.lenses = [];
  for (const sx of [-1, 1]) { const x = sx * 0.15; [[0, 0.44, 0.24, 0.03], [0, 0.27, 0.24, 0.03]].forEach(([dx, y, w, h]) => g.add(rbox(w, h, 0.03, fm, x + dx, y, 0.345))); [-0.12, 0.12].forEach(dx => g.add(rbox(0.03, 0.2, 0.03, fm, x + dx, 0.355, 0.345)));
    const l = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.16), new THREE.MeshBasicMaterial({ map: crackTex, transparent: true, opacity: 0, depthWrite: false })); l.position.set(x, 0.355, 0.36); g.add(l); P.lenses.push(l); }
  g.add(rbox(0.08, 0.03, 0.03, fm, 0, 0.4, 0.345)); P.specs = g; return g; }
function makeLibrarian() { const P = makeRig({ hood: 0x7a4a8a, hoodD: 0x7a4a8a, pants: 0x3a3048, skin: 0x6b4128, hair: 0x2a2a2a, noHood: true, shoe: 0x2a1a14 });
  specs(P, 0x8a2a3a); P.bun = T(P.head, ball(0.2, mat(0x2a2a2a, { roughness: 0.6 }), 0, 0.78, -0.25, undefined, 16));
  P.frizz = grp(0, 0, 0, P.head); for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; P.frizz.add(ball(0.17, mat(0x2a2a2a, { roughness: 0.7 }), Math.cos(a) * 0.4, 0.78 + Math.sin(a * 2) * 0.08, Math.sin(a) * 0.3 - 0.08, undefined, 10)); } P.frizz.visible = false;
  P.spine.add(rbox(0.5, 0.6, 0.03, mat(0xe8e0d0, { roughness: 0.9 }), 0, 0.36, 0.245)); return P; }
function makeSuit(hex, o = {}) {
  const P = makeRig({ hood: hex, hoodD: hex, pants: hex, skin: o.skin ?? 0xc8946c, hair: o.hair ?? 0x1a1410, hairStyle: o.bald ? 'none' : 'short', noHood: true, shoe: 0x0c0c0e, tie: o.tie ?? 0x8a1020 });
  return P;
}
function makeInterviewer() { const P = makeSuit(0x2a3550, { skin: 0x5a3622, tie: 0xd0a020, bald: true }); specs(P, 0x111111); return P; }
function makeExaminer() { const P = makeSuit(0x8a8070, { skin: 0xa06a48, tie: 0x2a5a8a }); P.spine.add(rbox(0.66, 0.5, 0.03, mat(0xd8ff3a, { roughness: 0.6 }), 0, 0.42, 0.24));
  P.board = grp(0, -0.52, 0.12, P.arms[1].el); P.board.add(rbox(0.36, 0.48, 0.03, mat(0x8a5a32))); P.passTex = ctex(256, 320, (g, w, h) => { g.fillStyle = '#fbfbf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#1aa34a'; g.font = '900 96px InterW, Arial'; g.textAlign = 'center'; g.fillText('PASS', w / 2, 150); g.strokeStyle = '#1aa34a'; g.lineWidth = 12; g.beginPath(); g.moveTo(70, 220); g.lineTo(115, 270); g.lineTo(195, 180); g.stroke(); });
  P.sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.42), new THREE.MeshStandardMaterial({ map: P.passTex, roughness: 0.9 })); P.sheet.position.z = 0.02; P.board.add(P.sheet); return P; }
function makeDentist() { const P = makeRig({ hood: 0xf6f6f8, hoodD: 0xf6f6f8, pants: 0x8ab8e0, skin: 0x8a5a3c, hair: 0x15100d, hairStyle: 'long', noHood: true, shoe: 0xffffff });
  P.spine.add(rbox(0.82, 0.3, 0.05, mat(0xf6f6f8, { roughness: 0.8 }), 0, -0.05, 0.22)); P.head.add(cyl(0.12, 0.12, 0.02, mat(0xdfe6ee, { metalness: 0.8, roughness: 0.1 }), 0, 0.62, 0.32, 18)).children; return P; }
function makeBaby() { const P = makeRig({ hood: 0xffd8e8, hoodD: 0xffd8e8, pants: 0xffffff, skin: 0x8a5a3c, hair: 0x15100d, hairStyle: 'none', noHood: true, shoe: 0xffd8e8 });
  P.head.scale.setScalar(1.45); P.head.add(ball(0.06, mat(0x15100d), 0, 0.68, 0.18, undefined, 8)); P.scaleK = 0.34; return P; }
function makeGoat() { const g = grp(); const w = mat(0xf2efe6, { roughness: 0.9 }), dk = mat(0x6a5a48, { roughness: 0.8 });
  g.add(rbox(0.5, 0.42, 0.9, w, 0, 0.62, 0)); [[-0.17, 0.32], [0.17, 0.32], [-0.17, -0.32], [0.17, -0.32]].forEach(([x, z]) => g.add(rbox(0.1, 0.44, 0.1, w, x, 0.22, z)));
  const head = grp(0, 0.92, 0.5, g); head.add(rbox(0.28, 0.3, 0.42, w, 0, 0, 0.08)); head.add(rbox(0.08, 0.2, 0.08, dk, -0.1, 0.22, -0.04)).children; head.add(rbox(0.08, 0.2, 0.08, dk, 0.1, 0.22, -0.04));
  for (const sx of [-1, 1]) { head.add(rbox(0.06, 0.06, 0.02, mat(0x111111), sx * 0.14, 0.05, 0.2)); head.add(rbox(0.16, 0.06, 0.1, w, sx * 0.2, 0.05, 0)); }
  head.add(rbox(0.08, 0.14, 0.06, w, 0, -0.2, 0.22)); g.head = head; return g; }

// ---------------------------------------------------------------- props
function makeStove() { const g = grp(); g.add(rbox(0.9, 0.9, 0.6, mat(0x8a5a32, { roughness: 0.7 }), 0, 0.45, 0)); g.add(rbox(0.6, 0.12, 0.45, mat(0x2a2a2e, { metalness: 0.4 }), 0, 0.96, 0)); g.add(cyl(0.11, 0.11, 0.02, mat(0x3a8aff, { emissive: 0x3a6aff, emissiveIntensity: 2 }), 0, 1.03, 0, 18));
  const pan = grp(0, 1.06, 0, g); pan.add(cyl(0.22, 0.2, 0.06, mat(0x222226, { metalness: 0.5, roughness: 0.4 }), 0, 0.03, 0, 24)); const hd = rbox(0.4, 0.04, 0.06, mat(0x111111), 0.4, 0.05, 0); pan.add(hd);
  g.egg = grp(0, 0.065, 0, pan); g.egg.add(cyl(0.13, 0.13, 0.015, mat(0xffffff, { roughness: 0.4 }), 0, 0, 0, 20)); g.egg.add(ball(0.055, mat(0xffb020, { roughness: 0.2 }), 0.01, 0.02, 0, undefined, 14)); g.pan = pan; return g; }
function makeEggShell() { const g = grp(); const m = mat(0xf4ead8, { roughness: 0.6 }); g.add(ball(0.06, m, 0, 0, 0, undefined, 12)); g.children[0].scale.set(1, 1.3, 1); return g; }
const BOOKC = [0xc0392b, 0x2a5a8a, 0x2b8a4a, 0xe8a317, 0x6a3a8a, 0x8a5a32, 0x1a7a7a, 0xd06a3a];
function makeBook(i) { const m = rbox(0.09, 0.32, 0.24, mat(BOOKC[i % BOOKC.length], { roughness: 0.7 })); return m; }
function makeChair(col = 0x2a2a30) { const g = grp(); const m = mat(col, { roughness: 0.5 }); g.add(rbox(0.6, 0.1, 0.6, m, 0, 0.5, 0)); g.add(rbox(0.6, 0.7, 0.08, m, 0, 0.88, -0.28)); [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]].forEach(([x, z]) => g.add(cyl(0.025, 0.025, 0.48, mat(0x888888, { metalness: 0.8 }), x, 0.24, z, 8))); return g; }
// the learner car: an open-top two-seater, wide enough that two seated people don't touch (seats at x ±0.66, seat top 0.88), L plates, solid panels only around the seats
function makeLearnerCar(col = 0xe8a317) { const g = grp(); const b = mat(col, { roughness: 0.3, metalness: 0.3, envMapIntensity: 1.2 });
  g.add(rbox(2.6, 0.32, 3.8, b, 0, 0.38, 0)); g.add(rbox(2.6, 0.42, 1.1, b, 0, 0.75, 1.35)); g.add(rbox(2.6, 0.42, 0.9, b, 0, 0.75, -1.45)); [-1, 1].forEach(sx => g.add(rbox(0.1, 0.42, 1.8, b, sx * 1.25, 0.75, -0.1)));
  const ws = rbox(2.4, 0.4, 0.05, mat(0xbfe0ff, { roughness: 0.02, transparent: true, opacity: 0.3 }), 0, 1.15, 0.82); ws.rotation.x = -0.4; g.add(ws);
  [-0.66, 0.66].forEach(x => { g.add(rbox(0.7, 0.12, 0.6, mat(0x2a2a2e), x, 0.82, -0.25)); g.add(rbox(0.7, 0.7, 0.12, mat(0x2a2a2e), x, 1.12, -0.62)); });
  [[-1.27, 1.2], [1.27, 1.2], [-1.27, -1.2], [1.27, -1.2]].forEach(([x, z]) => { const w = cyl(0.34, 0.34, 0.26, mat(0x18181b, { roughness: 0.7 }), x, 0.34, z, 18); w.rotation.z = Math.PI / 2; g.add(w); });
  const lp = ctex(128, 128, (gg, w, h) => { gg.fillStyle = '#fff'; gg.fillRect(0, 0, w, h); gg.fillStyle = '#e8243c'; gg.font = '900 110px InterW, Arial'; gg.textAlign = 'center'; gg.fillText('L', w / 2, 104); });
  [[0, 0.62, 1.91, 0], [0, 0.62, -1.91, Math.PI]].forEach(([x, y, z, r]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshStandardMaterial({ map: lp, roughness: 0.8 })); p.position.set(x, y, z); p.rotation.y = r; g.add(p); });
  g.wheel = grp(-0.66, 1.08, 0.5, g); const sw = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 20), mat(0x111111)); sw.rotation.x = -0.9; g.wheel.add(sw);
  [-0.8, 0.8].forEach(x => g.add(rbox(0.3, 0.14, 0.06, mat(0xfff6d0, { emissive: 0xfff2c0, emissiveIntensity: 1.2 }), x, 0.78, 1.91)));
  g.blink = [-1.12, 1.12].map(x => T(g, rbox(0.14, 0.1, 0.06, mat(0xffa020, { emissive: 0xff8a00, emissiveIntensity: 0 }), x, 0.78, 1.92))); return g; }
function makeDentalChair() { const g = grp(); const m = mat(0x2aa0a8, { roughness: 0.35 }), st = mat(0xdfe6ee, { metalness: 0.7, roughness: 0.25 });
  g.add(cyl(0.35, 0.45, 0.1, st, 0, 0.05, 0, 20)); g.add(cyl(0.1, 0.1, 0.45, st, 0, 0.3, 0, 12)); g.seat = grp(0, 0.55, 0, g);
  g.seat.add(rbox(0.75, 0.16, 0.9, m, 0, 0, 0)); const back = grp(0, 0.05, -0.42, g.seat); back.rotation.x = -1.0; back.add(rbox(0.75, 1.2, 0.16, m, 0, 0.6, 0)); back.add(rbox(0.4, 0.3, 0.16, m, 0, 1.35, 0.06)); g.back = back;
  const leg = grp(0, 0.0, 0.42, g.seat); leg.rotation.x = 0.35; leg.add(rbox(0.7, 0.14, 0.9, m, 0, -0.05, 0.42)); return g; }
function makeLamp() { const g = grp(); g.add(cyl(0.03, 0.03, 1.4, mat(0xdfe6ee, { metalness: 0.7 }), 0, 0.7, 0, 8)); const h = grp(0, 1.4, 0, g); h.add(rbox(0.5, 0.18, 0.3, mat(0xdfe6ee, { metalness: 0.5, roughness: 0.3 }))); h.add(rbox(0.42, 0.04, 0.22, mat(0xffffff, { emissive: 0xfff8e8, emissiveIntensity: 2.5 }), 0, -0.1, 0)); g.head = h; return g; }
function makeCup() { const g = grp(); g.add(cyl(0.07, 0.06, 0.14, mat(0xf4f0e8, { roughness: 0.4 }), 0, 0.07, 0, 16)); const hd = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.012, 6, 12), mat(0xf4f0e8)); hd.position.set(0.08, 0.08, 0); g.add(hd); g.add(cyl(0.062, 0.062, 0.01, mat(0x8a5a2a, { roughness: 0.2 }), 0, 0.13, 0, 16)); return g; }
const cvTex = ctex(256, 340, (g, w, h) => { g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; g.font = '800 30px InterW, Arial'; g.fillText('CV', 24, 50); g.fillStyle = '#c8c8c8'; for (let y = 80; y < 320; y += 26) g.fillRect(24, y, 150 + (y * 7) % 60, 9); });
const hiredTex = ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#d7262e'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24); g.fillStyle = '#d7262e'; g.font = '900 70px InterW, Arial'; g.textAlign = 'center'; g.fillText('HIRED', w / 2, 90); });

// ---------------------------------------------------------------- instanced crowds (hype men in their neon tracksuits; lying down for the finale)
function crowdInst(sc, pts0, o = {}) {
  const pts = []; for (const p of pts0) if (pts.every(q => Math.hypot(q[0] - p[0], q[2] - p[2]) >= (o.min ?? 0.75) || Math.abs(q[1] - p[1]) > 0.5)) pts.push(p);   // people keep their distance (no two bodies in one spot)
  const n = pts.length; const body = new THREE.InstancedMesh(rgeo(0.62, 1.15, 0.4), new THREE.MeshStandardMaterial({ roughness: 0.75 }), n), head = new THREE.InstancedMesh(rgeo(0.46, 0.46, 0.42), new THREE.MeshStandardMaterial({ roughness: 0.55 }), n), legs = new THREE.InstancedMesh(rgeo(0.56, 0.75, 0.34), new THREE.MeshStandardMaterial({ roughness: 0.75 }), n);
  const hat = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.34, 0.2, 10), new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.85 }), n);
  // real extras (reference look): two arms with hands, eyes and brows, and a proper air horn (red can + white trumpet) held up in the right hand
  const tg = (g, x, y, z) => g.translate(x, y, z);
  const armG = new THREE.BoxGeometry(0.17, 0.7, 0.2); armG.translate(0, -0.35, 0);
  const armR = new THREE.InstancedMesh(armG, new THREE.MeshStandardMaterial({ roughness: 0.75, flatShading: true }), n), armL = new THREE.InstancedMesh(armG, armR.material, n);
  const handG = new THREE.BoxGeometry(0.15, 0.15, 0.17), handR = new THREE.InstancedMesh(handG, new THREE.MeshStandardMaterial({ roughness: 0.55 }), n), handL = new THREE.InstancedMesh(handG, handR.material, n);
  const eyes = new THREE.InstancedMesh(mergeGeometries([tg(new THREE.BoxGeometry(0.075, 0.06, 0.03), -0.1, 0.03, 0.21), tg(new THREE.BoxGeometry(0.075, 0.06, 0.03), 0.1, 0.03, 0.21), tg(new THREE.BoxGeometry(0.11, 0.03, 0.03), -0.1, 0.11, 0.215), tg(new THREE.BoxGeometry(0.11, 0.03, 0.03), 0.1, 0.11, 0.215), tg(new THREE.BoxGeometry(0.06, 0.1, 0.07), 0, -0.04, 0.23)]), new THREE.MeshStandardMaterial({ color: 0x1a1210, roughness: 0.5 }), n);
  const horn = new THREE.InstancedMesh(mergeGeometries([tg(new THREE.CylinderGeometry(0.07, 0.07, 0.2, 10), 0, 0, 0), tg(new THREE.CylinderGeometry(0.13, 0.04, 0.26, 10), 0, 0.23, 0)]), new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.35 }), n);
  const r = rnd(o.seed || 5), skins = [0x8a5a3c, 0x6b4128, 0xc8946c, 0x5a3622, 0xa06a48, 0xd9a67e];
  const D = pts.map((p, i) => ({ p, s: (o.s || 1) * (0.9 + r() * 0.2), ph: r() * 10, ry: p[3] ?? (o.ry || 0) }));
  D.forEach((d, i) => { body.setColorAt(i, new THREE.Color(NEON)); const sk = new THREE.Color(skins[Math.floor(r() * skins.length)]); head.setColorAt(i, sk); handR.setColorAt(i, sk); handL.setColorAt(i, sk); armR.setColorAt(i, new THREE.Color(NEON)); armL.setColorAt(i, new THREE.Color(NEON)); legs.setColorAt(i, new THREE.Color(i % 7 ? NEON : NEOND)); horn.setColorAt(i, new THREE.Color(0xf2f2f2)); });
  const parts = [legs, body, head, hat, horn, armR, armL, handR, handL, eyes]; parts.forEach(m => { m.castShadow = !o.noShadow; m.receiveShadow = true; m.frustumCulled = false; sc.add(m); });
  const mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), off = new THREE.Vector3(), base = new THREE.Vector3();
  // f: { jump, cheer, horns (0..1 raised), lie (0..1 lying on their backs, feet toward +ry), count, freeze, wave: [t0, speed] (each starts jumping as the wave reaches them) }
  const upd = (O, f = {}) => { const lie = f.lie || 0; D.forEach((d, i) => { const vis = f.count == null || i < f.count; d.vis = vis; d.lie = lie; const s = vis ? d.s : 0.0001; const t = f.freeze ? 0 : O;
      const jw = f.wave ? O > f.wave[0] + Math.hypot(d.p[0], d.p[2]) / f.wave[1] : f.jump; const bob = lie ? 0 : Math.abs(Math.sin(t * (jw ? 9 : 2) + d.ph)) * (jw ? 0.35 : 0.03) * s; const ry = d.ry + (lie ? 0 : Math.sin(t * 0.7 + d.ph) * 0.15);
      e.order = 'YXZ'; e.set(-lie * Math.PI / 2 * 0.97 + (lie ? 0.03 * Math.sin(O * 1.3 + d.ph) : 0), ry, f.cheer && !lie ? Math.sin(t * 7 + d.ph) * 0.08 : 0); q.setFromEuler(e); base.set(d.p[0], d.p[1] + bob + lie * 0.2 * s, d.p[2]);
      const put = (m, y, sx = 1) => { off.set(0, y * s, 0).applyQuaternion(q); mt.compose(base.clone().add(off), q, V([s * sx, s, s * sx])); m.setMatrixAt(i, mt); };
      put(legs, 0.38); put(body, 1.3); put(head, 2.15); put(hat, 2.45); put(eyes, 2.15); const hk = (jw && f.wave ? 1 : f.horns ?? 0) * (lie ? 0 : 1);
      const ch = f.cheer && !lie ? 0.5 + 0.5 * Math.sin(t * 7 + d.ph) : 0, aR = -(0.15 + 2.55 * hk), aL = 0.15 + (f.cheer && !lie ? 1.2 + 0.9 * ch : 0);   // right arm swings out (+z) to raise the horn, left arm pumps
      const arm = (m, hm, sx, a) => { const sq = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, a)); const qq = q.clone().multiply(sq); off.set(sx * 0.39 * s, 1.8 * s, 0).applyQuaternion(q); const sp = base.clone().add(off); mt.compose(sp, qq, V([s, s, s])); m.setMatrixAt(i, mt);
        const hp_ = sp.clone().add(V([0, -0.75 * s, 0]).applyQuaternion(qq)); mt.compose(hp_, qq, V([s, s, s])); hm.setMatrixAt(i, mt); return [hp_, qq]; };
      const [hR, qR] = arm(armR, handR, 1, -aR); arm(armL, handL, -1, -aL);
      if (hk > 0.01) { mt.compose(hR.clone().add(V([0, 0.08 * s, 0]).applyQuaternion(qR.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI))))), qR.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI))), V([s, s, s])); } else mt.compose(base, q, V([1e-4, 1e-4, 1e-4])); horn.setMatrixAt(i, mt); });
    parts.forEach(m => { m.instanceMatrix.needsUpdate = true; }); };
  upd(0); return { upd, D };
}
function dropsInst(sc, n, col = 0xbfe6ff, r = 0.06) { const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: col, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.75, envMapIntensity: 2 }), n); m.frustumCulled = false; m.castShadow = false; sc.add(m);
  const mt = new THREE.Matrix4(), q = new THREE.Quaternion(); return { m, set(i, p, s = 1) { mt.compose(p, q, V([s, s, s])); m.setMatrixAt(i, mt); }, done() { m.instanceMatrix.needsUpdate = true; } }; }
function sprite(tex, s, o = {}) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false, opacity: o.op ?? 1 })); sp.scale.setScalar(s); return sp; }
