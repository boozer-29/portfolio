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
 (24, '839 MW', '≈ MORE THAN ALL OF JAMAICA USES', 'The Tower of Pisa has leaned for 850 years.', 'He fixed it.', [('s24', 4.46)], 7.2),
 ('END', '13.4 GW', '≈ SIX HOOVER DAMS', 'The Earth turns once every 24 hours.', 'Now it turns on the beat.', [('gEnd', 6.4), ('hEnd', 10.6)], 13.2),   # Day 28
]
PIN = {'sh_s8': {'words': [('BOMBOCLAA-A-A-A-AAT!', 28.18, 30.36)], 'spans': [[28.16, 29.66], [29.87, 30.09], [30.2, 30.36]]},
       'wait12': {'words': [('Wait...', 34.24, 34.72), ('fi...', 35.7, 36.08), ('it...', 36.95, 37.36)], 'spans': [[34.22, 34.72], [35.68, 36.08], [36.94, 37.4]]},
       'g1': {'words': [('Eh?', 7.53, 8.07), ('...Is', 9.24, 9.44), ('it', 9.46, 9.66), ('on', 9.68, 9.88), ('yet?', 9.96, 10.16)], 'spans': [[7.51, 8.07], [9.15, 10.33]]},
       'gEnd': {'words': [('Eh?', 70.0, 70.4), ('...Is', 71.48, 71.68), ('it', 71.66, 71.86), ('on', 71.98, 72.18), ('yet?', 72.22, 72.42)], 'spans': [[69.98, 70.4], [71.38, 72.57]]}}   # his voice trembles in and out of the bass: hold the caption through it
QA = {'min_bomboclats': 2, 'bomboclat_note': 'Kevin shaken by the bass (Day 8), Kevin modest (Day 24)',
      'lines': ['music too loud', 'one box', 'is it on yet', 'salted', 'welcome', 'granny']}
