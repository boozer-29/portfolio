# Domino slam mix: TIKI TIKI (owner's choice, 11 Dec 2026) clearly audible all reel, its drop on Day 1's first PAP; the slam crack under every PAP; an ambience bed with voices in it for every scene
# (no dead air); the only silence is the music dropping out before Desmond's tap. Shared mixing (voices, ducking, -14 LUFS, spans) is ../kit/audio/mixlib.py
import os, sys; os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.getcwd(), '..', 'kit', 'audio'))
from mixlib import *
SPK = {'p1': 'pearl', 'p22': 'pearl', 'p26': 'pearl', 'dEnd': 'des', 'drv': 'driver', 'pst': 'pastor', 'ann': 'announcer'}
LIFT = {'hum': 2.0, 'hum14': 2.0, 'dEnd': 2.0}   # the hums and Desmond's quiet "Six love" sit low in the speech band
FX = {'ann': 'aecho=0.8:0.6:70|140:0.3|0.18,'}   # the arcade announcer booms round the square
DROPW = {}
voice, dry, DLG = voices(SPK, LIFT, FX, DROPW)
paps = [(a['on'], a['end']) for s_ in TLJ['steps'] for a in s_['audio'] if a['file'].startswith('sh_pap')]
T1, T5, T8, T11, T14, T18, T22, T26, TE = [T(d) for d in (1, 5, 8, 11, 14, 18, 22, 26, 'END')]
H = {d: T(d) + a['on'] - T(d) for d in (1, 5, 8, 11, 14, 18, 22, 26, 'END') for a in TS[d]['audio'] if a['file'].startswith('sh_pap')}   # the PAP onsets = the hits
TIK = TE + 5.45
# ---------------- music: TIKI TIKI, the drop (8.0 s into the track) on the first PAP; dipped (never cut) for the Day 14 hold; it drops out before the tik (the one silence)
OFF = 8.0 - H[1]
tiki = load(os.path.join(D, '..', 'assets', 'music', 'tiki_tiki.mp3'), f'atrim=start={max(OFF, 0):.3f}')
if OFF < 0: tiki = np.concatenate([np.zeros((int(-OFF * SR), 2), np.float32), tiki])
assert len(tiki) >= N, 'TIKI TIKI too short from this offset'
music = tiki[:N].copy(); i1 = int(H[1] * SR); music *= 10 ** ((-20.0 - db(music[i1:])) / 20); music[:i1] *= 10 ** (4 / 20)   # post-drop bed at -20 dBFS RMS; the muffled intro +4 dB
music *= 1 - (1 - 10 ** (-6 / 20)) * gate([(T14 + 0.6, H[14] - 0.05)], 0.4)   # the jet-engine hold: dipped 6 dB under the long hum
music *= 1 - (1 - 10 ** (-5 / 20)) * gate([(a_ - 0.05, b_) for a_, b_ in paps], 0.06)   # every PAP lands clean
music *= 1 - gate([(TIK - 1.2, N / SR + 1)], 0.6)   # the Moon is gone; the music drops out; only the sea, the tik and the two lines
sfx = np.zeros((N, 2), np.float32)
# beds: every scene has its own ambience with voices in it
for name, a_, b_, gd in [('amb_coast', 0, 1.0, 0), ('amb_beach', 1.0, T8, -2), ('amb_bus', T8, T11, -2), ('amb_wake', T11, T14, -2), ('amb_airport', T14, T18, -2),
                         ('amb_mountain', T18, T22, -1), ('amb_square', T22, T26, -2), ('amb_coast', T26, TE, -2), ('amb_night_sea', TE, N / SR, 0)]:
    walla(sfx, name, a_, b_ - a_ + 0.4, gd - 6)
# the slam itself: a crack under every PAP, heavier each day (the big one from Day 11)
for k, d in enumerate((1, 5, 8, 11, 14, 18, 22, 26, 'END')):
    place(sfx, gen('slam_big' if k >= 3 else 'slam', 1.0 + 0.08 * k), H[d] + 0.1, -6 + 0.4 * k); place(sfx, thud(70 - 4 * k, 0.12 + 0.03 * k, 1.0), H[d] + 0.1, -12 + k)   # the crack lands 0.1 s into the PAP, so the bark itself is heard clean
# cold open: the split, a flash of the quake
place(sfx, gen('quake_split', 1.2, 1.0), 0.0, -2)
# Day 1: the tiles hop, the cup tips
for k in range(5): place(sfx, click(3200, 0.5), H[1] + 0.08 + k * 0.05, -8)
place(sfx, click(1800, 0.7), H[1] + 0.35, -6)
# Day 5: the table snaps; tiles rain into the sea; the pelican
place(sfx, gen('table_snap', 1.4), H[5] + 0.04, 0); place(sfx, swish(0.6, 500, 2800), T5 + 2.0, -6)
# Day 8: the bus wheelie
place(sfx, gen('bus_wheelie', 1.4), H[8] + 0.2, 0)
# Day 11: every candle out at once, plates flying, Mr Ellis face down
place(sfx, gen('candles_out', 1.3), H[11] + 0.03, 0); place(sfx, thud(200, 0.04, 0.6), H[11] + 1.15, -4)
# Day 14: the jet blast
place(sfx, gen('jet_blast', 1.5), H[14] + 0.02, 2)
# Day 18: the bean river; the valley throws the BOMBOCLAAT back (two fading echoes of his own take, not new words)
br = gen('bean_river', 1.3); br[-int(1.2 * SR):] *= np.linspace(1, 0, int(1.2 * SR))[:, None]; place(sfx, br, H[18] + 0.4, 0)   # a long fade: it ended on a click at the cut
S18 = next(a['at'] for a in TS[18]['audio'] if a['file'] == 'sh_s18'); ec = load('audio/sh_s18.wav', 'lowpass=f=2600,highpass=f=300')
place(sfx, ec * 0.5, S18 + 0.75, -6); place(sfx, ec * 0.3, S18 + 1.5, -10)
# Day 22: the arcade knockout
place(sfx, gen('ko_hit', 1.3), H[22] + 0.35, 0); place(sfx, gen('quake_split', 0.8), H[22] + 0.4, -6)   # after the PAP, so the bark stays clear
# Day 26: the island splits
place(sfx, gen('quake_split', 1.5), H[26] + 0.05, 2)
# END: the cosmic boom; the tik
place(sfx, gen('moon_boom', 1.4), H['END'] + 0.05, 2); place(sfx, gen('tik', 1.6), TIK - 0.05, 0)
sfx *= 0.8

finish(voice, dry, DLG, music, sfx)
