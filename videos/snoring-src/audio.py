# Snoring mix: TIKI TIKI (the owner's song) on the same beat grid as the picture. Kevin's own snore is the signature: breath in and breath out land on the beats in chars.js (BREATHS), bigger every day.
# The music thins twice (Day 12 while the snoring stops, Day 23 while everyone wakes) and never stops; it rings out on the last thump. Shared mixing is ../kit/audio/mixlib.py
import os, re, sys; os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.getcwd(), '..', 'kit', 'audio'))
from mixlib import *
import beat, story
G = story.G; D2, D5, D9, D12, D17, D21, DE = [T(d) for d in (2, 5, 9, 12, 17, 21, 'END')]
BREATHS = json.loads(re.search(r'^const BREATHS = (\[\[.*?\]\]);', open('chars.js').read(), re.M).group(1))
STOP, CLAT, WAKE, PNT, LIE, DONE = G(29.2), G(36), G(59.75), G(65), G(70), G(74)
voice, dry, DLG = voices({'ka12': 'kad', 'kaE': 'kad', 'pr12': 'prod'}, {'ka12': 1.0, 'kaE': 1.0, 'h5': 1.5, 'h9': 1.5}, {}, {})
song = load(beat.SONG, f'atrim=start={beat.DROP - story.B0:.4f}'); assert len(song) >= N, 'TIKI TIKI too short from this offset'
# the song goes quiet for 20 s from its 10th bar: when the snore comes back (Day 12, thump 36 = bar 9) jump to the second loud section (bar 17), on the beat
song = song[:N].copy()
def splice(song, at, k):   # from reel time `at` on, play the song from its thump k after the drop (20 ms crossfade)
    b = load(beat.SONG, f'atrim=start={beat.DROP + k * beat.THUMP - 0.02:.4f}'); i = int((at - 0.02) * SR); x = int(0.02 * SR); r = np.linspace(0, 1, x)[:, None].astype(np.float32); n = min(len(b), N - i); song[i + x:i + n] = b[x:n]; song[i:i + x] = song[i:i + x] * (1 - r) + b[:x] * r
splice(song, CLAT, 68); splice(song, PNT, 13)   # and again when the town points at him, so the last thump lands in a full section
song *= 10 ** ((-19.5 - db(song[int(G(0) * SR):int(G(70) * SR)])) / 20)
stereo = lambda f: np.stack([f(song[:, c].astype(np.float64)) for c in (0, 1)], 1).astype(np.float32)
thin = stereo(lambda x: beat.filt(x, 900, 9000, 3)) * 10 ** (1 / 20)
h = gate([(STOP + 0.1, CLAT - 0.04), (WAKE + 0.1, PNT - 0.04)], 0.2); music = song * (1 - h) + h * thin
tail = N - int(DONE * SR); music[-tail:] *= (np.linspace(1, 0, tail) ** 1.3)[:, None].astype(np.float32)   # the last thump is the full stop, then it rings out
sfx = np.zeros((N, 2), np.float32)
for name, a, b, g in [('amb_hill', 0, D5, 0), ('amb_night_sea', D5, D9, 1), ('amb_wind', D9, D12, -2), ('amb_room', D12, D17, 0), ('amb_wind', D17, D21, -4), ('amb_wind', G(52.5), DE, 0), ('amb_night_sea', DE, N / SR, 0), ('amb_hill', DE, N / SR, -4)]: walla(sfx, name, a, b - a + 0.25, g - 6)
# ---------------- the snore: the same two halves every time, with more air and more floor under them as the days go by
IN, OUT = [load(f'audio/snore_{k}.wav') for k in ('in', 'out')]; IN, OUT = [x / (np.sqrt(np.mean(x[np.abs(x).max(1) > 0.01] ** 2)) + 1e-9) * 10 ** (-19 / 20) for x in (IN, OUT)]
def rumble(dur, f, g): n = int(dur * SR); t = np.arange(n) / SR; e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.7; return st(np.sin(2 * np.pi * f * t + 2.2 * np.sin(2 * np.pi * 23 * t)) * e * g)
for a, o, e, kind in BREATHS:
    ti, to, te = G(a), G(o), min(G(e), N / SR); big = float(np.clip((ti - 4) / 45, 0, 1)) if ti < 45 else 0.35
    if kind:   # 2 = it catches and stops
        L = min(to - ti - 0.03, 0.98) if kind == 1 else 0.6 if a == 59 else 0.8; place(sfx, edge(IN[:int(L * SR)].copy(), 0.01, 0.06), ti, 1 + 2.5 * big); place(sfx, rumble(L, 52 - 14 * big, 0.10 + 0.22 * big), ti, -2); place(sfx, swish(max(0.5, L), 1800, 300), ti, -9 + 5 * big)
    if kind == 1: place(sfx, OUT.copy(), to, 0.5 + 2.5 * big)
    if kind != 2 and to < N / SR: place(sfx, swish(max(0.5, te - to), 400, 3000), to, -8 + 6 * big)
