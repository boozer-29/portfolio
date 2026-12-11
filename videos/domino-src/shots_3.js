// ===== DAY 26 · 2 GN: a coast road. PAP! A crack runs through the table, the land splits, the sea floods in; the two halves drift apart and they keep playing. "Pass mi di double six!" / "PLAY DI TING!" =====
const T26 = tS(26), H26 = slamT(26), CO = S.coast;
const gap = (O) => { const d = O - H26 - 0.35; return d < 0 ? 0 : 7 * eIO(clamp(d / 5)) + 0.4 * d; };   // half the distance between the two halves (each side moves by this)
function coastState(O) { base4(CO, O); waves(CO.sea, O, 0.1); const g = gap(O), d = O - H26;
  CO.crack.visible = d > 0; CO.crack.scale.set(1, clamp(d / 0.3), 1); CO.crack.position.z = -10 + 30 * (1 - clamp(d / 0.3)); CO.crack.material.opacity = clamp(1 - (d - 0.5) / 0.4);
  CO.land.forEach((l, i) => { l.position.x = (i ? 1 : -1) * g; l.rotation.z = (i ? -1 : 1) * 0.01 * Math.sin(O * 0.8) * clamp(g); });
  CO.table.halves.forEach((h, i) => pivotHalf(h, (i ? 1 : -1) * 0.06 * clamp(g), CO.ty, (i ? 1 : -1) * g, 0));
  CO.stools.forEach((s, i) => { const w = Object.keys(CO.seats)[i]; s.position.x = CO.seats[w][0] + (CO.seats[w][0] < 0 ? -g : g); });
  const reach = (side) => side > 0 ? { ...SEAT(O, side), spineX: 0.35, arms: [[-1.5, 0, -0.2, 0.1], [-1.6 - 0.1 * Math.sin(O * 6), 0, 0.2, 0.05]] } : { ...SEAT(O, side), arms: [[-0.45, 0, -0.6, 0.9], [-0.3 - 0.1 * Math.sin(O * 6), 0, -1.4, 0.1]] };
  if (d < 0) slamBeat(CO, O, T26 - 0.45, H26, {}, 1.8); else { slamBeat(CO, O, T26 - 0.45, H26, { hero: 'shock' }, 1.8); if (O > H26 + 1.4) heroAt(CO, O, { ...reach(0), spineZ: -0.25 }, 'grit'); }
  [[CO.hero, -1], [CO.bigga, -1], [CO.pearl, 1], [CO.des, 1]].forEach(([P, s]) => P.root.position.x += s * g);
  if (O > H26 + 1.4) { resetRig(CO.pearl); hpK(CO.pearl, O, [CO.seats.pearl[0] + g, 0, CO.seats.pearl[1]], -Math.PI / 2, { ...reach(1), spineZ: 0.25 }, talking('pearl', O) ? 'grit' : 'shock', 'pearl'); }
  CO.slamTile.visible = d > -0.45; if (d >= 0) { CO.slamTile.position.set(-0.25 - g, CO.ty, -0.2); CO.slamTile.rotation.set(0, 0.1, 0); } }
shot(T26, T26 + 2.2, 'coast', { ease: 'lin', p0: [-0.4, 2.0, 4.6], p1: [-0.5, 2.2, 5.4], l0: [0, 1.3, -1.5], fov: 46 }, (lt, O) => coastState(O), { grade: 'coast', shakeAt: [[H26, 0.05]], mblur: (O) => (O > H26 && O < H26 + 0.6 ? 2 : 1) });
shot(T26 + 2.2, T26 + 4.0, 'coast', { ease: 'out', p0: [0, 4, 11], p1: [0, 9, 17], l0: [0, 0.8, -0.5], l1: [0, 0.4, -1], fov: 46 }, (lt, O) => coastState(O), { grade: 'coast' });
shot(T26 + 4.0, tS('END'), 'coast', { ease: 'lin', pf: (O) => V([0.86 + gap(O) - 3.0, 2.2, 3.4]), lf: (O) => V([0.86 + gap(O), 1.8, -0.2]), fov: 38 }, (lt, O) => { coastState(O); off(CO.des); }, { grade: 'coast', dof: 0.12 });

