// "What if your hype men doubled every day?" — Polygram series, episode renderer (three.js, rig v2, IBL lighting)
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { OBB } from 'three/addons/math/OBB.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const W = 1080, H = 1920; export const DUR = 77.6;
let DIALOGUE = [];
function spanHit(c, O) { for (const [a, b] of c.spans) if (O >= a - 0.02 && O < b + 0.03) return true; return false; }

// ---------------------------------------------------------------- story steps (one doubling each)
const STEPS = [{"day": 1, "t": 4.6, "t1": 11.0, "v": "1", "cmp": "≈ ONE FRIEND WHO GASSES YOU UP", "setup": "Day 1. He gets a hype man.", "son": 4.95, "punch": "Unpaid.", "pon": 6.89}, {"day": 3, "t": 11.0, "t1": 19.8, "v": "4", "cmp": "≈ A LIBRARY AT 120 dB", "setup": "Libraries ask for silence: 40 decibels.", "son": 11.35, "punch": "An air horn is 120.", "pon": 13.81}, {"day": 5, "t": 19.8, "t1": 29.4, "v": "16", "cmp": "≈ A WHOLE FOOTBALL SQUAD", "setup": "The average job interview lasts 40 minutes.", "son": 20.15, "punch": "His lasts 40 seconds.", "pon": 22.77}, {"day": 8, "t": 29.4, "t1": 37.2, "v": "128", "cmp": "≈ 2 PACKED BUSES", "setup": "Day 8. Driving test.", "son": 29.75, "punch": "He checks his mirror. Once.", "pon": 31.45}, {"day": 13, "t": 37.2, "t1": 45.6, "v": "4,096", "cmp": "≈ A FULL CRUISE SHIP", "setup": "The dentist needs total silence.", "son": 37.55, "punch": "4,096 men hold their breath.", "pon": 39.73}, {"day": 16, "t": 45.6, "t1": 53.2, "v": "32,768", "cmp": "≈ JAMAICA'S NATIONAL STADIUM", "setup": "Day 16. His hype men need a stadium.", "son": 45.95, "punch": "He's tying his shoelace.", "pon": 48.29}, {"day": 20, "t": 53.2, "t1": 59.8, "v": "524,288", "cmp": "≈ ALL OF KINGSTON", "setup": "A sneeze leaves your nose at 160 km/h.", "son": 53.55, "punch": "His 'BLESS UP' goes faster.", "pon": 55.97}, {"day": 23, "t": 59.8, "t1": 67.0, "v": "4,194,304", "cmp": "≈ MORE THAN ALL OF JAMAICA", "setup": "Jamaica has 2.8 million people.", "son": 60.15, "punch": "His hype men are now standing in the sea.", "pon": 62.29}, {"day": "END", "t": 67.0, "t1": 77.3, "v": "67,108,864", "cmp": "≈ THE WHOLE UK", "setup": "Day 27. He does something truly heroic.", "son": 67.35, "punch": "Nobody's watching.", "pon": 69.81}];   // generated from timeline.json (step 2)
const TITLE = { t0: 0.15, t1: 3.1 };
const TL = Object.fromEntries(STEPS.map(s => [s.day, s]));   // TL[12].t etc.

// ---------------------------------------------------------------- renderer (RS = 2 renders true 4K)
const RS = Number(new URLSearchParams(location.search).get('s')) || 1;
function hiDPI(c) {
  if (RS === 1) return c; const P = CanvasRenderingContext2D.prototype;
  for (const p of ['shadowBlur', 'shadowOffsetX', 'shadowOffsetY']) { const d = Object.getOwnPropertyDescriptor(P, p); Object.defineProperty(c, p, { get() { return d.get.call(this) / RS; }, set(v) { d.set.call(this, v * RS); } }); }
  const f = Object.getOwnPropertyDescriptor(P, 'filter'); Object.defineProperty(c, 'filter', { get() { return f.get.call(this); }, set(v) { f.set.call(this, String(v).replace(/blur\(([\d.]+)px\)/g, (m, n) => `blur(${n * RS}px)`)); } });
  c.setTransform(RS, 0, 0, RS, 0, 0); return c;
}
const glc = document.createElement('canvas'); glc.width = W * RS; glc.height = H * RS;
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W * RS, H * RS, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const pmrem = new THREE.PMREMGenerator(renderer);
const ENV = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;     // soft studio IBL: glossy reflections + bounce light
// ambient occlusion (the reference look: soft contact shadows where bodies meet floors, props and each other); MSAA kept via a multisampled target
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * RS, H * RS, { type: THREE.HalfFloatType, samples: 4 })); composer.setPixelRatio(1); composer.setSize(W * RS, H * RS);
const rpass = new RenderPass(new THREE.Scene(), new THREE.PerspectiveCamera()), gtao = new GTAOPass(new THREE.Scene(), new THREE.PerspectiveCamera(), W * RS, H * RS);
gtao.updateGtaoMaterial({ radius: 1.1, distanceExponent: 1.6, thickness: 2.0, scale: 1.6, samples: 16 }); gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 }); gtao.blendIntensity = 1.0;
composer.addPass(rpass); composer.addPass(gtao); composer.addPass(new OutputPass());
function draw3D(sc, c) { rpass.scene = gtao.scene = sc; rpass.camera = gtao.camera = c; composer.render(); }

const out = document.getElementById('out'); out.width = W * RS; out.height = H * RS; const ctx = hiDPI(out.getContext('2d'));
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const sceneC = mk(W * RS, H * RS), sctx = hiDPI(sceneC.getContext('2d'));
const sharpC = mk(W * RS, H * RS), shctx = hiDPI(sharpC.getContext('2d'));
const smallC = mk(270 * RS, 480 * RS), smctx = hiDPI(smallC.getContext('2d'));
const tmpC = mk(W * RS, H * RS), tctx = hiDPI(tmpC.getContext('2d'));
const accC = mk(W * RS, H * RS), actx = hiDPI(accC.getContext('2d'));

// ---------------------------------------------------------------- helpers
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const eOut = t => 1 - Math.pow(1 - t, 3), eIn = t => t * t * t, eIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const elastic = t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const EASE = { out: eOut, in: eIn, io: eIO, lin: t => t };
const V = (a) => new THREE.Vector3(...a);
function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const MATS = {}, GEOS = {};
function mat(hex, o = {}) { const k = hex + JSON.stringify(o); return MATS[k] ||= new THREE.MeshStandardMaterial({ color: hex, roughness: 0.6, metalness: 0, envMapIntensity: 0.8, flatShading: true, ...o }); }
function rgeo(w, h, d) { const k = `${w}|${h}|${d}`; return GEOS[k] ||= new RoundedBoxGeometry(w, h, d, 2, Math.min(w, h, d) * 0.18); }
function rbox(w, h, d, c, x = 0, y = 0, z = 0, o) { const m = new THREE.Mesh(rgeo(w, h, d), c && c.isMaterial ? c : mat(c, o)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
function ball(r, c, x = 0, y = 0, z = 0, o, seg = 32) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.66)), c && c.isMaterial ? c : mat(c, o)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
const grp = (x = 0, y = 0, z = 0, parent) => { const g = new THREE.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; };
function canvasTex(w, h, draw) { const c = mk(w, h); draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function skyDome(top, mid, bot, r = 150) {
  const t = canvasTex(8, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.5, mid); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  return new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, toneMapped: false, fog: false }));
}
function cloud(x, y, z, s = 1) { const g = grp(x, y, z); const m = mat(0xffffff, { roughness: 0.95, envMapIntensity: 0.4 }); [[0, 0, 0, 1.6], [1.6, -0.3, 0.2, 1.2], [-1.5, -0.4, 0, 1.1], [0.6, 0.6, -0.3, 1.0]].forEach(([a, b, c, r]) => { const s2 = ball(r, m, a, b, c, undefined, 18); s2.castShadow = false; g.add(s2); }); g.scale.setScalar(s); return g; }
function bubbles(sc, n, box3, rmin, rmax, seed) {   // glossy Frutiger bubbles (instanced)
  const geo = new THREE.SphereGeometry(1, 28, 18);
  const m = new THREE.MeshStandardMaterial({ color: 0xd8fbff, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.32, envMapIntensity: 2.2, depthWrite: false });
  const im = new THREE.InstancedMesh(geo, m, n); im.castShadow = false; sc.add(im);
  const r = rnd(seed); const data = [...Array(n)].map(() => ({ x: lerp(box3[0], box3[1], r()), y: lerp(box3[2], box3[3], r()), z: lerp(box3[4], box3[5], r()), s: lerp(rmin, rmax, r()), p: r() * 10, sp: 0.15 + r() * 0.3 }));
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion();
  return { im, update(O, k = 1) {
    data.forEach((d, i) => { const y = box3[2] + ((d.y - box3[2] + O * d.sp) % (box3[3] - box3[2])); const s = d.s * k * (1 + 0.04 * Math.sin(O * 3 + d.p));
      mtx.compose(V([d.x + Math.sin(O * 0.8 + d.p) * 0.3, y, d.z + Math.cos(O * 0.6 + d.p) * 0.3]), q, V([s, s, s])); im.setMatrixAt(i, mtx); });
    im.instanceMatrix.needsUpdate = true; im.visible = k > 0.001;
  } };
}

