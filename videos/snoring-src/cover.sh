# clean frames for the cover: no road sign, diary or captions; the snore letters are drawn by hand above his head
set -e
cd "/Users/riteshvinod/Desktop/claude code/portfolio/videos/snoring-src"; ../kit/run.sh build
/opt/homebrew/bin/python3 - <<'P'
s=open('ep.js').read(); assert s.count('DIALOGUE = d;')==1; s=s.replace('DIALOGUE = d;','DIALOGUE = [];')
s+='''
LOOK.drawStat = () => {}; LOOK.drawTitle = () => {}; shots.forEach(s => { s.hideStat = s.hideDiary = true; });
const still = (t, c) => { const s = shots.find(s => t >= s.t0 && t < s.t1); s.cam = { live: 0, ...c, p1: c.p0, l1: c.l0 }; };
still(20.0, { p0: [0.12, 2.65, 7.1], l0: [0.12, 1.5, 0], fov: 42 });
TU.wind.at = () => {}; LOOK.drawStat = () => { const g = ctx; g.save(); g.textAlign = 'center'; [...'HRRRNNNK'].forEach((c, i) => { g.save(); g.translate(150 + i * 112, 490 - 95 * Math.sin(i / 7 * 2.2)); g.rotate(-0.2 + i * 0.055); g.font = `800 ${96 + i * 11}px Montserrat`; g.fillStyle = '#ffffff'; strokeText(g, c, 0, 0, 18); g.restore(); }); g.restore(); };
'''
open('ep.js','w').write(s)
P
GPU=1 TDIR=test/cv node ../kit/tools/render.js test "$@" | grep -v 404
../kit/run.sh build
