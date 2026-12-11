// ===== the shots, in order. Faces stay between the stat card / title (top 30 %) and the captions (from 68 %); nothing passes through anything (collide.js)
const heroAt = (k, O, p, expr) => { const s = k.seats.hero; hpK(k.hero, O, [k.c.x + s[0], k.c.y, k.c.z + s[1]], s[2], p, expr, 'hero'); };
function base4(k, O) { [k.hero, k.pearl, k.bigga, k.des].forEach(P => resetRig(P)); k.slamTile.visible = false; k.table.halves.forEach(h => { h.position.set(0, 0, 0); h.rotation.set(0, 0, 0); }); hopTiles(k, O, -99); }
const sig = (k, z = 1.15, y = 1.08) => ({ p: [k.c.x + 0.15, k.c.y + y, k.c.z + z], l: [k.c.x, k.c.y + 1.45, k.c.z - 0.6] });   // the signature table-level slam framing (Desmond, behind the lens, is hidden)
const off = (...Ps) => Ps.forEach(P => { P.root.visible = false; });
// when the table breaks, all four leap to their feet, a step back from their seats, hands up
function standUp(k, O) { const up = (ph) => ({ ...idle(O, ph), free: true, spineX: -0.15, bob: 0.03 * Math.abs(Math.sin(O * 9 + ph)), arms: [[-2.7, 0, 0.5, 0.3], [-2.7, 0, -0.5, 0.3]] });
  [['hero', k.hero, 0], ['pearl', k.pearl, 1.3], ['bigga', k.bigga, 2.1], ['des', k.des, 0.7]].forEach(([w, P, ph]) => { const s = k.seats[w]; const back = 0.42; resetRig(P); hpK(P, O, [k.c.x + s[0] - Math.sin(s[2]) * back, k.c.y, k.c.z + s[1] - Math.cos(s[2]) * back], s[2], up(ph), 'shock', w); }); }
// one full slam beat at a table: hero winds up at tUp, hits at tHit; the others jolt and react
function slamBeat(k, O, tUp, tHit, ex = {}, amt = 1) { const j = jolt(O, tHit, amt);
  heroAt(k, O, { ...slamPose(O, tUp, tHit), bob: TSIT.bob + j }, ex.hero || (O < tUp ? 'smirk' : O < tHit ? 'grit' : O < tHit + 0.9 ? 'grit' : 'smile'));
  placeSlamTile(k, O, tUp, tHit); hopTiles(k, O, tHit, 0.1 * amt);
  if (k.handsUp) { standUp(k, O); return; }
  const shockE = O > tHit && O < tHit + 1.2; seatFour(k, O, { pearl: ex.pearl || (shockE ? 'shock' : 'calm'), bigga: ex.bigga || (shockE ? 'shock' : 'calm'), des: ex.des || 'calm' },
    { pearl: { ...SEAT(O, 1.3), bob: TSIT.bob + j, spineX: shockE ? -0.15 : 0.12 }, bigga: { ...SEAT(O, 2.1), bob: TSIT.bob + j * 0.6 }, des: { ...SEAT(O, 0.7), bob: TSIT.bob + j * 0.4, headX: 0.12 } }); }

// ===== COLD OPEN (0–1.0 s): a flash of Day 26 — the crack races at the lens, the table splits, the sea floods the gap. Hard cut =====
shot(0, 1.0, 'coast', { ease: 'lin', p0: [0.4, 1.2, 9.5], p1: [0.3, 1.15, 8.6], l0: [0, 1.0, 0], fov: 46 }, (lt, O) => coastState(slamT(26) + 0.35 + O * 1.4), { grade: 'coast', hideStat: true, shakeAt: [[0.05, 0.03]], mblur: 3 });
// ===== TITLE (1.0–6.8): the beach, golden backlight; he studies his tiles like a chess master. The hook =====
const B = S.beach;
function beachBase(O) { base4(B, O); B.handsUp = false; B.pel.visible = false; waves(B.sea, O, 0.05); }
shot(1.0, 4.2, 'beach', { ease: 'lin', p0: [2.2, 3.9, 7.2], p1: [1.9, 3.6, 6.2], l0: [0, 1.5, -0.4], fov: 30 }, (lt, O) => { beachBase(O); heroAt(B, O, { ...SEAT(O), headX: 0.25 }, 'calm'); seatFour(B, O); off(B.des); }, { grade: 'beach', flash: 1.0, fa: [0.8, 0.4, 0.15] });
shot(4.2, tS(1), 'beach', { ease: 'lin', p0: [0.35, 2.3, 3.3], p1: [0.3, 2.28, 3.0], l0: [0, 1.86, -0.6], fov: 32 }, (lt, O) => { beachBase(O); heroAt(B, O, { ...SEAT(O), headX: 0.05, headY: -0.08 }, 'smirk'); seatFour(B, O); off(B.des); }, { grade: 'beach', dof: 0.12 });