// ---------------------------------------------------------------- characters (rig v2: spine, elbows, knees, face controls)
const HERO = { hood: 0xD7262E, hoodD: 0x9e1a21, pants: 0x4a5d8a, pantsD: 0x34446a, skin: 0xE7B289, hair: 0x2a1d17, shoe: 0x23232a };
const DENIM = new THREE.MeshPhysicalMaterial({ color: 0x4f6393, roughness: 0.62, sheen: 0.6, sheenColor: new THREE.Color(0x9fb4ff), clearcoat: 0.15, envMapIntensity: 0.9 });
function makeRig(o = {}) {
  const C = { ...HERO, ...o };
  const fab = mat(C.hood, { roughness: 0.75 }), fabD = mat(C.hoodD, { roughness: 0.75 }), pants = mat(C.pants, { roughness: 0.7 }), skin = mat(C.skin, { roughness: 0.5 }), hair = mat(C.hair, { roughness: 0.55 });
  const root = grp(); const hips = grp(0, 0.92, 0, root);
  hips.add(rbox(0.74, 0.32, 0.44, pants, 0, 0, 0)); hips.add(rbox(0.76, 0.07, 0.46, mat(0x2b2b30, { roughness: 0.4 }), 0, 0.14, 0));
  const P = { root, hips, C };
  if (o.yams) {
    const g = grp(0, -0.03, -0.12, hips); P.glute = g;
    const lobes = [ball(0.2, DENIM, -0.17, 0, -0.16), ball(0.2, DENIM, 0.17, 0, -0.16)]; lobes.forEach(l => { l.scale.set(1, 0.95, 0.9); g.add(l); }); P.lobes = lobes;
    P.caps = lobes.map(l => { const c = new THREE.Mesh(new THREE.SphereGeometry(0.204, 40, 14, 0, Math.PI * 2, 0, 0.82), mat(0xcdd8e8, { roughness: 0.92 })); c.position.copy(l.position); c.scale.copy(l.scale); c.visible = false; c.castShadow = false; g.add(c); return c; });
    g.add(rbox(0.026, 0.34, 0.05, mat(0x2f3d62), 0, 0, -0.33));
    for (const sx of [-1, 1]) { const pk = rbox(0.13, 0.1, 0.02, mat(0x3a4a74), sx * 0.17, 0.07, -0.33); g.add(pk); }
    P.flaps = [rbox(0.15, 0.17, 0.04, DENIM, -0.05, -0.04, -0.34), rbox(0.15, 0.17, 0.04, DENIM, 0.05, -0.04, -0.34)]; P.flaps.forEach(f => { f.visible = false; g.add(f); });
    P.boxers = rbox(0.1, 0.2, 0.02, mat(0xff5c8a), 0, -0.04, -0.33); P.boxers.visible = false; g.add(P.boxers);
  }
  P.legs = [-1, 1].map(sx => { const thigh = grp(sx * 0.18, -0.1, 0, hips); thigh.add(rbox(0.29, 0.44, 0.31, pants, 0, -0.21, 0));
    const knee = grp(0, -0.42, 0, thigh); knee.add(rbox(0.27, 0.4, 0.29, pants, 0, -0.19, 0)); knee.add(rbox(0.3, 0.13, 0.44, mat(C.shoe, { roughness: 0.4 }), 0, -0.42, 0.05)); return { thigh, knee }; });
  const spine = grp(0, 0.14, 0, hips); P.spine = spine;
  spine.add(rbox(0.8, 0.76, 0.47, fab, 0, 0.37, 0));
  if (!o.noHood) { spine.add(rbox(0.5, 0.18, 0.05, fabD, 0, 0.18, 0.24)); spine.add(rbox(0.68, 0.27, 0.17, fabD, 0, 0.75, -0.2)); }
  P.strings = o.noHood ? [] : [grp(-0.09, 0.66, 0.245, spine), grp(0.09, 0.66, 0.245, spine)]; P.strings.forEach(s => s.add(rbox(0.04, 0.2, 0.03, mat(0xf4f4f4), 0, -0.1, 0)));
  if (o.tie) { spine.add(rbox(0.26, 0.5, 0.04, mat(0xf4f4f4), 0, 0.6, 0.235)); spine.add(rbox(0.09, 0.44, 0.05, mat(o.tie), 0, 0.55, 0.25)); }
  if (o.pack) spine.add(rbox(0.62, 0.7, 0.3, mat(0xdadde3), 0, 0.42, -0.36));
  P.arms = [-1, 1].map(sx => { const sh = grp(sx * 0.51, 0.65, 0, spine); sh.add(rbox(0.23, 0.38, 0.27, fab, 0, -0.19, 0));
    const el = grp(0, -0.38, 0, sh); el.add(rbox(0.22, 0.33, 0.26, fab, 0, -0.16, 0)); el.add(rbox(0.2, 0.18, 0.22, skin, 0, -0.4, 0)); return { sh, el }; });
  const neck = grp(0, 0.77, 0, spine), head = grp(0, 0.04, 0, neck); P.neck = neck; P.head = head;
  head.add(rbox(0.66, 0.64, 0.6, skin, 0, 0.32, 0));
  const skinD = mat(new THREE.Color(C.skin).multiplyScalar(0.9).getHex(), { roughness: 0.5 }); P.nose = rbox(0.11, 0.17, 0.12, skinD, 0, 0.255, 0.33); P.nose.castShadow = false; head.add(P.nose);
  for (const sx of [-1, 1]) { const ear = rbox(0.07, 0.17, 0.13, skinD, sx * 0.345, 0.3, 0.02); ear.castShadow = false; head.add(ear); }
  if (o.hairStyle === 'long') { head.add(rbox(0.72, 0.2, 0.66, hair, 0, 0.68, -0.01)); head.add(rbox(0.72, 0.62, 0.14, hair, 0, 0.36, -0.3)); head.add(rbox(0.1, 0.56, 0.5, hair, -0.35, 0.36, -0.05)); head.add(rbox(0.1, 0.56, 0.5, hair, 0.35, 0.36, -0.05)); head.add(rbox(0.7, 0.12, 0.12, hair, 0, 0.6, 0.27)); }
  else if (o.hairStyle !== 'none') { head.add(rbox(0.7, 0.18, 0.64, hair, 0, 0.68, -0.01)); head.add(rbox(0.7, 0.13, 0.12, hair, 0, 0.58, 0.27)); head.add(rbox(0.08, 0.32, 0.52, hair, -0.33, 0.5, -0.05)); head.add(rbox(0.08, 0.32, 0.52, hair, 0.33, 0.5, -0.05)); head.add(rbox(0.7, 0.44, 0.1, hair, 0, 0.44, -0.29)); }
  P.eyes = []; P.pupils = []; P.lids = []; P.brows = [];
  for (const sx of [-1, 1]) {
    const e = rbox(0.15, 0.11, 0.03, mat(0xf3efe8, { roughness: 0.15 }), sx * 0.15, 0.36, 0.305); e.castShadow = false; head.add(e); P.eyes.push(e);
    const p = rbox(0.065, 0.085, 0.02, mat(0x15110f, { roughness: 0.1 }), sx * 0.15, 0.35, 0.325); p.castShadow = false; head.add(p); P.pupils.push(p);
    const hl = rbox(0.025, 0.025, 0.01, mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.6 }), sx * 0.15 + 0.02, 0.38, 0.336); hl.castShadow = false; head.add(hl);
    const l = rbox(0.17, 0.16, 0.035, skin, sx * 0.15, 0.44, 0.31); l.castShadow = false; l.scale.y = 0.01; head.add(l); P.lids.push(l);
    const b = grp(sx * 0.15, 0.49, 0.315, head); b.add(rbox(0.2, 0.06, 0.04, hair)); P.brows.push(b);
  }
  const mouth = grp(0, 0.15, 0.305, head); const mc = mat(0x4a1f1a), mi = mat(0x3a1512);
  P.mLine = rbox(0.18, 0.04, 0.02, mc); P.mO = rbox(0.14, 0.15, 0.02, mi); P.mGrin = rbox(0.26, 0.09, 0.02, mi); P.teeth = rbox(0.24, 0.05, 0.022, mat(0xffffff), 0, 0.01, 0.002);
  P.cL = rbox(0.06, 0.04, 0.02, mc, -0.11, 0, 0); P.cR = rbox(0.06, 0.04, 0.02, mc, 0.11, 0, 0);
  [P.mLine, P.mO, P.mGrin, P.teeth, P.cL, P.cR].forEach(m => { m.castShadow = false; mouth.add(m); });
  P.glasses = grp(0, 0, 0, head); P.glasses.visible = false;
  const gm = mat(0x0b0b10, { roughness: 0.08, metalness: 0.5 }); P.glasses.add(rbox(0.25, 0.15, 0.03, gm, -0.15, 0.35, 0.335)); P.glasses.add(rbox(0.25, 0.15, 0.03, gm, 0.15, 0.35, 0.335)); P.glasses.add(rbox(0.7, 0.04, 0.03, gm, 0, 0.41, 0.335));
  if (o.helmet) { const hm = P.helmet = new THREE.Mesh(new THREE.SphereGeometry(0.6, 32, 24), new THREE.MeshStandardMaterial({ color: 0xcfeaff, transparent: true, opacity: 0.22, roughness: 0.02, metalness: 0.3, envMapIntensity: 2.5, depthWrite: false })); hm.position.y = 0.32; head.add(hm); head.add(rbox(0.06, 0.06, 0.34, mat(0x222222), 0.28, 0.12, 0.2)); }
  if (o.afro) {
    const anchor = grp(0, 0.61, 0, head), inner = grp(0, 0, 0, anchor); P.afro = anchor; P.afroIn = inner;
    const am = mat(o.afroC || 0x4a3022, { roughness: 0.88, envMapIntensity: 0.7 }), am2 = mat(o.afroC2 || 0x5c3d2b, { roughness: 0.85, envMapIntensity: 0.7 });
    const core = ball(1, am, 0, 0.8, -0.2, undefined, 28); core.scale.set(1, 0.8, 1); inner.add(core); P.afroCore = core;
    const ar = rnd(31); for (let i = 0; i < 46; i++) { const u = ar() * 2 - 1, a = ar() * 6.283; const yd = -0.12 + 1.12 * Math.pow((u + 1) / 2, 0.8); const r = Math.sqrt(Math.max(0, 1 - yd * yd));
      const b = ball(0.2 + ar() * 0.12, i % 3 ? am : am2, Math.cos(a) * r * 0.97, 0.8 + yd * 0.8 * 0.97, -0.2 + Math.sin(a) * r * 0.97, undefined, 14); inner.add(b); }
    P.setAfro = (R, O = 0, sq = 0) => { anchor.scale.setScalar(R); const j = 0.012 * Math.sin(O * 4.3); inner.scale.set(1 + j + 0.08 * sq, 1 - j - 0.14 * sq, 1 + j + 0.08 * sq); };
  }
  P.setYams = (s) => { if (!P.glute) return; P.glute.scale.setScalar(s); P.glute.position.y = Math.max(-0.03, 0.19 * s - 0.9); };
  P.face = (expr, O, talk = false) => face(P, expr, O, talk);
  return P;
}
function face(P, expr, O, talk) {
  [P.mLine, P.mO, P.mGrin, P.teeth, P.cL, P.cR].forEach(m => m.visible = false);
  P.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.49; });
  P.pupils.forEach((p, i) => { p.scale.set(1, 1, 1); p.position.set((i ? 1 : -1) * 0.15, 0.35, 0.325); });
  const corners = (y, r) => { P.cL.visible = P.cR.visible = true; P.cL.position.y = P.cR.position.y = y; P.cL.rotation.z = -r; P.cR.rotation.z = r; };
  switch (expr) {
    case 'calm': P.mLine.visible = true; corners(0.02, 0.3); break;
    case 'smile': P.mGrin.visible = P.teeth.visible = true; P.mGrin.scale.set(0.8, 0.7, 1); P.teeth.scale.set(0.8, 1, 1); break;
    case 'smirk': P.mLine.visible = true; corners(0.0, 0); P.cR.position.y = 0.04; P.cR.rotation.z = 0.5; P.brows[0].rotation.z = -0.2; P.brows[1].position.y = 0.52; break;
    case 'shock': P.mO.visible = true; P.mO.scale.set(1, 1, 1); P.brows.forEach(b => b.position.y = 0.55); P.pupils.forEach(p => p.scale.set(0.6, 0.6, 1)); break;
    case 'grit': P.mGrin.visible = P.teeth.visible = true; P.mGrin.scale.set(1, 1, 1); P.teeth.scale.set(1, 1, 1); P.brows[0].rotation.z = -0.35; P.brows[1].rotation.z = 0.35; P.brows.forEach(b => b.position.y = 0.46); break;
    case 'worried': P.mLine.visible = true; corners(-0.02, -0.3); P.brows[0].rotation.z = 0.35; P.brows[1].rotation.z = -0.35; break;
    case 'laugh': P.mGrin.visible = P.teeth.visible = true; P.mGrin.scale.set(1.1, 1.4, 1); P.brows.forEach(b => b.position.y = 0.53); break;
    case 'sniff': P.mGrin.visible = P.teeth.visible = true; P.mGrin.scale.set(0.7, 0.55, 1); P.teeth.scale.set(0.7, 0.8, 1); P.brows.forEach(b => b.position.y = 0.53); break;
    case 'yawn': P.mO.visible = true; P.mO.scale.set(1.1, 1.5, 1); break;
    case 'sleep': P.mLine.visible = true; corners(0.0, 0.1); break;
    case 'confused': P.mLine.visible = true; corners(0, 0.15); P.brows[0].rotation.z = 0.3; P.brows[1].position.y = 0.55; P.pupils.forEach(p => p.position.x += 0.03); break;
  }
  if (talk) {                                   // mouth only moves while this character is audible
    const open = Math.sin(O * 24) > -0.2; [P.mLine, P.mGrin, P.teeth, P.cL, P.cR].forEach(m => { if (open) m.visible = false; });
    P.mO.visible = open; P.mO.scale.set(expr === 'shock' || expr === 'grit' ? 1.15 : 0.9, (expr === 'shock' ? 0.9 : 0.55) + 0.3 * Math.abs(Math.sin(O * 13)), 1);
  }
  const dart = Math.sin(O * 2.3) > 0.75 ? 0.035 : Math.sin(O * 1.7) < -0.85 ? -0.03 : 0; P.pupils.forEach(p => p.position.x += dart);
  const blink = expr === 'yawn' || expr === 'sniff' || expr === 'sleep' || ((O * 0.41 + 0.13) % 1) < 0.045;          // natural blink every ~2.4 s
  P.lids.forEach(l => { l.scale.y = blink ? 1 : 0.01; l.position.y = blink ? 0.37 : 0.44; });
}
function pose(P, p = {}) {
  P.spine.rotation.set(p.spineX || 0, p.spineY || 0, p.spineZ || 0); P.neck.rotation.set(p.headX || 0, p.headY || 0, p.headZ || 0);
  P.hips.position.y = 0.92 + (p.bob || 0); P.hips.rotation.set(p.hipX || 0, p.hipY || 0, p.hipZ || 0);
  const a = p.arms || [[0, 0, 0.12, 0.12], [0, 0, -0.12, 0.12]];
  P.arms.forEach((A, i) => { A.sh.rotation.set(a[i][0], a[i][1], -a[i][2]); A.el.rotation.set(-(a[i][3] || 0), 0, 0); });
  const l = p.legs || [[0, 0], [0, 0]];
  P.legs.forEach((L, i) => { L.thigh.rotation.set(-l[i][0], 0, l[i][2] || 0); L.knee.rotation.set(l[i][1], 0, 0); });
}
function walk(t, speed = 7.5, amp = 1, extra = {}) {
  const s = Math.sin(t * speed), c = Math.cos(t * speed);
  return { bob: Math.abs(c) * 0.045 * amp, spineX: 0.06, spineY: s * 0.08 * amp, headY: -s * 0.05,
    legs: [[s * 0.55 * amp, Math.max(0, -s) * 0.95 * amp + 0.06], [-s * 0.55 * amp, Math.max(0, s) * 0.95 * amp + 0.06]],
    arms: [[-s * 0.5 * amp, 0, 0.12, 0.35 + Math.max(0, s) * 0.4], [s * 0.5 * amp, 0, -0.12, 0.35 + Math.max(0, -s) * 0.4]], ...extra };
}
function idle(O, ph = 0) { return { bob: Math.sin(O * 2.2 + ph) * 0.012, spineX: 0.02 + Math.sin(O * 1.1 + ph) * 0.015, spineZ: Math.sin(O * 0.9 + ph) * 0.02, headY: Math.sin(O * 0.7 + ph) * 0.1, headZ: Math.sin(O * 0.5 + ph) * 0.04,
  arms: [[Math.sin(O * 1.3 + ph) * 0.04, 0, 0.13, 0.15], [Math.sin(O * 1.2 + ph + 1) * 0.04, 0, -0.13, 0.15]] }; }
function makePigeon(big = false) {
  const g = grp(); const grey = mat(0x9aa1ab, { roughness: 0.55 }), dark = mat(0x5c6272, { roughness: 0.5 });
  g.add(rbox(0.26, 0.22, 0.38, grey, 0, 0.23, 0));
  const head = grp(0, 0.38, 0.17, g); head.add(rbox(0.17, 0.17, 0.17, dark)); head.add(rbox(0.18, 0.08, 0.11, mat(0x3f9a86, { roughness: 0.2, metalness: 0.3 }), 0, -0.1, -0.02));
  head.add(rbox(0.06, 0.045, 0.09, mat(0xe0a13b), 0, -0.01, 0.11));
  for (const sx of [-1, 1]) { if (big) { head.add(rbox(0.06, 0.07, 0.01, mat(0xffffff), sx * 0.05, 0.035, 0.088)); head.add(rbox(0.03, 0.04, 0.01, mat(0x111111), sx * 0.05, 0.03, 0.094)); } else head.add(rbox(0.03, 0.03, 0.02, mat(0xff8a1f), sx * 0.085, 0.02, 0.04)); }
  const wings = [-1, 1].map(sx => { const w = grp(sx * 0.13, 0.28, 0, g); w.add(rbox(0.04, 0.15, 0.28, mat(0x7d838c), 0, -0.04, -0.02)); return w; });
  g.add(rbox(0.17, 0.05, 0.17, dark, 0, 0.19, -0.25));
  g.add(rbox(0.03, 0.12, 0.03, mat(0xd77a86), -0.05, 0.06, 0.02)); g.add(rbox(0.03, 0.12, 0.03, mat(0xd77a86), 0.05, 0.06, 0.02));
  g.userData = { head, wings }; g.scale.setScalar(1.25); return g;
}
function debrisPool(sc, n, cols) { const r = rnd(9); return [...Array(n)].map((_, i) => { const m = rbox(0.07 + (i % 3) * 0.03, 0.07, 0.07, cols[i % cols.length]); m.visible = false; sc.add(m); return { m, r: V([r(), r(), r()]) }; }); }
function burst(pool, O, t0, o, spread, up = 2.4) {
  pool.forEach((D, i) => { const dt = O - t0; if (dt < 0 || dt > 1.6) { D.m.visible = false; return; } const a = i * 2.39, sp = spread * (0.6 + (i % 5) * 0.12);
    D.m.visible = true; D.m.position.set(o.x + Math.cos(a) * sp * dt, Math.max(0.04, o.y + (up + (i % 3)) * dt - 4.9 * dt * dt), o.z + Math.sin(a) * sp * dt * 0.6);
    D.m.rotation.set(D.r.x * dt * 12, D.r.y * dt * 12, D.r.z * dt * 12); });
}
function lightRig(sc, o) {
  sc.environment = ENV; sc.environmentIntensity = o.env ?? 0.55;
  sc.add(new THREE.HemisphereLight(o.sky, o.ground, o.hemi));
  const key = new THREE.DirectionalLight(o.keyC, o.key); key.position.set(...o.keyPos); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  const R = o.R || 10; Object.assign(key.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 0.5, far: 120 }); key.shadow.camera.updateProjectionMatrix(); key.shadow.bias = -0.0003; key.shadow.normalBias = 0.02; key.shadow.radius = 5;   // bounds only apply after updateProjectionMatrix()
  sc.add(key, key.target); if (o.target) key.target.position.set(...o.target);
  if (o.rim) { const rim = new THREE.DirectionalLight(o.rimC, o.rim); rim.position.set(...o.rimPos); sc.add(rim); }
  return key;
}

