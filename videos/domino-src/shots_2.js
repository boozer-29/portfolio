// ===== DAY 14 · 491 kN · PAUSE BEAT: the runway. A long hum, the planes wait. PAP! Jet blast: suitcases burst, clothes fly, he's blown backwards in slow motion: "Bommm... booooo... claaaat." =====
const T14 = tS(14), H14 = slamT(14), AP = S.airport;
const SLOW = 0.22;   // the slow-motion rate after the hit
const s14 = (O) => O < H14 ? O : H14 + (O - H14) * SLOW;   // story time for everything that moves after the PAP
function airBase(O) { base4(AP, O); const so = s14(O), d = so - H14;
  AP.bags.forEach((b, i) => { if (d < 0) { b.position.copy(b.home); b.rotation.set(0, 0, 0); return; } const vx = 2.5 + i * 0.9, vy = 1.2 + (i % 4) * 1.1, vz = -(0.6 + (i % 3) * 1.4); b.position.set(b.home.x + vx * d, b.home.y + Math.max(0, vy * d - 2 * d * d), b.home.z + vz * d); b.rotation.set(d * 3, d * 4 + i, d * 2); });   // every bag its own flight line, so none pass through each other
  AP.clothes.forEach((c, i) => { c.visible = d > 0.02; if (!c.visible) return; const a = (i / 24) * 1.4 - 0.3, sp = 4 + (i % 5); c.position.set(2.8 + Math.cos(a) * sp * d, 0.6 + 2.4 * d + Math.sin(i + d * 6) * 0.3, -0.6 - Math.sin(a) * sp * d); c.rotation.set(d * 6 + i, d * 9, d * 4); });
  AP.planes.forEach((p, i) => p.position.y = 0);
  const st = AP.stools[0], su = eOut(clamp(d / 0.9)); st.position.set(AP.c.x + AP.seats.hero[0], 0, AP.c.z + AP.seats.hero[1] - (d > 0 ? 3.6 * su : 0)); st.rotation.x = d > 0 ? -1.3 * su : 0; }   // his stool shoots back ahead of him
function blownBack(O) { const so = s14(O), d = so - H14; const k = AP; if (d <= 0) return false; const u = eOut(clamp(d / 1.2));
  const kick = clamp((d - 0.15) / 0.6);   // the legs only kick up once he has cleared the table
  heroAt(k, O, { ...SEAT(so), spineX: -0.5 * u, headX: -0.3 * u, arms: [[-2.6, 0, 0.9, 0.3], [-2.5, 0, -0.9, 0.3]], legs: [[1.5 + 0.6 * kick, lerp(1.45, 0.6, kick)], [1.5 + 0.5 * kick, lerp(1.45, 0.4, kick)]] }, 'shock');
  k.hero.root.position.set(k.c.x, 0.5 * Math.sin(Math.min(1, d / 1.2) * Math.PI) + 0.3 * u, k.c.z - 0.86 - 2.6 * u); k.hero.root.rotation.x = -0.6 * u; return true; }
// the hold: a slow push on his face, the raised tile quivering, a pilot sweating in the queue behind
shot(T14, H14, 'airport', { ease: 'lin', p0: [0.5, 2.3, 3.9], p1: [0.2, 2.2, 2.7], l0: [0, 1.98, -0.6], fov: 36 }, (lt, O) => { airBase(O); slamBeat(AP, O, T14 + 0.3, H14, { hero: 'grit', pearl: 'worried', bigga: 'worried' }); off(AP.des); }, { grade: 'airport', dof: (O) => 0.1 + 0.12 * seg(O, T14, H14), live: 0.4 });
// slow-mo side-on: the blast; he sails backwards; clothes and suitcases fly past
shot(H14, tS(18), 'airport', { ease: 'lin', p0: [1.8, 4.3, -0.4], p1: [1.6, 4.4, -0.9], l0: [0.35, 2.0, -2.2], l1: [0.35, 2.1, -3.4], fov: 50 }, (lt, O) => { airBase(O); const so = s14(O);
  if (!blownBack(O)) slamBeat(AP, so, T14 + 0.3, H14, {}, 1.6); seatFour(AP, so, { pearl: 'shock', bigga: 'shock', des: 'calm' }, { pearl: { ...SEAT(so, 1.3), spineX: -0.4 }, bigga: { ...SEAT(so, 2.1), spineX: -0.3 }, des: { ...SEAT(so, 0.7), headX: 0.12 } });
  hopTiles(AP, so, H14, 0.2); AP.slamTile.visible = true; AP.slamTile.position.set(0.05, AP.ty, -0.2); }, { grade: 'airport', shakeAt: [[H14, 0.03]], bloom: 0.16 });

