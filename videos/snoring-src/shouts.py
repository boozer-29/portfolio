# Snoring: the snore cut into its two halves (in, out), and Kevin's two shouts. His own takes, untouched except where they start and stop.
import json, os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def cut(src, dst, af): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'audio/{src}.mp3', '-af', af, '-ar', '44100', '-ac', '2', f'audio/{dst}.wav'], check=True)
cut('snore', 'snore_in', 'atrim=0.0:1.0,afade=t=out:st=0.85:d=0.15')
cut('snore', 'snore_out', 'atrim=1.36:2.5,asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=0.9:d=0.24')
cut('s12', 'sh_s12', "aselect='not(between(t,1.72,2.52))',asetpts=N/SR/TB,atrim=0:3.05,afade=t=out:st=2.85:d=0.2")   # the silence before "CLAAAT" shortened so the blast lands on the beat
cut('s21', 'sh_s21', "aselect='not(between(t,1.1,1.36))',asetpts=N/SR/TB,atrim=0:2.28,afade=t=out:st=2.1:d=0.18")
json.dump({'sh_s12': [('BOMMMM-', 0.08), ('BOOO...', 1.0), ('CLAAAAAT!', 1.8)], 'sh_s21': [('AHHHH...', 0.08), ('BOMBOCLAAT.', 1.14)]}, open('audio/shout_words.json', 'w'))   # word onsets measured on the takes
