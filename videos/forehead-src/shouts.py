# Forehead: Kevin's two shouts become shout cues (audio/sh_*.wav + audio/shout_words.json). His own takes, untouched except where they stop.
import json, os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
GAP = {'s12': 1.99, 's31': 0.66}   # 0.1 s of silence taken out before "claat", so the caption holds through the word
CUT = {'s12': (0.0, 2.62, 0.12), 's31': (0.0, 1.35, 0.12)}
for k, (a, b, f) in CUT.items(): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'audio/{k}.mp3', '-af', f"aselect='not(between(t,{GAP[k]},{GAP[k] + 0.1}))',asetpts=N/SR/TB,atrim={a}:{b},afade=t=out:st={b - f}:d={f}", '-ar', '44100', '-ac', '2', f'audio/sh_{k}.wav'], check=True)
json.dump({'sh_s12': [('MMMMM...', 0.1), ('BOMBO...', 1.4), ('CLAAAT...', 1.9)], 'sh_s31': [('BOMBO', 0.15), ('CLAAT!', 0.7)]}, open('audio/shout_words.json', 'w'))   # word onsets measured on the takes
