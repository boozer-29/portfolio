# Sound system bass: Kevin's shaking BOMBOCLAAT (Day 8) becomes a shout cue (audio/sh_s8.wav + audio/shout_words.json): the big caption card and his open-mouth face. His own take, untouched.
import json, os, subprocess, sys
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join('..', 'kit', 'audio'))
from mixlib import load, env_db
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/s8.mp3', '-ar', '44100', '-ac', '2', 'audio/sh_s8.wav'], check=True)
e = env_db(load('audio/sh_s8.wav')); on = e > e.max() - 22; runs = []
for k in np.where(on)[0]:
    if runs and k - runs[-1][1] <= 25: runs[-1][1] = k
    else: runs.append([k, k])
print('voiced runs (s):', [(a / 100, b / 100) for a, b in runs])
T = [a / 100 for a, b in runs if b - a > 8]; W = ['Bo-o-om-', 'bo-o-o-', 'cla-a-aat!']
json.dump({'sh_s8': [(w, round(T[0] + (T[-1] - T[0]) * i / 2, 3)) for i, w in enumerate(W)] if len(T) > 1 else [('Bo-o-om-bo-o-o-cla-a-aat!', T[0])]}, open('audio/shout_words.json', 'w'))
