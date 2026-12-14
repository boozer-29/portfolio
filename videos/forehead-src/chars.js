// ---------------------------------------------------------------- SCENES (Forehead: all new sets and characters)
const S = {};
const ctex = (w, h, draw) => canvasTex(w, h, draw);
// ---------------------------------------------------------------- the beat: TIKI TIKI at 84 heavy thumps a minute. The same grid as story.py
const TH = 60 / 84, B0 = 4.6, G = (k) => B0 + k * TH;
const D31 = G(70), OFF = G(72), LAND = G(74);   // the counter flips to Day 31; the hair leaves, goes round twice, lands again
const since = (O) => (((O - B0) % TH) + TH) % TH;
const beat = (O, sharp = 7) => Math.exp(-since(O) * sharp);
const after = (O, t0, sharp = 4) => (O < t0 ? 0 : Math.exp(-(O - t0) * sharp));
const sstep = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
// ---------------------------------------------------------------- THE FOREHEAD: one surface between the eyebrows and the hair. His face never changes; only this grows, and the same hair always sits on top of it
// setFore({ h, w, flare, d, wr, fr, ph, bend, hs }): h height, w width at the top, flare how fast it widens (0-1), wr wrinkle height, fr wrinkles per unit, ph their travel, bend how far the top leans forward, hs hair size
const FY0 = 0.5, HAIR0 = 0.515;
function addFore(P, ny = 26) {
  const geo = new THREE.BoxGeometry(2, 1, 2, 14, ny, 6); const base = geo.attributes.position.array.slice(); const m = new THREE.Mesh(geo, mat(P.C.skin, { roughness: 0.5 })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; P.head.add(m); P.fore = m;
  const hg = grp(0, 0, 0, P.head), hair = mat(P.C.hair, { roughness: 0.55 }); P.hairG = hg;   // the same five pieces of hair the rig always wears
  hg.add(rbox(0.7, 0.18, 0.64, hair, 0, 0.68, -0.01)); hg.add(rbox(0.7, 0.13, 0.12, hair, 0, 0.58, 0.27)); hg.add(rbox(0.08, 0.32, 0.52, hair, -0.33, 0.5, -0.05)); hg.add(rbox(0.08, 0.32, 0.52, hair, 0.33, 0.5, -0.05)); hg.add(rbox(0.7, 0.44, 0.1, hair, 0, 0.44, -0.29));
  hg.children.forEach(c => { c.position.y -= HAIR0; });
  let F = {}; const wide = (v) => lerp(0.664, F.w, sstep(v / F.flare)), deep = (v) => lerp(0.604, F.d, sstep(v / F.flare));
  const wrk = (v) => F.wr * Math.sin(v * F.h * F.fr - F.ph) * clamp(v / 0.04) * clamp((1 - v) / 0.04);
  // a point on the front of the forehead, in head space: x in world units, v 0 (eyebrows) to 1 (hairline)
  P.foreAt = (x, v) => V([x, FY0 + v * F.h, deep(v) / 2 + F.bend * v * v + wrk(v)]);
  P.setFore = (o = {}) => { F = { h: 0.2, w: 0.664, flare: 0.5, d: 0.604, wr: 0, fr: 3, ph: 0, bend: 0, hs: null, ...o }; const a = geo.attributes.position.array;
    for (let i = 0; i < a.length; i += 3) { const x = base[i], v = base[i + 1] + 0.5, z = base[i + 2], q = Math.max(Math.abs(x), Math.abs(z)) / (Math.pow(Math.pow(Math.abs(x), 9) + Math.pow(Math.abs(z), 9), 1 / 9) || 1);
      a[i] = x * q * wide(v) / 2; a[i + 1] = FY0 - 0.02 + v * (F.h + 0.06); a[i + 2] = z * q * deep(v) / 2 + F.bend * v * v + (z > 0.4 ? wrk(v) : 0); }
    geo.attributes.position.needsUpdate = true; geo.computeBoundingBox(); geo.computeBoundingSphere(); const k = F.w / 0.664, hs = F.hs ?? Math.sqrt(k); hg.visible = true; hg.position.set(0, FY0 + F.h, F.bend); hg.rotation.set(Math.atan2(2 * F.bend, Math.max(F.h, 0.01)), 0, 0); hg.scale.set(k, hs, Math.max(1, F.d / 0.604)); };
  P.setFore(); return P; }
// the hero: Kevin, as always, with a forehead that can grow
function makeHero() { const P = addFore(makeRig({ hairStyle: 'none' })); P.four = four(P, P.C.skin); P.four2 = four(P, P.C.skin); P.four3 = four(P, 0x9a6240); return P; }
// four fingers laid flat: the measuring hand. It belongs to the forehead it touches, so it never slides off or sinks in
function four(P, skin) { const g = grp(0, 0, 0, P.head), m = mat(new THREE.Color(skin).multiplyScalar(0.94).getHex(), { roughness: 0.5 }); for (let i = 0; i < 4; i++) g.add(rbox(0.3 - 0.018 * Math.abs(i - 1.4), 0.046, 0.06, m, -0.012 * Math.abs(i - 1.4), -0.072 + i * 0.048, 0)); g.visible = false; return g; }
// two-bone reach: puts the middle of a hand on a world point. Reaching above his own head needs a little cartoon stretch
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
function unreach(P) { P.arms.forEach(A => { const [u] = A.sh.children, [f, h] = A.el.children; u.scale.y = 1; u.position.y = -0.19; A.el.position.y = -0.38; f.scale.y = 1; f.position.y = -0.16; h.position.y = -0.4; }); }
function reach(P, i, world, pole = [0, -1, 0.35]) { P.root.updateMatrixWorld(true); const A = P.arms[i], t = P.spine.worldToLocal(_a.copy(world)).sub(A.sh.position); const d = t.length(), s = Math.max(1, d / 0.765), a = 0.38 * s, b = 0.4 * s, dir = t.clone().normalize(); const pl = V(pole).setX((i ? 1 : -1) * 0.8); pl.addScaledVector(dir, -pl.dot(dir)).normalize();
  const c = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), el = dir.clone().multiplyScalar(a * c).addScaledVector(pl, a * Math.sqrt(1 - c * c)), up = el.clone().normalize(), fo = t.clone().sub(el).normalize(), y = up.clone().negate(), z = fo.clone().addScaledVector(up, -fo.dot(up)); if (z.lengthSq() < 1e-6) z.set(0, 0, 1).addScaledVector(up, -up.z); z.normalize(); const x = _b.crossVectors(y, z).clone();
  A.sh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); A.el.rotation.set(-Math.acos(clamp(fo.dot(up), -1, 1)), 0, 0); const [u] = A.sh.children, [f, h] = A.el.children; u.scale.y = s; u.position.y = -0.19 * s; A.el.position.y = -a; f.scale.y = s; f.position.y = -0.16 * s; h.position.y = -b; }
