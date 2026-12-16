// ---------------------------------------------------------------- SCENES (Sound system bass: all new sets and characters)
const S = {};
const ctex = (w, h, draw) => canvasTex(w, h, draw);
// ---------------------------------------------------------------- the beat: TIKI TIKI at 84 heavy thumps a minute. The same grid as story.py; every bounce on screen reads it
const TH = 60 / 84, B0 = 5.6, G = (k) => B0 + k * TH;
const BWK = { 1: 0, 3: 10, 6: 21, 8: 29, 12: 45, 16: 52, 20: 64, 24: 74, END: 82 };
const bw = (d) => G(BWK[d]);
const kAt = (O) => Math.floor((O - B0) / TH + 1e-6);
const since = (O) => (((O - B0) % TH) + TH) % TH;
const beat = (O, sharp = 7) => Math.exp(-since(O) * sharp);
const after = (O, t0, sharp = 4) => (O < t0 ? 0 : Math.exp(-(O - t0) * sharp));
// ---------------------------------------------------------------- characters (Kevin is the hero; everyone else is new)
function makeHero() { return makeRig({}); }
// Granny Ivy: ninety, tiny, lilac house dress and cardigan, silver bun, round glasses, pink slippers. Always a hand cupped to her ear
function makeIvy(o = {}) {
  const P = makeRig({ hood: 0xb9a0d8, hoodD: 0xa58cc8, pants: 0xd8c8ee, skin: 0x7a4a30, hair: 0xe4e4e8, noHood: true, shoe: 0xff8fb0 });
  P.skirt = rbox(0.84, 0.5, 0.54, mat(0xd8c8ee, { roughness: 0.85 }), 0, -0.24, 0); P.hips.add(P.skirt);
  for (const sx of [-1, 1]) P.spine.add(rbox(0.2, 0.74, 0.04, mat(0x8f6fb8, { roughness: 0.9 }), sx * 0.3, 0.37, 0.245));
  P.bun = ball(0.2, mat(0xe4e4e8, { roughness: 0.7 }), 0, 0.86, -0.16, undefined, 14); P.head.add(P.bun);
  const fm = mat(0xc89a3a, { metalness: 0.7, roughness: 0.25 });
  for (const sx of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.016, 8, 24), fm); r.position.set(sx * 0.15, 0.36, 0.35); P.head.add(r); }
  P.head.add(rbox(0.07, 0.02, 0.02, fm, 0, 0.37, 0.355));
  if (o.sunhat) { P.head.add(cyl(0.62, 0.66, 0.05, mat(0xf4dc9a, { roughness: 0.9 }), 0, 0.72, 0, 24)); P.head.add(cyl(0.34, 0.38, 0.26, mat(0xf4dc9a, { roughness: 0.9 }), 0, 0.86, 0, 20)); P.head.add(cyl(0.385, 0.385, 0.07, mat(0xd8446a), 0, 0.78, 0, 20)); P.bun.visible = false; }
  if (o.bag) { P.bag = grp(0, -0.52, 0.06, P.arms[0].el); P.bag.add(rbox(0.34, 0.4, 0.2, mat(0x3aa87a, { roughness: 0.8 }), 0, -0.3, 0)); P.bag.add(rbox(0.06, 0.3, 0.06, mat(0xe8b070), 0.08, -0.02, 0.02)); P.bag.add(rbox(0.22, 0.12, 0.03, mat(0x3aa87a), 0, -0.06, 0)); }
  if (o.umbrella) { P.umb = grp(0, -0.46, 0.06, P.arms[0].el); P.umb.add(cyl(0.02, 0.02, 1.5, mat(0x3a2a20), 0, 0, 0, 8)); P.umb.top = grp(0, 0.74, 0, P.umb); const c = new THREE.Mesh(new THREE.ConeGeometry(1.0, 0.42, 10, 1, true), mat(0xe8446a, { roughness: 0.6, side: THREE.DoubleSide })); P.umb.top.add(c); }
  P.scaleK = 0.86; return P;
}
function makeGroom() { const P = makeRig({ hood: 0x20222c, hoodD: 0x20222c, pants: 0x20222c, skin: 0x8a5a3c, hair: 0x15100d, noHood: true, shoe: 0x0c0c0e, tie: 0xd8b040 }); P.spine.add(ball(0.06, mat(0xf4f4f4), -0.26, 0.6, 0.25, undefined, 10)); return P; }
function makeBride() { const P = makeRig({ hood: 0xffffff, hoodD: 0xffffff, pants: 0xffffff, skin: 0x7a4a30, hair: 0x1a1210, hairStyle: 'long', noHood: true, shoe: 0xffffff });
  const dress = cone(0.82, 1.15, mat(0xffffff, { roughness: 0.7 }), 0, -0.36, 0, 18); P.hips.add(dress);
  P.head.add(rbox(0.78, 0.05, 0.3, mat(0xf4e8c0, { metalness: 0.4, roughness: 0.3 }), 0, 0.8, 0.12)); P.head.add(rbox(1.16, 1.5, 0.05, mat(0xf4f8ff, { roughness: 0.95 }), 0, 0.1, -0.44)); for (let k = 0; k < 7; k++) P.head.add(ball(0.08, mat(k % 2 ? 0xff8fb4 : 0xffffff, { roughness: 0.7 }), -0.33 + k * 0.11, 0.8 + 0.03 * Math.sin(k * 2), 0.28, undefined, 8)); P.head.add(rbox(0.2, 0.05, 0.02, mat(0xd8305a), 0, 0.1, 0.32));
  P.knife = grp(0, -0.5, 0.08, P.arms[1].el); P.knife.add(rbox(0.06, 0.2, 0.06, mat(0xf4f4f4), 0, 0, 0)); P.knife.add(rbox(0.07, 0.5, 0.015, mat(0xdfe6ee, { metalness: 0.9, roughness: 0.15 }), 0, -0.34, 0)); return P; }
