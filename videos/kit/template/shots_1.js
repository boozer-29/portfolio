// ===== the shots, in order (faces stay below the title, stat card and captions; nothing passes through anything): shot(t0, t1, scene, camera, (lt, O) => pose everything, { grade, ... }). tS(day) / tE(day) = a day's start / end
const A = S.set;
function setBase(O) { [A.hero, A.pal].forEach(P => { resetRig(P); P.root.visible = false; }); }
// TITLE: the hook (the hero alone, doing something tiny)
shot(0, tS(1), 'set', { ease: 'lin', p0: [0.2, 1.5, 6.4], p1: [0.2, 1.5, 5.9], l0: [0, 2.05, 0], fov: 38 }, (lt, O) => { setBase(O); hp(A.hero, O, [0, 0, 0], 0, idle(O), 'smile'); }, { grade: 'day' });
// each day: a complete new look of the doubling (MASTER_PROMPT 9), never only a bigger number
shot(tS(1), tS(2), 'set', { ease: 'lin', p0: [0.3, 1.5, 7.6], p1: [0.2, 1.5, 7.2], l0: [0.05, 1.8, 0], fov: 40 }, (lt, O) => { setBase(O); hp(A.hero, O, [-0.8, 0, 0], 0.3, idle(O), 'smile'); hp(A.pal, O, [0.9, 0, 0.3], -0.6, idle(O, 1), 'smile', 'pal'); }, { grade: 'day' });
shot(tS(2), tS('END'), 'set', { ease: 'lin', p0: [-0.9, 1.45, 5.0], p1: [-0.7, 1.45, 4.6], l0: [0, 1.6, 0], fov: 42 }, (lt, O) => { setBase(O); hp(A.hero, O, [0, 0, 0], 0, idle(O), 'shock'); }, { grade: 'day' });
shot(tS('END'), DUR, 'set', { ease: 'lin', p0: [0, 1.6, 6.2], p1: [0, 1.6, 5.6], l0: [0, 1.7, 0], fov: 40 }, (lt, O) => { setBase(O); hp(A.hero, O, [0, 0, 0], 0, idle(O), 'sleep'); }, { grade: 'day' });