tap = lambda t, g=-6, f=240: place(sfx, thud(f, 0.03, 0.5), t, g)
for t in (D2, D5, D9, D12, D17, D21, DE): place(sfx, thud(900, 0.02, 0.25) + thud(190, 0.05, 0.6), t + 0.06, -6)   # a new plate drops onto the road sign
# van: he's out before he lands; walls bend in, pop out; spoons; two cotton balls
tap(2.97, -2, 120); place(sfx, gen('van_bend', 1.1, 1.4), G(0), -2); place(sfx, gen('van_pop', 1.3), G(2) - 0.02, 0)
for i in range(6): place(sfx, click(3200 + 400 * (i % 3), 0.8), G(2) + 0.55 + i * 0.07, -8)
tap(G(4) + 0.55, -8); tap(G(4) + 0.95, -8); place(sfx, gen('van_bend', 0.8, 0.8), G(4), -6)
# boat: the sail fills, snaps back, fills again
for t, g in ((G(7), 0), (G(9), 0), (G(11), -1), (G(15), 1)): place(sfx, gen('sail', 1.2), t - 0.02, g)
# train: in, out backwards, past the bed and back
place(sfx, gen('train_in', 1.2), G(17), 0); place(sfx, gen('train_out', 1.3), G(19) - 0.03, 1); place(sfx, gen('train_in', 1.1, 0.8), G(21), -1); place(sfx, gen('train_out', 1.0, 0.9), G(22), -2)
# studio: silence, then the blast
place(sfx, rumble(1.6, 40, 0.3), G(33.6), 0); place(sfx, gen('foam', 1.1), G(34.6), -5); place(sfx, beat.bwoom(0.8)[:, None] * np.ones((1, 2)) * 0.28, CLAT + 0.12, -3); place(sfx, gen('foam', 1.4), CLAT + 0.12, 0); place(sfx, gen('glass_wob', 1.3), G(36.95), -1); place(sfx, click(1500, 1.2), 32.6, -2)
# the map
place(sfx, gen('ink', 1.0), D17, -3); place(sfx, gen('ships', 1.2, 1.2), G(41) + 0.1, -2); place(sfx, gen('ships', 1.4), G(43) + 0.35, 0); place(sfx, swish(0.7, 250, 1400), G(45.3), -5)
# volcano: roar, the pillow turns, one breath and it's out
place(sfx, gen('lava', 1.2, G(52) + 0.1 - D21), D21, -3); place(sfx, swish(0.35, 300, 1500), 39.05, -3); tap(39.55, 0, 110); place(sfx, gen('fizz', 1.5), G(52) + 0.35, 1)
# the lighthouse: they all sit up, point, and lie down again; the lamp goes off on the last thump
place(sfx, gen('sheets', 0.8, 0.4), G(61.5), -8); place(sfx, gen('sheets', 1.3), G(62), -1); place(sfx, swish(0.3, 500, 3500), PNT, 0); tap(PNT + 0.12, -2, 130); tap(52.5, -2, 120)
for t in (52.96, 53.35, 53.74): tap(t, -9, 300)
place(sfx, gen('sheets', 1.1), LIE + 0.1, -3); place(sfx, gen('town_sigh', 1.2), LIE + 0.35, -2); place(sfx, click(1200, 1.4), DONE, 0); place(sfx, thud(55, 0.2, 0.9), DONE, -4)
f = int(0.25 * SR); sfx[-f:] *= np.linspace(1, 0, f)[:, None].astype(np.float32); sfx *= 0.8
finish(voice, dry, DLG, music, sfx)
