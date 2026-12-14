# "What if your snoring doubled every day?" — the episode data the kit reads (timeline, caption pins, QA expectations)
# Script: episodes/ep-snoring-script.md (approved 2026-12-14). Everything sits on TIKI TIKI's beat: thump(k) = B0 + k * 60/84 s (the same grid is in chars.js and audio.py). The breaths themselves live in chars.js (BREATHS).
B0 = 4.6; TH = 60 / 84; G = lambda k: B0 + k * TH
CUTS = {}
TITLE = 4.0; TITLE_CUES = [('h0', 0.1)]   # hook test B: the action starts on frame 1
STEPS = [  # day, heard from, comparison, setup, punch, [(cue, seconds after the day starts)], day length
 (2, '10 m', '≈ THE NEXT CAMPER VAN', 'This camper van sleeps two.', 'Tonight it sleeps one.', [], 5.0),
 (5, '80 m', '≈ A JUMBO JET LONG', 'A sailing boat needs wind.', 'This one gets it both ways.', [('h5', 4.45)], 7.0),
 (9, '1.28 km', '≈ THE WHOLE VILLAGE', 'This tunnel takes a train 40 seconds.', 'Tonight it takes all night.', [('h9', 5.05)], 7.0),
 (12, '10 km', '≈ ACROSS ALL OF KINGSTON', 'Nothing gets out of a soundproof studio.', 'Then it stops.', [('ka12', 3.35), ('sh_s12', 5.52), ('pr12', 8.64)], 10.0),   # PAUSE BEAT
 (17, '328 km', '≈ ALL OF JAMAICA', 'Old maps drew the wind as a face.', 'They were early.', [], 5.3),   # STYLE BREAK: a 400-year-old sea map
 (21, '5,243 km', '≈ FURTHER THAN KRAKATOA', 'Krakatoa was heard 4,800 km away.', 'He found the cold side of the pillow.', [('sh_s21', 1.15)], 5.5),
 ('END', '20,972 km', '≈ THE FAR SIDE OF THE EARTH', "Earth's far side is 20,000 km away.", "They've got used to it.", [('hE', 5.6), ('kaE', 8.05), ('hZ', 11.55)], 14.2),   # Day 23
]
PIN = {'h9': {'words': [('Mind...', 21.32, 21.82), ('di', 22.64, 22.72), ('gap.', 22.78, 23.06)], 'spans': [[21.26, 21.94], [22.58, 22.95]]},
       'h0': {'words': [('Mi?', 0.2, 0.5), ('Mi', 1.41, 1.55), ('nuh', 1.62, 1.8), ('SNORE!', 1.85, 2.35)], 'spans': [[0.2, 0.5], [1.4, 2.4]]},   # measured on stem_voice.wav: Scribe starts both takes 0.1 s early
       'kaE': {'words': [('Go', 51.98, 52.05), ('back', 52.06, 52.18), ('a', 52.19, 52.36), ('sleep,', 52.42, 52.92), ('baby.', 53.02, 53.48)], 'spans': [[51.97, 53.55]]},
       'sh_s21': {'words': [('AHHHH...', 39.53, 40.5), ('BOMBOCLAAT.', 40.59, 41.6)], 'spans': [[39.55, 40.45], [40.58, 41.45]]}}
QA = {'min_bomboclats': 2, 'bomboclat_note': 'Kevin snores one (Day 12), blissful (Day 21)',
      'lines': ['mind the gap', 'stop', 'the one', 'noise', 'baby']}