// ===== DAY 18 · 7.9 MN: the coffee farm. PAP! The slope shivers; every bush lets go of its beans; a brown river pours down the valley. "BOMBOCLAAAT!… claat… claat…" / "Well... it ground now." =====
const T18 = tS(18), H18 = slamT(18), FA = S.farm;
const beanPath = (u, i) => { const z = -2.6 - u * 46, x = 1.2 + Math.sin(u * 5 + 0.4) * 3 + ((i * 0.37) % 1 - 0.5) * 2.2; const y = z < -3 ? Math.tan(0.3) * (z + 3) + 0.14 : 0.14; return [x, y + ((i * 0.61) % 1) * 0.18, z]; };
function farmBase(O) { base4(FA, O); const d = O - H18; const mtx = new THREE.Matrix4(), q = new THREE.Quaternion();
  FA.bushPts.forEach(([x, z], i) => { const y = Math.tan(0.3) * (z + 3) - 0.1; const sh = d > 0 && d < 1.2 ? 0.12 * Math.sin(d * 40 + i) * (1 - d / 1.2) : 0; mtx.compose(V([x + sh, y + 0.5, z]), q, V([1, 0.9, 1])); FA.bush.setMatrixAt(i, mtx); }); FA.bush.instanceMatrix.needsUpdate = true;
  FA.beans.visible = d > 0.2; if (FA.beans.visible) { for (let i = 0; i < FA.NB; i++) { const u = ((d - 0.2) * 0.12 + (i / FA.NB) * 0.9 * Math.min(1, (d - 0.2) / 2)) % 1; const [x, y, z] = beanPath(u, i); mtx.compose(V([x, y, z]), q, V([1, 0.8, 1.2])); FA.beans.setMatrixAt(i, mtx); } FA.beans.instanceMatrix.needsUpdate = true; } }
shot(T18, T18 + 1.2, 'farm', { ease: 'lin', ...((s) => ({ p0: s.p, p1: [s.p[0], s.p[1], s.p[2] - 0.1], l0: s.l }))(sig(FA)), fov: 58, shift: 0.1 }, (lt, O) => { farmBase(O); slamBeat(FA, O, T18 - 0.5, H18, {}, 1.6); off(FA.des); }, { grade: 'farm', shakeAt: [[H18, 0.04]] });
shot(T18 + 1.2, T18 + 4.8, 'farm', { ease: 'io', p0: [2.6, 2.4, 4.4], p1: [6.5, 7.5, 9.5], l0: [0, 1.6, -1.0], l1: [1.5, -3.5, -18], fov: 44 }, (lt, O) => { farmBase(O);
  const yell = O > T18 + 1.5; heroAt(FA, O, yell ? { ...SEAT(O), spineX: -0.15, headX: -0.15, arms: [[-1.5, 0, -0.35, 2.2], [-1.5, 0, 0.35, 2.2]] } : SEAT(O), yell ? 'shock' : 'grit');
  seatFour(FA, O, { pearl: 'shock', bigga: 'shock', des: 'calm' }); FA.slamTile.visible = true; FA.slamTile.position.set(0.05, FA.ty, -0.2); }, { grade: 'farm' });
shot(T18 + 4.8, tS(22), 'farm', { ease: 'lin', p0: [0.5, 2.3, 3.3], p1: [0.45, 2.28, 3.05], l0: [0, 1.84, -0.6], fov: 32 }, (lt, O) => { farmBase(O); heroAt(FA, O, { ...SEAT(O), headY: 0.5, headX: 0.12 }, 'calm'); FA.hero.root.rotation.y = 0.25;
  seatFour(FA, O, { pearl: 'confused', bigga: 'calm' }); FA.slamTile.visible = true; FA.slamTile.position.set(0.05, FA.ty, -0.2); off(FA.des); }, { grade: 'farm', dof: 0.14 });

