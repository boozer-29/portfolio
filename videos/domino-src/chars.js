// ---------------------------------------------------------------- SCENES (Domino slam: all new sets and characters)
const S = {};
const ctex = (w, h, draw) => canvasTex(w, h, draw);
// ---------------------------------------------------------------- the slam clock: PAP onset per day (from story.py cue offsets + the take's voiced start), so the needle, the shake and the hit all agree
const SLAM_REL = { 1: 1.54, 5: 0.37, 8: 0.49, 11: 0.64, 14: 4.59, 18: 0.47, 22: 0.54, 26: 0.37, END: 1.99 };
const slamT = (d) => TL[d].t + SLAM_REL[d];
const SLAM_TIMES = () => Object.keys(SLAM_REL).map(k => slamT(k === 'END' ? 'END' : +k));

// ---------------------------------------------------------------- characters (all new to the series; Kevin is the hero)
function makeHero() { return makeRig({}); }
// Miss Pearline: loud auntie, orange-and-green headwrap, floral-ish yellow dress, gold hoops
function makePearline() { const P = makeRig({ hood: 0xf2b52a, hoodD: 0xd8962a, pants: 0xf2b52a, pantsD: 0xd8962a, skin: 0x6b4128, hair: 0x15100d, noHood: true, shoe: 0x8a2a2a });
  const wm = mat(0xe8542a, { roughness: 0.8 }), wg = mat(0x2a9a5a, { roughness: 0.8 });
  P.head.add(rbox(0.74, 0.34, 0.68, wm, 0, 0.76, -0.04)); P.head.add(rbox(0.5, 0.22, 0.5, wg, 0.05, 0.96, -0.08)); P.head.add(rbox(0.2, 0.16, 0.2, wm, 0.22, 1.04, 0.02));
  for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 18), GOLD); h.position.set(sx * 0.37, 0.16, 0.02); h.rotation.y = Math.PI / 2; P.head.add(h); }
  for (let k = 0; k < 5; k++) P.spine.add(ball(0.05, mat(k % 2 ? 0xffffff : 0xe8542a), -0.25 + k * 0.12, 0.2 + (k % 2) * 0.25, 0.24, undefined, 8));   // dress print
  P.skirt = rbox(0.86, 0.24, 0.56, mat(0xf2b52a, { roughness: 0.8 }), 0, -0.07, 0); P.hips.add(P.skirt); return P; }
// Bigga: a huge quiet man (scale 1.22), white vest, gold chain, shaved head
function makeBigga() { const P = makeRig({ hood: 0xf4f4f4, hoodD: 0xf4f4f4, pants: 0x2a2f3a, skin: 0x4a2c1a, hair: 0x15100d, hairStyle: 'none', noHood: true, shoe: 0x111111 });
  const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 8, 24), GOLD); ch.position.set(0, 0.62, 0.21); ch.rotation.x = 1.3; P.spine.add(ch); P.scaleK = 1.12; P.big = true; return P; }
// Uncle Desmond: tiny old man (scale 0.84), flat cap, dark glasses, grey cardigan, white moustache. Silent until "Six love."
function makeDesmond() { const P = makeRig({ hood: 0x7a7a72, hoodD: 0x6a6a62, pants: 0x3a3a34, skin: 0x5a3622, hair: 0xd8d8d0, noHood: true, shoe: 0x2a1a14 });
  const cm = mat(0x4a4a40, { roughness: 0.9 }); P.head.add(rbox(0.72, 0.12, 0.7, cm, 0, 0.71, 0.02)); P.head.add(rbox(0.6, 0.05, 0.26, cm, 0, 0.66, 0.38));
  P.head.add(rbox(0.3, 0.06, 0.04, mat(0xeeeeee), 0, 0.2, 0.33)); P.glasses.visible = true; P.keepGlasses = true;
  for (let k = 0; k < 4; k++) P.spine.add(ball(0.03, mat(0x2a2a24), 0, 0.15 + k * 0.14, 0.245, undefined, 6));   // cardigan buttons
  P.scaleK = 0.84; P.small = true; return P; }
function makeDriver() { const P = makeRig({ hood: 0x3a6ab0, hoodD: 0x3a6ab0, pants: 0x2a2f3a, skin: 0x5a3622, hair: 0x15100d, noHood: true, shoe: 0x111111 });
  P.head.add(cyl(0.4, 0.4, 0.14, mat(0x1a2a4a), 0, 0.72, 0, 18)); P.head.add(rbox(0.5, 0.04, 0.24, mat(0x111111), 0, 0.66, 0.3)); return P; }