// ---------------------------------------------------------------- helpers
const T = (p, c) => (p.add(c), c);
const glowTex = (c0, c1) => canvasTex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 6, 128, 128, 128); gr.addColorStop(0, c0); gr.addColorStop(0.35, c1); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
function cyl(rt, rb, h, c, x = 0, y = 0, z = 0, seg = 28, o) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), c && c.isMaterial ? c : mat(c, o)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
function cone(r, h, c, x = 0, y = 0, z = 0, seg = 24, o) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), c && c.isMaterial ? c : mat(c, o)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
const PAL = [[0xe8a317, 0x2d3a63, 0x8d5a3b, 0x15100d], [0x2bb673, 0x4b3a2a, 0x6e4528, 0x15100d], [0x9b59d6, 0x2b2b2b, 0x7a4a2e, 0x1a1210], [0xe8343c, 0x3b4a6b, 0x8d5a3b, 0x15100d], [0x1f8fe0, 0x5b4636, 0x6b4128, 0x111111], [0xff8c5a, 0x2f3a52, 0x7a4a2e, 0x1a1210], [0xf4f4f4, 0x30343c, 0x8d5a3b, 0x15100d], [0x20a0a0, 0x444444, 0x6e4528, 0x1a1210]];
function npc(i, o = {}) { const c = PAL[i % PAL.length]; return makeRig({ hood: c[0], hoodD: c[0], pants: c[1], skin: c[2], hair: c[3], noHood: true, hairStyle: i % 3 === 1 ? 'long' : 'short', ...o }); }
const addM = (sc, m) => { sc.add(m); return m; };
// glowing practical light: emissive bulb + point light + optional haze cone + bokeh sprite
function practical(sc, x, y, z, col, o = {}) { const g = grp(x, y, z, sc); g.add(ball(o.r || 0.08, mat(col, { emissive: col, emissiveIntensity: o.ei ?? 3 }), 0, 0, 0, undefined, 12)).children;
  const pl = new THREE.PointLight(col, o.i ?? 6, o.d ?? 6, 1.6); g.add(pl); g.light = pl;
  if (o.haze) { const hz = new THREE.Mesh(new THREE.ConeGeometry(o.haze, o.hh || 2.6, 32, 1, true), new THREE.MeshBasicMaterial({ map: hazeTex, color: col, transparent: true, opacity: o.ho ?? 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); hz.position.y = -(o.hh || 2.6) / 2; hz.renderOrder = 4; g.add(hz); g.haze = hz; }
  if (o.bokeh) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: col, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); sp.scale.setScalar(o.bokeh); g.add(sp); }
  return g; }
const hazeTex = canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const bokehTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 20, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.85, 'rgba(255,255,255,0.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); });
// the signature effect: a Wi-Fi ring = fresnel glow dome + ground ring
const RINGC = 0x44e6ff;
function ringMat() { return new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(RINGC) }, a: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
  fragmentShader: 'uniform vec3 c; uniform float a; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.6); gl_FragColor = vec4(c * (0.25 + 2.2 * f), (0.04 + 0.85 * f) * a); }' }); }
const ringGroundTex = canvasTex(512, 512, (g) => { const gr = g.createRadialGradient(256, 256, 200, 256, 256, 256); gr.addColorStop(0, 'rgba(120,240,255,0)'); gr.addColorStop(0.8, 'rgba(120,240,255,0.5)'); gr.addColorStop(0.93, 'rgba(220,255,255,1)'); gr.addColorStop(1, 'rgba(120,240,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); });
function makeRing(sc, ground = true) { const g = grp(0, 0, 0, sc); const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), ringMat()); dome.renderOrder = 5; g.add(dome);
  const gr = ground ? new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: ringGroundTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })) : null; if (gr) { gr.rotation.x = -Math.PI / 2; gr.position.y = 0.02; gr.renderOrder = 5; g.add(gr); }
  g.visible = false; g.dome = dome; g.gr = gr; return g; }
function ringAt(rg, O, t0, center, r1, dur = 1.6, r0 = 0.2) { const k = seg(O, t0, t0 + dur); rg.visible = O > t0 && k < 1; if (!rg.visible) return 0; const r = lerp(r0, r1, eOut(k));
  rg.position.copy(center); rg.dome.scale.setScalar(r); rg.dome.material.uniforms.a.value = Math.sin(Math.min(1, k * 4) * Math.PI / 2) * (1 - Math.pow(k, 3)); if (rg.gr) { rg.gr.scale.setScalar(r); rg.gr.material.opacity = 1 - Math.pow(k, 2); } return r; }
// screens drawn on canvases, redrawn per shot
function screenTex(w, h) { const c = mk(w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.c = c; t.g = c.getContext('2d'); return t; }
function screenMesh(w, h, tex, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); m.position.set(o.x || 0, o.y || 0, o.z || 0); return m; }
function spinner(g, cx, cy, r, O, col = '#fff') { g.save(); g.translate(cx, cy); g.rotate(O * 6); for (let i = 0; i < 10; i++) { g.globalAlpha = 0.15 + 0.85 * i / 9; g.fillStyle = col; g.beginPath(); g.arc(Math.cos(i / 10 * 6.283) * r, Math.sin(i / 10 * 6.283) * r, r * 0.17, 0, 7); g.fill(); } g.restore(); g.globalAlpha = 1; }
function bars(g, x, y, n, s = 1, col = '#fff') { for (let i = 0; i < 4; i++) { g.globalAlpha = i < n ? 1 : 0.25; g.fillStyle = col; g.fillRect(x + i * 14 * s, y - (8 + i * 8) * s, 9 * s, (8 + i * 8) * s); } g.globalAlpha = 1; }
function drawPhone(t, kind, O) { const g = t.g, w = t.c.width, h = t.c.height; g.fillStyle = '#0d1220'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '600 22px InterW, Arial'; g.textAlign = 'left'; g.fillText('9:41', 22, 34);
  if (kind === 'nobar') { bars(g, w - 92, 36, 0, 1.1); g.textAlign = 'center'; g.font = '800 34px InterW, Arial'; g.fillText('No connection', w / 2, h * 0.47); g.font = '500 22px InterW, Arial'; g.globalAlpha = 0.7; g.fillText('Move closer to your router', w / 2, h * 0.47 + 44); g.globalAlpha = 1; }
  else if (kind === 'onebar') { bars(g, w - 92, 36, 1, 1.1); spinner(g, w / 2, h * 0.45, 46, O); g.font = '600 26px InterW, Arial'; g.textAlign = 'center'; g.globalAlpha = 0.8; g.fillText('Loading…', w / 2, h * 0.45 + 110); g.globalAlpha = 1; }
  else if (kind === 'call') { bars(g, w - 92, 36, 4, 1.1); g.textAlign = 'center'; g.font = '500 26px InterW, Arial'; g.globalAlpha = 0.7; g.fillText('incoming call', w / 2, h * 0.22); g.globalAlpha = 1; g.font = '800 40px InterW, Arial'; g.fillText('INTERNET', w / 2, h * 0.3); g.fillText('PROVIDER', w / 2, h * 0.3 + 48);
    [[w * 0.28, '#e8343c'], [w * 0.72, '#2bd96b']].forEach(([x, c]) => { g.fillStyle = c; g.beginPath(); g.arc(x, h * 0.8, 46, 0, 7); g.fill(); }); }
  else if (kind === 'voicemail') { bars(g, w - 92, 36, 4, 1.1); g.textAlign = 'center'; g.font = '800 34px InterW, Arial'; g.fillText('Voicemail', w / 2, h * 0.2); g.font = '500 24px InterW, Arial'; g.globalAlpha = 0.7; g.fillText('Internet Provider', w / 2, h * 0.2 + 40); g.globalAlpha = 1;
    for (let i = 0; i < 26; i++) { const a = 0.3 + 0.7 * Math.abs(Math.sin(i * 1.7 + O * 9)); g.fillStyle = '#44e6ff'; g.fillRect(w * 0.12 + i * (w * 0.76 / 26), h * 0.5 - 60 * a, 8, 120 * a); } }
  else if (kind === 'chat') { bars(g, w - 92, 36, 4, 1.1); g.textAlign = 'center'; g.font = '800 30px InterW, Arial'; g.fillText('ANDROMEDA', w / 2, 92); g.fillStyle = '#1f8fe0'; rr(g, w - 170, h * 0.55, 140, 64, 30); g.fill(); g.fillStyle = '#fff'; g.font = '600 34px InterW, Arial'; g.fillText('hi', w - 100, h * 0.55 + 44);
    g.font = '500 20px InterW, Arial'; g.globalAlpha = 0.7; g.textAlign = 'right'; g.fillText('Read', w - 34, h * 0.55 + 96); g.globalAlpha = 1; }
  t.needsUpdate = true; }
function drawTV(t, O, alien = false) { const g = t.g, w = t.c.width, h = t.c.height; const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#141414'); bg.addColorStop(1, '#050505'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff'; g.font = '700 30px InterW, Arial'; g.textAlign = 'left'; g.fillText('Continue watching', 40, 70);
  const cards = [['#ff9ad5', 'PEPPA PIG', 'Season 4 · Episode 12'], ['#3a7ae0', '', ''], ['#e8a317', '', '']]; cards.forEach(([c, t1, t2], i) => { const x = 40 + i * 310; g.fillStyle = c; rr(g, x, 100, 290, 165, 10); g.fill();
    if (t1) { g.fillStyle = '#fff'; g.font = '800 34px InterW, Arial'; g.fillText(t1, x + 18, 160); g.font = '500 20px InterW, Arial'; g.fillText(t2, x + 18, 192); g.fillStyle = '#E21E39'; g.fillRect(x, 258, 290 * 0.7, 7); } });
  if (alien) { g.globalAlpha = 0.6; g.font = '500 20px InterW, Arial'; g.fillText('Watching from 4.2 light-years away', 40, h - 30); g.globalAlpha = 1; } t.needsUpdate = true; }
const windowsTex = (seed, lit = 0.6) => canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#1a1d28'; g.fillRect(0, 0, w, h); const r2 = rnd(seed); for (let y = 8; y < h - 8; y += 22) for (let x = 8; x < w - 8; x += 20) { const on = r2() < lit; g.fillStyle = on ? ['#ffd28a', '#ffe9b8', '#9fd8ff', '#ffb46a'][Math.floor(r2() * 4)] : '#2a2f3d'; g.fillRect(x, y, 12, 14); } });
function phoneMesh() { const g = grp(); g.add(rbox(0.36, 0.72, 0.04, mat(0x15171c, { roughness: 0.3, metalness: 0.5 }))); const t = screenTex(270, 540); const s = screenMesh(0.33, 0.66, t, { z: 0.022 }); g.add(s); g.tex = t; g.scr = s; return g; }


const GOLD = new THREE.MeshStandardMaterial({ color: 0xffc94a, metalness: 1, roughness: 0.16, envMapIntensity: 1.8, emissive: 0x4a2c00, emissiveIntensity: 0.3 });
const DIAM = new THREE.MeshStandardMaterial({ color: 0xe8fbff, metalness: 0.2, roughness: 0.02, envMapIntensity: 3, emissive: 0x9fe8ff, emissiveIntensity: 0.6, flatShading: true });
const starTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(255,240,200,0.8)'); gr.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.moveTo(64, 0); g.lineTo(69, 59); g.lineTo(128, 64); g.lineTo(69, 69); g.lineTo(64, 128); g.lineTo(59, 69); g.lineTo(0, 64); g.lineTo(59, 59); g.closePath(); g.fill(); });
const sparkle = (s = 0.4, col = 0xfff2c8) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const blobTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
function blob(sc, s = 1.3) { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.012; sc.add(m); return m; }
function hideFace(P) { P.head.children.slice(1).forEach(c => c.visible = false); P.face = () => {}; }
const KNEEL = { bob: -0.42, spineX: 0.12, legs: [[1.5, 1.6], [0.05, 1.5]] };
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
  const r = rnd(41), COLS = [0xf2b84a, 0x4ec2b4, 0xf27a70, 0xf0d890, 0x6aa0e8, 0xe89a30, 0x9ad860]; const tanks = [], lids = [];
  for (let gx = -7; gx <= 7; gx++) for (let gz = -14; gz <= 1; gz++) { const x = gx * 14 + 7, z = gz * 14 - 7; if (Math.abs(x) < 8 && Math.abs(z) < 8 && gz === 0) continue; const h = 4 + r() * 8;
    const b = rbox(9, h, 9, mat(COLS[Math.floor(r() * COLS.length)], { roughness: 0.9 }), x, h / 2, z); sc.add(b); sc.add(rbox(9.2, 0.3, 9.2, mat(0xe8e2d8), x, h + 0.15, z));
    for (let k = 0; k < 2; k++) { const tx = x - 2.5 + k * 4, tz = z + (r() - 0.5) * 4; const t = cyl(0.9, 0.9, 1.6, mat(0x15151a, { roughness: 0.5 }), tx, h + 1.1, tz, 14); sc.add(t); const lid = cyl(0.95, 0.95, 0.15, mat(0xd8312c, { roughness: 0.5 }), tx, h + 1.98, tz, 14); sc.add(lid); lids.push({ m: lid, base: V([tx, h + 1.98, tz]), d: Math.hypot(tx, tz), ph: r() }); } }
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

