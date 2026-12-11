// "What if your domino slam doubled every day?" — look hooks for the kit (kit/engine/frame.js): title, the seismograph stat, speakers, the arcade style break, grades, solids
const TITLE = { t0: 1.15, t1: 4.6 };   // after the 1 s cold-open flash
// the seismograph (top-left, inside the safe area): a paper strip scrolling under a needle; SLAM FORCE, the number, the comparison, DAY n, a red ×2 DAILY pill.
// The trace spikes at every PAP (SLAM_TIMES), harder each day; from Day 22 the spike tears the paper
function drawSeismo(T, sh) { const s = stepAt(T); if (!s || sh.hideStat) return; const g = ctx, x = SAFE_L, y = 252, w = 470, h = 300; const i = STEPS.indexOf(s);
  g.save(); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 20; g.shadowOffsetY = 6; g.fillStyle = '#1c1f26'; rr(g, x, y, w, h, 14); g.fill(); g.shadowBlur = 0; g.shadowOffsetY = 0;
  const px = x + 16, py = y + 150, pw = w - 32, ph = 118; g.fillStyle = '#f6f1e2'; g.fillRect(px, py, pw, ph);
  g.strokeStyle = 'rgba(200,60,60,0.25)'; g.lineWidth = 1; for (let gx = px + ((-T * 120) % 24 + 24) % 24; gx < px + pw; gx += 24) { g.beginPath(); g.moveTo(gx, py); g.lineTo(gx, py + ph); g.stroke(); } for (let gy = py + 12; gy < py + ph; gy += 18) { g.beginPath(); g.moveTo(px, gy); g.lineTo(px + pw, gy); g.stroke(); }
  // the trace: time runs right-to-left past the needle at the right edge (120 px per second)
  const amp = (tt) => { let a = 0; SLAM_TIMES().forEach((st, k) => { const d = tt - st; if (d >= 0 && d < 0.8) a += Math.min(1, 0.22 + k * 0.1) * Math.exp(-d * 5) * Math.sin(d * 70); }); return a; };
  const nx = px + pw - 30; g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip(); g.strokeStyle = '#15110f'; g.lineWidth = 2.5; g.beginPath();
  for (let xx = px; xx <= nx; xx += 2) { const tt = T - (nx - xx) / 120; const v = amp(tt) + 0.03 * Math.sin(tt * 37) * Math.sin(tt * 5.3); const yy = py + ph / 2 - v * ph * 0.48; xx === px ? g.moveTo(xx, yy) : g.lineTo(xx, yy); } g.stroke();
  const tear = SLAM_TIMES().filter((st, k) => k >= 6 && T > st).length; if (tear) { g.fillStyle = '#1c1f26'; for (let k = 0; k < tear; k++) { const tx = nx - (T - SLAM_TIMES()[6 + k]) * 120; g.beginPath(); g.moveTo(tx - 10, py); for (let yy = py; yy <= py + ph; yy += 12) g.lineTo(tx + (yy / 12 % 2 ? 8 : -8), yy); g.lineTo(tx + 10, py + ph); g.lineTo(tx + 10, py); g.fill(); } } g.restore();
  const nv = amp(T); g.fillStyle = '#d7262e'; g.beginPath(); g.arc(nx, py + ph / 2 - nv * ph * 0.48, 6, 0, 7); g.fill(); g.strokeStyle = '#8a8f98'; g.lineWidth = 3; g.beginPath(); g.moveTo(nx + 26, py - 6); g.lineTo(nx, py + ph / 2 - nv * ph * 0.48); g.stroke();
  // the numbers
  g.fillStyle = '#fff'; g.textAlign = 'left'; g.font = '600 22px InterW'; spaced(g, 'SLAM FORCE', x + 20, y + 40, 4);
  const dt = (T - s.t) * 30, sc2 = dt < 5 ? (dt < 2.5 ? 1 + 0.08 * dt / 2.5 : 1.08 - 0.08 * (dt - 2.5) / 2.5) : 1;
  g.save(); g.translate(x + 20, y + 104); g.scale(sc2, sc2); let f = 72; g.font = `500 ${f}px Lora`; while (g.measureText(s.v).width > w - 190 && f > 40) { f -= 2; g.font = `500 ${f}px Lora`; } g.fillText(s.v, 0, 0); g.restore();
  g.font = '600 18px InterW'; g.globalAlpha = 0.92; spaced(g, s.cmp, x + 20, y + 136, 1.6); g.globalAlpha = 1;
  g.textAlign = 'center'; g.font = '700 16px InterW'; g.fillStyle = '#9aa0aa'; g.fillText('DAY', x + w - 70, y + 38); g.fillStyle = '#fff'; g.font = '800 40px Montserrat'; g.fillText(String(s.day === 'END' ? 30 : s.day), x + w - 70, y + 80);
  g.fillStyle = '#E21E39'; rr(g, x + w - 128, y + 92, 116, 32, 4); g.fill(); g.fillStyle = '#fff'; g.font = '800 17px InterW'; g.fillText('×2 DAILY', x + w - 70, y + 114);
  g.restore(); }