function makePastor() { const P = makeRig({ hood: 0x15151a, hoodD: 0x15151a, pants: 0x15151a, skin: 0x6b4128, hair: 0xb8b8b0, noHood: true, shoe: 0x0c0c0e });
  P.spine.add(rbox(0.2, 0.08, 0.05, mat(0xffffff), 0, 0.7, 0.24)); specsOn(P); return P; }
function specsOn(P) { const fm = mat(0xb08a3a, { metalness: 0.6, roughness: 0.3 }); for (const sx of [-1, 1]) { P.head.add(rbox(0.22, 0.03, 0.03, fm, sx * 0.15, 0.44, 0.34)); P.head.add(rbox(0.22, 0.03, 0.03, fm, sx * 0.15, 0.28, 0.34)); } }
// a seated/standing extra with a fixed palette (npc() from the kit)
const extra = (i, o) => npc(i, o);
// scale-aware pose: P.scaleK lets Bigga and Desmond be bigger/smaller without moving their feet
// little Desmond's hands sit higher so they clear the tabletop; Bigga sits lower with his arms folded
function hpK(P, O, pos, ry, p, expr, who) { if (P.big && !p.free) p = { ...p, bob: (p.bob ?? 0) - 0.06, arms: BIGARMS }; if (P.small && !p.free) p = { ...p, arms: [[-0.6, 0, -0.55, 0.95], [-0.6, 0, 0.55, 0.95]] }; hp(P, O, pos, ry, p, expr, who); P.root.scale.setScalar(P.scaleK || 1); if (P.keepGlasses) P.glasses.visible = true; }

// ---------------------------------------------------------------- props: tiles, the table, stools
const PIPS = { 0: [], 1: [[0.5, 0.5]], 2: [[0.25, 0.25], [0.75, 0.75]], 3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]], 4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]], 5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]], 6: [[0.25, 0.2], [0.75, 0.2], [0.25, 0.5], [0.75, 0.5], [0.25, 0.8], [0.75, 0.8]] };
const TILE_TEX = {}; function tileTex(a, b) { const k = a + '|' + b; return TILE_TEX[k] ||= ctex(64, 128, (g, w, h) => { g.fillStyle = '#f7f3ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#15110f'; g.fillRect(6, h / 2 - 2, w - 12, 4);
  [[a, 0], [b, h / 2]].forEach(([n, y0]) => PIPS[n].forEach(([u, v]) => { g.beginPath(); g.arc(u * w, y0 + v * h / 2, 6, 0, 7); g.fill(); })); }); }
const TILE_SIDE = mat(0xeeeae0, { roughness: 0.25 });
function makeTile(a = 6, b = 6) { const g = grp(); g.add(rbox(0.1, 0.03, 0.2, TILE_SIDE, 0, 0.015, 0)); const top = new THREE.Mesh(new THREE.PlaneGeometry(0.094, 0.19), new THREE.MeshStandardMaterial({ map: tileTex(a, b), roughness: 0.25 })); top.rotation.x = -Math.PI / 2; top.position.y = 0.031; g.add(top); return g; }
const TPAIRS = [[6, 6], [6, 4], [4, 2], [2, 5], [5, 5], [5, 1], [1, 3], [3, 0], [0, 6], [6, 3], [3, 3], [2, 2], [1, 4], [4, 4], [0, 0], [5, 3], [2, 6], [1, 1], [6, 5], [4, 0], [3, 2], [5, 0], [1, 2], [4, 3], [0, 2], [6, 1], [5, 4], [1, 0]];
// the domino table: top (optionally two halves that can split), 4 legs, a line of play on top, each player's 7 tiles standing in front of them
const TABLE_Y = 0.8, TS = 0.67;   // table top height and half-size: big enough that neighbours' arms never meet at the corners
function makeTable(o = {}) { const TABLE_Y = o.ty ?? 0.8, TS = o.ts ?? 0.67; const g = grp(); g.ty = TABLE_Y; const wood = mat(o.col ?? 0x9a6a3a, { roughness: o.metal ? 0.35 : 0.85, metalness: o.metal ? 0.8 : 0 });
  g.halves = [-1, 1].map(sx => { const h = grp(sx * 0.0001, 0, 0, g); const top = rbox(TS, 0.06, 2 * TS, wood, sx * TS / 2, TABLE_Y - 0.03, 0); h.add(top); h.top = top; return h; });
  const LI = o.legsIn ? 0.3 : TS - 0.08; g.legs = o.noLegs ? [] : [[-LI, -LI], [LI, -LI], [-LI, LI], [LI, LI]].map(([x, z]) => { const l = rbox(0.07, TABLE_Y - 0.06, 0.07, wood, x, (TABLE_Y - 0.06) / 2, z); (x < 0 ? g.halves[0] : g.halves[1]).add(l); return l; });
  g.line = []; for (let i = 0; i < 9; i++) { const t = makeTile(...TPAIRS[i]); const x = -0.42 + i * 0.105; t.position.set(x, TABLE_Y, 0.02 * Math.sin(i)); t.rotation.y = Math.PI / 2; (x < 0 ? g.halves[0] : g.halves[1]).add(t); t.home = t.position.clone(); g.line.push(t); }
  g.hands = {}; [['hero', 0, -TS + 0.13, 0], ['des', 0, TS - 0.13, Math.PI], ['pearl', TS - 0.13, 0, -Math.PI / 2], ['bigga', -TS + 0.13, 0, Math.PI / 2]].forEach(([who, cx, cz, ry], k) => {
    g.hands[who] = [...Array(7)].map((_, i) => { const t = makeTile(...TPAIRS[(9 + k * 7 + i) % 28]); const off = (i - 3) * 0.06; const x = cx + Math.cos(ry) * off, z = cz - Math.sin(ry) * off;
      t.position.set(x, TABLE_Y + 0.1, z); t.rotation.order = 'YXZ'; t.rotation.set(-1.2, ry + Math.PI, 0); (x < 0 ? g.halves[0] : g.halves[1]).add(t); t.home = t.position.clone(); t.homeR = t.rotation.clone(); return t; }); });
  g.top = g.halves; g.parts = [...g.halves.map(h => h.top), ...g.legs]; return g; }   // the solid parts (tiles are excluded: hands rest on them)