// ===== DAY 1 · 60 N: Hmmmm… PAP! Every tile on the table hops; Pearline's drink tips; "Yuh see dat? Pure skill." / "Play di ting!" =====
const T1 = tS(1), H1 = slamT(1);
const cup = (() => { const g = grp(); g.add(cyl(0.06, 0.05, 0.16, mat(0xe8343c, { roughness: 0.4 }), 0, 0.08, 0, 14)); g.add(cyl(0.055, 0.055, 0.01, mat(0x8a3a10, { roughness: 0.2 }), 0, 0.15, 0, 14)); B.sc.add(g); return g; })();
function cupAt(O) { const k = seg(O, H1 + 0.05, H1 + 0.4); cup.visible = true; cup.position.set(0.32, TABLE_Y + (k > 0 && k < 1 ? 0.12 * Math.sin(k * Math.PI) : 0), 0.18); cup.rotation.z = O > H1 + 0.25 ? Math.min(1.45, (O - H1 - 0.25) * 6) : 0; if (cup.rotation.z > 1.4) cup.position.y = TABLE_Y + 0.06; }
shot(T1, T1 + 3.4, 'beach', { ease: 'lin', ...((s) => ({ p0: s.p, p1: [s.p[0], s.p[1] + 0.02, s.p[2] - 0.12], l0: s.l }))(sig(B)), fov: 58, shift: 0.1 }, (lt, O) => { beachBase(O); cupAt(O); slamBeat(B, O, T1 + 0.25, H1); off(B.des); }, { grade: 'beach', shakeAt: [[H1, 0.02]] });
shot(T1 + 3.4, tS(5), 'beach', { ease: 'lin', p0: [-0.35, 2.25, 2.2], p1: [-0.3, 2.22, 2.0], l0: [0.3, 1.78, -0.35], fov: 40 }, (lt, O) => { beachBase(O); cupAt(O);
  const blow = O < T1 + 4.6; heroAt(B, O, { ...SEAT(O), headY: 0.25, arms: [SEAT(O).arms[0], blow ? [-1.9, 0, 0.3, 1.9] : [-0.45, 0, 0.45, 0.9]] }, O < T1 + 4.7 ? 'smirk' : 'smile');
  B.slamTile.visible = true; B.slamTile.position.set(0.05, TABLE_Y, -0.2);
  seatFour(B, O, { pearl: O > T1 + 4.6 ? 'grit' : 'calm' }, { pearl: { ...SEAT(O, 1.3), headY: O > T1 + 4.6 ? 0.45 : 0.15, spineZ: 0.08 } }); off(B.des); }, { grade: 'beach', dof: 0.1 });

// ===== DAY 5 · 960 N: PAP! The tabletop snaps clean in two; the tiles fly into the sea; a pelican catches the double six. "Cho! Di table weak." =====
const T5 = tS(5), H5 = slamT(5);
function snap(k, O, tHit) { const u = eOut(seg(O, tHit + 0.06, tHit + 0.4)); k.handsUp = O > tHit + 0.02; k.table.halves.forEach((h, i) => { const s = i ? 1 : -1; pivotHalf(h, s * 0.45 * u, k.ty, s * 0.06 * u, -0.3 * u); }); }   // a V: the break sinks, the outer edges lift (away from everyone's knees); hands fly up
function tileFlight(k, O, tHit) { const all = [...k.table.line, ...Object.values(k.table.hands).flat()]; const d = O - tHit;
  all.forEach((t, i) => { if (d < 0) return; const a = i * 2.39, sp = 1.2 + (i % 4) * 0.5, up = 4.2 + (i % 3); t.position.set(t.home.x + Math.cos(a) * sp * d * 0.6, Math.max(-0.3, t.home.y + up * d - 4.9 * d * d), t.home.z - sp * d * 1.4); t.rotation.set(d * 9 + i, d * 7, d * 5); }); }
function pelicanAt(O) { const d = O - H5 - 0.5; B.pel.visible = d > -0.4; const x = lerp(-6, 3, clamp(d / 2.4)), y = 3.6 + 0.4 * Math.sin(d * 2); B.pel.position.set(x, y, -2.6); B.pel.rotation.set(0, Math.PI / 2, -0.1); flap(B.pel, O, 9);
  if (d > 0.35) { B.slamTile.visible = true; B.slamTile.position.copy(B.pel.beak.localToWorld(V([0, -0.08, 0.3]))); B.slamTile.rotation.set(0, Math.PI / 2, 0); } }