// ===== DAY 22 · 126 MN · STYLE BREAK: a retro arcade fight in Half Way Tree. Pearline's steel table. PAP! A ripple crosses the square, cars hop, the clock spins, the steel table folds. "BOMBO... CLAT! K.O.!" / "Play di ting!" =====
const T22 = tS(22), H22 = slamT(22), SQ = S.square;
function squareBase(O) { base4(SQ, O); const d = O - H22, mtx = new THREE.Matrix4(), q = new THREE.Quaternion(); const ring = d * 9;
  const wave = (x, z) => { if (d < 0) return 0; const r = Math.hypot(x, z); const k = r - ring; return Math.abs(k) < 2.2 ? 0.45 * Math.cos(k / 2.2 * Math.PI / 2) * Math.exp(-d * 0.4) : 0; };
  SQ.slabPts.forEach(([x, z], i) => { const y = Math.hypot(x, z) < 1.4 ? 0 : wave(x, z); mtx.compose(V([x, y - 0.04, z]), q, V([1, 1, 1])); SQ.slabs.setMatrixAt(i, mtx); }); SQ.slabs.instanceMatrix.needsUpdate = true;
  SQ.cars.forEach((c, i) => { c.position.copy(c.home); c.position.y = wave(c.home.x, c.home.z) * 1.6; c.rotation.z = c.position.y * 0.3; });
  SQ.hands.forEach((h, i) => h.rotation.z = d > 0 ? -(d * (i ? 8 : 30)) : -(i ? 0.5 : 2.1));
  const fold = eOut(seg(O, H22 + 0.05, H22 + 0.35)); SQ.table.halves.forEach((h, i) => pivotHalf(h, (i ? 1 : -1) * 0.9 * fold, SQ.ty, (i ? 1 : -1) * 0.04 * fold, 0));
  SQ.handsUp = O > H22 + 0.02; SQ.table.legs.forEach(l => { l.visible = fold < 0.3; });   // everyone throws their hands up as the steel folds, so no arm is in its way
  SQ.spare.visible = false; }
const ARC = { mv: true, hideStat: false };
shot(T22, T22 + 2.0, 'square', { ease: 'lin', p0: [4.4, 1.55, -0.95], p1: [4.3, 1.55, -0.95], l0: [0, 1.55, -0.6], fov: 44, shift: 0.0 }, (lt, O) => { squareBase(O); slamBeat(SQ, O, T22 - 0.4, H22, {}, 1.6); off(SQ.pearl); }, { grade: 'arcade', ...ARC, live: 0, shakeAt: [[H22, 0.05]], flash: H22, fa: [0.7, 0.3, 0.1] });
shot(T22 + 2.0, T22 + 4.4, 'square', { ease: 'lin', p0: [9, 11, 14], p1: [8, 12, 15], l0: [0, 0, 0], fov: 48 }, (lt, O) => { squareBase(O); slamBeat(SQ, O, T22 - 0.4, H22, {}, 1.6); off(SQ.pearl); }, { grade: 'arcade', ...ARC });
shot(T22 + 4.4, tS(26), 'square', { ease: 'lin', p0: [3.6, 2.2, 5.6], p1: [3.4, 2.2, 5.3], l0: [1.6, 1.5, 0.8], fov: 44 }, (lt, O) => { squareBase(O);
  standUp(SQ, O);
  const u = eOut(seg(O, T22 + 4.4, T22 + 6.2)); const P = SQ.pearl; resetRig(P); hpK(P, O, [lerp(3.6, 1.45, u), 0, lerp(2.6, 1.95, u)], 1.1, u < 1 ? walk(O, 6, 0.7, { spineX: 0.35, arms: [[-1.1, 0, 0.2, 0.2], [-1.1, 0, -0.2, 0.2]] }) : { ...idle(O, 1), arms: [[-1.3, 0, 0.4, 1.2], [-1.0, 0, -0.2, 0.3]] }, 'grit', 'pearl');
  SQ.spare.visible = true; SQ.spare.position.set(lerp(4.8, 2.6, u), 0, lerp(2.9, 2.1, u)); SQ.spare.rotation.y = 0.3; }, { grade: 'arcade', ...ARC, dof: 0.1 });
