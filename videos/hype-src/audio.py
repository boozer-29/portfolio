# Hype-men mix: TIKI TIKI clearly audible the whole reel (drop on Day 1's first "BOMBOCLAAT!"), the air horn as the signature, a crowd-voice bed under every scene, event SFX -> mix.wav + dialogue.json
# shared mixing (voices, ducking, mastering, spans) lives in ../kit/audio/mixlib.py; this file is only what is unique to the episode
import os, sys; os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.getcwd(), '..', 'kit', 'audio'))
from mixlib import *
# LIFT: the soft 'Of course it did' sits low in the speech band; DROPW: words removed with the CUTS trim
LIFT = {'h23': 3.0, 'pu': 3.0, 'pb': 3.0, 'ch_bo': 3.0, 'ch_heave': 2.0, 'ch_sea': -5.0}
# bomboclats sit upfront like the reference (~+8 dB over the music)
DROPW = {'h3': ('Shh!',)}   # h3: the take's 'Shh!' came out unvoiced (not heard, so not captioned)
SPK = {'ch_heave': 'crowd', 'pb': 'dougie', 'ch_bo': 'crowd', 'ch_sea': 'crowd', 'pu': 'dougie', 'd1': 'dougie', 'dEnd': 'dougie', 'ch_humble': 'crowd', 'ch_bless': 'crowd', 'lib': 'librarian', 'iv1': 'interviewer', 'iv2': 'interviewer', 'ex': 'examiner', 'dn': 'dentist'}
FX = {'d1': 'highpass=f=320,lowpass=f=4500,', 'ch_sea': 'lowpass=f=3200,aecho=0.8:0.6:140|290|470:0.45|0.3|0.18,'}   # d1 through his megaphone; the bomboclats stay dry (reference); ch_sea = millions far out at sea   # Dougie's shouts through his megaphone
voice, dry, DLG = voices(SPK, LIFT, FX, DROPW)
# ---------------- music: TIKI TIKI (owner's library), full-band and clearly audible for the whole reel (MASTER_PROMPT 9.18)
T1, T3, T5, T8, T13, T16, T20, T23, TE = [T(d) for d in (1, 3, 5, 8, 13, 16, 20, 23, 'END')]
PU1 = next(a['on'] for a in TS[1]['audio'] if a['file'] == 'pu')
BOS = [(a['on'], a['end']) for s_ in TLJ['steps'] for a in s_['audio'] if a['file'] in ('pu', 'pb', 'ch_bo', 'ch_heave')]
OFF = 8.0 - PU1   # TIKI's drop (8.0 s into the track) lands on Day 1's first "BOMBOCLAAT!"
tiki = load(os.path.join(D, '..', 'assets', 'music', 'tiki_tiki.mp3'), f'atrim=start={OFF:.3f}')
assert len(tiki) >= N, 'TIKI TIKI too short from this offset'
music = tiki[:N].copy(); i2 = int(PU1 * SR); music *= 10 ** ((-20.0 - db(music[i2:])) / 20)   # post-drop bed at -20 dBFS RMS (lines sit at -18)
music[:i2] *= 10 ** (4 / 20)   # TIKI's intro is muffled: +4 dB so the title isn't bare
SPIT, BLAST13 = T13 + 5.0, T13 + 5.6; BRAP = TE + 9.8
music *= 1 - (1 - 10 ** (-6 / 20)) * gate([(T13 + 0.4, BLAST13 - 0.05), (TE + 3.4, BRAP - 0.1)], 0.4)   # the dentist hush and the sleeping street: dipped 6 dB, never cut
music *= 1 - (1 - 10 ** (-5 / 20)) * gate([(a_ - 0.05, b_) for a_, b_ in BOS], 0.08)   # every bomboclat: the bed dips 5 dB so the word lands clean (reference: voice ~8 dB over the music)
sfx = np.zeros((N, 2), np.float32)
def horn(t, g=0.0, n=1.0, dur=2.4): place(sfx, gen('air_horn', 1.4 * n, dur), t, g)   # the signature: the dancehall air horn
# beds: every scene has its own ambience with voices in it (no dead air); they sit under the music
ROAR = T20 + 3.3
for name, a_, b_, gd, path in [('amb_yard', 0, T3, -2, None), ('amb_library', T3, T5, -2, None), ('amb_office', T5, T8, -2, None), ('amb_carpark', T8, T13, -2, None), ('amb_dentist', T13, T16, -2, None),
                               ('amb_stadium', T16, T20, 2, None), ('amb_carpark', T20, ROAR, -4, None), ('amb_sea', T23, TE, -2, None), ('snore', TE + 0.2, BRAP, 0, None)]:
    walla(sfx, name, a_, b_ - a_ + 0.4, gd - 6, path)
