# "What if your hype men doubled every day?" — the episode data the kit reads (timeline, caption pins, QA expectations)
CUTS = {'lib': [1.0, 1.85]}   # the librarian's 1.3 s gap after 'Sir' (true silence, <= -45 dB)
TITLE = 4.6; TITLE_CUES = [('h0', 0.4)]
STEPS = [  # day, hype men, comparison, setup, punch, [(cue, rel_t)], length.  Every day opens on the signature two-shot: the hype men erupt, "BOMBOCLAAT!" + air horn
 (1, '1', '≈ ONE FRIEND WHO GASSES YOU UP', 'Day 1. He gets a hype man.', 'Unpaid.', [('pb', 0.15), ('pu', 0.95), ('d1', 2.1), ('h1', 4.2)], 6.4),
 (3, '4', '≈ A LIBRARY AT 120 dB', 'Libraries ask for silence: 40 decibels.', 'An air horn is 120.', [('pb', 0.3), ('ch_bo', 1.15), ('lib', 2.45), ('h3', 6.35)], 8.8),
 (5, '16', '≈ A WHOLE FOOTBALL SQUAD', 'The average job interview lasts 40 minutes.', 'His lasts 40 seconds.', [('iv1', 0.5), ('h5', 2.85), ('ch_humble', 3.85), ('iv2', 7.5)], 9.6),
 (8, '128', '≈ 2 PACKED BUSES', 'Day 8. Driving test.', 'He checks his mirror. Once.', [('ch_heave', 0.55), ('ex', 3.5)], 7.8),
 (13, '4,096', '≈ A FULL CRUISE SHIP', 'The dentist needs total silence.', '4,096 men hold their breath.', [('dn', 2.4), ('sh_dent', 6.0)], 8.4),
 (16, '32,768', "≈ JAMAICA'S NATIONAL STADIUM", 'Day 16. His hype men need a stadium.', "He's tying his shoelace.", [('pb', 0.6), ('sh_mc', 3.0)], 7.6),
 (20, '524,288', '≈ ALL OF KINGSTON', 'A sneeze leaves your nose at 160 km/h.', "His 'BLESS UP' goes faster.", [('hS', 0.5), ('ch_bless', 1.8)], 6.6),
 (23, '4,194,304', '≈ MORE THAN ALL OF JAMAICA', 'Jamaica has 2.8 million people.', 'His hype men are now standing in the sea.', [('ch_sea', 0.8), ('h23', 4.3)], 7.2),
 ('END', '67,108,864', '≈ THE WHOLE UK', 'Day 27. He does something truly heroic.', "Nobody's watching.", [('dEnd', 4.4), ('hEnd', 7.9)], 10.3),
]

# fix_spans: Scribe merges the layered crowd chants (and runs the sea chant into Kevin's next line): pin those cues' words to times measured on the stem (MASTER_PROMPT 9.26)
PIN = {'ch_heave': {'words': [('Bum-bum-bum-bum...', 29.96, 31.05), ('BOMBOCLAAT!', 31.72, 32.66)], 'spans': [[29.9, 31.08], [31.66, 32.76]]},   # the silent beat before the heave stays uncaptioned
       'ch_sea': {'words': [('Bombo...', 60.8, 61.85), ('claaat...', 61.9, 63.6)]},
       'h23': {'words': [('Mi', 64.14, 64.34), ('just', 64.42, 64.58), ('did', 64.62, 64.76), ('want', 64.82, 65.06), ('a', 65.08, 65.14), ('likkle', 65.18, 65.38), ('encouragement.', 65.44, 66.38)]}}

# qa_final: what the finished MP4 must contain
QA = {'min_bomboclats': 7, 'bomboclat_note': 'wind-ups, Dougie, crowd chants, Kevin x2, sleepy',
      'lines': ['nobody see it', 'peg the shirt', 'peg', 'out now', 'library', 'biggest weakness', 'too humble', 'when can you start', 'you pass', 'rinse', 'come again', 'bless up', 'encouragement', 'catch a baby']}
