# Domino slam: turn Kevin's PAPs and his two BOMBOCLATs into shout cues (audio/sh_*.wav + audio/shout_words.json), so they get the big shout caption card
# and his open-mouth shout face. The takes are his own voice (MASTER_PROMPT 2); nothing is pitch-shifted. s14's dead gap is trimmed here (it no longer goes through story.CUTS).
import json, os, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join('..', 'kit', 'audio'))
from mixlib import words_of, load, env_db
import numpy as np
# word reveal times come from the audio itself (TTS alignment drifts on stretched words): one-word shouts start at their onset; s14's three words at its three voiced runs
S14 = [('Bommm...', 0.06), ('booooo...', 2.08), ('claaaat.', 4.26)]
CUT = {'s14': (1.95, 2.45)}
WORDS = {}
for k in ('pap1', 'pap2', 'pap3', 's14', 's18'):
    af = ['-af', f"aselect='not(between(t,{CUT[k][0]},{CUT[k][1]}))',asetpts=N/SR/TB"] if k in CUT else []
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'audio/{k}.mp3', *af, '-ar', '44100', '-ac', '2', f'audio/sh_{k}.wav'], check=True)
    ws = words_of(f'audio/{k}.json', 0.0)
    e = env_db(load(f'audio/sh_{k}.wav')); on = round(float(np.argmax(e > e.max() - 30) * 0.01), 3)
    WORDS[f'sh_{k}'] = S14 if k == 's14' else [(ws[0]['w'], on)] + [(w['w'], max(on, w['t'])) for w in ws[1:]]
json.dump(WORDS, open('audio/shout_words.json', 'w'), indent=1)
print(json.dumps(WORDS))
