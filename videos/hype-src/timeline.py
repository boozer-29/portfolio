# Hype men. Step 2: lock the timeline -> timeline.json. Cue lengths use where the sound really ends (RMS), not the file length (TTS adds trailing silence).
import json, subprocess, numpy as np
CUTS = {'lib': [1.0, 1.85]}   # the librarian's 1.3 s gap after 'Sir' (true silence, <= -45 dB)
def env(f):
    p = f'audio/{f}.wav' if f.startswith('sh_') else f'audio/{f}.mp3'
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16) / 32768
    if f in CUTS: c = CUTS[f]; a = np.concatenate([a[:int(c[0] * 16000)], a[int(c[1] * 16000):]])
    w = 160; r = np.array([np.sqrt(np.mean(a[i:i + w] ** 2)) for i in range(0, len(a) - w, w)]); db = 20 * np.log10(r + 1e-9)
    return db
def endof(f): db = env(f); run = np.convolve(db > db.max() - 35, np.ones(5), 'valid') == 5; return (np.where(run)[0][-1] + 5) * 0.01 + 0.05   # 5 loud frames in a row: a lone click at the very end of a take is not speech
def startof(f): db = env(f); return np.where(db > db.max() - 35)[0][0] * 0.01
read = lambda s: 0.9 + 0.04 * len(s)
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
def cues(lst, t):
    return [{'file': f, 'at': round(t + rel, 2), 'on': round(t + rel + startof(f), 2), 'end': round(t + rel + endof(f), 2)} for f, rel in lst]
title_audio = cues(TITLE_CUES, 0.0); assert all(a['end'] <= TITLE + 0.05 for a in title_audio)
t = TITLE; out = []
for day, val, nag, setup, punch, cl, length in STEPS:
    s_on = t + 0.35; p_on = s_on + read(setup); au = cues(cl, t); end = t + length
    assert p_on + read(punch) <= end + 0.05, f'caption too long for Day {day}'
    assert all(a['end'] <= end + 0.05 for a in au), f'audio overruns Day {day}: {au}'
    out.append({'day': day, 't0': round(t, 2), 't1': round(end, 2), 'value': val, 'cmp': nag, 'status': '', 'setup': setup, 'setup_on': round(s_on, 2), 'punch': punch, 'punch_on': round(p_on, 2), 'audio': au})
    t = round(end, 2)
allc = title_audio + [c for s in out for c in s['audio']]
for a, b in zip(allc, allc[1:]):
    assert b['on'] >= a['end'] + 0.12, f'voices overlap: {a} / {b}'
DUR = round(t + 0.3, 2)
json.dump({'TITLE': TITLE, 'DUR': DUR, 'PAUSES': {}, 'CUTS': CUTS, 'title_audio': title_audio, 'steps': out}, open('timeline.json', 'w'), indent=1)
print('TITLE', ' '.join(f"{a['file']} {a['at']}–{a['end']}" for a in title_audio))
for s in out: print(f"Day {s['day']!s:>3} {s['t0']:6.2f}–{s['t1']:6.2f}  " + '  '.join(f"{a['file']} {a['at']}–{a['end']}" for a in s['audio']))
print('DUR', DUR)