// ---------------------------------------------------------------- shot system + helpers
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 4000);
const shots = []; const shot = (t0, t1, scene, camA, setup, fx = {}) => shots.push({ t0, t1, scene, cam: camA, setup, ...fx });
const shake = (O, t0, amt, dur = 0.45) => { const k = clamp(1 - (O - t0) / dur); return O < t0 || k <= 0 ? 0 : amt * k * k; };
function resetRig(P) { P.root.position.set(0, 0, 0); P.root.rotation.set(0, 0, 0); P.root.scale.setScalar(1); P.root.visible = true; P.glasses.visible = false; }
function talking(speaker, O) { return DIALOGUE.some(c => c.speaker === speaker && c.kind !== 'shout' && spanHit(c, O)); }
const wp = (o) => { const v = new THREE.Vector3(); o.updateWorldMatrix(true, false); return o.getWorldPosition(v); };
function hp(P, O, pos, ry, p, expr, who = 'hero') { P.root.visible = true; P.root.position.set(...pos); P.root.rotation.set(0, ry, 0); pose(P, p); P.face(expr, O, talking(who, O)); }
const SIT = { bob: 0.07, legs: [[1.5, 1.45], [1.5, 1.45]] };
const TSIT = { bob: -0.32, legs: [[1.5, 1.45], [1.5, 1.45]] };
const tS = (d) => TL[d].t, tE = (d) => TL[d].t1;
const topOf = (m) => { m.updateWorldMatrix(true, false); const b = new THREE.Box3().setFromObject(m); return V([(b.min.x + b.max.x) / 2, b.max.y, (b.min.z + b.max.z) / 2]); };   // props rest ON a surface, never in it
const handAt = (P, k = 1, d = 0.5) => P.arms[k].el.localToWorld(V([0, -d, 0.06]));
const DAYS = [1, 3, 5, 8, 13, 16, 20, 23, 'END'];
// ===== TITLE: his yard. A perfect one-handed egg crack; only a bored goat watches =====
const Y = S.yard; const HT = V([2.8, 0, 0.35]);
function yardBase(O) { const y = Y; [y.hero, y.dougie].forEach(P => { resetRig(P); P.root.visible = false; }); y.crowd.upd(O, { count: 0 }); y.cup.visible = false; y.shell.visible = false; y.stove.egg.visible = true;
  y.goat.head.rotation.set(0.15 * Math.sin(O * 3.1), 0.25 * Math.sin(O * 0.9), 0); y.goat.head.children[y.goat.head.children.length - 1].position.y = -0.2 + 0.03 * Math.sin(O * 14);
  y.peg.position.set(-1.6, y.lineY(0.6) + 0.02, 0.6); y.shirt.position.set(-1.6, y.lineY(0.6) - 0.4, 0.6); y.peg.visible = true; }
const CRACK = 0.55;
function heroEgg(O) { const h = Y.hero; const reach = eIO(seg(O, 0.15, 0.45)) * (1 - eIO(seg(O, 0.9, 1.3))); const look = seg(O, 1.6, 2.2);
  hp(h, O, [HT.x, 0, HT.z], 0, { ...idle(O, 0), headX: lerp(0.35, 0, eIO(seg(O, 0.9, 1.4))), headY: look > 0 && O < 3.0 ? 0.6 * Math.sin(look * Math.PI * 2) : 0, arms: [[lerp(0, -0.95, reach), 0, lerp(0.13, -0.38, reach), lerp(0.15, 0.35, reach)], [0.05, 0, -0.13, 0.2]] }, O < 1.0 ? 'calm' : O < 2.4 ? 'smile' : 'calm');
  h.root.updateMatrixWorld(true); Y.stove.egg.visible = O > CRACK + 0.12;
  if (O < CRACK + 0.25) { Y.shell.visible = true; const p = handAt(h, 0, 0.52); const fall = seg(O, CRACK, CRACK + 0.25); Y.shell.position.copy(p).add(V([0, -0.05 - fall * 0.1, 0.05])); Y.shell.rotation.set(fall * 2, 0, fall); Y.shell.scale.setScalar(1 - fall * 0.6); } }
shot(0, 2.4, 'yard', { ease: 'lin', p0: [2.7, 2.2, 8.9], p1: [2.75, 2.2, 8.3], l0: [2.8, 2.15, 0.3], fov: 34, shift: 0.0 }, (lt, O) => { yardBase(O); heroEgg(O); }, { grade: 'yard', dof: 0.12 });
shot(2.4, 3.3, 'yard', { ease: 'lin', p0: [3.7, 1.3, 4.9], p1: [3.8, 1.28, 4.6], l0: [4.85, 1.05, 1.4], fov: 38 }, (lt, O) => { yardBase(O); heroEgg(O); }, { grade: 'yard', mblur: (O) => (O < 2.55 ? 3 : 1) });
shot(3.3, TL[1].t, 'yard', { ease: 'lin', p0: [2.85, 2.25, 4.7], p1: [2.82, 2.25, 4.3], l0: [2.8, 2.35, 0.3], fov: 40 }, (lt, O) => { yardBase(O); heroEgg(O); }, { grade: 'yard' });
// ===== DAY 1: one hype man. He pegs a shirt; Dougie vaults the zinc fence: "BOMBOCLAAT!" =====
const T1 = tS(1); const HL = V([-0.9, 0, 0.6]); const DL = V([0.55, 0, -1.15]);
const VAULT = [T1 + 0.35, T1 + 0.85];
function dougieVault(O, P = Y.dougie, expr) { const u = seg(O, VAULT[0], VAULT[1]); let pos, legs = null;
  if (O < VAULT[0]) { const k = seg(O, T1 - 0.6, VAULT[0]); pos = [0.45, 0, lerp(-6.5, -3.4, k)]; hp(P, O, pos, 0, walk(O, 12, 1.1), 'grit', 'dougie'); return; }
  if (u < 1) { pos = [lerp(0.45, DL.x, u), 2.7 * Math.sin(Math.PI * u), lerp(-3.4, DL.z, u)]; hp(P, O, pos, lerp(0, -0.5, u), { spineX: 0.2, arms: [[-2.4, 0, 0.6, 0.3], [-2.6, 0, -0.5, 0.2]], legs: [[1.3, 1.9], [1.3, 1.9]] }, 'grit', 'dougie'); return; }
  const land = 1 - eOut(seg(O, VAULT[1], VAULT[1] + 0.25)); const pt = O > T1 + 2.25 && O < T1 + 4.1;
  hp(P, O, [DL.x, 0, DL.z], -0.5, pt ? { ...idle(O, 1), headX: 0.05, arms: [[-1.5, 0, -0.55, 0.1], [-2.6, 0, -0.5, 0.15]] } : { ...HYPE(O, 0.5), bob: HYPE(O, 0.5).bob - 0.25 * land }, expr || 'smile', 'dougie'); }
function heroPeg(O) { const h = Y.hero; const turn = eIO(seg(O, T1 + 0.75, T1 + 1.2)), hold = eIO(seg(O, T1 + 4.15, T1 + 4.5));
  hp(h, O, [HL.x, 0, HL.z], lerp(-Math.PI / 2, -0.35, turn), { ...idle(O, 0), headY: lerp(0, 0.35, turn), arms: turn < 1 ? [[lerp(-2.35, 0.05, turn), 0, 0.25, 0.3], [lerp(-2.25, 0.05, turn), 0, -0.25, 0.3]] : [[0.05, 0, 0.13, 0.2], [lerp(0.05, -0.45, hold), 0, lerp(-0.13, -1.55, hold), lerp(0.2, 0.7, hold)]] }, O < T1 + 1.0 ? 'calm' : O < T1 + 3.9 ? 'shock' : 'confused');
  h.root.updateMatrixWorld(true); if (turn > 0.02) { Y.peg.position.copy(handAt(h, 1, 0.52)); Y.peg.rotation.set(0, 0, hold * 0.4); } else { Y.peg.position.copy(handAt(h, 1, 0.52)); } }
shot(T1, T1 + 3.0, 'yard', { ease: 'lin', p0: [-0.55, 1.5, 6.1], p1: [-0.5, 1.52, 5.6], l0: [-0.5, 1.85, -0.5], fov: 44 }, (lt, O) => { yardBase(O); heroPeg(O); dougieVault(O); }, { grade: 'yard', shakeAt: [[T1 + 1.4, 0.012]] });
shot(T1 + 3.0, TL[3].t, 'yard', { ease: 'lin', p0: [-0.2, 2.0, 6.3], p1: [-0.25, 2.0, 5.95], l0: [-0.25, 1.95, -0.2], fov: 42 }, (lt, O) => { yardBase(O); heroPeg(O); dougieVault(O); }, { grade: 'yard', dof: 0.12 });
// ===== DAY 3: four hype men in a library. The books leave the shelves in a wave =====
const L3 = S.library; const T3 = tS(3); const BLAST3 = T3 + 1.35;
function libBase(O) { const l = L3; [l.hero, l.lib, ...l.hypes].forEach(P => { resetRig(P); }); const hit = O > BLAST3 + 0.05;
  l.lib.bun.visible = !hit; l.lib.frizz.visible = hit; l.lib.lenses.forEach(x => { x.material.opacity = hit ? 0.95 : 0; });
  hp(l.lib, O, [-0.95, 0, 0], Math.PI / 2 - 0.5, { ...idle(O, 2), spineX: hit ? -0.08 : 0.02, arms: [[-0.4, 0, 0.12, 1.2], [-0.4, 0, -0.12, 1.2]] }, hit ? (O < BLAST3 + 1.2 ? 'shock' : 'grit') : 'calm', 'librarian');
  const slide = eIO(seg(O, T3 + 0.1, T3 + 0.7)); hp(l.hero, O, [1.05, 0, 0.2], lerp(-Math.PI / 2 + 0.45, -3.38, eIO(seg(O, T3 + 6.1, T3 + 6.45))), { ...idle(O, 0), arms: [[lerp(-0.9, 0.05, eIO(seg(O, T3 + 0.8, T3 + 1.1))), 0, 0.2, 0.5], [0.05, 0, -0.13, 0.2]], headY: O > BLAST3 - 0.2 && O < BLAST3 + 2 ? -0.7 : 0 }, O < BLAST3 ? 'calm' : O < T3 + 6.15 ? 'shock' : 'grit');
  l.bookOnDesk.position.set(lerp(0.4, 0.05, slide), 1.11, 0.3);
  l.hypes.forEach((P, i) => { const up = eOut(seg(O, T3 + 0.45 + i * 0.07, T3 + 0.8 + i * 0.07)); const [x, z] = [[-1.9, -3.25], [-0.6, -4.3], [0.7, -3.25], [2.0, -4.3]][i]; hp(P, O, [x, -1.3 * (1 - up), z], 0.15 * (i - 1.5) * -0.3, up > 0.9 ? HYPE(O, i) : { ...idle(O, i), arms: [[-0.3, 0, 0.2, 0.3], [-2.6, 0, -0.5, 0.15]] }, 'smile', i ? 'crowd' : 'dougie'); });
  const mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  l.BD.forEach((b, i) => { const tb = BLAST3 + 0.15 + Math.max(0, (-b.z - 1.2)) * 0.055 + b.ph * 0.08, k = O - tb; let p, rx = 0, rz = 0;
    if (k < 0) p = V([b.x, b.y, b.z]); else { const dir = b.side ? -1 : 1, t = Math.min(k, 1.2); const vx = dir * (0.5 + b.ph * 0.9), vy = 0.6 + b.ph * 1.2, vz = 0.5 + b.ph * 0.8; let y = b.y + vy * t - 4.9 * t * t; const x = b.x + vx * t, z = b.z + vz * t; y = Math.max(0.12, y); p = V([x, y, z]); rx = t * (5 + b.ph * 6) * (y > 0.13 ? 1 : 0.3); rz = t * 4 * dir; }
    e.set(rx, 0, rz + Math.PI / 2 * (k < 0 ? 0 : clamp(k * 2))); q.setFromEuler(e); mt.compose(p, q, V([1, 1, 1])); l.books.setMatrixAt(i, mt); }); l.books.instanceMatrix.needsUpdate = true; }
