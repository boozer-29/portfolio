# "What if your domino slam doubled every day?" — the episode data the kit reads (timeline, caption pins, QA expectations)
# Script: episodes/ep-domino-script.md (approved 2026-12-11). Used-before list is in the script header; nothing here repeats it.
# Signature: lift the tile, (sometimes) "Hmmmm…", "PAP!" + the slam crack. PAP takes rotate so no two in a row are the same take.
CUTS = {'h0': [3.45, 4.45]}   # 1.6 s dead pause after "inna Jamaica" (true silence, <= -69 dB) -> 0.6 s. (s14's gap is trimmed in shouts.py)
TITLE = 6.8; TITLE_CUES = [('h0', 1.2)]   # 0-1.0 s cold-open flash (Day 26 split), then the hook
STEPS = [  # day, slam force, comparison, setup, punch, [(cue, seconds after the day starts)], day length
 (1, '60 N', '≈ A FIRM HANDSHAKE', 'A normal domino slam: about 60 newtons.', 'His makes the other tiles jump.',
  [('hum', 0.3), ('sh_pap1', 1.4), ('h1', 2.6), ('p1', 4.7)], 7.0),
 (5, '960 N', '≈ A KARATE BOARD BREAK', 'A karate chop breaks a plank at 700 newtons.', 'So does he.',
  [('sh_pap2', 0.3), ('h5', 3.0)], 5.8),
 (8, '7,680 N', '≈ TWO HEAVYWEIGHT PUNCHES', 'Day 8. They play on the bus now.', 'Back seat. Board on their knees.',
  [('sh_pap3', 0.4), ('drv', 1.6), ('h8', 3.7)], 5.6),
 (11, '61 kN', '≈ A CAR HITTING A WALL', 'Jamaicans play dominoes at every nine-night.', 'Mr Ellis would have wanted this.',
  [('sh_pap1', 0.5), ('pst', 2.0), ('h11', 4.2)], 6.8),
 (14, '491 kN', '≈ A JUMBO JET ENGINE', 'A jet engine pushes 500 kilonewtons.', 'Air traffic control holds all flights.',   # PAUSE BEAT: the long hum, music dips
  [('hum14', 0.8), ('sh_pap3', 4.5), ('sh_s14', 5.4)], 11.4),
 (18, '7.9 MN', '≈ A ROCKET LAUNCH', 'A rocket leaves the ground with 7.6 meganewtons.', "He's on a coffee farm.",
  [('sh_pap2', 0.4), ('sh_s18', 1.6), ('h18', 4.96)], 7.8),   # s18's valley echo is built in audio.py (delayed copies), not a cue
 (22, '126 MN', '≈ A MAGNITUDE 5 QUAKE', 'Day 22. Kingston feels it as an earthquake.', 'The table is steel now.',   # STYLE BREAK: retro arcade fighting game
  [('sh_pap1', 0.4), ('ann', 1.4), ('p22', 5.6)], 7.2),
 (26, '2 GN', '≈ A MAGNITUDE 7 QUAKE', 'Day 26. Jamaica splits in two.', 'Nobody leaves the game.',
  [('sh_pap2', 0.3), ('h26', 2.4), ('p26', 4.1)], 6.4),
 ('END', '32 GN', '≈ THE MOON MOVES', 'The Moon drifts 3.8 cm away from Earth every year.', 'Tonight: 3.8 kilometres.',   # Day 30; silence before the tik
  [('hum', 0.6), ('sh_pap3', 1.9), ('dEnd', 5.8), ('hEnd', 7.6)], 10.0),
]
# fix_spans: pin a cue's words to times measured on stem_voice.wav where Scribe merges them (fill in after the first mix if needed)
PIN = {}
# qa_final: what the finished MP4 must contain (lower-case words Scribe must hear)
QA = {'min_bomboclats': 3, 'bomboclat_note': 'Kevin slow-mo (Day 14), Kevin valley echo (Day 18), announcer (Day 22)',
      'lines': ['worst domino player', 'slam', 'pure skill', 'play the thing', 'table weak', 'sorry', 'respect', 'love domino', 'it grown now', 'double six', 'six love', 'never even slam']}   # as Scribe spells the patois
