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
  yard: { f: 'saturate(1.2) contrast(1.06) brightness(1.05)', tint: 'rgba(255,210,130,0.12)', mode: 'soft-light', vig: 0.3 },
  library: { f: 'saturate(1.08) contrast(1.1) brightness(1.03)', tint: 'rgba(255,180,100,0.13)', mode: 'soft-light', vig: 0.5 },
  office: { f: 'saturate(1.02) contrast(1.06) brightness(1.04)', tint: 'rgba(150,190,255,0.08)', mode: 'soft-light', vig: 0.32 },
  carpark: { f: 'saturate(1.15) contrast(1.06) brightness(1.05)', tint: 'rgba(255,220,160,0.08)', mode: 'soft-light', vig: 0.28 },
  dentist: { f: 'saturate(0.95) contrast(1.1) brightness(1.04)', tint: 'rgba(120,220,230,0.14)', mode: 'soft-light', vig: 0.55 },
  stadium: { f: 'saturate(1.35) contrast(1.15) brightness(1.08)', tint: 'rgba(255,60,220,0.1)', mode: 'soft-light', vig: 0.4 },
  city: { f: 'saturate(1.18) contrast(1.05) brightness(1.05)', tint: 'rgba(255,210,150,0.1)', mode: 'soft-light', vig: 0.3 },
  island: { f: 'saturate(1.25) contrast(1.05) brightness(1.06)', tint: 'rgba(120,220,255,0.08)', mode: 'soft-light', vig: 0.3 },
  dusk: { f: 'saturate(1.1) contrast(1.1) brightness(1.02)', tint: 'rgba(255,120,160,0.14)', mode: 'soft-light', vig: 0.55 },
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
    renderer.render(S[sh.scene].sc, cam);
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