shot(T3, BLAST3 + 0.1, 'library', { ease: 'lin', p0: [0.1, 1.95, 6.2], p1: [0.1, 1.95, 5.8], l0: [0.0, 1.7, -1.0], fov: 46 }, (lt, O) => { libBase(O); }, { grade: 'library' });
shot(BLAST3 + 0.1, T3 + 2.4, 'library', { ease: 'lin', p0: [5.4, 1.75, 2.6], p1: [5.4, 1.7, 1.8], l0: [5.4, 1.45, -10], fov: 50 }, (lt, O) => { libBase(O); }, { grade: 'library', shakeAt: [[BLAST3 + 0.12, 0.02]] });
shot(T3 + 2.4, T3 + 6.25, 'library', { ease: 'lin', p0: [1.15, 2.05, 2.85], p1: [1.0, 2.05, 2.6], l0: [-0.85, 2.0, 0.05], fov: 42 }, (lt, O) => { libBase(O); }, { grade: 'library', dof: 0.12 });
shot(T3 + 6.25, TL[5].t, 'library', { ease: 'lin', p0: [2.75, 2.3, -2.0], p1: [2.7, 2.3, -1.85], l0: [1.0, 1.95, 0.3], fov: 46 }, (lt, O) => { libBase(O); }, { grade: 'library', dof: 0.1 });
// seated on a seat whose top is at height y (thighs level, shins down): hips = seat top + 0.255
const SEATED = (y, o = {}) => ({ bob: y + 0.255 - 0.92, legs: [[1.5, o.knee ?? 1.5], [1.5, o.knee ?? 1.5]] });
// ===== DAY 5: sixteen hype men at a job interview. "Mi too humble." "TOO HUMBLE!" They carry him out =====
const OF = S.office; const T5 = tS(5); const BURST = T5 + 4.0, LIFT5 = [T5 + 5.0, T5 + 5.6], CARRY = [T5 + 5.6, T5 + 7.0], STAMP = T5 + 7.15;
const CR5 = [[2.55, -1.4], [2.6, 1.4], [3.3, -0.95], [3.3, 1.05], [1.85, -2.3], [1.9, 2.25], [3.25, -2.0], [3.25, 2.1], [2.5, -2.8], [1.0, -2.45], [3.3, 2.95], [2.55, 2.95], [0.9, 2.6]];
function officeBase(O) { const o = OF; [o.hero, o.iv, ...o.hypes].forEach(P => resetRig(P)); const lift = eOut(seg(O, LIFT5[0], LIFT5[1])), carry = eIO(seg(O, CARRY[0], CARRY[1]));
  o.door.rotation.y = O < BURST ? 0 : -1.9 * eOut(seg(O, BURST, BURST + 0.15)) + 0.12 * Math.sin((O - BURST) * 18) * Math.exp(-(O - BURST) * 4);
  const hx = 1.1 + 0.8 * carry, hy = 1.35 * lift; o.chairH.position.set(hx + 0.12, hy, 0); o.chairH.rotation.y = -Math.PI / 2 + 0.45;
  const gone = O > CARRY[1] - 0.05; o.hero.root.visible = o.chairH.visible = !gone;
  if (!gone) hp(o.hero, O, [hx, hy, 0], -Math.PI / 2 + 0.45, { ...SEATED(0.55), spineX: lift > 0 ? -0.1 : 0.05, headY: O > BURST && O < LIFT5[0] ? 0.5 : 0, arms: lift > 0 ? [[-2.5 + 0.3 * Math.sin(O * 8), 0, 0.5, 0.2], [-2.5 + 0.3 * Math.sin(O * 8 + 2), 0, -0.5, 0.2]] : [[-0.3, 0, 0.14, 0.9], [-0.3, 0, -0.14, 0.9]] }, O < T5 + 2.8 ? 'calm' : O < BURST ? 'smirk' : O < LIFT5[0] ? 'shock' : 'laugh');
  const stamp = O > STAMP - 0.5 && O < STAMP + 0.6, sd = stamp ? Math.max(0, Math.sin(clamp((O - (STAMP - 0.35)) / 0.6) * Math.PI)) : 0;
  const ivr = Math.PI / 2 - 0.45; o.chairI.rotation.y = ivr; o.chairI.position.set(-0.95 - Math.sin(ivr) * 0.14, 0, -Math.cos(ivr) * 0.14);
  hp(o.iv, O, [-0.95, 0, 0], ivr, { ...SEATED(0.55), spineX: 0.08, arms: [[-0.55, 0, 0.12, 1.0], stamp ? [-0.75 - 0.25 * sd, 0, -0.05, 1.1 - 0.3 * sd] : [-0.55, 0, -0.12, 1.0]] }, O < BURST ? 'calm' : O < CARRY[1] ? 'shock' : 'worried', 'interviewer');
  o.iv.root.updateMatrixWorld(true); o.stamp.position.copy(stamp ? handAt(o.iv, 1, 0.55).add(V([0, -0.12, 0])) : V([-0.25, 0.78, -0.5])); if (o.stamp.position.y < 0.79) o.stamp.position.y = 0.79; o.hired.visible = O > STAMP;
  const run = (i, t0) => eIO(seg(O, BURST + 0.1 + t0, BURST + 0.75 + t0));   // Dougie runs in first; the crowd follows, each on a straight path that clears him
  o.crowd.D.forEach((d, i) => { const k = run(i, 0.3 + i * 0.06), sp = CR5[i]; d.p = [lerp(6.5 + (i % 3) * 0.9, Math.min(3.4, sp[0] + 0.8 * carry), k), 0, lerp(0.7, sp[1], k)]; d.ry = Math.atan2(hx - d.p[0], -d.p[2]) ; });
  o.crowd.upd(O, { count: O > BURST + 0.1 ? 13 : 0, jump: O > LIFT5[0], horns: O > BURST + 0.6 ? 1 : 0.4 });
  o.hypes.forEach((P, i) => { const k = run(i, 0), sp = [2.55, 0.05]; const x = lerp(5.0, sp[0], k) + 0.4 * carry, z = lerp(0.7, sp[1], k); P.root.visible = i === 0 && O > BURST + 0.05 && !gone;
    if (P.root.visible) hp(P, O, [x, 0, z], -Math.PI / 2 + (i - 1) * 0.3, k < 1 ? walk(O + i, 12, 1.1) : HYPE(O, i), 'smile', i ? 'crowd' : 'dougie'); }); }
shot(T5, T5 + 2.8, 'office', { ease: 'lin', p0: [0.05, 1.95, 7.4], p1: [0.05, 1.95, 7.0], l0: [0.0, 1.35, 0], fov: 44 }, (lt, O) => { officeBase(O); }, { grade: 'office' });
shot(T5 + 2.8, BURST, 'office', { ease: 'lin', p0: [-0.35, 2.0, 4.3], p1: [-0.4, 2.0, 4.0], l0: [1.0, 2.05, 0], fov: 42 }, (lt, O) => { officeBase(O); }, { grade: 'office', dof: 0.1 });
shot(BURST, CARRY[1], 'office', { ease: 'lin', p0: [-3.2, 3.9, 10.2], p1: [-2.8, 3.8, 9.6], l0: [1.6, 2.6, 0.2], fov: 46 }, (lt, O) => { officeBase(O); }, { grade: 'office', shakeAt: [[BURST, 0.02], [LIFT5[0], 0.012]] });
shot(CARRY[1], TL[8].t, 'office', { ease: 'lin', p0: [0.9, 2.3, 4.2], p1: [0.8, 2.25, 3.9], l0: [-0.8, 1.3, 0.0], fov: 42 }, (lt, O) => { officeBase(O); }, { grade: 'office' });
// ===== DAY 8: 128 hype men at a driving test. They carry the car into the bay =====
const CP = S.carpark; const T8 = tS(8); const RISE = [T8 + 0.6, T8 + 1.1], RUN8 = [T8 + 1.2, T8 + 2.2], LIFT8 = [T8 + 2.3, T8 + 2.8], MOVE8 = [T8 + 2.8, T8 + 4.0], DOWN8 = [T8 + 4.0, T8 + 4.5];
const CS = V([-3.2, 0, 1.0]), CE = V([1.1, 0, -3.6]);
function carAt(O) { const up = eOut(seg(O, LIFT8[0], LIFT8[1])) * (1 - eIn(seg(O, DOWN8[0], DOWN8[1]))), mv = eIO(seg(O, MOVE8[0], MOVE8[1])); return V([lerp(CS.x, CE.x, mv), 3.0 * up + (up > 0.02 ? 0.06 * Math.sin(O * 11) : 0), lerp(CS.z, CE.z, mv)]); }
function carparkBase(O) { const c = CP; [c.hero, c.ex, c.dougie].forEach(P => resetRig(P)); const p = carAt(O); c.car.position.copy(p); c.car.rotation.set(p.y > 0.1 ? 0.04 * Math.sin(O * 7) : 0, 0, p.y > 0.1 ? 0.05 * Math.sin(O * 5) : 0); c.car.updateMatrixWorld(true);
  const on = Math.floor(O * 3) % 2 === 0 && O > T8 + 0.3 && O < MOVE8[1]; c.car.blink.forEach(b => b.material.emissiveIntensity = on ? 3 : 0);
  const seatW = (x) => c.car.localToWorld(V([x, 0, -0.18])); const hs = seatW(-0.66), es = seatW(0.66), cry = c.car.rotation.z;
  hp(c.hero, O, [hs.x, hs.y + 0.88 - 0.88, hs.z], 0, { ...SEATED(0.88, { knee: 0.8 }), spineZ: -cry, arms: [[-1.0, 0, -0.2, 0.6], O > T8 + 0.2 && O < T8 + 0.5 ? [-1.0, 0, 0.1, 0.9] : [-1.0, 0, 0.2, 0.6]], headY: O > RISE[0] && O < LIFT8[0] ? -0.6 : 0 }, O < RISE[0] ? 'calm' : O < DOWN8[1] ? 'shock' : 'smirk');
  const beg = O > T8 + 3.3;
  hp(c.ex, O, [es.x, es.y, es.z], 0, { ...SEATED(0.88, { knee: 0.8 }), spineZ: -cry, spineY: beg ? 0.35 : 0, headY: beg ? 0.55 : O > RISE[0] ? 0.4 : 0, arms: [[-0.5, 0, 0.15, 1.0], beg ? [-2.45 - 0.15 * Math.sin(O * 9), 0, -0.55, 0.25] : [-0.45, 0, -0.15, 1.1]] }, O < RISE[0] ? 'calm' : beg ? 'grit' : 'shock', 'examiner');
  c.ex.board.rotation.set(0, beg ? Math.PI : 0, beg ? Math.PI : 0);
  const rise = (d) => eOut(seg(O, RISE[0] + (d.ph % 1) * 0.3, RISE[1] + (d.ph % 1) * 0.3)), run = (d) => eIO(seg(O, RUN8[0] + (d.ph % 1) * 0.4, RUN8[1] + (d.ph % 1) * 0.4));
  c.crowd.D.forEach(d => { const r = rise(d), k = run(d); d.p = [lerp(d.from[0], d.home[0], k), -2.6 * (1 - r), lerp(d.from[2], d.home[2], k)]; d.ry = Math.atan2(p.x - d.p[0], p.z - d.p[2]); });
  c.crowd.upd(O, { count: O > RISE[0] - 0.05 ? 999 : 0, jump: O > RUN8[1] + 0.3, horns: O > RISE[1] ? 1 : 0, cheer: true });
  c.dougie.root.visible = O > RISE[0]; if (c.dougie.root.visible) hp(c.dougie, O, [-4.6, -2.6 * (1 - eOut(seg(O, RISE[0], RISE[1]))), -3.0], 0.9, HYPE(O, 0.3), 'smile', 'dougie'); }
shot(T8, T8 + 2.2, 'carpark', { ease: 'lin', p0: [-1.6, 1.8, 7.6], p1: [-1.75, 1.8, 7.1], l0: [-4.0, 1.6, -1.5], fov: 46 }, (lt, O) => { carparkBase(O); }, { grade: 'carpark' });
shot(T8 + 2.2, T8 + 4.9, 'carpark', { ease: 'lin', p0: [9.5, 11.5, 11.5], p1: [8.8, 10.8, 10.8], l0: [-1.0, 0.8, -1.4], fov: 46 }, (lt, O) => { carparkBase(O); }, { grade: 'carpark' });
shot(T8 + 4.9, TL[13].t, 'carpark', { ease: 'lin', p0: [1.6, 2.6, 2.0], p1: [1.55, 2.55, 1.6], l0: [1.4, 2.0, -3.7], fov: 54 }, (lt, O) => { carparkBase(O); }, { grade: 'carpark', dof: 0.1 });
// ===== DAY 13: 4,096 hype men hold their breath outside a dentist's window. He spits. BRAAAP =====
const DN = S.dentist; const T13 = tS(13); const SPIT = T13 + 5.0, BLAST13 = T13 + 5.6;
function dentistBase(O) { const d = DN; [d.hero, d.dn].forEach(P => resetRig(P)); const blast = O > BLAST13; const spin = blast ? 6.0 * eOut(seg(O, BLAST13 + 0.1, BLAST13 + 1.3)) : 0;
  d.chair.rotation.y = spin; const turn = eIO(seg(O, SPIT - 0.45, SPIT - 0.1)) * (1 - eIO(seg(O, SPIT + 0.35, SPIT + 0.7)));
  const base = V([0, -0.03, -0.12]).applyAxisAngle(V([0, 1, 0]), spin);
  hp(d.hero, O, [base.x, base.y, base.z], spin, { hipX: -0.9, legs: [[0.67, 0.52], [0.67, 0.52]], headX: 0.1, headY: 0.75 * turn, arms: [[0.3, 0, -0.05, 0.6], [0.3, 0, 0.05, 0.6]] }, blast ? 'shock' : O > SPIT + 0.2 ? 'smile' : 'shock');
  d.hero.root.updateMatrixWorld(true);
  const mouth = d.hero.head.localToWorld(V([0, 0.15, 0.32])), cup = V([-1.3, 1.0, -0.9]); const u = seg(O, SPIT, SPIT + 0.35); d.spit.visible = u > 0 && u < 1; if (d.spit.visible) d.spit.position.copy(mouth.lerp(cup, u)).add(V([0, 0.25 * Math.sin(u * Math.PI), 0]));
  hp(d.dn, O, [1.5 + 0.8 * eOut(seg(O, BLAST13, BLAST13 + 0.3)), 0, -0.55], -Math.PI / 2 + 0.25, { ...idle(O, 1), spineX: 0.1, headX: 0.25, arms: blast ? [[-2.3, 0, 0.7, 0.3], [-2.3, 0, -0.7, 0.3]] : [[-0.7, 0, 0.12, 1.1], [-0.4, 0, -0.12, 0.8]] }, blast ? 'shock' : 'calm', 'dentist');
  d.crowd.upd(O, { freeze: !blast, jump: blast, horns: 1, cheer: blast }); d.pane.visible = !blast; burst(d.shards, O, BLAST13 + 0.02, V([0, 1.9, -2.5]), 1.6, 1.2); }
shot(T13, BLAST13, 'dentist', { ease: 'lin', p0: [0.8, 3.6, 3.7], p1: [0.75, 3.45, 3.3], l0: [0.55, 1.5, -1.0], fov: 48 }, (lt, O) => { dentistBase(O); }, { grade: 'dentist', dof: 0.12 });
shot(BLAST13, TL[16].t, 'dentist', { ease: 'lin', p0: [-1.9, 2.3, 2.3], p1: [-1.8, 2.25, 2.05], l0: [0, 1.4, -0.9], fov: 50 }, (lt, O) => { dentistBase(O); }, { grade: 'dentist', shakeAt: [[BLAST13, 0.03]], mblur: (O) => (O < BLAST13 + 0.4 ? 3 : 1) });
// ===== DAY 16: a stadium of hype men while he ties a shoelace. STYLE BREAK: dancehall music video =====
const ST = S.stadium; const T16 = tS(16); const STOMP = T16 + 2.0, STAND = T16 + 2.6;
function stadiumBase(O) { const s = ST; resetRig(s.hero); s.hypes.forEach(P => resetRig(P)); const st = eIO(seg(O, STAND, STAND + 0.5)); const tie = O < STAND;
  hp(s.hero, O, [0, 0, 0], 0, tie ? { ...KNEEL, spineX: 0.45, headX: 0.35, arms: [[-0.9 + 0.08 * Math.sin(O * 14), 0, -0.2, 0.9], [-0.9 + 0.08 * Math.sin(O * 14 + 1.5), 0, 0.2, 0.9]] } : { ...idle(O, 0), bob: lerp(-0.42, 0, st) + Math.abs(Math.sin(O * 10.8)) * 0.05 * st, spineX: -0.12 * st, headX: -0.15 * st, arms: [[lerp(-0.9, -2.7, st), 0, lerp(-0.2, 0.55, st), 0.2], [lerp(-0.9, -1.4, st) + 0.3 * Math.sin(O * 10.8), 0, lerp(0.2, -1.2, st), 0.4]] }, tie ? 'calm' : 'laugh');
  [[1.9, -2.4], [-2.0, -2.6], [0.9, -4.6], [-1.2, -5.0]].forEach(([x, z], i) => hp(s.hypes[i], O, [x, 0, z], Math.atan2(-x, -z) * 0.6, HYPE(O, i * 1.3), 'smile', i ? 'crowd' : 'dougie'));
  s.crowd.upd(O, { jump: O > STOMP - 0.1, horns: 1, cheer: true }); }
