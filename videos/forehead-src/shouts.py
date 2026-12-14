# Forehead: Kevin's two shouts become shout cues (audio/sh_*.wav + audio/shout_words.json). His own takes, untouched except where they stop.
import json, os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
CUT = {'s12': (0.0, 2.62, 0.12), 's31': (0.0, 0.70, 0.03)}   # s12 loses 0.1 s of silence before "claat" so its caption holds; s31 stops in the silence before "claat": the black lands mid-word
for k, (a, b, f) in CUT.items(): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'audio/{k}.mp3', '-af', ("aselect='not(between(t,1.99,2.09))',asetpts=N/SR/TB," if k == 's12' else '') + f'atrim={a}:{b},afade=t=out:st={b - f}:d={f}', '-ar', '44100', '-ac', '2', f'audio/sh_{k}.wav'], check=True)
json.dump({'sh_s12': [('MMMMM...', 0.1), ('BOMBO...', 1.4), ('CLAAAT...', 1.9)], 'sh_s31': [('BOMBO—', 0.15)]}, open('audio/shout_words.json', 'w'))   # word onsets measured on the takes
