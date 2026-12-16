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