shot(T5, T5 + 0.85, 'beach', { ease: 'lin', ...((s) => ({ p0: s.p, p1: [s.p[0], s.p[1], s.p[2] - 0.1], l0: s.l }))(sig(B)), fov: 58, shift: 0.1 }, (lt, O) => { beachBase(O); cup.visible = false; snap(B, O, H5); slamBeat(B, O, T5 - 0.5, H5, {}, 1.4); off(B.des); }, { grade: 'beach', shakeAt: [[H5, 0.035]] });
shot(T5 + 0.85, T5 + 2.9, 'beach', { ease: 'out', p0: [3.4, 2.2, 5.0], p1: [3.8, 3.2, 6.0], l0: [0, 1.3, -0.4], l1: [-0.8, 2.8, -2.4], fov: 46 }, (lt, O) => { beachBase(O); cup.visible = false; snap(B, O, H5); slamBeat(B, O, T5 - 0.5, H5, { hero: 'shock' }, 1.4); tileFlight(B, O, H5); B.slamTile.visible = false; pelicanAt(O); }, { grade: 'beach', mblur: 2 });
shot(T5 + 2.9, tS(8), 'beach', { ease: 'lin', p0: [0.4, 2.3, 3.3], p1: [0.35, 2.28, 3.05], l0: [0, 1.84, -0.6], fov: 32 }, (lt, O) => { beachBase(O); cup.visible = false; snap(B, O, H5); tileFlight(B, O, H5 - 3);
  standUp(B, O); const s = B.seats.hero; resetRig(B.hero); hpK(B.hero, O, [s[0], 0, s[1] - 0.42], 0, { ...idle(O), free: true, headX: 0.42, spineX: 0.15, arms: [[-0.9, 0, -0.3, 0.9], [-0.9, 0, 0.3, 0.9]] }, 'worried', 'hero'); B.slamTile.visible = false; off(B.des); }, { grade: 'beach', dof: 0.14 });

// ===== DAY 8 · 7,680 N: the bus. Back seats, a board on their knees. PAP! The bus pops a wheelie; "WHO A SLAM BACK DEH?!"; "...Sorry, driva." =====
const T8 = tS(8), H8 = slamT(8), U = S.bus, ST = S.street;
function busBase(O) { base4(U, O); U.riders.forEach((P, i) => { resetRig(P); hp(P, O, [i % 2 ? 0.8 : -0.8, 0, U.z0 + 4.2 + i * 1.4], 0, { ...idle(O, i), ...TSIT, bob: -0.36 }, 'calm', 'rider'); P.root.position.y = 0.02; }); }
shot(T8, H8 + 0.35, 'bus', { ease: 'lin', p0: [0.15, 2.15, 3.9], p1: [0.12, 2.12, 3.6], l0: [0, 1.75, -0.5], fov: 40 }, (lt, O) => { busBase(O); slamBeat(U, O, T8 - 0.3, H8, {}, 1.2); off(U.des); }, { grade: 'bus', shakeAt: [[H8, 0.03]] });
function wheelie(O) { const b = ST.bus; const d = O - H8; const a = d < 0 ? 0 : 0.32 * Math.sin(Math.min(1, d / 1.6) * Math.PI) * (1 + 0.15 * Math.sin(d * 9)); b.body.rotation.z = a; b.body.position.set(-3.6 + 3.6 * Math.cos(a), 3.6 * Math.sin(a), 0);
  b.position.x = -7 + (O - T8) * 4.5; b.wheels.forEach(w => w.rotation.y = O * 6); resetRig(ST.drv); hp(ST.drv, O, [4.6, 0.55, -0.4], Math.PI / 2, { ...TSIT, bob: -0.36, spineZ: 0.2 * Math.sin(O * 7), arms: [[-1.3 + 0.3 * Math.sin(O * 8), 0, 0.3, 0.6], [-1.3 - 0.3 * Math.sin(O * 8), 0, -0.3, 0.6]] }, 'shock', 'driver'); ST.drv.root.position.set(4.6, 0.55, -0.4); }
shot(H8 + 0.35, T8 + 3.6, 'street', { ease: 'lin', p0: [-2, 1.0, 13], p1: [3, 1.1, 12.4], l0: [1, 2.0, 2.2], l1: [5, 2.4, 2.2], fov: 44 }, (lt, O) => wheelie(O), { grade: 'street', shakeAt: [[H8 + 0.4, 0.02]] });
shot(T8 + 3.6, tS(11), 'bus', { ease: 'lin', p0: [0.45, 2.15, 3.4], p1: [0.42, 2.12, 3.2], l0: [0.15, 1.55, -0.7], fov: 36 }, (lt, O) => { busBase(O);
  U.table.halves.forEach(h => { h.position.z = -0.12; h.rotation.y = 0.25; });
  heroAt(U, O, { ...SEAT(O), spineX: -0.35, headX: -0.1, headZ: 0.25, arms: [[-0.2, 0, 0.6, 0.3], [-0.2, 0, -0.6, 0.3]] }, 'worried'); U.hero.root.position.z -= 0.08;
  seatFour(U, O, { pearl: 'shock', bigga: 'confused', des: 'calm' }, { pearl: { ...SEAT(O, 1.3), spineZ: 0.3 }, bigga: { ...SEAT(O, 2.1), spineX: -0.3 } });
  off(U.des, U.riders[0]); }, { grade: 'bus', dof: 0.12 });