// ---------------------------------------------------------------- the others (everyone here is new to the series)
// Shanice, his cousin: two big puffs, hoop earrings, a yellow dungaree dress over a teal top. Kind, and a terrible liar
function makeShanice() { const P = makeRig({ hood: 0x1fa39a, hoodD: 0x178a82, pants: 0xf2b632, skin: 0x9a6240, hair: 0x1c1412, hairStyle: 'none', noHood: true, shoe: 0xf4f4f4 }); addFore(P, 6); P.four = four(P, 0x9a6240);
  P.spine.add(rbox(0.6, 0.44, 0.04, mat(0xf2b632, { roughness: 0.8 }), 0, 0.22, 0.245)); for (const sx of [-1, 1]) { P.spine.add(rbox(0.1, 0.4, 0.04, mat(0xf2b632, { roughness: 0.8 }), sx * 0.24, 0.58, 0.245)); P.spine.add(ball(0.035, mat(0xfff4d8), sx * 0.24, 0.44, 0.27, undefined, 10)); P.hairG.add(ball(0.23, mat(0x1c1412, { roughness: 0.95 }), sx * 0.36, 0.33, -0.06, undefined, 12)); P.hairG.add(ball(0.06, mat(0xe8343c), sx * 0.27, 0.24, 0.04, undefined, 8));
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.014, 8, 20), GOLD); h.position.set(sx * 0.39, 0.15, 0.02); h.rotation.y = Math.PI / 2; P.head.add(h); } P.hips.add(rbox(0.82, 0.3, 0.52, mat(0xf2b632, { roughness: 0.8 }), 0, -0.1, 0)); return P; }
// the passport officer: sixty, khaki shirt with epaulettes, grey moustache, half-moon glasses. Nothing surprises him
function makeOfficer() { const P = makeRig({ hood: 0xb8a678, hoodD: 0xb8a678, pants: 0x3a3f4a, skin: 0x6b4128, hair: 0xb9b9bd, noHood: true, shoe: 0x15151a });
  for (const sx of [-1, 1]) { P.spine.add(rbox(0.24, 0.05, 0.26, mat(0x2a3a5a), sx * 0.36, 0.78, 0)); P.spine.add(rbox(0.2, 0.18, 0.03, mat(0xa89668), sx * 0.2, 0.5, 0.245)); P.head.add(rbox(0.19, 0.018, 0.02, GOLD, sx * 0.15, 0.31, 0.345)); } P.spine.add(rbox(0.1, 0.46, 0.03, mat(0x2a3a5a), 0, 0.5, 0.25)); P.head.add(rbox(0.3, 0.07, 0.06, mat(0xb9b9bd, { roughness: 0.9 }), 0, 0.205, 0.335)); return P; }
