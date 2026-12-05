# Shout builder (originally Drip v2) (Kevin's own takes from gen_tts.py), trimmed and shaped. Only two in the episode, both new deliveries:
#  sh_whisper: a quiet, stunned "bomboclaat…" in the gallery + its "…claat… claat…" echo off the walls
#  sh_squeak:  the outraged, dragged-out "BOMBOCLAAAAAT?!" at the end (no pitch shifting: it must stay Kevin's voice)
#  h5c: "Sorry, boss." without the TTS's 1 s lead-in
import json, subprocess, numpy as np
SR = 44100
def load(p, rate=None):
    af = ['-af', f'asetrate={int(SR*rate)},aresample={SR}'] if rate else []
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, *af, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def save(name, x): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', f'audio/{name}.wav'], input=x.astype(np.float32).tobytes(), check=True); print(name, round(len(x) / SR, 2), 's')
def cut(a, t0, t1, fi=0.006, fo=0.02):
    x = a[int(t0 * SR):int(t1 * SR)].copy(); n1, n2 = int(fi * SR), int(fo * SR)
    if n1: x[:n1] *= np.linspace(0, 1, n1)[:, None]
    if n2: x[-n2:] *= np.linspace(1, 0, n2)[:, None]
    return x
# Hype-men shouts (Kevin's own takes, no pitch shift):
#  sh_dent: "BBMMBO... CLAAAH!" with his jaw held open in the dentist's chair (D13); the take's trailing gasp is cut
#  sh_mc:   "BOMBO-CLAAAT! WHEEL AN' COME AGAIN!" toasted like a dancehall MC (D16), with a stadium slap-back echo (the echo is the gag)
sd = load('audio/sd.mp3'); save('sh_dent', cut(sd, 0.0, 1.82, 0.01, 0.06))
sm = load('audio/sm.mp3'); x = cut(sm, 0.08, 3.45, 0.01, 0.15)
wet = np.zeros((len(x) + int(0.8 * SR), 2), np.float32); wet[:len(x)] += x
for dt, k in ((0.14, 0.22), (0.29, 0.12), (0.45, 0.06)): i = int(dt * SR); wet[i:i + len(x)] += x * k
save('sh_mc', wet / max(1.0, np.abs(wet).max() / 0.95))
words = {'sh_dent': [('BBMMBO...', 0.0), ('CLAAAH!', 0.84)],
         'sh_mc': [('BOMBO-CLAAAT!', 0.06), ('WHEEL', 1.4), ("AN'", 1.66), ('COME', 2.09), ('AGAIN!', 2.55)]}
json.dump(words, open('audio/shout_words.json', 'w'), indent=1); print(words)
