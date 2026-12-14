# "What if your sound system bass doubled every day?" — the episode data the kit reads (timeline, caption pins, QA expectations)
# Script: episodes/ep-bass-script.md (approved 2026-12-14). Everything sits on TIKI TIKI's beat: thump(k) = B0 + k * 60/84 s of reel time (the same grid is in chars.js and audio.py).
B0 = 5.6; TH = 60 / 84; G = lambda k: B0 + k * TH
BW = {1: 0, 3: 10, 6: 21, 8: 29, 12: 45, 16: 52, 20: 64, 24: 74, 'END': 82}   # the thump each day's BWOOOM lands on
CUTS = {}
TITLE = 4.0; TITLE_CUES = [('h0', 0.1)]   # hook test B: the action starts on frame 1
STEPS = [  # day, bass power, comparison, setup, punch, [(cue, seconds after the day starts)], day length
 (1, '100 W', '≈ ONE OLD LIGHT BULB', 'Day 1. One box. 100 watts.', 'A lizard complains.', [('wait', 0.4), ('g1', 3.4)], 6.8),
 (3, '400 W', '≈ A BLENDER', 'Granny Ivy has saved her best plates since 1962.', 'For a special occasion.', [('wait', 0.3)], 7.7),
 (6, '3.2 kW', '≈ A KETTLE', 'This wedding cake took three days to make.', 'It took two beats to leave.', [('wait', 0.4)], 6.5),
 (8, '12.8 kW', '≈ SIX HOB RINGS', 'An Olympic pool holds 2.5 million litres.', 'Held.', [('wait', 0.25), ('sh_s8', 3.0)], 7.8),
 (12, '205 kW', '≈ A SPORTS CAR', 'Prison walls are built to stop escapes.', 'Nobody tested them for reggae.', [('wait12', 1.4)], 9.2),   # PAUSE BEAT: the long hold
 (16, '3.3 MW', '≈ A WIND TURBINE', 'Churning butter takes 20 minutes.', 'He did it inside the cow.', [('h16', 5.9)], 7.4),
 (20, '52 MW', "≈ A CRUISE SHIP'S ENGINES", 'Jamaica and Cuba are 150 km apart.', "They've met now.", [('wait', 0.8)], 6.8),   # STYLE BREAK: a pop-up book
 (24, '839 MW', '≈ MORE THAN ALL OF JAMAICA USES', 'The Tower of Pisa has leaned for 850 years.', 'He fixed it.', [('s24', 4.4)], 7.2),
 ('END', '13.4 GW', '≈ SIX HOOVER DAMS', 'The Earth turns once every 24 hours.', 'Now it turns on the beat.', [('gEnd', 6.4), ('hEnd', 10.8)], 13.2),   # Day 28
]
PIN = {}
QA = {'min_bomboclats': 2, 'bomboclat_note': 'Kevin shaken by the bass (Day 8), Kevin modest (Day 24)',
      'lines': ['music too loud', 'one box', 'is it on yet', 'salted', 'welcome', 'granny']}