// ===== DAY 11 · 61 kN: a nine-night wake. PAP! Every candle blows out, the plates leap, Mr Ellis's photo falls flat on its face. "Have some respect!" / "Him did love domino, Pastor." =====
const T11 = tS(11), H11 = slamT(11), Hh = S.hall;
function hallBase(O) { base4(Hh, O); const out = O > H11 + 0.05; Hh.candles.forEach((c, i) => { c.flame.visible = !out || (i === 6 && O < H11 + 99); c.flame.light.intensity = c.flame.visible ? 2.2 * (0.9 + 0.1 * Math.sin(O * 17 + i)) : 0; });
  const fall = eIn(seg(O, H11 + 0.7, H11 + 1.15)); Hh.photo.rotation.x = fall * Math.PI / 2; Hh.photo.position.set(0, lerp(1.25, 0.03, fall), lerp(0.2, 0.62, fall));
  Hh.plates.forEach((p, i) => { const d = O - H11 - (i % 3) * 0.03; if (d < 0) { p.position.copy(p.home); p.rotation.set(0, 0, 0); return; } const up = 2.2 + (i % 3) * 0.6; const y = p.home.y + up * d - 4.9 * d * d; if (y < 0.02) { p.position.set(p.home.x + (i % 2 ? 0.4 : -0.3), 0.02, p.home.z + 0.5); p.rotation.set(0, 0, 0); return; } p.position.set(p.home.x + (i % 2 ? 0.4 : -0.3) * d, y, p.home.z + 0.5 * d); p.rotation.set(d * 8, 0, d * 5); });
  Hh.mourners.forEach((P, i) => { resetRig(P); hp(P, O, [-5.8 + i * 1.6, 0, -2.4], 0.15, { ...idle(O, i), spineX: O > H11 && O < H11 + 1.5 ? -0.2 : 0.06 }, O > H11 ? 'shock' : 'worried', 'mourner'); });
  resetRig(Hh.pst); hp(Hh.pst, O, [1.6, 0, 1.9], -2.0, { ...idle(O, 3), arms: talking('pastor', O) ? [[-1.4, 0, 0.5, 0.6], [-0.2, 0, -0.15, 0.2]] : [[0.05, 0, 0.13, 0.15], [0.05, 0, -0.13, 0.15]] }, O > H11 ? 'grit' : 'worried', 'pastor'); }
shot(T11, H11 + 0.6, 'hall', { ease: 'lin', p0: [1.9, 3.2, 4.8], p1: [1.8, 3.1, 4.4], l0: [0.6, 1.4, -0.4], fov: 44 }, (lt, O) => { hallBase(O); slamBeat(Hh, O, T11 - 0.2, H11, {}, 1.3); }, { grade: 'hall', shakeAt: [[H11, 0.03]] });
shot(H11 + 0.6, T11 + 1.95, 'hall', { ease: 'lin', p0: [2.5, 1.3, 1.6], p1: [2.45, 1.25, 1.35], l0: [2.1, 0.8, -1.2], fov: 42 }, (lt, O) => { hallBase(O); slamBeat(Hh, O, T11 - 0.2, H11, {}, 1.3); }, { grade: 'hallDark' });
shot(T11 + 1.95, T11 + 4.1, 'hall', { ease: 'lin', p0: [-0.4, 2.3, 1.25], p1: [-0.3, 2.3, 1.2], l0: [1.6, 2.1, 1.9], fov: 36 }, (lt, O) => { hallBase(O); slamBeat(Hh, O, T11 - 0.2, H11, { hero: 'worried' }, 1.3); }, { grade: 'hallDark', dof: 0.12 });
shot(T11 + 4.1, tS(14), 'hall', { ease: 'lin', p0: [0.4, 2.3, 3.5], p1: [0.35, 2.28, 3.25], l0: [0, 1.84, -0.4], fov: 32 }, (lt, O) => { hallBase(O); placeSlamTile(Hh, O, T11 - 0.2, H11);
  heroAt(Hh, O, { ...SEAT(O), headX: -0.05, arms: [SEAT(O).arms[0], [-1.1, 0, -0.9, 1.6]] }, 'worried'); seatFour(Hh, O, { pearl: 'grit', bigga: 'worried' }); off(Hh.des); }, { grade: 'hallDark', dof: 0.14 });
