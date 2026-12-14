# Sound system bass: Kevin's shaking BOMBOCLAAT (Day 8) becomes a shout cue (audio/sh_s8.wav + audio/shout_words.json): the big caption card and his open-mouth face. His own take, untouched.
import json, os, subprocess, sys
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join('..', 'kit', 'audio'))
from mixlib import load, env_db
END = 2.62   # the take trembles on for 3.4 s: stop it before the water comes down
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/s8.mp3', '-af', f'atrim=0:{END},afade=t=out:st={END - 0.18}:d=0.18', '-ar', '44100', '-ac', '2', 'audio/sh_s8.wav'], check=True)
e = env_db(load('audio/sh_s8.wav')); on = round(float(np.argmax(e > e.max() - 30) * 0.01), 3)
json.dump({'sh_s8': [('BOMBOCLAA-A-A-A-AAT!', on)]}, open('audio/shout_words.json', 'w')); print('onset', on)