# title: the egg cracked one-handed, sizzling; the goat
place(sfx, click(2600, 0.7), 0.55, -2); place(sfx, gen('egg_sizzle', 1.0), 0.6, -6); place(sfx, gen('goat', 1.3), 2.5, -2)
# Day 1: Dougie vaults the fence, lands, BOMBOCLAAT!, BRAAAP
place(sfx, swish(0.45, 500, 2500), T1 + 0.4, -2); place(sfx, thud(110, 0.06, 0.8), T1 + 0.85, -4); horn(T1 + 2.05, -4, 1.0, 0.6)   # a short BRAP after his BOMBOCLAAT, before 'Look how him peg'
# Day 3: four horns in a library; the books go in a wave; her glasses crack
horn(T3 + 1.35, -6, 1.2); place(sfx, click(4000, 0.8), T3 + 1.4, -2); place(sfx, gen('books_fall', 1.4), T3 + 1.5, 0); place(sfx, gen('books_fall', 1.0), T3 + 2.3, -4)
# Day 5: the door bursts, sixteen men pour in; the HIRED stamp
place(sfx, gen('door_burst', 1.4), T5 + 4.0, 0); horn(T5 + 4.7, -2); place(sfx, gen('walla_cheer', 1.0, ), T5 + 5.0, -6); place(sfx, thud(180, 0.05, 1.0), T5 + 7.17, 0)
# Day 8: the indicator ticking, the crowd rising out of the hedges, the heave, the car set down
for k in range(6): place(sfx, click(1600, 0.6), T8 + 0.3 + k * 0.33, -6)
place(sfx, noise(0.8, 300, 3000, 0.08, 0.2, 0.3), T8 + 0.6, -2); horn(T8 + 2.15); place(sfx, thud(70, 0.25, 1.0), T8 + 2.3, -2); place(sfx, swish(1.0, 400, 1200), T8 + 2.8, -4); place(sfx, thud(60, 0.2, 1.0) + thud(140, 0.06, 0.5), T8 + 4.5, 0)
# Day 13: the spit, then 4,096 horns blow the windows in; the chair spins
place(sfx, noise(0.15, 500, 3000, 0.25, 0.005, 0.08), SPIT, -4); place(sfx, thud(300, 0.03, 0.3), SPIT + 0.36, -8); horn(BLAST13, 2, 1.4); place(sfx, gen('glass_blast', 1.4), BLAST13 + 0.02, 0); place(sfx, swish(1.1, 300, 1800), BLAST13 + 0.15, -4)
# Day 16: the stadium horn, the whole stadium landing at once
horn(T16 + 1.45, 0); place(sfx, gen('stomp_rumble', 1.5), T16 + 2.0, 0)
# Day 20: half a million BLESS UPs rolling across the city
place(sfx, gen('sneeze_roar', 1.4), ROAR - 0.05, 0)
# Day 23: horns far out at sea
horn(T23 + 2.1, -8)
# END: the dive (slow motion), the soft catch, the baby's air horn
place(sfx, swish(1.6, 250, 900), TE + 1.4, -2); place(sfx, thud(90, 0.1, 0.5), TE + 2.66, -6); horn(BRAP, 2, 1.4)
sfx *= 0.8

finish(voice, dry, DLG, music, sfx)
