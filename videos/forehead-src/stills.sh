# clean frames for the swipe post (forehead-src/swipe.json); the cover frame test/sw/cover.jpg is the staged cover without its title
set -e
cd "/Users/riteshvinod/Desktop/claude code/portfolio/videos/forehead-src"; ../kit/run.sh build
/opt/homebrew/bin/python3 - <<'P'
s=open('ep.js').read(); assert s.count('DIALOGUE = d;')==1; s=s.replace('DIALOGUE = d;','DIALOGUE = [];')
s+='''
LOOK.drawStat = () => {}; shots.forEach(s => { s.hideStat = s.hideDiary = true; });
const still = (t, c) => { const s = shots.find(s => t >= s.t0 && t < s.t1); s.cam = { live: 0, ...c, p1: c.p0, l1: c.l0 }; };
still(14.7, { p0: [0.42, 2.95, 8.0], l0: [0.42, 2.85, 0], fov: 42 });
still(21.45, { p0: [0.85, 3.6, 17.2], l0: [0.85, 3.25, 0], fov: 42 });
still(25.7, { p0: [0, 5.6, 31], l0: [0, 5.35, 0], fov: 44 });
still(35.9, { p0: [0.1, 24.5, 7.5], l0: [0, 2.5, -4.9], fov: 44 });
still(49.7, { p0: [-5.2, 4.9, 6.4], l0: [0.15, 2.1, -1.4], fov: 46 });
still(52.9, { p0: [0.16, 2.35, 6.4], l0: [0.16, 2.2, 0], fov: 41 });
'''
open('ep.js','w').write(s)
P
GPU=1 TDIR=test/sw node ../kit/tools/render.js test 14.7 21.45 25.7 35.9 42.4 49.7 52.9 | grep -v 404
../kit/run.sh build
