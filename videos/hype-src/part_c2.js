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
shot(T5 + 2.8, BURST, 'office', { ease: 'lin', p0: [-0.05, 1.75, 3.2], p1: [-0.1, 1.75, 2.95], l0: [1.0, 1.65, 0], fov: 42 }, (lt, O) => { officeBase(O); }, { grade: 'office', dof: 0.1 });
shot(BURST, CARRY[1], 'office', { ease: 'lin', p0: [-1.6, 4.3, 7.6], p1: [-1.3, 4.2, 7.2], l0: [2.0, 1.5, 0.2], fov: 46 }, (lt, O) => { officeBase(O); }, { grade: 'office', shakeAt: [[BURST, 0.02], [LIFT5[0], 0.012]] });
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
shot(T8, T8 + 2.2, 'carpark', { ease: 'lin', p0: [-1.6, 1.8, 7.6], p1: [-1.75, 1.8, 7.1], l0: [-3.5, 1.5, -1.5], fov: 46 }, (lt, O) => { carparkBase(O); }, { grade: 'carpark' });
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
shot(T13, BLAST13, 'dentist', { ease: 'lin', p0: [0.35, 3.5, 2.6], p1: [0.3, 3.35, 2.2], l0: [0, 1.55, -1.3], fov: 46 }, (lt, O) => { dentistBase(O); }, { grade: 'dentist', dof: 0.12 });
shot(BLAST13, TL[16].t, 'dentist', { ease: 'lin', p0: [-1.9, 2.3, 2.3], p1: [-1.8, 2.25, 2.05], l0: [0, 1.4, -0.9], fov: 50 }, (lt, O) => { dentistBase(O); }, { grade: 'dentist', shakeAt: [[BLAST13, 0.03]], mblur: (O) => (O < BLAST13 + 0.4 ? 3 : 1) });