// STYLE BREAK (Day 22): a retro arcade fighting game. Pixel health bars HERO vs TABLE, a ROUND 22 banner, a SLAM COMBO counter, chunky pixel sparks on the hit, scanlines
function drawArcade(T) { const g = ctx, t22 = slamT(22); g.save(); g.imageSmoothingEnabled = false;
  g.globalAlpha = 0.18; g.fillStyle = '#000'; for (let yy = 0; yy < H; yy += 6) g.fillRect(0, yy, W, 2); g.globalAlpha = 1;
  const by = 1020, bw = (W - SAFE_L - SAFE_R - 70) / 2; const pix = (txt, xx, yy, sz, col, al = 'left') => { g.font = `900 ${sz}px Montserrat`; g.textAlign = al; g.fillStyle = '#000'; g.fillText(txt, xx + 4, yy + 4); g.fillStyle = col; g.fillText(txt, xx, yy); };
  const tableHP = T < t22 ? 1 : Math.max(0, 1 - (T - t22) / 0.35);
  [[SAFE_L, 1, 'HERO'], [SAFE_L + bw + 70, tableHP, 'TABLE']].forEach(([bx, hpv, nm], k) => { g.fillStyle = '#000'; g.fillRect(bx - 6, by - 6, bw + 12, 46); g.fillStyle = '#8a0a14'; g.fillRect(bx, by, bw, 34); g.fillStyle = '#ffd23a'; k ? g.fillRect(bx + bw * (1 - hpv), by, bw * hpv, 34) : g.fillRect(bx, by, bw * hpv, 34);
    for (let q = 0; q < bw; q += 12) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(bx + q, by, 2, 34); } pix(nm, k ? bx + bw : bx, by + 80, 34, '#fff', k ? 'right' : 'left'); });
  pix('VS', W / 2 - 25, by + 30, 30, '#ff3a3a', 'center');
  if (T < t22) { const k = clamp((T - (t22 - 0.55)) / 0.15); g.globalAlpha = k; pix('ROUND 22', W / 2 - 25, 880, 74, '#ffd23a', 'center'); g.globalAlpha = 1; }
  else { const d = T - t22; if (d < 0.5) { const r = rnd(Math.floor(T * 30)); for (let q = 0; q < 26; q++) { g.fillStyle = ['#fff', '#ffd23a', '#ff6a2a'][q % 3]; const a = r() * 6.283, rr2 = d * 900 * (0.4 + r()); g.fillRect(W / 2 + Math.cos(a) * rr2, 1350 + Math.sin(a) * rr2 * 0.6, 18, 18); } }
    g.save(); g.translate(SAFE_L + 10, 1180); g.rotate(-0.08); pix('SLAM COMBO ×22', 0, 0, 40, '#3ae8ff'); g.restore(); }
  g.restore(); }
const GRADES = {
  beach: { f: 'saturate(1.0) contrast(1.06) brightness(1.05)', tint: 'rgba(255,190,110,0.16)', mode: 'soft-light', vig: 0.32 },
  bus: { f: 'saturate(0.95) contrast(1.05) brightness(1.06)', tint: 'rgba(255,230,170,0.08)', mode: 'soft-light', vig: 0.35 },
  street: { f: 'saturate(0.95) contrast(1.06) brightness(1.05)', tint: 'rgba(255,215,150,0.1)', mode: 'soft-light', vig: 0.3 },
  hall: { f: 'saturate(0.9) contrast(1.12) brightness(1.02)', tint: 'rgba(255,150,70,0.16)', mode: 'soft-light', vig: 0.6 },
  hallDark: { f: 'saturate(0.8) contrast(1.15) brightness(0.8)', tint: 'rgba(80,60,140,0.2)', mode: 'soft-light', vig: 0.7 },
  airport: { f: 'saturate(0.92) contrast(1.06) brightness(1.06)', tint: 'rgba(170,210,255,0.08)', mode: 'soft-light', vig: 0.3 },
  farm: { f: 'saturate(0.88) contrast(1.02) brightness(1.06)', tint: 'rgba(180,230,200,0.12)', mode: 'soft-light', vig: 0.34 },
  arcade: { f: 'saturate(1.35) contrast(1.18) brightness(1.06)', tint: 'rgba(255,80,200,0.1)', mode: 'soft-light', vig: 0.4 },
  coast: { f: 'saturate(0.95) contrast(1.08) brightness(1.04)', tint: 'rgba(255,200,140,0.1)', mode: 'soft-light', vig: 0.34 },
  night: { f: 'saturate(0.85) contrast(1.12) brightness(1.0)', tint: 'rgba(90,120,255,0.16)', mode: 'soft-light', vig: 0.6 },
};
// solids: the four, the table halves, stools, the big props (collide.js checks every pair in the shot's scene)
const DOM_SOLIDS = () => { const four = (k) => [['hero', k.hero.root], ['pearl', k.pearl.root], ['bigga', k.bigga.root], ['des', k.des.root], ...k.table.parts.map((m, i) => ['table' + i, m]), ...(k.stools || []).map((s, i) => ['stool' + i, s])];
  return { beach: four(S.beach), bus: [...four(S.bus), ...S.bus.benches.map((b, i) => ['bench' + i, b]), ...S.bus.riders.map((P, i) => ['rider' + i, P.root])], street: [['bus', S.street.bus]],
    hall: [...four(S.hall), ['pastor', S.hall.pst.root], ...S.hall.mourners.map((P, i) => ['mourner' + i, P.root]), ['easel', S.hall.easel]],
    airport: [...four(S.airport), ...S.airport.bags.map((b, i) => ['bag' + i, b])], farm: four(S.farm), square: [...four(S.square), ['spare', S.square.spare], ...S.square.cars.map((c, i) => ['car' + i, c])], coast: four(S.coast), night: four(S.night) }; };
const LOOK = { title: ['What if your', 'domino slam', 'doubled every day?'], titleAccent: '#ffd23a', statLabel: 'SLAM FORCE',
  speakers: { hero: null, pearl: 'MISS PEARLINE', des: 'UNCLE DESMOND', driver: 'BUS DRIVER', pastor: 'PASTOR', announcer: 'ANNOUNCER' },
  grades: GRADES, solids: DOM_SOLIDS, drawStat: drawSeismo, styleBreak: drawArcade };