// ===== END · DAY 30 · 32 GN: night, a chunk of island at sea, the Moon low. PAP! A shock ring rolls into the sky and the Moon jumps away. Silence. Desmond: tik. "Six love." / "...Him neva even slam it." Black =====
const TE = tS('END'), HE = slamT('END'), NI = S.night;
const desTile = (() => { const t = makeTile(6, 0); NI.sc.add(t); t.visible = false; return t; })();
const TIK = TE + 5.45;   // the tik lands just before "Six love." (dEnd at +5.8)
function nightBase(O) { base4(NI, O); waves(NI.sea, O, 0.04); const d = O - HE; const u = eOut(clamp(d / 1.6));
  NI.moon.position.set(NI.moon.home.x - 4 * u, NI.moon.home.y + 14 * u, NI.moon.home.z - 160 * u); ringAt(NI.ring, O, HE + 0.05, V([0, 1, 0]), 60, 3.2, 0.5);
  NI.lantern.light.intensity = 9 * (0.9 + 0.1 * Math.sin(O * 13)); desTile.visible = false; }
function desTap(O) { const u = eIO(seg(O, TIK - 0.9, TIK)), back = eIO(seg(O, TIK + 0.25, TIK + 0.8)); const k = NI; const s = k.seats.des;
  hpK(k.des, O, [k.c.x + s[0], 0, k.c.z + s[1]], s[2], { ...SEAT(O, 0.7), free: true, headX: 0.12, arms: [[-0.6, 0, -0.4, 0.95], [lerp(lerp(-0.6, -1.0, u), -0.6, back), 0, lerp(lerp(0.55, 0.1, u), 0.55, back), lerp(lerp(0.95, 0.45, u), 0.95, back)]] }, 'calm', 'des');
  if (O > TIK - 0.9) { desTile.visible = true; if (O < TIK) { k.des.root.updateMatrixWorld(true); desTile.position.copy(k.des.arms[1].el.localToWorld(V([0, -0.5, 0.06]))); desTile.rotation.set(0, Math.PI / 2, 0); } else { desTile.position.set(-0.28, k.ty, 0.03); desTile.rotation.set(0, Math.PI / 2, 0); } } }
shot(TE, HE + 0.4, 'night', { ease: 'lin', p0: [3.2, 2.6, 8.5], p1: [2.8, 2.4, 7.4], l0: [0, 1.6, -0.5], fov: 44 }, (lt, O) => { nightBase(O); slamBeat(NI, O, TE + 0.4, HE, {}, 2); }, { grade: 'night', shakeAt: [[HE, 0.05]] });
shot(HE + 0.4, HE + 1.95, 'night', { ease: 'lin', p0: [2.5, 1.4, 6.5], p1: [2.2, 1.0, 6.0], l0: [0, 2.5, -2], l1: [-2, 22, -60], fov: 50 }, (lt, O) => { nightBase(O); slamBeat(NI, O, TE + 0.4, HE, { hero: 'smile' }, 2); }, { grade: 'night', bloom: 0.2 });
// the signature table-level shot, turned round: Desmond's hand and the tiny tap in the foreground, the hero's stunned face behind
shot(HE + 1.95, TE + 7.5, 'night', { ease: 'lin', p0: [0.15, 1.78, -1.7], p1: [0.14, 1.77, -1.55], l0: [0, 1.42, 0.6], fov: 38, shift: 0.04 }, (lt, O) => { nightBase(O); NI.slamTile.visible = true; NI.slamTile.position.set(0.05, NI.ty, -0.2);
  heroAt(NI, O, { ...SEAT(O), headX: 0.15 }, O > TIK ? 'shock' : 'smirk'); seatFour(NI, O, { pearl: O > TIK + 0.6 ? 'shock' : 'calm', bigga: O > TIK + 0.6 ? 'shock' : 'calm' }); desTap(O); off(NI.hero); }, { grade: 'night', dof: 0.1, live: 0.5 });
shot(TE + 7.5, TE + 9.3, 'night', { ease: 'lin', p0: [0.35, 2.3, 3.3], p1: [0.3, 2.28, 3.05], l0: [0, 1.84, -0.6], fov: 32 }, (lt, O) => { nightBase(O); off(NI.des); NI.slamTile.visible = true; NI.slamTile.position.set(0.05, NI.ty, -0.2); desTile.visible = true; desTile.position.set(-0.28, NI.ty, 0.03); desTile.rotation.set(0, Math.PI / 2, 0);
  heroAt(NI, O, { ...SEAT(O), headX: 0.28 }, 'shock'); seatFour(NI, O, { pearl: 'shock', bigga: 'shock' }); off(NI.des); }, { grade: 'night', dof: 0.14, live: 0.3 });
shot(TE + 9.3, DUR, 'night', { ease: 'lin', p0: [0.28, 2.24, 1.85], l0: [0, 1.84, -0.6], fov: 32 }, (lt, O) => { nightBase(O); heroAt(NI, O, SEAT(O), 'shock'); seatFour(NI, O); }, { grade: 'night', hideStat: true, hideDiary: true, dark: (O) => 1 });
