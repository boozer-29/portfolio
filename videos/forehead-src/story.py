# "What if your forehead doubled every day?" — the episode data the kit reads (timeline, caption pins, QA expectations)
# Script: episodes/ep-forehead-script.md (approved 2026-12-14). Everything sits on TIKI TIKI's beat: thump(k) = B0 + k * 60/84 s of reel time (the same grid is in chars.js and audio.py).
B0 = 4.6; TH = 60 / 84; G = lambda k: B0 + k * TH
CUTS = {}
TITLE = 4.0; TITLE_CUES = [('h0', 0.15)]   # hook test B: the action starts on frame 1
STEPS = [  # day, forehead height, comparison, setup, punch, [(cue, seconds after the day starts)], day length
 (2, '15 cm', '≈ TWO HANDS', 'Day 2. It doubled.', 'Nobody says it.', [('sh2', 2.45)], 4.5),
 (4, '60 cm', '≈ A CAR TYRE', 'A passport photo must show the whole face.', 'It shows the whole forehead.', [('of4', 3.3), ('h4', 5.4)], 7.0),
 (6, '2.4 m', '≈ TALLER THAN A DOOR', 'Jerk chicken needs two hours over coals.', 'Or ten seconds of him.', [('h6', 4.4)], 6.5),
 (9, '19 m', '≈ A GIANT CINEMA SCREEN', 'Film night. The biggest screen in Jamaica.', "Only one person can't see it.", [('h9', 4.2)], 8.5),   # STYLE BREAK: a 1970s kung-fu film
 (12, '154 m', '≈ A CRICKET GROUND', 'Last ball. They need six to win.', 'Nobody move.', [('sh_s12', 4.15)], 9.0),   # PAUSE BEAT: the mosquito
 (18, '9.8 km', '≈ TALLER THAN EVEREST', 'Everest is 8.8 kilometres tall.', 'His base camp is an eyebrow.', [('h18', 2.3)], 6.0),
 ('END', '40,265 km', '≈ ONCE ROUND THE EARTH', 'The Earth is 40,075 kilometres around.', 'So is he.', [('shEnd', 6.6), ('sh_s31', 9.65), ('hE', 12.35)], 13.9),   # Day 30, then Day 31: twice round, and home again
]
PIN = {'sh_s31': {'words': [('BOMBO', 55.34, 55.85), ('CLAAT!', 55.85, 56.4)], 'spans': [[55.32, 56.34]]}}   # one held caption: the bed covers the tiny stop before "claat"
QA = {'min_bomboclats': 1, 'bomboclat_note': 'Kevin through clenched teeth (Day 12); Day 31 as the hair leaves',
      'lines': ['barely notice it', 'good likeness', 'come back friday', 'going up', 'same time tomorrow']}
