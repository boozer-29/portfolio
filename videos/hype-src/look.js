// "What if your hype men doubled every day?" — look hooks for the kit (kit/engine/frame.js): title, stat flyer, speakers, the HYPE TV style break, grades, solids
const TITLE = { t0: 0.15, t1: 3.1 };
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
function drawMV(T) {   // STYLE BREAK: dancehall music video. Colour gels, a round fisheye vignette, the HYPE TV bug, a beat-pulsing edge
  const g = ctx; g.save(); g.globalCompositeOperation = 'soft-light'; const gl = g.createLinearGradient(0, 0, W, H); gl.addColorStop(0, 'rgba(255,40,200,0.55)'); gl.addColorStop(1, 'rgba(40,230,255,0.55)'); g.fillStyle = gl; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  const beat = Math.pow(1 - ((T * 103 / 60) % 1), 3); const fe = g.createRadialGradient(W / 2, H / 2, W * (0.62 + 0.03 * beat), W / 2, H / 2, H * 0.62); fe.addColorStop(0, 'rgba(0,0,0,0)'); fe.addColorStop(1, 'rgba(0,0,0,0.92)'); g.fillStyle = fe; g.fillRect(0, 0, W, H);
  g.textAlign = 'right'; g.font = 'italic 900 46px Montserrat'; g.fillStyle = '#fff'; g.shadowColor = '#ff3ad8'; g.shadowBlur = 18; g.fillText('HYPE TV', W - SAFE_R - 6, 300); g.font = '700 20px InterW'; g.shadowBlur = 0; g.fillStyle = '#3ae8ff'; g.fillText('● EXCLUSIVE', W - SAFE_R - 6, 330); g.restore(); }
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
const HYPE_SOLIDS = () => { const L = (sc, list) => list.filter(([, o]) => o).map(([n, o]) => [n, o]); const hy = (arr, p) => arr.map((P, i) => [p + i, P.root]);
  return { yard: L(S.yard, [['hero', S.yard.hero.root], ['dougie', S.yard.dougie.root], ['stove', S.yard.stove], ['goat', S.yard.goat], ['crate', S.yard.crate]]),
    library: L(S.library, [['hero', S.library.hero.root], ['librarian', S.library.lib.root], ...hy(S.library.hypes, 'hype')]),
    office: L(S.office, [['hero', S.office.hero.root], ['interviewer', S.office.iv.root], ['chairH', S.office.chairH], ['chairI', S.office.chairI], ...hy(S.office.hypes, 'hype')]),
    carpark: L(S.carpark, [['car', S.carpark.car], ['hero', S.carpark.hero.root], ['examiner', S.carpark.ex.root], ['dougie', S.carpark.dougie.root], ...S.carpark.parked.map((c, i) => ['parked' + i, c])]),
    dentist: L(S.dentist, [['hero', S.dentist.hero.root], ['dentist', S.dentist.dn.root], ['chair', S.dentist.chair], ['bowl', S.dentist.bowl]]),
    stadium: L(S.stadium, [['hero', S.stadium.hero.root], ...hy(S.stadium.hypes, 'hype')]),
    city: L(S.city, [['hero', S.city.hero.root], ...hy(S.city.hypes, 'hype')]),
    island: [], street: L(S.street, [['hero', S.street.hero.root], ['dougie', S.street.dougie.root], ['baby', S.street.baby.root]]) }; };
const LOOK = { title: ['What if your', 'hype men', 'doubled every day?'], titleAccent: '#c8ff8a', statLabel: 'HYPE MEN',
  speakers: { hero: null, dougie: 'DOUGIE (HYPE MAN)', crowd: 'HYPE MEN', librarian: 'LIBRARIAN', interviewer: 'INTERVIEWER', examiner: 'EXAMINER', dentist: 'DENTIST' },
  grades: GRADES, solids: HYPE_SOLIDS, drawStat: drawFlyer, styleBreak: drawMV };