function makeSwimmer(i) { const sk = [0x8a5a3c, 0x6b4128, 0xc8946c, 0x5a3622][i % 4]; const P = makeRig({ hood: sk, hoodD: sk, pants: [0x1f8fe0, 0xe8343c, 0x2bb673, 0xe8a317][i % 4], skin: sk, hair: 0x111111, hairStyle: 'none', noHood: true, shoe: sk });
  P.head.add(rbox(0.71, 0.26, 0.65, mat([0xf4f4f4, 0xffd23a, 0x3ae8ff, 0xff6ad8][i % 4], { roughness: 0.3 }), 0, 0.62, -0.01)); P.glasses.visible = true; P.keepGlasses = true; return P; }
function makeConvict(i) { const c = npc(i, { hood: 0xe87a2a, hoodD: 0xe87a2a, pants: 0xe87a2a }); c.spine.add(rbox(0.36, 0.14, 0.02, mat(0x2a2a30), 0, 0.5, 0.245)); return c; }
function makeGuard(i) { const P = npc(i + 2, { hood: 0x2a3a5a, hoodD: 0x2a3a5a, pants: 0x1e2838, hairStyle: 'short' }); P.head.add(cyl(0.38, 0.4, 0.14, mat(0x1e2838), 0, 0.78, 0, 18)); P.head.add(rbox(0.5, 0.04, 0.24, mat(0x111111), 0, 0.7, 0.36)); P.spine.add(rbox(0.12, 0.14, 0.02, GOLD, -0.22, 0.56, 0.245)); return P; }
function makeFarmer() { const P = makeRig({ hood: 0x3a6ab0, hoodD: 0x2f5a98, pants: 0x3a6ab0, skin: 0x5a3622, hair: 0xb8b8b0, noHood: true, shoe: 0x4a3020 });
  P.spine.add(rbox(0.82, 0.24, 0.49, mat(0xd8d0b8, { roughness: 0.9 }), 0, 0.66, 0)); P.head.add(cyl(0.64, 0.68, 0.05, mat(0xe0b860, { roughness: 0.95 }), 0, 0.72, 0, 22)); P.head.add(cyl(0.32, 0.38, 0.26, mat(0xe0b860, { roughness: 0.95 }), 0, 0.86, 0, 18)); return P; }
