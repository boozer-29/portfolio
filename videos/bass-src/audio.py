# Sound system bass mix: TIKI TIKI (the owner's song) on the same beat grid as the picture. On Day 1 it sounds like one cheap little box; every day it gets deeper and wider. A BWOOOM (made in code, beat.py)
# lands on each day's thump; every place has its own ambience (no dead air). The music stops once, on purpose: the punchline. Shared mixing is ../kit/audio/mixlib.py
import os, sys; os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.getcwd(), '..', 'kit', 'audio'))
from mixlib import *
import beat, story
G = story.G; B = {d: G(k) for d, k in story.BW.items()}; STOP = 69.2; KNOB = 75.7
voice, dry, DLG = voices({'g1': 'ivy', 'gEnd': 'ivy'}, {'wait': 4.0, 'wait12': 3.0, 'hEnd': 2.0, 'h16': 2.0, 'gEnd': 4.0}, {}, {})
D1, D3, D6, D8, D12, D16, D20, D24, DE = [T(d) for d in (1, 3, 6, 8, 12, 16, 20, 24, 'END')]
# ---------------- music: the song's drop on the Day 1 BWOOOM, so every thump in the song is a thump on screen
song = load(beat.SONG, f'atrim=start={beat.DROP - story.B0:.4f}'); assert len(song) >= N, 'TIKI TIKI too short from this offset'
song = song[:N].copy(); song *= 10 ** ((-19.5 - db(song[int(B[1] * SR):int(STOP * SR)])) / 20)
stereo = lambda f: np.stack([f(song[:, c].astype(np.float64)) for c in (0, 1)], 1).astype(np.float32)
tiny = stereo(lambda x: beat.filt(x, 380, 4200, 3)); tiny = np.repeat(tiny.mean(1, keepdims=True), 2, 1); tiny *= 10 ** ((-20.5 - db(tiny[int(B[1] * SR):int(STOP * SR)])) / 20)
low = stereo(lambda x: beat.filt(x, 30, 150, 3)); hats = stereo(lambda x: beat.filt(x, 2600, 15000, 3))
t = np.arange(N) / SR; k = np.interp(t, [0, D3 - 0.1, D3 + 0.1, D6 - 0.1, D6 + 0.1, D8, D12, D16, D24, DE], [0, 0, 0.3, 0.3, 0.55, 0.65, 0.75, 0.85, 0.95, 1.0]).astype(np.float32)[:, None]   # how big the sound system is
music = (1 - k) * tiny + k * song + (0.55 * k ** 2) * low
hold = gate([(34.1, B[12] - 0.03)], 0.25)
music = music * (1 - hold) + hold * 10 ** (-3 / 20) * hats   # Day 12, the long wait: only the hats keep ticking
music *= 1 - (1 - 10 ** (-4 / 20)) * gate([(b - 0.02, b + 0.4) for b in B.values()], 0.05)   # each BWOOOM lands clean
music[int(STOP * SR):] *= np.maximum(0, 1 - np.arange(N - int(STOP * SR)) / (0.12 * SR))[:, None]   # the stop
sfx = np.zeros((N, 2), np.float32)
for name, a, b, g in [('amb_veranda', 0, 12.95, -1), ('amb_room', 13.1, D6, 2), ('amb_wedding', D6, D8, -1), ('amb_pool', D8, D12, -2), ('amb_jail', B[12] + 1.0, D16, -2), ('amb_farm', D16, D20, 0), ('amb_veranda', D20, D24, -5), ('amb_pisa', D24, DE, 0), ('amb_snow', DE, N / SR, 3)]: walla(sfx, name, a, b - a + 0.3, g - 6)
walla(sfx, 'amb_snow', D12, B[12] - D12 + 0.2, -8)   # the silent yard: just wind
def bass(t0, size, g): x = beat.bwoom(size); x = x / np.abs(x).max() * 0.5; place(sfx, st(x), t0, g)
for i, (d, b) in enumerate(B.items()): bass(b, 0.1 + 0.11 * i, -5 + 0.6 * i)
for q in range(83, 89): bass(G(q), 0.35, -6); place(sfx, swish(0.5, 300, 1500), G(q) - 0.3, -12)   # END: the Sun up and down on the beat
def clink(f, g=0.3): n = int(0.16 * SR); tt = np.arange(n) / SR; return st((np.sin(2 * np.pi * f * tt) + 0.6 * np.sin(2 * np.pi * f * 2.76 * tt)) * np.exp(-tt / 0.03) * g)
# title: the plug, a spark of hum. Day 1: the lizard drops
place(sfx, click(1500, 0.8), 0.25, -6); place(sfx, thud(160, 0.04, 0.5), B[1] + 1.3, -8)
# Day 3: the plates hop on every thump, three fall on each one; then the last cup
for q in range(10, 16):
    for s in range(3): place(sfx, clink(2100 + 340 * s + 90 * (q % 2)), G(q) + 0.02 * s, -9); place(sfx, clink(1700 + 300 * s), G(q) + 0.28 + 0.02 * s, -13)
for q in range(11, 16): place(sfx, gen('china_smash', 0.9), G(q) + 0.55, -5 + (q % 2))
place(sfx, clink(2900), G(16), -8); place(sfx, gen('cup_smash', 1.1), G(17) + 0.92, -1)
# Day 6: the cake leaves, the gasp, the plop, the knife
place(sfx, swish(0.9, 300, 1600), B[6] + 0.05, -6); place(sfx, gen('gasp', 1.1), B[6] + 0.25, -3); place(sfx, thud(95, 0.09, 1.0), G(23), -2); place(sfx, swish(0.25, 2500, 6000), 23.95, -10)
# Day 8: the pool leaves and comes back
place(sfx, gen('water_up', 1.4), B[8] + 0.05, 1); place(sfx, swish(0.3, 500, 2500), 30.72, -8); place(sfx, gen('water_down', 1.6), G(36) + 0.2, 2)
# Day 12: every brick slides, then the wall sits down
for q in range(26): place(sfx, click(900 + 60 * (q % 7), 0.9), B[12] + 0.3 + q * 0.012, -9)
place(sfx, gen('wall_fall', 1.4), G(46) + 0.1, 0)
# Day 16: the cows blur; the butter
place(sfx, gen('cows_shake', 1.3), B[16] + 0.1, -1)
for q in (53, 54): bass(G(q), 0.5, -5)
place(sfx, thud(260, 0.05, 0.8) + thud(90, 0.06, 0.6), G(58), 0); place(sfx, clink(820, 0.5), G(58) + 0.01, -4)
# Day 20: the book opens; the paper islands hop and bump; it closes
place(sfx, gen('page', 1.4), D20 + 0.05, 0); place(sfx, gen('page', 1.2), 55.5, -2)
for q in range(65, 68): place(sfx, click(1200, 1.0), G(q) + 0.36, -4); place(sfx, swish(0.3, 800, 2400), G(q), -12)
place(sfx, thud(210, 0.05, 0.9), G(68), -3)
# Day 24: the tower clicks straight; everyone falls over
place(sfx, swish(0.35, 200, 900), B[24] + 0.12, -8); place(sfx, click(700, 1.0) + click(1900, 0.6), B[24] + 0.5, 1); place(sfx, gen('tourists_fall', 1.4), B[24] + 0.95, 0)
# END: slippers in the snow; the click
for q in range(4): place(sfx, noise(0.16, 900, 5000, 0.12, 0.03, 0.08), 69.45 + q * 0.3, -8)
place(sfx, gen('knob', 2.2), KNOB, 3)
sfx *= 0.8
finish(voice, dry, DLG, music, sfx)