function makeStool(col = 0x6a4a2a) { const g = grp(); const m = mat(col, { roughness: 0.85 }); g.add(cyl(0.2, 0.2, 0.05, m, 0, 0.315, 0, 16)); [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]].forEach(([x, z]) => g.add(rbox(0.04, 0.3, 0.04, m, x, 0.15, z))); return g; }   // seat top 0.34: the seated thighs rest on it without sinking in
// the four seats round the table (table centre c): hero faces +z toward the usual camera; Bigga opposite; Pearline on the right, Desmond on the left
const SEATS0 = { hero: [0, -1.04, 0], des: [0, 1.0, Math.PI], pearl: [1.04, 0, -Math.PI / 2], bigga: [-1.2, 0, Math.PI / 2] };   // little Desmond takes the camera side, so shots look over his head at the hero
// the domino four, added to a scene as one kit: table, stools, rigs, the slam tile in the hero's hand
function tableFour(sc, o = {}) { const k = { c: V(o.c || [0, 0, 0]), seats: { ...SEATS0, ...(o.seats || {}) } }; const SEATS = k.seats; k.table = makeTable(o); k.ty = k.table.ty; k.table.position.copy(k.c); sc.add(k.table);
  k.stools = Object.entries(SEATS).map(([w, [x, z]]) => { if (o.noStools) return null; const s = makeStool(o.stool); s.position.set(k.c.x + x, k.c.y, k.c.z + z); s.scale.y = { bigga: 0.94, des: 0.84 }[w] || 1; sc.add(s); return s; }).filter(Boolean);   // Bigga's and Desmond's stools match their size, so nobody floats or sinks
  k.hero = makeHero(); k.pearl = makePearline(); k.bigga = makeBigga(); k.des = makeDesmond(); [k.hero, k.pearl, k.bigga, k.des].forEach(P => sc.add(P.root));
  k.slamTile = makeTile(6, 6); sc.add(k.slamTile); k.slamTile.visible = false; return k; }

// ---------------------------------------------------------------- poses
const SEAT = (O, ph = 0) => ({ ...idle(O, ph), ...TSIT, spineX: 0.05, arms: [[-0.45 + 0.03 * Math.sin(O * 1.3 + ph), 0, -0.6, 0.9], [-0.45 + 0.03 * Math.sin(O * 1.2 + ph + 1), 0, 0.6, 0.9]] });   // hands rest just above the tabletop, close in front of the body (never meeting a neighbour's at the corner)
const BIGARMS = [[-0.5, 0, -0.6, 2.0], [-0.5, 0, 0.6, 2.0]];   // Bigga sits with his arms folded
// the slam: wind-up (raise the tile high), hold (hum), hit (arm drives down onto the table), recoil. tUp = start raising, tHit = the PAP
function slamPose(O, tUp, tHit, ph = 0) { const up = eIO(seg(O, tUp, tUp + 0.35)), hit = O >= tHit, rec = eOut(seg(O, tHit + 0.12, tHit + 0.7));
  const base = SEAT(O, ph); if (O < tUp) return base;
  const quiver = O < tHit ? 0.03 * Math.sin(O * 40) * seg(O, tUp + 0.35, tHit) : 0;
  const raise = [lerp(-0.45, -2.9, up) + quiver, 0, lerp(0.6, 0.2, up), lerp(0.9, 0.5, up)], drive = [-1.32, 0, 0.55, 0.0];   // the drive ends with the hand flat on the tabletop, never through it
  const r = hit ? [lerp(drive[0], -0.45, rec), 0, lerp(0.55, 0.6, rec), lerp(0.0, 0.9, rec)] : raise;   // the recoil comes back inward (never toward Pearline)
  const lean = hit ? lerp(0.2, 0.05, rec) : lerp(0.05, -0.08, up);
  return { ...base, spineX: lean, headX: hit ? lerp(0.25, 0.05, rec) : lerp(0, -0.18, up), arms: [base.arms[0], r] }; }