function makeTourist(i) { const P = npc(i + 1, { hood: [0xff8c5a, 0x4ab8e8, 0x9bd84a, 0xf4d03a, 0xe86ab0][i % 5], pants: 0xd8c8a0, skin: [0xe7b289, 0xf0c8a8, 0x8a5a3c, 0xd8a078, 0xe7b289][i % 5], hair: [0x8a5a2a, 0xe8c860, 0x15100d, 0x6a3a1a, 0xb84a1a][i % 5], shoe: 0xf4f4f4 }); P.spine.add(rbox(0.26, 0.2, 0.14, mat(0x2a2a30, { roughness: 0.4 }), 0, 0.3, 0.3)); return P; }
function put(P, O, pos, ry, p, expr, who = 'extra') { resetRig(P); hp(P, O, pos, ry, p, expr, who); P.root.scale.setScalar(P.scaleK || 1); if (P.keepGlasses) P.glasses.visible = true; }
// ---------------------------------------------------------------- poses
const EAR = (O, ph = 0) => ({ ...idle(O, ph), spineX: 0.14, headZ: -0.12, arms: [[-0.1, 0, 0.16, 0.3], [-1.9, 0, 0.02, 2.2]] });
const FINGER = (O, up) => ({ ...idle(O, 0), arms: [[-0.1, 0, 0.16, 0.3], [lerp(-0.1, -2.5, up), 0, lerp(-0.16, -0.42, up), lerp(0.3, 0.55, up)]] });
// dancing on the beat: a dip on every thump, hips and arms swinging
const DANCE = (O, ph = 0, amt = 1) => { const d = beat(O, 6) * amt, sw = Math.sin((O - B0) / TH * Math.PI + ph) * amt; return { bob: -0.16 * d, spineZ: 0.12 * sw, spineY: 0.2 * sw, hipZ: -0.08 * sw, headZ: -0.1 * sw, headX: 0.12 * d,
  legs: [[0.5 * d, 0.95 * d, 0.06], [0.5 * d, 0.95 * d, -0.06]], arms: [[-1.2 - 0.6 * sw, 0, 0.35, 1.2], [-1.2 + 0.6 * sw, 0, -0.35, 1.2]] }; };
const BRACE = (O, k) => ({ ...idle(O, 0), spineX: -0.1 * k, headX: -0.14 * k, arms: [[-0.35 * k, 0, 0.16 + 0.35 * k, 0.3], [-0.35 * k, 0, -0.16 - 0.35 * k, 0.3]] });
// the pressure wave: his cheeks and hoodie ripple
function ripple(P, O, amt) { const r = amt * Math.sin(O * 75), q = amt * Math.sin(O * 61 + 1); P.head.scale.set(1 + 0.16 * amt + 0.06 * r, 1 - 0.1 * amt + 0.04 * q, 1); P.spine.scale.set(1 + 0.05 * r, 1, 1 + 0.05 * q); }
const calm = (P) => { P.head.scale.set(1, 1, 1); P.spine.scale.set(1, 1, 1); };
// ---------------------------------------------------------------- the sound system: a home-made plywood box, the amp with THE KNOB (always on 1), and the wall of boxes behind him
const PLY = mat(0xb5814a, { roughness: 0.75 }), BLK = mat(0x17181c, { roughness: 0.55 }), RIMM = mat(0x9aa0aa, { metalness: 0.7, roughness: 0.3 });
function coneMesh(r) { const g = grp(); g.add(cyl(r * 1.12, r * 1.12, 0.05, RIMM, 0, 0, 0, 28)); g.children[0].rotation.x = Math.PI / 2; const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.42, 0.12, 28, 1, false), BLK); c.rotation.x = Math.PI / 2; g.push = grp(0, 0, 0.02, g); g.push.add(c); g.push.add(ball(r * 0.36, mat(0x2e3138, { roughness: 0.35 }), 0, 0, 0.05, undefined, 16)); return g; }
function makeBox() { const g = grp(); g.add(rbox(0.92, 0.84, 0.6, PLY, 0, 0.42, 0)); g.add(rbox(0.82, 0.74, 0.04, BLK, 0, 0.42, 0.29)); g.cone = coneMesh(0.26); g.cone.position.set(0, 0.36, 0.33); g.add(g.cone); g.add(cyl(0.07, 0.07, 0.04, RIMM, -0.26, 0.69, 0.32, 14)); g.add(cyl(0.07, 0.07, 0.04, RIMM, 0.26, 0.69, 0.32, 14)); g.children[3].rotation.x = g.children[4].rotation.x = Math.PI / 2; return g; }
const dialTex = ctex(512, 512, (g, w, h) => { g.fillStyle = '#c9ccd2'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#16181c'; for (let i = 1; i <= 10; i++) { const a = (-225 + (i - 1) * 30) * Math.PI / 180; g.font = `900 ${i === 1 ? 74 : 52}px Arial`; g.fillStyle = i === 1 ? '#d0102a' : '#16181c'; g.fillText(i, w / 2 + Math.cos(a) * 200, h / 2 + Math.sin(a) * 200); } });
const knobA = (n) => -((-225 + (n - 1) * 30) + 90) * Math.PI / 180;
function makeAmp() { const g = grp(); g.add(rbox(0.8, 0.26, 0.4, mat(0x2a2d34, { metalness: 0.5, roughness: 0.4 }), 0, 0.13, 0)); g.add(rbox(0.76, 0.22, 0.02, mat(0xc9ccd2, { metalness: 0.5, roughness: 0.35 }), 0, 0.13, 0.2));
  g.leds = [...Array(8)].map((_, i) => { const m = rbox(0.03, 0.16, 0.012, mat(0x3cff6a, { emissive: 0x2cff5a, emissiveIntensity: 1.6 }), -0.31 + i * 0.048, 0.13, 0.215); g.add(m); return m; });
  const dial = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.21), new THREE.MeshStandardMaterial({ map: dialTex, roughness: 0.5 })); dial.position.set(0.24, 0.13, 0.212); g.add(dial);
  g.knob = grp(0.24, 0.13, 0.225, g); const kn = cyl(0.052, 0.058, 0.05, mat(0x15161a, { roughness: 0.3 }), 0, 0, 0.02, 24); kn.rotation.x = Math.PI / 2; g.knob.add(kn); g.knob.add(rbox(0.012, 0.05, 0.012, mat(0xff2a3a, { emissive: 0xff1a2a, emissiveIntensity: 0.9 }), 0, 0.03, 0.048)); g.knob.rotation.z = knobA(1); return g; }