shot(T16, T16 + 1.7, 'stadium', { ease: 'lin', p0: [0.7, 0.55, 2.9], p1: [0.6, 0.6, 2.6], l0: [0, 1.0, -0.4], fov: 88, shift: 0.02 }, (lt, O) => { stadiumBase(O); }, { grade: 'stadium', mv: true });
shot(T16 + 1.7, T16 + 3.3, 'stadium', { ease: 'io', p0: [0, 2.4, 7.0], p1: [0, 14, 21], l0: [0, 2.0, -4], l1: [0, 6, -30], fov: 72 }, (lt, O) => { stadiumBase(O); }, { grade: 'stadium', mv: true, flash: T16 + 1.71, shakeAt: [[STOMP, 0.02]] });
shot(T16 + 3.3, T16 + 5.1, 'stadium', { ease: 'lin', p0: [0.4, 1.55, 4.2], p1: [0.3, 1.6, 3.9], l0: [0, 2.1, 0], fov: 74 }, (lt, O) => { stadiumBase(O); }, { grade: 'stadium', mv: true, flash: T16 + 3.31 });
shot(T16 + 5.1, TL[20].t, 'stadium', { ease: 'lin', p0: [2.8, 0.9, 6.0], p1: [2.5, 1.0, 5.5], l0: [0, 3.4, -12], fov: 98 }, (lt, O) => { stadiumBase(O); }, { grade: 'stadium', mv: true, flash: T16 + 5.11 });
// ===== DAY 20: half a million hype men. He sneezes; "BLESS UP!" rolls across Kingston =====
const CT = S.city; const T20 = tS(20); const SNEEZE = T20 + 2.8, ROAR = T20 + 3.3;
// the BLESS UP shockwave: red tank lids pop ~5 m so it reads from the air
function cityBase(O) { const c = CT; resetRig(c.hero); c.hypes.forEach(P => resetRig(P)); const pre = seg(O, T20 + 0.6, SNEEZE - 0.05), sn = O > SNEEZE ? Math.exp(-(O - SNEEZE) * 5) : 0;
  hp(c.hero, O, [0, 0, 0], 0, { ...idle(O, 0), spineX: -0.25 * pre * (O < SNEEZE ? 1 : 0) + 0.5 * sn, headX: -0.35 * pre * (O < SNEEZE ? 1 : 0) + 0.45 * sn, arms: [[-0.3, 0, 0.2, 0.6], [-0.3, 0, -0.2, 0.6]] }, O < SNEEZE ? (pre > 0.2 ? 'shock' : 'calm') : O < ROAR + 0.3 ? 'grit' : 'shock');
  [[1.3, -1.9], [-1.4, -2.1], [0.2, -3.0]].forEach(([x, z], i) => hp(c.hypes[i], O, [x, 0.16, z], Math.atan2(-x, -z) * 0.5, O < ROAR ? { ...idle(O, i), spineX: -0.05, arms: [[-0.4, 0, 0.3, 0.4], [-1.6, 0, -0.4, 0.5]] } : HYPE(O, i), O < ROAR ? 'calm' : 'smile', i ? 'crowd' : 'dougie'));
  c.crowd.upd(O, { wave: [ROAR, 170 / 2.0], horns: 0.3 }); const R = ringAt(c.ring, O, ROAR, V([0, 0.5, 0]), 170, 2.8);
  c.lids.forEach(l => { const k = O - (ROAR + 2.8 * Math.pow(Math.min(1, l.d / 170), 1.6) * 0.75); const y = k > 0 ? Math.max(0, 14 * k - 9.8 * k * k) : 0; l.m.position.set(l.base.x, l.base.y + y, l.base.z); l.m.rotation.set(k > 0 && y > 0 ? k * (4 + l.ph * 6) : 0, 0, k > 0 && y > 0 ? k * 3 : 0); }); }
shot(T20, ROAR - 0.1, 'city', { ease: 'lin', p0: [0.5, 1.7, 4.8], p1: [0.45, 1.72, 4.4], l0: [0, 1.95, -0.6], fov: 44 }, (lt, O) => { cityBase(O); }, { grade: 'city', shakeAt: [[SNEEZE, 0.015]] });
shot(ROAR - 0.1, TL[23].t, 'city', { ease: 'lin', p0: [10, 26, 22], p1: [24, 70, 56], l0: [0, 0, -6], fov: 52 }, (lt, O) => { cityBase(O); }, { grade: 'city', shakeAt: [[ROAR, 0.01]] });
// ===== DAY 23: more hype men than Jamaica has people. The extras stand in the sea; he sits alone with his tea =====
const T23 = tS(23); const IS = S.island;
shot(T23, T23 + 3.3, 'island', { ease: 'lin', pf: (O) => { const a = 0.9 + 0.09 * (O - T23); return V([Math.cos(a) * 150, 112, Math.sin(a) * 150]); }, lf: () => V([0, 0, 0]), fov: 46 }, (lt, O) => { IS.crowd.upd(O, { horns: 1, cheer: true }); }, { grade: 'island' });
function teaBase(O) { yardBase(O); const h = Y.hero, sip = Math.sin(clamp(seg(O, T23 + 3.5, T23 + 4.2)) * Math.PI);
  hp(h, O, [-3.2, 0, -1.42], 0, { ...SEATED(0.45), spineX: 0.12, headX: 0.15 - 0.2 * sip, arms: [[-0.35, 0, 0.12, 1.1], [-0.6 - 0.45 * sip, 0, -0.05, 1.35 + 0.35 * sip]] }, 'worried');
  h.root.updateMatrixWorld(true); Y.cup.visible = true; Y.cup.position.copy(handAt(h, 1, 0.5)).add(V([0, -0.02, 0.06])); Y.crowd.upd(O, { horns: 1, cheer: true, jump: true }); }
shot(T23 + 3.3, TL.END.t, 'yard', { ease: 'lin', p0: [-1.9, 1.2, 3.2], p1: [-1.95, 1.2, 2.85], l0: [-3.3, 1.7, -1.45], fov: 42 }, (lt, O) => { teaBase(O); }, { grade: 'yard', dof: 0.1 });
// ===== END (Day 27): 67 million hype men, all asleep. He catches a falling baby; nobody cheers. The baby blasts the horn =====
const SE = S.street; const TE = tS('END'); const SLOW = [TE + 1.2, TE + 3.2], SK = 0.32;
const sim = (O) => O < SLOW[0] ? O : O < SLOW[1] ? SLOW[0] + (O - SLOW[0]) * SK : O - (SLOW[1] - SLOW[0]) * (1 - SK);
const FALL = TE + 1.05, CATCH = FALL + 0.62, TAKE = CATCH - 0.32, LAND = CATCH + 0.42, EYE = TE + 4.5, GRAB = TE + 9.55, BRAP = TE + 9.8;
const BAL = V([0, 3.17, -1.75]), CATCHP = V([0.05, 1.4, -1.2]), DSIT = V([0.55, 0, -2.35]);
function streetBase(O) { const s = SE, t = sim(O); [s.hero, s.dougie, s.baby].forEach(P => resetRig(P)); s.baby.root.scale.setScalar(s.baby.scaleK); s.hero.root.rotation.order = 'YXZ';
  s.crowd.upd(O, { lie: 1, horns: 0 });
  // Dougie dozes against the wall; one eye opens; at the end he lifts the horn half-asleep
  const lift = eIO(seg(O, GRAB - 0.6, GRAB - 0.2)), awake = O > EYE;
  hp(s.dougie, O, [DSIT.x, 0, DSIT.z], -0.35, { ...SEATED(0, { knee: 0.15 }), spineX: -0.3 + 0.02 * Math.sin(O * 1.4), headX: 0.25, headZ: 0.25, arms: [[0.1, 0, 0.3, 0.4], [lerp(0.1, -1.9, lift), 0, lerp(-0.2, 0.2, lift), lerp(0.3, 0.3, lift)]] }, O > TE + 4.6 && O < TE + 7.4 && talking('dougie', O) ? 'calm' : 'sleep', 'dougie');
  s.dougie.lids.forEach((l, i) => { const open = i === 1 && awake; l.scale.y = open ? 0.01 : 1; l.position.y = open ? 0.44 : 0.37; });
  s.dougie.horn.visible = O < GRAB;
  // the hero: strolls, looks up, sprints, dives (pitch about the feet), catches, lands, then stands holding the baby
  const h = s.hero; let pos, ry = Math.PI / 2, pitch = 0, p = { ...idle(O, 0) }, expr = 'calm';
  // dive geometry: pitched 1.2 rad with the arms overhead, the hands lead the head by ~0.5 and sit 2.53 ahead / 0.66 above the feet, so the feet pass (-2.73, 0.69) at the catch
  if (t < TAKE - 0.35) { const k = seg(t, TE, TAKE - 0.35); pos = [lerp(-5.4, -4.2, k), 0, -1.2]; p = t > FALL - 0.2 ? { ...walk(t, 10, 0.6), headX: -0.5 } : walk(t, 7, 0.7); expr = t > FALL - 0.2 ? 'shock' : 'calm'; }
  else if (t < TAKE) { const k = seg(t, TAKE - 0.35, TAKE); pos = [lerp(-4.2, -3.45, k), 0, -1.2]; p = { ...walk(t, 14, 1.2), headX: -0.3 }; expr = 'shock'; }
  else if (t < LAND) { const c = clamp((t - TAKE) / (CATCH - TAKE)), l = eIO(seg(t, CATCH, LAND)); pitch = t < CATCH ? 1.2 * Math.sin(c * Math.PI / 2) : 1.2 * (1 - l);
    pos = t < CATCH ? [lerp(-3.45, -2.73, c), 0.69 * Math.sin(c * Math.PI / 2), -1.2] : [lerp(-2.73, -0.6, l), 0.69 * (1 - eIn(seg(t, CATCH, LAND))), -1.2];
    const arm = t < CATCH ? [-2.9, 0, 0.12, 0.1] : [lerp(-2.9, -0.9, l), 0, lerp(0.12, 0.3, l), lerp(0.1, 1.2, l)];
    p = { spineX: 0.05, headX: -0.5, arms: [[arm[0], 0, -arm[2], arm[3]], [arm[0], 0, arm[2], arm[3]]], legs: [[-0.25, 0.5], [-0.05, 0.25]] }; expr = 'grit'; }
  else { const lk = seg(t, LAND + 0.3, LAND + 1.6); pos = [-0.6, 0, -1.2]; ry = lerp(Math.PI / 2, Math.PI - 0.25, eIO(seg(t, LAND, LAND + 0.5))); ry = lerp(ry, 2.0, eIO(seg(O, EYE - 0.2, EYE + 0.3))); ry = lerp(ry, 0.6, eIO(seg(O, TE + 7.75, TE + 8.05))); ry = lerp(ry, 2.0, eIO(seg(O, GRAB - 0.45, GRAB - 0.15)));
    p = { ...idle(O, 0), headY: 0.6 * Math.sin(lk * Math.PI * 2) * (lk < 1 ? 1 : 0), arms: [[-0.5, 0, -0.25, 0.6], [-0.5, 0, 0.25, 0.6]] }; expr = lk < 1 ? 'smile' : O < EYE ? 'worried' : O < BRAP ? 'calm' : 'shock'; }
  hp(h, O, pos, ry, p, expr); h.root.rotation.set(pitch, ry, 0); h.root.updateMatrixWorld(true);
  // the baby: wobbles at the balcony edge, falls, rides in his hands, then in his arms
  const b = s.baby; let bp, bry = 0;
  if (t < FALL) { const w = seg(t, TE, FALL); bp = V([0, 3.17, lerp(-2.4, BAL.z, w)]); pose(b, { ...walk(t, 9, 0.5), arms: [[-1.4, 0, 0.5, 0.2], [-1.4, 0, -0.5, 0.2]] }); b.face('smile', O); }
  else if (t < CATCH) { const k = (t - FALL); bp = V([lerp(BAL.x, CATCHP.x, k / 0.62), Math.max(CATCHP.y, BAL.y - 4.9 * k * k), lerp(BAL.z, CATCHP.z, k / 0.62)]); pose(b, { arms: [[-2.6, 0, 0.8, 0.2], [-2.6, 0, -0.8, 0.2]], legs: [[0.6, 0.4], [-0.3, 0.2]] }); b.face('laugh', O); }
  // mid-dive the baby rides out ahead of his head (fw grows with the dive pitch)
  else { const hands = handAt(h, 0, 0.55).lerp(handAt(h, 1, 0.55), 0.5); const fw = 0.1 + 0.15 * h.root.rotation.x; bp = hands.add(V([Math.sin(ry) * fw, 0.07 - 0.1 * h.root.rotation.x - 0.22 * clamp(1 - h.root.rotation.x / 0.3), Math.cos(ry) * fw]));   // once he stands, the baby sits low in his arms so his mouth stays clear
 bry = ry; const grab = seg(O, GRAB - 0.15, GRAB + 0.1);
    pose(b, { ...SEATED(0), arms: O > GRAB - 0.15 ? [[-2.2, 0, 0.3, 0.3], [-1.3 - 0.9 * grab, 0, -0.5, 0.3]] : [[-0.6, 0, 0.3, 0.6], [-0.6, 0, -0.3, 0.6]] }); b.face(O > BRAP ? 'laugh' : 'smile', O); }
  b.root.position.copy(bp); b.root.rotation.set(0, bry, 0);
  if (!s.babyHorn) { s.babyHorn = makeHorn(); s.sc.add(s.babyHorn); s.babyHorn.scale.setScalar(0.9); }
  s.babyHorn.visible = O >= GRAB; if (O >= GRAB) { b.root.updateMatrixWorld(true); s.babyHorn.position.copy(b.arms[1].el.localToWorld(V([0, -0.5, 0.1]))); s.babyHorn.rotation.set(0, 0, O > BRAP ? 0.3 * Math.sin(O * 40) : 0); } }