// where the slam tile sits: in the hero's raised hand, then flat on the table at the hit point
function placeSlamTile(k, O, tUp, tHit, spot = [0.05, -0.32]) { const t = k.slamTile; if (O < tUp) { t.visible = false; return; } t.visible = true; k.hero.root.updateMatrixWorld(true);
  if (O < tHit) { const p = k.hero.arms[1].el.localToWorld(V([0, -0.5, 0.06])); t.position.copy(p); t.rotation.set(0.3, 0, 0); return; }
  t.position.set(k.c.x + spot[0], k.c.y + k.ty, k.c.z + spot[1]); t.rotation.set(0, 0.1, 0); }
// tip a table half by th about its inner top edge (x = 0, y = ty), then shift it by dx/dy
function pivotHalf(h, th, ty, dx = 0, dy = 0) { h.rotation.z = th; h.position.set(ty * Math.sin(th) + dx, ty - ty * Math.cos(th) + dy, 0); }
// everyone at the table reacts to a slam: a jolt, then the given expressions
function jolt(O, tHit, amt = 1) { const k = O - tHit; return k < 0 || k > 0.5 ? 0 : Math.min(0.06, amt * Math.abs(Math.sin(k * 30)) * (1 - k / 0.5) * 0.08); }   // a bounce up off the seat, never down into it
// the other tiles hop on the hit
function hopTiles(k, O, tHit, h = 0.12) { const all = [...k.table.line, ...Object.values(k.table.hands).flat()];
  all.forEach((t, i) => { const d = O - tHit - (i % 5) * 0.012; const y = d > 0 && d < 0.4 ? h * (1 + (i % 3) * 0.4) * 4 * (d / 0.4) * (1 - d / 0.4) : 0; t.position.y = t.home.y + y; if (t.homeR) t.rotation.copy(t.homeR); if (y > 0) { t.rotation.x += y * 6 * ((i % 2) ? 1 : -1); t.rotation.z = y * 4; } }); }
function seatFour(k, O, ex = {}, ph = {}) { const c = k.c, SEATS = k.seats, ps = (w) => [c.x + SEATS[w][0], c.y, c.z + SEATS[w][1]];
  hpK(k.pearl, O, ps('pearl'), SEATS.pearl[2], ph.pearl || SEAT(O, 1.3), ex.pearl || 'calm', 'pearl');
  hpK(k.bigga, O, ps('bigga'), SEATS.bigga[2], ph.bigga || SEAT(O, 2.1), ex.bigga || 'calm', 'bigga');
  hpK(k.des, O, ps('des'), SEATS.des[2], ph.des || { ...SEAT(O, 0.7), headX: 0.12 }, ex.des || 'calm', 'des'); }
// a seagull/pelican: body, wings that flap, a beak that can hold a tile
function makePelican() { const g = grp(); const w = mat(0xe8e2d6, { roughness: 0.8 }), gy = mat(0x8a8a90, { roughness: 0.8 });
  g.add(rbox(0.3, 0.26, 0.6, w, 0, 0, 0)); const head = grp(0, 0.18, 0.32, g); head.add(rbox(0.16, 0.16, 0.18, w)); head.add(rbox(0.07, 0.05, 0.36, mat(0xe8a020), 0, -0.04, 0.24)); head.add(rbox(0.09, 0.07, 0.26, mat(0xd89020), 0, -0.09, 0.18));
  for (const sx of [-1, 1]) head.add(rbox(0.03, 0.03, 0.02, mat(0x111111), sx * 0.07, 0.03, 0.08));
  g.wings = [-1, 1].map(sx => { const p = grp(sx * 0.15, 0.06, 0, g); p.add(rbox(0.7, 0.04, 0.32, gy, sx * 0.35, 0, 0)); return p; }); g.beak = head; return g; }
const flap = (b, O, sp = 14) => b.wings.forEach((p, i) => p.rotation.z = (i ? -1 : 1) * 0.6 * Math.sin(O * sp));