// a wall of n boxes (instanced): the cabinets stand still, all the cones punch forward together
function boxWall(sc, cols, rows, o = {}) { const n = cols * rows, s = o.s ?? 1, m = new THREE.Matrix4(), q = new THREE.Quaternion(), g = grp(o.x || 0, o.y || 0, o.z ?? -2.6, sc); if (!n) { g.pump = () => {}; return g; }
  const body = new THREE.InstancedMesh(rgeo(0.94, 0.9, 0.6), PLY, n), face = new THREE.InstancedMesh(rgeo(0.84, 0.8, 0.05), BLK, n), rim = new THREE.InstancedMesh(new THREE.TorusGeometry(0.3, 0.035, 8, 22), RIMM, n), cn = new THREE.InstancedMesh(new THREE.SphereGeometry(0.27, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, 0.5), mat(0x2e3138, { roughness: 0.4 }), n);
  const r = rnd(o.seed || 3); const P = [...Array(n)].map((_, i) => { const c = i % cols, w = Math.floor(i / cols); return o.mountain ? o.mountain(i, r) : V([(c - (cols - 1) / 2) * s + (r() - 0.5) * 0.04, (w + 0.46) * 0.92 * s, (r() - 0.5) * 0.1]); });
  g.pump = (k) => { P.forEach((p, i) => { const sv = V([s, s, s]); cn.setMatrixAt(i, m.compose(V([p.x, p.y, p.z + (0.28 + 0.26 * k) * s]), q, sv)); }); cn.instanceMatrix.needsUpdate = true; };
  P.forEach((p, i) => { const sv = V([s, s, s]); body.setMatrixAt(i, m.compose(p, q, sv)); face.setMatrixAt(i, m.compose(V([p.x, p.y, p.z + 0.29 * s]), q, sv)); rim.setMatrixAt(i, m.compose(V([p.x, p.y, p.z + 0.32 * s]), q, sv)); });
  [body, face, rim, cn].forEach(x => { x.castShadow = x.receiveShadow = true; x.frustumCulled = false; g.add(x); }); g.pump(0); return g; }
