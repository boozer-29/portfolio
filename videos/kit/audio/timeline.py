# Polygram episode kit, step 2: lock the timeline -> timeline.json. Run from an episode folder; the data comes from the episode's story.py.
# Cue lengths use where the sound really ends (RMS), not the file length (TTS adds trailing silence). Asserts: captions fit their day, no audio overruns its day, no two voices overlap (>= 0.12 s apart).
import json, os, subprocess, sys, numpy as np
sys.path.insert(0, os.getcwd()); import story
CUTS = getattr(story, 'CUTS', {}); PAUSES = getattr(story, 'PAUSES', {}); TITLE = story.TITLE; TITLE_CUES = story.TITLE_CUES; STEPS = story.STEPS
def env(f):
    p = f'audio/{f}.wav' if f.startswith('sh_') else f'audio/{f}.mp3'
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16) / 32768
    if f in CUTS: c = CUTS[f]; a = np.concatenate([a[:int(c[0] * 16000)], a[int(c[1] * 16000):]])
    w = 160; r = np.array([np.sqrt(np.mean(a[i:i + w] ** 2)) for i in range(0, len(a) - w, w)]); db = 20 * np.log10(r + 1e-9)
    return db
def endof(f): db = env(f); run = np.convolve(db > db.max() - 35, np.ones(5), 'valid') == 5; return (np.where(run)[0][-1] + 5) * 0.01 + 0.05   # 5 loud frames in a row: a lone click at the very end of a take is not speech
def startof(f): db = env(f); return np.where(db > db.max() - 35)[0][0] * 0.01
read = lambda s: 0.9 + 0.04 * len(s)
def cues(lst, t):
    return [{'file': f, 'at': round(t + rel, 2), 'on': round(t + rel + startof(f), 2), 'end': round(t + rel + endof(f), 2)} for f, rel in lst]
title_audio = cues(TITLE_CUES, 0.0); assert all(a['end'] <= TITLE + 0.05 for a in title_audio)
t = TITLE; out = []
for day, val, nag, setup, punch, cl, length, *status in STEPS:   # an optional 8th field is the status pill (CASUAL -> CHIMNEY)
    s_on = t + 0.35; p_on = s_on + read(setup); au = cues(cl, t); end = t + length
    assert p_on + read(punch) <= end + 0.05, f'caption too long for Day {day}'
    assert all(a['end'] <= end + 0.05 for a in au), f'audio overruns Day {day}: {au}'
    out.append({'day': day, 't0': round(t, 2), 't1': round(end, 2), 'value': val, 'cmp': nag, 'status': status[0] if status else '', 'setup': setup, 'setup_on': round(s_on, 2), 'punch': punch, 'punch_on': round(p_on, 2), 'audio': au})
    t = round(end, 2)
allc = title_audio + [c for s in out for c in s['audio']]
for a, b in zip(allc, allc[1:]):
    assert b['on'] >= a['end'] + 0.12, f'voices overlap: {a} / {b}'
DUR = round(t + 0.3, 2)
json.dump({'TITLE': TITLE, 'DUR': DUR, 'PAUSES': PAUSES, 'CUTS': CUTS, 'title_audio': title_audio, 'steps': out}, open('timeline.json', 'w'), indent=1)
print('TITLE', ' '.join(f"{a['file']} {a['at']}–{a['end']}" for a in title_audio))
for s in out: print(f"Day {s['day']!s:>3} {s['t0']:6.2f}–{s['t1']:6.2f}  " + '  '.join(f"{a['file']} {a['at']}–{a['end']}" for a in s['audio']))
print('DUR', DUR)