// the jerk man: striped apron, red bandana, a beard
function makeJerkMan() { const P = makeRig({ hood: 0xf4f0e6, hoodD: 0xf4f0e6, pants: 0x4a3a2e, skin: 0x5a3622, hair: 0x15100d, hairStyle: 'none', noHood: true, shoe: 0x23232a }); for (let i = 0; i < 5; i++) P.spine.add(rbox(0.13, 0.6, 0.04, mat(i % 2 ? 0xffffff : 0x1f8a4a, { roughness: 0.85 }), -0.26 + i * 0.13, 0.28, 0.25)); P.hips.add(rbox(0.66, 0.36, 0.04, mat(0x1f8a4a, { roughness: 0.85 }), 0, -0.1, 0.25));
  P.head.add(rbox(0.7, 0.2, 0.64, mat(0xd8303a, { roughness: 0.85 }), 0, 0.64, 0)); P.head.add(rbox(0.1, 0.1, 0.2, mat(0xd8303a), 0.2, 0.62, -0.4)); P.head.add(rbox(0.5, 0.13, 0.1, mat(0x15100d, { roughness: 0.95 }), 0, 0.02, 0.28)); return P; }
// a cricketer in whites: cap, pads; kind 'bat' carries a bat, 'ump' wears a white coat and a wide hat
function makeCricketer(i, kind) { const sk = [0x6b4128, 0x8a5a3c, 0x5a3622, 0x9a6240][i % 4]; const P = makeRig({ hood: 0xfaf8f0, hoodD: 0xfaf8f0, pants: kind === 'ump' ? 0x22242c : 0xfaf8f0, skin: sk, hair: 0x15100d, noHood: true, shoe: 0xffffff }); P.kind = kind;
  if (kind === 'ump') { P.head.add(cyl(0.58, 0.6, 0.05, mat(0xfaf8f0), 0, 0.74, 0, 20)); P.head.add(cyl(0.34, 0.38, 0.22, mat(0xfaf8f0), 0, 0.86, 0, 18)); P.hips.add(rbox(0.84, 0.6, 0.54, mat(0xfaf8f0), 0, -0.24, 0)); }
  else { P.head.add(rbox(0.72, 0.16, 0.66, mat(0x7a1f3a), 0, 0.72, 0)); P.head.add(rbox(0.5, 0.05, 0.26, mat(0x7a1f3a), 0, 0.66, 0.4)); }
  if (kind === 'bat') { P.bat = grp(0, -0.42, 0.06, P.arms[1].el); P.bat.add(rbox(0.07, 0.3, 0.07, mat(0x2a2a30), 0, -0.1, 0)); P.bat.add(rbox(0.2, 0.74, 0.08, mat(0xe0bc84, { roughness: 0.6 }), 0, -0.6, 0)); P.legs.forEach(L => L.knee.add(rbox(0.3, 0.44, 0.1, mat(0xffffff), 0, -0.16, 0.18))); } return P; }
function put(P, O, pos, ry, p, expr, who = 'extra', s = 1) { resetRig(P); unreach(P); hp(P, O, pos, ry, p, expr, who); P.root.scale.setScalar(s); }
function heroAt(P, O, pos, ry, p, expr, fore) { resetRig(P); unreach(P); hp(P, O, pos, ry, p, expr, 'hero'); P.four.visible = P.four2.visible = P.four3.visible = false; P.setFore(fore); }
// both eyes looking at one spot (dx, dy from -1 to 1), after face() has set them; cross = eyes turned in toward the nose
function look(P, dx, dy, cross = 0) { P.pupils.forEach((p, i) => { p.position.x = (i ? 1 : -1) * (0.15 - 0.038 * cross) + 0.038 * dx; p.position.y = 0.357 + 0.028 * dy; }); }
// ---------------------------------------------------------------- poses
const SITS = (O, ph = 0) => ({ ...idle(O, ph), bob: 0.07 + Math.sin(O * 2.2 + ph) * 0.008, legs: [[1.5, 1.45], [1.5, 1.45]], arms: [[-0.62, 0, -0.1, 0.55], [-0.62, 0, 0.1, 0.55]] });
const CHEER = (O, ph = 0) => ({ ...idle(O, ph), bob: 0.1 * Math.abs(Math.sin(O * 8 + ph)), arms: [[-2.7, 0, 0.3 + 0.2 * Math.sin(O * 10 + ph), 0.3], [-2.7, 0, -0.3 - 0.2 * Math.sin(O * 10 + ph), 0.3]] });
// the signature flash at the top of every forehead: "SHIIING!"
function flashAt(sp, O, t0, size) { const k = O - t0; sp.visible = k > 0 && k < 0.55; if (!sp.visible) return; const e = k < 0.08 ? k / 0.08 : 1 - (k - 0.08) / 0.47; sp.scale.setScalar(size * (0.25 + e)); sp.material.opacity = clamp(e * 1.4); sp.material.rotation = k * 0.9; }
