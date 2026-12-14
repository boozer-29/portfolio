# "What if your sound system bass doubled every day?" — the episode data the kit reads (timeline, caption pins, QA expectations)
# Before writing it: list what earlier episodes used (settings, characters, gags, shouts, style breaks, stat displays, endings) and repeat none of it (MASTER_PROMPT 9).
CUTS = {}   # cue -> [t0, t1]: a silent gap to cut out of a take (seconds into the file)
TITLE = 3.6; TITLE_CUES = [('h0', 0.4)]   # the title segment length and the hook line (said in the first second)
STEPS = [  # day, stat value, comparison, setup caption, punch caption, [(cue, seconds after the day starts)], day length[, status pill]
 (1, '1', '≈ TODO COMPARISON', 'Day 1. TODO setup.', 'TODO punch.', [('h1', 0.6)], 5.0),
 (2, '2', '≈ TODO COMPARISON', 'Day 2. TODO setup.', 'TODO punch.', [('h2', 0.6)], 5.0),
 ('END', '4', '≈ TODO COMPARISON', 'Day 3. TODO setup.', 'TODO punch.', [('hEnd', 0.6)], 5.5),
]
# fix_spans: where Scribe merges words (layered chants), pin a cue's words to times measured on stem_voice.wav:
# PIN = {'cue': {'words': [('Word', t0, t1), ...], 'spans': [[a, b], ...] (optional)}}
PIN = {}
# qa_final: what the finished MP4 must contain (lines are lower-case words Scribe must hear)
QA = {'min_bomboclats': 0, 'bomboclat_note': 'TODO', 'lines': []}
