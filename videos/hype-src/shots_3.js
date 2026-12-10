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