shot(TE, SLOW[0], 'street', { ease: 'lin', p0: [-0.6, 2.3, 6.6], p1: [-0.75, 2.35, 6.2], l0: [-1.6, 2.5, -1.8], fov: 56 }, (lt, O) => { streetBase(O); }, { grade: 'dusk' });
shot(SLOW[0], SLOW[1], 'street', { ease: 'lin', p0: [-1.75, 1.55, 4.7], p1: [-1.7, 1.55, 4.4], l0: [-1.7, 1.7, -1.3], fov: 50 }, (lt, O) => { streetBase(O); }, { grade: 'dusk', mblur: 2 });
shot(SLOW[1], TE + 4.4, 'street', { ease: 'lin', p0: [-0.9, 2.4, -3.4], p1: [-0.9, 2.35, -3.3], l0: [-0.6, 1.75, 1.0], fov: 60 }, (lt, O) => { streetBase(O); }, { grade: 'dusk' });
shot(TE + 4.4, TE + 7.9, 'street', { ease: 'lin', p0: [1.7, 1.5, 1.3], p1: [1.65, 1.5, 1.05], l0: [0.55, 1.1, -2.35], fov: 44 }, (lt, O) => { streetBase(O); }, { grade: 'dusk', dof: 0.1 });
shot(TE + 7.9, GRAB - 0.25, 'street', { ease: 'lin', p0: [0.9, 2.6, 2.6], p1: [0.85, 2.55, 2.35], l0: [-0.6, 1.8, -1.2], fov: 44 }, (lt, O) => { streetBase(O); }, { grade: 'dusk', dof: 0.12 });
shot(GRAB - 0.25, DUR, 'street', { ease: 'lin', p0: [2.3, 1.95, -0.15], p1: [2.15, 1.92, -0.25], l0: [0.0, 1.4, -1.7], fov: 50 }, (lt, O) => { streetBase(O); }, { grade: 'dusk', flash: BRAP + 0.01, fa: [0.9, 0.55, 0.2], shakeAt: [[BRAP, 0.03]], dark: (O) => clamp((O - (BRAP + 0.35)) / 0.08) });
const SAFE_L = 90, SAFE_R = 140, CAP_W = W - SAFE_L - SAFE_R, CAP_X = SAFE_L + CAP_W / 2;   // safe area: full-screen players crop the edges, Instagram's buttons cover the right side
function stepAt(T) { let s = null; for (const st of STEPS) if (T >= st.t) s = st; return s; }
function spaced(g, text, x, y, sp) { let cx = x; for (const ch of text) { g.fillText(ch, cx, y); cx += g.measureText(ch).width + sp; } return cx - x; }
const measC = mk(10, 10).getContext('2d');
// the dancehall street flyer (top-left): HYPE MEN, the headcount, a comparison, DAY n, a ×2 DAILY sticker, a LIVE! starburst. A fresh flyer slaps on top every new day
const FLY = ['#f4ff3a', '#ff6ad8', '#4dffa8', '#ffa83a', '#6ad8ff'];
function star(g, cx, cy, r1, r2, n, rot = 0) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = rot + i * Math.PI / n; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); }
function flyerAt(g, s, T, x, y, w, h) { const i = STEPS.indexOf(s); g.fillStyle = FLY[i % FLY.length]; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(0,0,0,0.85)'; g.lineWidth = 5; g.strokeRect(x + 10, y + 10, w - 20, h - 20);
  g.fillStyle = '#111'; g.textAlign = 'left'; g.font = '800 26px InterW'; spaced(g, 'HYPE MEN', x + 30, y + 54, 5);
  let f = 84; g.font = `italic 800 ${f}px Montserrat`; while (g.measureText(s.v).width > w - 175 && f > 34) { f -= 2; g.font = `italic 800 ${f}px Montserrat`; } g.fillStyle = '#d7262e'; g.fillText(s.v, x + 30, y + 150); g.strokeStyle = '#111'; g.lineWidth = 2.5; g.strokeText(s.v, x + 30, y + 150);
  g.fillStyle = '#111'; g.font = '700 20px InterW'; const cl = wrapLines(g, s.cmp, w - 150); cl.forEach((ln, k) => spaced(g, ln, x + 30, y + 196 + k * 26, 1.2));
  g.textAlign = 'center'; g.font = '700 18px InterW'; g.fillText('DAY', x + w - 62, y + 46); g.font = '800 46px Montserrat'; g.fillText(String(s.day === 'END' ? 27 : s.day), x + w - 62, y + 92);
  g.save(); g.translate(x + w - 92, y + h - 54); g.rotate(-0.18); g.fillStyle = '#d7262e'; rr(g, -66, -19, 132, 38, 8); g.fill(); g.fillStyle = '#fff'; g.font = '800 21px InterW'; g.fillText('×2 DAILY', 0, 8); g.restore();
  g.save(); g.translate(x + w - 66, y + 140); g.rotate(T * 0.8); g.fillStyle = '#111'; star(g, 0, 0, 40, 26, 10); g.fill(); g.fillStyle = '#ffd23a'; star(g, 0, 0, 35, 22, 10); g.fill(); g.restore(); g.fillStyle = '#d7262e'; g.font = '900 17px InterW'; g.fillText('LIVE!', x + w - 66, y + 146);
  g.fillStyle = '#9aa0a8'; g.fillRect(x + w / 2 - 22, y + 4, 44, 7); g.fillStyle = '#6a7078'; g.fillRect(x + w / 2 - 22, y + 9, 44, 2); }
function drawFlyer(T, sh) { const s = stepAt(T); if (!s || sh.hideStat) return; const g = ctx, dt = T - s.t; const x = SAFE_L, y = 252, w = 450, h = 280; const i = STEPS.indexOf(s);
  const rot = (k) => [-0.035, 0.03, -0.02, 0.04, -0.045][k % 5]; const prev = STEPS[i - 1];
  g.save(); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 22; g.shadowOffsetY = 8;
  if (prev) { g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot(i - 1) - 0.05); g.translate(-w / 2, -h / 2); flyerAt(g, prev, T, 0, 0, w, h); g.restore(); }
  const k = clamp(dt / 0.2), sc = prev ? lerp(1.35, 1, eOut(k)) : 1, al = prev ? clamp(dt / 0.06) : 1;
  g.globalAlpha = al; g.translate(x + w / 2, y + h / 2); g.rotate(rot(i) + (1 - eOut(k)) * 0.25); g.scale(sc, sc); g.translate(-w / 2, -h / 2); flyerAt(g, s, T, 0, 0, w, h); g.restore(); }
function drawTitle(O) {
  if (O < TITLE.t0 || O >= TITLE.t1) return;
  const a = eOut(clamp((O - TITLE.t0) / 0.45)) * clamp((TITLE.t1 - O) / 0.3), rise = (1 - eOut(clamp((O - TITLE.t0) / 0.7))) * 40;
  const g = ctx; g.save(); g.globalAlpha = a; g.textAlign = 'center';
  const wash = g.createLinearGradient(0, 120, 0, 900); wash.addColorStop(0, 'rgba(40,16,6,0.55)'); wash.addColorStop(1, 'rgba(40,16,6,0)'); g.fillStyle = wash; g.fillRect(0, 0, W, 900);
  g.translate(0, rise); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 30; g.shadowOffsetY = 4; g.fillStyle = '#fff';
  g.font = '500 96px Playfair'; g.fillText('What if your', W / 2, 380);
  g.font = 'italic 500 190px Playfair'; g.fillStyle = '#c8ff8a'; g.fillText('hype men', W / 2, 600);
  g.fillStyle = '#fff'; g.font = '500 96px Playfair'; g.fillText('doubled every day?', W / 2, 735);
  g.shadowBlur = 0; g.shadowOffsetY = 0; g.globalAlpha = a * 0.85; g.fillStyle = '#E21E39'; g.fillRect(W / 2 - 70, 780, 140, 6); g.restore();
}
function cueAt(O) { let best = null; for (const c of DIALOGUE) if (spanHit(c, O) && O >= c.words[0].t - 0.03) if (!best || c.spans[0][0] > best.spans[0][0]) best = c; return best; }
function strokeText(g, text, x, y, sw) { g.lineJoin = 'round'; g.miterLimit = 2; g.lineWidth = sw; g.strokeStyle = '#000'; g.strokeText(text, x, y); g.fillText(text, x, y); }
function captionChunk(c, O) { const chunks = []; let cur = []; c.words.forEach((w, i) => { cur.push(w); if (cur.length >= 3 || /[.!?…,]$/.test(w.w) || i === c.words.length - 1) { chunks.push(cur); cur = []; } });
  let chunk = chunks[0]; for (const ch of chunks) if (O >= ch[0].t - 0.03) chunk = ch; return chunk.filter(w => O >= w.t - 0.03).map(w => w.w.toUpperCase()).join(' '); }
