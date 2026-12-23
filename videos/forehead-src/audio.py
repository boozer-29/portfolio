# Forehead mix: TIKI TIKI (the owner's song) on the same beat grid as the picture; its drop lands on the first doubling. A SHIIING closes each long tilt, every place has its own ambience (no dead air).
# The music thins once (Day 12, the mosquito) and never stops; it rings out on the last thump. Shared mixing is ../kit/audio/mixlib.py
import os, sys; os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.getcwd(), '..', 'kit', 'audio'))
from mixlib import *
import beat, story
G = story.G; D2, D4, D6, D9, D12, D18, DE = [T(d) for d in (2, 4, 6, 9, 12, 18, 'END')]
POP, D31, OFF, LAND = G(45), G(70), G(72), G(74); DONE = G(76)
voice, dry, DLG = voices({'sh2': 'shan', 'shEnd': 'shan', 'of4': 'off'}, {'h9': 2.0, 'sh_s31': 2.0}, {}, {})
song = load(beat.SONG, f'atrim=start={beat.DROP - story.B0:.4f}'); assert len(song) >= N, 'TIKI TIKI too short from this offset'
song = song[:N].copy(); song *= 10 ** ((-19.5 - db(song[int(G(0) * SR):int(OFF * SR)])) / 20)
stereo = lambda f: np.stack([f(song[:, c].astype(np.float64)) for c in (0, 1)], 1).astype(np.float32)
thin = stereo(lambda x: beat.filt(x, 900, 9000, 3)) * 10 ** (1 / 20)
h = gate([(33.1, POP - 0.04)], 0.2); music = song * (1 - h) + h * thin   # the long hold: the beat turns small, then slams back in when the eyebrows go up
tail = N - int(DONE * SR); music[-tail:] *= (np.linspace(1, 0, tail) ** 1.3)[:, None].astype(np.float32)   # the last thump is the full stop, then it rings out
sfx = np.zeros((N, 2), np.float32)
for name, a, b, g in [('amb_office', 0, D6, 0), ('amb_jerk', D6, D9, 0), ('amb_cinema', G(27), D12, 1), ('amb_cricket', D12, D18, 0), ('amb_mountain', D18, DE, 0), ('amb_hill', DE, N / SR, 2)]: walla(sfx, name, a, b - a + 0.25, g - 6)
for t in (D2, D4, D6, D9, D12, D18, DE, D31): place(sfx, gen('tape', 1.0, 0.7), t + 0.02, -5)   # the tape measure shoots out
for k, t in enumerate((G(1), G(17), G(56), OFF, DONE)): place(sfx, gen('shing', 1.4 if t < DONE else 0.8, None), t - 0.12, 0 + 0.5 * k)
tap = lambda t, g=-6: place(sfx, thud(240, 0.03, 0.5), t, g)
# office: four fingers land, hers too; the second hand stacks; the photo
tap(0.53); tap(2.08); tap(4.96); tap(5.2); place(sfx, gen('shutter', 1.2), G(6) - 0.1, -2); place(sfx, gen('printer', 1.1), 9.65, -2); place(sfx, swish(0.3, 800, 3000), 13.35, -12); place(sfx, thud(130, 0.07, 1.0) + thud(420, 0.02, 0.6), G(13), -1)
# jerk stand: he's turned like a lamp, then the chicken cooks
place(sfx, swish(0.8, 200, 900), 15.8, -10); place(sfx, gen('sizzle', 1.0), 17.7, -2); place(sfx, gen('sizzle', 0.8, 1.6), 20.5, -4); place(sfx, gen('walla_cheer', 1.0, 1.2), 18.5, -7); tap(20.68)
# film night: the film itself, the paper, the shhh is a cue of its own place, popcorn on the nose
place(sfx, gen('kungfu', 1.0, 2.3), D9, 1); place(sfx, gen('crumple', 1.3), 23.62, 0); place(sfx, swish(0.9, 200, 1500), 24.2, -9); place(sfx, gen('shh', 1.5), 27.86, 1)
for t in (29.55, 29.8, 30.1): place(sfx, click(1300, 1.0), t, -3)
# cricket: the run-up, the mosquito, the eyebrows, six
for q in range(9): tap(30.7 + q * 0.21, -14)
place(sfx, gen('mosquito', 1.2), 32.45, 0); place(sfx, thud(55, 0.2, 1.2), POP, -1); place(sfx, gen('bat', 1.1), POP + 0.1, -1); place(sfx, gen('tumble', 1.2), POP + 0.35, 0); place(sfx, gen('walla_cheer', 1.3, 2.4), 38.0, -2)
# Everest: the lift
tt = np.arange(int(0.9 * SR)) / SR; place(sfx, st(sum(np.sin(2 * np.pi * f * tt) * a for f, a in ((1318, 0.3), (2637, 0.1))) * np.exp(-tt / 0.22)), G(52) + 0.95, -6); place(sfx, swish(0.8, 200, 1200), G(53), -8); place(sfx, swish(1.7, 300, 2400), 43.5, -10)
# END: he leaves overhead, his hair comes home, taps him, hops, lands; Day 31
place(sfx, swish(1.4, 150, 900), DE, -8); place(sfx, gen('skitter', 1.5), 47.9, 0); tap(50.45, -3); place(sfx, swish(0.3, 500, 2500), 50.75, -8); place(sfx, thud(170, 0.06, 1.0), G(65) + 0.16, -1); tap(52.0); place(sfx, swish(0.3, 400, 5000), OFF - 0.05, -2)
for t in (OFF + 0.44, OFF + 0.9): place(sfx, swish(0.55, 300, 5000), t, 1); place(sfx, gen('skitter', 1.4, 0.5), t, -1)   # twice round
place(sfx, thud(170, 0.06, 1.0), LAND + 0.16, 0); place(sfx, thud(55, 0.2, 0.9), DONE, -4)
f = int(0.25 * SR); sfx[-f:] *= np.linspace(1, 0, f)[:, None].astype(np.float32); sfx *= 0.8
finish(voice, dry, DLG, music, sfx)