// the DJ spot, the same in every place: a crate, the front box, the amp on top, the hero behind it, the wall behind him
function djRig(sc, x, z, cols, rows, o = {}) { const g = grp(x, 0, z, sc); const crate = rbox(1.0, 0.36, 0.66, mat(0x8a6238, { roughness: 0.9 }), 0, 0.18, 0); g.add(crate); const box = makeBox(); box.position.y = 0.36; g.add(box); const amp = makeAmp(); amp.position.set(0, 1.2, 0.02); g.add(amp);
  const hero = makeHero(); sc.add(hero.root); const wall = boxWall(g, cols, rows, o); return { g, crate, box, amp, hero, wall, x, z }; }
const LEDON = mat(0x3cff6a, { emissive: 0x2cff5a, emissiveIntensity: 1.6 });
function pumpRig(d, O, k) { d.box.cone.push.position.z = 0.02 + 0.2 * k; d.box.scale.set(1 + 0.03 * k, 1 - 0.02 * k, 1); d.wall.pump(k); d.amp.leds.forEach((l, i) => { const h = clamp(0.2 + 0.8 * k * (0.6 + 0.4 * Math.sin(i * 2.3 + O * 9)) + 0.15 * Math.sin(O * 13 + i)); l.scale.y = h; l.position.y = 0.05 + 0.08 * h; }); }
// ---------------------------------------------------------------- animals and props
function makeLizard(o = {}) { const g = grp(); const m = mat(0x5ac83a, { roughness: 0.6 }), d = mat(0x3a9a2a, { roughness: 0.6 }); g.add(rbox(0.16, 0.1, 0.42, m, 0, 0.1, 0)); g.head = grp(0, 0.14, 0.26, g); g.head.add(rbox(0.15, 0.12, 0.18, m, 0, 0, 0.04));
  for (const sx of [-1, 1]) { g.head.add(ball(0.04, mat(0xfff6c8), sx * 0.07, 0.07, 0.05, undefined, 10)); g.head.add(ball(0.02, mat(0x111111), sx * 0.085, 0.075, 0.08, undefined, 8)); }
  g.add(rbox(0.07, 0.06, 0.3, d, 0, 0.09, -0.33)); g.add(rbox(0.04, 0.04, 0.22, d, 0, 0.08, -0.55)); g.legs = [[-0.11, 0.13], [0.11, 0.13], [-0.11, -0.13], [0.11, -0.13]].map(([x, z]) => { const l = rbox(0.05, 0.09, 0.05, d, x, 0.045, z); g.add(l); return l; });
  if (o.scarf) { g.head.add(rbox(0.19, 0.06, 0.12, mat(0xe8243c, { roughness: 0.95 }), 0, -0.05, -0.04)); g.head.add(rbox(0.05, 0.16, 0.03, mat(0xe8243c, { roughness: 0.95 }), 0.08, -0.12, 0.03)); } g.scale.setScalar(1.5); return g; }
