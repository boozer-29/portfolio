// "What if your sound system bass doubled every day?" — the look: title card, grades (one per scene or mood), speaker labels, what is solid (collide.js checks every pair)
const TITLE = { t0: 0.15, t1: 3.1 };
const LOOK = { title: ['What if your', 'sound system bass', 'doubled every day?'], titleAccent: '#c8ff8a', statLabel: 'SOUND SYSTEM BASS',
  speakers: { hero: null, pal: 'TODO NAME' },
  grades: { day: { f: 'saturate(0.95) contrast(1.06) brightness(1.04)', tint: 'rgba(255,210,150,0.1)', mode: 'soft-light', vig: 0.3 } },
  solids: () => ({ set: [['hero', S.set.hero.root], ['pal', S.set.pal.root], ['crate', S.set.crate], ['wall', S.set.wall]] }) };
// optional: drawStat(T, sh) for the episode's own stat display, drawTitle(O), styleBreak(O) for shots with { mv: true }
