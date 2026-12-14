# "What if your sound system bass doubled every day?" — the episode's own sound: who speaks, the music bed, the SFX. Shared mixing (voices, ducking, -14 LUFS, spans) is ../kit/audio/mixlib.py
import os, sys; os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.getcwd(), '..', 'kit', 'audio'))
from mixlib import *
SPK = {}     # cue -> speaker (default 'hero'); LOOK.speakers in look.js names them on screen
LIFT = {}    # cue -> dB (lift a soft take over the music)
FX = {}      # cue -> ffmpeg filter prefix, e.g. 'highpass=f=320,lowpass=f=4500,' for a phone voice
DROPW = {}   # cue -> words left out of the captions (not heard)
voice, dry, DLG = voices(SPK, LIFT, FX, DROPW)
# music: a track from the owner's library that no episode has used, clearly audible the whole reel (MASTER_PROMPT 9.18)
MUSIC = None   # e.g. os.path.join(D, '..', 'assets', 'music', '<track>.mp3')
assert MUSIC, 'pick an unused music track in audio.py'
music = load(MUSIC); assert len(music) >= N, 'music shorter than the reel'
music = music[:N].copy(); music *= 10 ** ((-20.0 - db(music)) / 20)
sfx = np.zeros((N, 2), np.float32)
# beds + hits: walla(sfx, 'bed_name', t0, seconds, gain_db); place(sfx, thud(), t, gain_db); T(day) = the day's start
finish(voice, dry, DLG, music, sfx)