function makeCow(i) { const g = grp(); const w = mat(0xf6f2ea, { roughness: 0.8 }), b = mat(i % 2 ? 0x6a3f26 : 0x1d1c1e, { roughness: 0.8 }), pk = mat(0xf0a0a0, { roughness: 0.6 }); g.body = grp(0, 0, 0, g); g.body.add(rbox(0.86, 0.84, 1.7, w, 0, 1.1, 0));
  g.body.add(rbox(0.88, 0.42, 0.5, b, 0, 1.26, 0.36)); g.body.add(rbox(0.88, 0.36, 0.44, b, 0, 1.02, -0.45)); g.body.add(ball(0.22, pk, 0, 0.66, -0.4, undefined, 14)); for (const [x, z] of [[-0.07, -0.34], [0.07, -0.34], [-0.07, -0.48], [0.07, -0.48]]) g.body.add(cyl(0.025, 0.03, 0.12, pk, x, 0.48, z, 8));
  [[-0.28, 0.62], [0.28, 0.62], [-0.28, -0.66], [0.28, -0.66]].forEach(([x, z]) => { g.body.add(rbox(0.2, 0.7, 0.2, w, x, 0.36, z)); g.body.add(rbox(0.22, 0.12, 0.22, b, x, 0.06, z)); });
  g.tail = grp(0, 1.4, -0.86, g.body); g.tail.add(rbox(0.06, 0.6, 0.06, w, 0, -0.3, -0.04)); g.tail.add(rbox(0.12, 0.16, 0.1, b, 0, -0.64, -0.04));
  g.head = grp(0, 1.5, 1.0, g.body); g.head.add(rbox(0.56, 0.56, 0.5, w, 0, 0, 0.1)); g.head.add(rbox(0.58, 0.3, 0.3, b, 0, 0.16, 0)); g.head.add(rbox(0.46, 0.26, 0.2, pk, 0, -0.16, 0.4)); for (const sx of [-1, 1]) { g.head.add(rbox(0.06, 0.05, 0.02, mat(0x8a4040), sx * 0.11, -0.14, 0.51)); g.head.add(rbox(0.26, 0.12, 0.08, b, sx * 0.4, 0.14, 0)); g.head.add(cone(0.06, 0.2, mat(0xe8dcc0), sx * 0.2, 0.36, 0, 8)); }
  g.eyes = [-1, 1].map(sx => { const e = grp(sx * 0.16, 0.08, 0.36, g.head); e.add(ball(0.085, mat(0xffffff, { roughness: 0.2 }), 0, 0, 0, undefined, 12)); const p = ball(0.045, mat(0x111111), 0, 0, 0.06, undefined, 10); e.add(p); e.p = p; return e; }); return g; }
function makeCake() { const g = grp(); const w = mat(0xfffaf2, { roughness: 0.5 }), pk = mat(0xff9ac0, { roughness: 0.5 }); let y = 0; [0.46, 0.37, 0.29, 0.21, 0.13].forEach((r) => { g.add(cyl(r, r, 0.2, w, 0, y + 0.1, 0, 28)); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283; g.add(ball(0.032, pk, Math.cos(a) * r, y + 0.2, Math.sin(a) * r, undefined, 8)); } y += 0.2; });
  g.add(rbox(0.06, 0.16, 0.05, mat(0x20222c), -0.04, y + 0.08, 0)); g.add(rbox(0.07, 0.16, 0.05, mat(0xffffff), 0.05, y + 0.08, 0)); return g; }
const PLATEC = [0x3a6ad8, 0xd8446a, 0x2a9a7a, 0xe8a020, 0x8a5ac8, 0x2a9ad8];
function makePlate(i) { const g = grp(); const p = cyl(0.17, 0.17, 0.03, mat(0xfdfdfb, { roughness: 0.2 }), 0, 0.17, 0, 26); p.rotation.x = Math.PI / 2; g.add(p); const r = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.014, 8, 26), mat(PLATEC[i % 6], { roughness: 0.25 })); r.position.set(0, 0.17, 0.017); g.add(r); g.add(ball(0.045, mat(PLATEC[(i + 2) % 6]), 0, 0.17, 0.012, undefined, 8)); return g; }
function makeCup() { const g = grp(); g.add(cyl(0.11, 0.07, 0.15, mat(0xfdfdfb, { roughness: 0.2 }), 0, 0.1, 0, 20)); const h = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.015, 8, 16), mat(0xfdfdfb, { roughness: 0.2 })); h.position.set(0.13, 0.1, 0); g.add(h); g.add(cyl(0.15, 0.12, 0.02, mat(0xfdfdfb, { roughness: 0.2 }), 0, 0.01, 0, 20)); g.add(cyl(0.112, 0.112, 0.02, mat(0xd8446a), 0, 0.15, 0, 20)); return g; }
const butterTex = ctex(256, 128, (g, w, h) => { g.fillStyle = '#ffe066'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f5ab8'; g.fillRect(0, 30, w, 68); g.fillStyle = '#fff'; g.font = '900 52px Arial'; g.textAlign = 'center'; g.fillText('BUTTER', w / 2, 83); });
function makeButter() { const g = grp(); g.add(rbox(0.36, 0.16, 0.2, mat(0xffe066, { roughness: 0.5 }), 0, 0.08, 0)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.15), new THREE.MeshStandardMaterial({ map: butterTex, roughness: 0.5 })); f.position.set(0, 0.08, 0.102); g.add(f); return g; }