function drawCaptions(O) {
  const c = cueAt(O); if (!c) return; const g = ctx; g.save(); g.textAlign = 'center'; g.fillStyle = '#fff';
  if (false) { g.font = 'italic 800 64px Montserrat'; c.words.forEach((w, i) => { const k = O - w.t; if (k < -0.03) return; g.globalAlpha = i ? clamp(1 - k / 0.9) * (i === 1 ? 0.6 : 0.35) : 1; strokeText(g, w.w, CAP_X + (i ? (i === 1 ? -120 : 140) : 0), H * 0.72 + i * 70, 10); }); g.restore(); return; }
  if (c.kind === 'shout') { const k = O - c.words[0].t; const s = k < 0.12 ? 0.6 + 4 * k : 1 + 0.04 * Math.sin(O * 50); const txt = c.words.filter(w => O >= w.t - 0.03).map(w => w.w).join(' ');
    g.translate(CAP_X + Math.sin(O * 73) * 6, H * 0.7 + Math.cos(O * 61) * 5); g.scale(s, s); g.rotate(Math.sin(O * 9) * 0.03);
    let fs = 118; g.font = `800 ${fs}px Montserrat`; while (g.measureText(txt).width > CAP_W - 30 && fs > 36) { fs -= 4; g.font = `800 ${fs}px Montserrat`; }
    g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 20; strokeText(g, txt, 0, 0, 16); g.restore(); return; }
  const shown = captionChunk(c, O); if (!shown) { g.restore(); return; }
  let fs = 78; g.font = `800 ${fs}px Montserrat`; while (g.measureText(shown).width > CAP_W && fs > 40) { fs -= 3; g.font = `800 ${fs}px Montserrat`; }
  const nm = { hero: null, dougie: 'DOUGIE (HYPE MAN)', crowd: 'HYPE MEN', librarian: 'LIBRARIAN', interviewer: 'INTERVIEWER', examiner: 'EXAMINER', dentist: 'DENTIST' }[c.speaker];
  strokeText(g, shown, CAP_X, H * 0.72, 12); if (nm) { g.font = '700 30px InterW'; g.globalAlpha = 0.85; strokeText(g, nm, CAP_X, H * 0.72 - fs - 8, 6); }
  g.restore();
}
function wrapLines(g, text, maxW) { const out = []; let cur = ''; for (const w of text.split(' ')) { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
function drawDiary(O, sh) { const s = stepAt(O); if (!s || sh.hideDiary) return; const g = ctx, x = SAFE_L; let y = 640; g.save(); g.textAlign = 'left'; g.font = 'italic 400 46px Lora';
  g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 16; g.shadowOffsetY = 2; g.fillStyle = '#fff';
  for (const [txt, on] of [[s.setup, s.son], [s.punch, s.pon]]) { if (!txt || on == null || O < on - 0.02) continue; g.globalAlpha = eOut(clamp((O - on) / 0.22)); for (const ln of wrapLines(g, txt, W - SAFE_L - SAFE_R)) { g.fillText(ln, x, y); y += 56; } y += 10; }
  g.restore(); }
const GRAIN = [0, 1, 2, 3].map(i => { const c = mk(270, 480), g = c.getContext('2d'), d = g.createImageData(270, 480), r2 = rnd(i + 3); for (let k = 0; k < d.data.length; k += 4) { const v = 128 + (r2() - 0.5) * 120; d.data[k] = d.data[k + 1] = d.data[k + 2] = v; d.data[k + 3] = 255; } g.putImageData(d, 0, 0); return c; });
function drawGrain(O) { ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.07; ctx.drawImage(GRAIN[Math.floor(O * 30) % 4], 0, 0, W, H); ctx.restore(); }
function drawMV(T) {   // STYLE BREAK: dancehall music video. Colour gels, a round fisheye vignette, the HYPE TV bug, a beat-pulsing edge
  const g = ctx; g.save(); g.globalCompositeOperation = 'soft-light'; const gl = g.createLinearGradient(0, 0, W, H); gl.addColorStop(0, 'rgba(255,40,200,0.55)'); gl.addColorStop(1, 'rgba(40,230,255,0.55)'); g.fillStyle = gl; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  const beat = Math.pow(1 - ((T * 103 / 60) % 1), 3); const fe = g.createRadialGradient(W / 2, H / 2, W * (0.62 + 0.03 * beat), W / 2, H / 2, H * 0.62); fe.addColorStop(0, 'rgba(0,0,0,0)'); fe.addColorStop(1, 'rgba(0,0,0,0.92)'); g.fillStyle = fe; g.fillRect(0, 0, W, H);
  g.textAlign = 'right'; g.font = 'italic 900 46px Montserrat'; g.fillStyle = '#fff'; g.shadowColor = '#ff3ad8'; g.shadowBlur = 18; g.fillText('HYPE TV', W - SAFE_R - 6, 300); g.font = '700 20px InterW'; g.shadowBlur = 0; g.fillStyle = '#3ae8ff'; g.fillText('● EXCLUSIVE', W - SAFE_R - 6, 330); g.restore(); }
// ---------------------------------------------------------------- grading / compositing
const GRADES = {
  yard: { f: 'saturate(0.90) contrast(1.06) brightness(1.05)', tint: 'rgba(255,210,130,0.12)', mode: 'soft-light', vig: 0.3 },
  library: { f: 'saturate(0.90) contrast(1.1) brightness(1.03)', tint: 'rgba(255,180,100,0.13)', mode: 'soft-light', vig: 0.5 },
  office: { f: 'saturate(0.90) contrast(1.06) brightness(1.04)', tint: 'rgba(150,190,255,0.08)', mode: 'soft-light', vig: 0.32 },
  carpark: { f: 'saturate(0.90) contrast(1.06) brightness(1.05)', tint: 'rgba(255,220,160,0.08)', mode: 'soft-light', vig: 0.28 },
  dentist: { f: 'saturate(0.85) contrast(1.1) brightness(1.04)', tint: 'rgba(120,220,230,0.14)', mode: 'soft-light', vig: 0.55 },
  stadium: { f: 'saturate(1.35) contrast(1.15) brightness(1.08)', tint: 'rgba(255,60,220,0.1)', mode: 'soft-light', vig: 0.4 },
  city: { f: 'saturate(0.90) contrast(1.05) brightness(1.05)', tint: 'rgba(255,210,150,0.1)', mode: 'soft-light', vig: 0.3 },
  island: { f: 'saturate(0.90) contrast(1.05) brightness(1.06)', tint: 'rgba(120,220,255,0.08)', mode: 'soft-light', vig: 0.3 },
  dusk: { f: 'saturate(0.90) contrast(1.1) brightness(1.02)', tint: 'rgba(255,120,160,0.14)', mode: 'soft-light', vig: 0.55 },
};
function setCam(sh, T, O) {
  const c = window.CAMOVR ? { ...sh.cam, ...window.CAMOVR, p1: null, l1: null, pf: null, lf: null } : sh.cam; const lt = clamp((T - sh.t0) / (sh.t1 - sh.t0)); const e = EASE[c.ease || 'out'](lt);
  const p = c.pf ? c.pf(O).clone() : V(c.p0); if (c.p1) p.lerp(V(c.p1), e); const l = c.lf ? c.lf(O).clone() : V(c.l0); if (c.l1) l.lerp(V(c.l1), e);
  cam.setViewOffset(W, H, 0, -H * (c.shift ?? 0.07), W, H); cam.position.copy(p); cam.up.set(0, 1, 0); cam.lookAt(l);
  const z = lerp(c.z0 ?? 1, c.z1 ?? 1.06, e); const roll = lerp(c.roll0 ?? 0, c.roll1 ?? 0, e);
  cam.fov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(c.fov) / 2) / z) * 180 / Math.PI; cam.rotateZ(THREE.MathUtils.degToRad(roll));
  const live = sh.live ?? 1;   // gentle camera life on the real clock
  cam.rotateY((Math.sin(O * 0.9) * 0.018 + Math.sin(O * 2.3) * 0.003) * live); cam.rotateX((Math.sin(O * 0.7 + 1.3) * 0.012 + Math.sin(O * 3.1) * 0.0025) * live); cam.rotateZ(Math.sin(O * 0.55) * 0.01 * live);
  let sk = 0; for (const [t0, amt] of sh.shakeAt || []) sk += shake(O, t0, amt); cam.rotateZ(Math.sin(O * 61) * sk); cam.rotateX(Math.sin(O * 47) * sk * 0.6); cam.rotateY(Math.cos(O * 53) * sk * 0.6);
  cam.fov /= 1 + 0.03 * live * (0.5 + 0.5 * Math.sin(O * 1.1)); cam.updateProjectionMatrix();
  return lt;
}
const HEROES = [S.yard.hero, S.library.hero, S.office.hero, S.carpark.hero, S.dentist.hero, S.stadium.hero, S.city.hero, S.street.hero];
export function renderFrame(Oreal) {
  let O = Oreal; const sh = shots.find(s => O >= s.t0 && O < s.t1) || shots[shots.length - 1]; if (sh.fps) O = Math.max(sh.t0, Math.floor(O * sh.fps) / sh.fps);
  const lt = clamp((O - sh.t0) / (sh.t1 - sh.t0));
  const nb = typeof sh.mblur === 'function' ? sh.mblur(O) : (sh.mblur || 1);
  for (let k = nb - 1; k >= 0; k--) {       // motion blur: average sub-frames across the shutter on fast shots
    const Ok = Math.max(sh.t0, O - (k / nb) * 0.6 / 30); const ltk = clamp((Ok - sh.t0) / (sh.t1 - sh.t0));
    sh.setup(ltk, Ok, Ok); setCam(sh, Ok, Ok);
    HEROES.forEach(P => P.strings.forEach((s, i) => s.rotation.set(0.2 * Math.sin(Ok * 9 + i), 0, 0.12 * Math.sin(Ok * 7 + i))));
    { const sc = DIALOGUE.find(c => c.kind === 'shout' && c.speaker === 'hero' && spanHit(c, Ok)); if (sc) { const kk = clamp((Ok - sc.spans[0][0]) / 0.12) * clamp((sc.spans[0][1] + 0.03 - Ok) / 0.1); HEROES.forEach(P => { [P.mLine, P.mGrin, P.teeth, P.cL, P.cR].forEach(m => m.visible = false); P.mO.visible = true; P.mO.scale.set(1.25, 0.5 + 1.1 * kk + 0.12 * Math.sin(Ok * 30), 1); P.brows.forEach(b => { b.position.y = 0.49 + 0.07 * kk; }); P.neck.rotation.x -= 0.16 * kk; }); } }
    draw3D(S[sh.scene].sc, cam);
    if (nb > 1) { actx.globalAlpha = 1 / (nb - k); actx.drawImage(glc, 0, 0, W, H); actx.globalAlpha = 1; }
  }
  const SRC = nb > 1 ? accC : glc;
  const gr = GRADES[sh.grade] || GRADES.yard;
  sctx.globalCompositeOperation = 'source-over'; sctx.filter = 'none';
  const dofv = typeof sh.dof === 'function' ? sh.dof(O) : sh.dof;
  if (dofv) {
    smctx.filter = 'blur(2.5px)'; smctx.drawImage(SRC, 0, 0, 270, 480); smctx.filter = 'none'; sctx.drawImage(smallC, 0, 0, W, H);
    shctx.globalCompositeOperation = 'source-over'; shctx.clearRect(0, 0, W, H); shctx.drawImage(SRC, 0, 0, W, H); shctx.globalCompositeOperation = 'destination-in';
    const rg = shctx.createRadialGradient(W / 2, H * 0.47, W * 0.2 * (1 - dofv * 0.3), W / 2, H * 0.47, W * 0.85 * (1 - dofv * 0.3)); rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); shctx.fillStyle = rg; shctx.fillRect(0, 0, W, H);
    sctx.drawImage(sharpC, 0, 0, W, H);
  } else sctx.drawImage(SRC, 0, 0, W, H);
  const bloom = sh.bloom ?? 0.1;    // a touch of glow everywhere (Frutiger sheen)
  smctx.filter = 'blur(6px) brightness(1.25)'; smctx.drawImage(sceneC, 0, 0, 270, 480); smctx.filter = 'none';
  sctx.globalCompositeOperation = 'lighter'; sctx.globalAlpha = bloom; sctx.drawImage(smallC, 0, 0, W, H); sctx.globalAlpha = 1; sctx.globalCompositeOperation = 'source-over';
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.filter = gr.f; ctx.drawImage(sceneC, 0, 0, W, H); ctx.filter = 'none';
  if (gr.tint) { ctx.globalCompositeOperation = gr.mode; ctx.fillStyle = gr.tint; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${gr.vig})`); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if (sh.mv) drawMV(Oreal); if (sh.letterbox) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, 300); ctx.fillRect(0, H - 300, W, 300); }
  if (sh.dark) { const d = sh.dark(O); if (d > 0) { ctx.fillStyle = `rgba(4,6,18,${d})`; ctx.fillRect(0, 0, W, H); } }
    if (!sh.hideStat && O >= STEPS[0].t) { ctx.save(); ctx.translate(W * 0.2, 400); ctx.scale(1, 0.62); const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, W * 0.62); sg.addColorStop(0, 'rgba(0,0,0,0.34)'); sg.addColorStop(0.55, 'rgba(0,0,0,0.16)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sg; ctx.fillRect(-W, -W, W * 3, W * 2); ctx.restore(); }
  drawGrain(Oreal); drawTitle(O); drawFlyer(Oreal, sh); drawDiary(Oreal, sh); drawCaptions(Oreal);
  for (const s of shots) if (s.flash !== undefined) { const d = Math.round((Oreal - s.flash) * 30); if (d >= 0 && d < 3) { ctx.fillStyle = `rgba(255,255,255,${(s.fa || [0.95, 0.6, 0.25])[d]})`; ctx.fillRect(0, 0, W, H); } }
  if (sh.dark && sh.dark(Oreal) >= 1) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 0.16; ctx.drawImage(GRAIN[Math.floor(Oreal * 30) % 4], 0, 0, W, H); ctx.globalAlpha = 1; }   // clean black ending, with faint noise so no two frames are identical
  return out.toDataURL('image/jpeg', RS > 1 ? 0.95 : 0.94);
}
export const TIMELINE = { STEPS, DUR, cuts: shots.map(s => s.t0), flashes: shots.filter(s => s.flash !== undefined).map(s => s.flash) };
window.captionText = (O) => { const c = cueAt(O); if (!c) return ''; return c.kind === 'shout' ? c.words.map(w => w.w).join(' ') : captionChunk(c, O); };
window.hookText = () => '';
// ---------------------------------------------------------------- solidity check (owner rule: nothing passes through a body, car or prop)
// window.collide(O) poses the shot at time O (no render) and returns every pair of solid bodies whose oriented boxes overlap.
const SOLIDS = () => { const L = (sc, list) => list.filter(([, o]) => o).map(([n, o]) => [n, o]); const hy = (arr, p) => arr.map((P, i) => [p + i, P.root]);
  return { yard: L(S.yard, [['hero', S.yard.hero.root], ['dougie', S.yard.dougie.root], ['stove', S.yard.stove], ['goat', S.yard.goat], ['crate', S.yard.crate]]),
    library: L(S.library, [['hero', S.library.hero.root], ['librarian', S.library.lib.root], ...hy(S.library.hypes, 'hype')]),
    office: L(S.office, [['hero', S.office.hero.root], ['interviewer', S.office.iv.root], ['chairH', S.office.chairH], ['chairI', S.office.chairI], ...hy(S.office.hypes, 'hype')]),
    carpark: L(S.carpark, [['car', S.carpark.car], ['hero', S.carpark.hero.root], ['examiner', S.carpark.ex.root], ['dougie', S.carpark.dougie.root], ...S.carpark.parked.map((c, i) => ['parked' + i, c])]),
    dentist: L(S.dentist, [['hero', S.dentist.hero.root], ['dentist', S.dentist.dn.root], ['chair', S.dentist.chair], ['bowl', S.dentist.bowl]]),
    stadium: L(S.stadium, [['hero', S.stadium.hero.root], ...hy(S.stadium.hypes, 'hype')]),
    city: L(S.city, [['hero', S.city.hero.root], ...hy(S.city.hypes, 'hype')]),
    island: [], street: L(S.street, [['hero', S.street.hero.root], ['dougie', S.street.dougie.root], ['baby', S.street.baby.root]]) }; };
const CROWDS = () => ({ yard: S.yard.crowd, office: S.office.crowd, carpark: S.carpark.crowd, dentist: S.dentist.crowd, stadium: S.stadium.crowd, city: S.city.crowd, street: S.street.crowd });
const shownDeep = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
function obbsOf(obj) { const out = []; obj.traverse(m => { if (!m.isMesh || m.isInstancedMesh || !shownDeep(m)) return; const mt = Array.isArray(m.material) ? m.material[0] : m.material; if (mt && mt.transparent && mt.opacity < 0.5) return;
  if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox; const ob = new OBB().fromBox3(bb); ob.applyMatrix4(m.matrixWorld); ob.halfSize.multiplyScalar(window.SHRINK || 0.82); if (Math.max(ob.halfSize.x, ob.halfSize.y, ob.halfSize.z) < 0.025) return; out.push(ob); }); return out; }
function crowdObbs(cr) { if (!cr) return []; return cr.D.map((d, i) => { if (d.vis === false) return null; const lie = d.lie || 0; const fw = V([Math.sin(d.ry), 0, Math.cos(d.ry)]); const c = V([d.p[0], d.p[1] + (lie ? 0.25 : 1.15) * d.s, d.p[2]]).addScaledVector(fw, lie ? -1.15 * d.s : 0); const ob = new OBB(c, lie ? V([0.26 * d.s, 0.2 * d.s, 1.0 * d.s]) : V([0.26 * d.s, 1.0 * d.s, 0.17 * d.s]), new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationY(d.ry))); return ['crowd' + i, [ob]]; }).filter(Boolean); }
window.collide = (O) => { const sh = shots.find(s => O >= s.t0 && O < s.t1) || shots[shots.length - 1]; sh.setup(clamp((O - sh.t0) / (sh.t1 - sh.t0)), O, O); const sc = S[sh.scene].sc; sc.updateMatrixWorld(true);
  const ents = (SOLIDS()[sh.scene] || []).filter(([, o]) => shownDeep(o)).map(([n, o]) => [n, obbsOf(o)]).filter(([, b]) => b.length).concat((CROWDS()[sh.scene] && CROWDS()[sh.scene].D.some(d => d.vis !== false)) ? crowdObbs(CROWDS()[sh.scene]) : []);
  const hits = []; for (let i = 0; i < ents.length; i++) for (let j = i + 1; j < ents.length; j++) { if (ents[i][0].startsWith('crowd') && ents[j][0].startsWith('crowd')) continue; let hit = false;
    for (const a of ents[i][1]) { for (const b of ents[j][1]) if (a.center.distanceTo(b.center) < a.halfSize.length() + b.halfSize.length() && a.intersectsOBB(b)) { hit = true; break; } if (hit) break; }
    if (hit) hits.push(ents[i][0] + '×' + ents[j][0]); }
  return { scene: sh.scene, hits }; };
window.THREE = THREE; window.S = S; window.cam = cam; window.shots = shots; window.renderFrame = renderFrame; window.TIMELINE = TIMELINE;
fetch('dialogue.json').then(r => r.json()).then(d => { DIALOGUE = d; }).catch(() => { DIALOGUE = []; })
  .then(() => Promise.all(['800 78px Montserrat', '500 96px Playfair', 'italic 500 236px Playfair', '500 128px Lora', '600 30px InterW', '700 30px InterW', 'italic 400 46px Lora', 'italic 500 190px Playfair'].map(f => document.fonts.load(f)))).then(() => { window.READY = true; });