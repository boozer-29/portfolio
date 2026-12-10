# Hype-men mix: TIKI TIKI clearly audible the whole reel (drop on Day 1's first "BOMBOCLAAT!"), the air horn as the signature, a crowd-voice bed under every scene, event SFX -> mix.wav + dialogue.json
import json, os, subprocess, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); VA = os.path.join(D, 'audio'); REPO = os.path.join(D, '..', 'assets', 'audio')
TLJ = json.load(open(os.path.join(D, 'timeline.json'))); SR = 44100; DUR = TLJ['DUR']; N = int(DUR * SR)
TS = {s['day']: s for s in TLJ['steps']}
def load(path, af=''):
    cmd = ['ffmpeg', '-v', 'error', '-i', path, '-af', (af + ',' if af else '') + 'aformat=sample_fmts=flt:sample_rates=44100:channel_layouts=stereo', '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32).reshape(-1, 2).copy()
def edge(a, fi=0.006, fo=0.006):
    n1, n2 = int(fi * SR), int(fo * SR)
    if n1: a[:n1] *= np.linspace(0, 1, n1)[:, None]
    if n2: a[-n2:] *= np.linspace(1, 0, n2)[:, None]
    return a
def place(bus, a, t, gdb=0.0):
    i = int(round(t * SR)); a = a * (10 ** (gdb / 20)); j = min(N, i + len(a))
    if i < N: bus[i:j] += a[:j - i]
def env_db(x, win=0.02, hop=0.01):
    m = x.mean(1) if x.ndim == 2 else x; w, h = int(win * SR), int(hop * SR); nh = len(m) // h
    return np.array([20 * np.log10(np.sqrt(np.mean(m[k * h:k * h + w] ** 2)) + 1e-12) for k in range(nh)])
def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
def onset(a): e = env_db(a); return float(np.argmax(e > e.max() - 30) * 0.01)
def words_of(js, off):
    al = json.load(open(js)); ch, st = al['characters'], al['character_start_times_seconds']; words, cur, t0, depth = [], '', None, 0
    for c, s in zip(ch, st):
        if c == '[': depth += 1; continue
        if c == ']': depth -= 1; continue
        if depth: continue
        if c.isspace():
            if cur.strip(): words.append({'w': cur.strip(), 't': round(t0 + off, 3)})
            cur, t0 = '', None; continue
        if t0 is None: t0 = s
        cur += c
    if cur.strip(): words.append({'w': cur.strip(), 't': round(t0 + off, 3)})
    return words
# ---------------- voices: shouts (pre-built variants) + the voicemail
SHOUT_WORDS = json.load(open(os.path.join(VA, 'shout_words.json')))   # word reveal offsets of each shout (from shouts.py)
voice = np.zeros((N, 2), np.float32); dry = []; DLG = []
# LIFT: the soft 'Of course it did' sits low in the speech band; DROPW: words removed with the CUTS trim
PAUSES = TLJ['PAUSES']; LIFT = {'h23': 3.0, 'pu': 3.0, 'pb': 3.0, 'ch_bo': 3.0, 'ch_heave': 2.0, 'ch_sea': -5.0}
# bomboclats sit upfront like the reference (~+8 dB over the music)
DROPW = {'h3': ('Shh!',)}   # h3: the take's 'Shh!' came out unvoiced (not heard, so not captioned)
SPK = {'ch_heave': 'crowd', 'pb': 'dougie', 'ch_bo': 'crowd', 'ch_sea': 'crowd', 'pu': 'dougie', 'd1': 'dougie', 'dEnd': 'dougie', 'ch_humble': 'crowd', 'ch_bless': 'crowd', 'lib': 'librarian', 'iv1': 'interviewer', 'iv2': 'interviewer', 'ex': 'examiner', 'dn': 'dentist'}
FX = {'d1': 'highpass=f=320,lowpass=f=4500,', 'ch_sea': 'lowpass=f=3200,aecho=0.8:0.6:140|290|470:0.45|0.3|0.18,'}   # d1 through his megaphone; the bomboclats stay dry (reference); ch_sea = millions far out at sea   # Dougie's shouts through his megaphone
for a in TLJ['title_audio'] + [c for s in TLJ['steps'] for c in s['audio']]:
  if True:
    f = a['file']
    if f.startswith('sh_'):
        x = edge(load(f"{VA}/{f}.wav", 'acompressor=threshold=-24dB:ratio=4:attack=4:release=90:makeup=1'), 0.008, 0.03)
        on = 0.0; at = a['at']; e = env_db(x); act = e > e.max() - 30; hop = int(0.01 * SR); sp_ = np.concatenate([x[k * hop:(k + 1) * hop] for k in np.where(act)[0]]); g = -16.0 - db(sp_); x *= 10 ** (min(g, -1.5 - 20 * np.log10(np.abs(x).max() + 1e-12)) / 20)
        words = [{'w': w, 't': round(a['at'] + dt, 3)} for w, dt in SHOUT_WORDS[f]]; spk, kind = 'hero', 'shout'
    else:
        af = FX.get(f, '') + 'acompressor=threshold=-26dB:ratio=2.5:attack=6:release=120:makeup=1'
        x = load(f'{VA}/{f}.mp3', af); sp, d = PAUSES.get(f, (None, 0))
        if sp: i = int(sp * SR); x = np.concatenate([x[:i], np.zeros((int(d * SR), 2), np.float32), x[i:]])
        cut = TLJ.get('CUTS', {}).get(f)
        if cut: x = np.concatenate([x[:int(cut[0] * SR)], x[int(cut[1] * SR):]])
        if f.startswith('ch_'): x = x + sum(k * np.concatenate([np.zeros((int(dt * SR), 2), np.float32), x[:len(x) - int(dt * SR)]]) for dt, k in ((0.023, 0.6), (0.041, 0.5), (0.067, 0.4), (0.089, 0.3)))   # a crowd chanting: the take layered with short offsets
        x = edge(x, 0.03, 0.03); at = a['at']; g = -18.0 + LIFT.get(f, 0) - db(x[np.abs(x).max(1) > 0.01]); x *= 10 ** (g / 20)
        words = words_of(f'{VA}/{f}.json', at)
        words = [w for w in words if w['w'] not in DROPW.get(f, ())]
        if sp:
            for w in words:
                if w['t'] >= at + sp: w['t'] = round(w['t'] + d, 3)
        if cut:
            words = [dict(w, t=at + cut[1]) if at + cut[0] <= w['t'] < at + cut[1] else w for w in words if w['w'] not in DROPW.get(f, ())]   # TTS word starts can sit inside the trimmed gap: move them to its end
            for w in words:
                if w['t'] >= at + cut[1]: w['t'] = round(w['t'] - (cut[1] - cut[0]), 3)
        spk, kind = SPK.get(f, 'hero'), 'line'
    tr = np.zeros((N, 2), np.float32); place(tr, x, at); dry.append(tr.copy()); voice += tr
    DLG.append({'file': f, 'speaker': spk, 'at': round(at, 3), 'kind': kind, 'words': words})
# ---------------- music: TIKI TIKI (owner's library), full-band and clearly audible for the whole reel (MASTER_PROMPT 9.18)
T = lambda d: TS[d]['t0']
T1, T3, T5, T8, T13, T16, T20, T23, TE = [T(d) for d in (1, 3, 5, 8, 13, 16, 20, 23, 'END')]
PU1 = next(a['on'] for a in TS[1]['audio'] if a['file'] == 'pu')
BOS = [(a['on'], a['end']) for s_ in TLJ['steps'] for a in s_['audio'] if a['file'] in ('pu', 'pb', 'ch_bo', 'ch_heave')]
OFF = 8.0 - PU1   # TIKI's drop (8.0 s into the track) lands on Day 1's first "BOMBOCLAAT!"
tiki = load(os.path.join(D, '..', 'assets', 'music', 'tiki_tiki.mp3'), f'atrim=start={OFF:.3f}')
assert len(tiki) >= N, 'TIKI TIKI too short from this offset'
music = tiki[:N].copy(); i2 = int(PU1 * SR); music *= 10 ** ((-20.0 - db(music[i2:])) / 20)   # post-drop bed at -20 dBFS RMS (lines sit at -18)
def gate(segs, fade=0.3):
    g = np.zeros(N, np.float32); t = np.arange(N) / SR
    for a_, b_ in segs: g = np.maximum(g, np.clip(np.minimum((t - a_) / fade + 1, (b_ - t) / fade + 1), 0, 1))
    return g[:, None]
music[:i2] *= 10 ** (4 / 20)   # TIKI's intro is muffled: +4 dB so the title isn't bare
SPIT, BLAST13 = T13 + 5.0, T13 + 5.6; BRAP = TE + 9.8
music *= 1 - (1 - 10 ** (-6 / 20)) * gate([(T13 + 0.4, BLAST13 - 0.05), (TE + 3.4, BRAP - 0.1)], 0.4)   # the dentist hush and the sleeping street: dipped 6 dB, never cut
music *= 1 - (1 - 10 ** (-5 / 20)) * gate([(a_ - 0.05, b_) for a_, b_ in BOS], 0.08)   # every bomboclat: the bed dips 5 dB so the word lands clean (reference: voice ~8 dB over the music)
rng = np.random.default_rng(11)
def bp(x, lo, hi): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def envl(n, a=0.004, d=0.25): t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / d)
def st(x): x = np.asarray(x, np.float32); return np.stack([x, x], 1)
def thud(f=60, d=0.14, g=1.0): n = int(0.5 * SR); t = np.arange(n) / SR; return st((np.sin(2 * np.pi * f * t) + 0.4 * bp(rng.standard_normal(n), 60, 500)) * envl(n, 0.002, d) * g)
def click(f0=2500, g=0.5): n = int(0.05 * SR); return st(bp(rng.standard_normal(n), f0 * 0.6, f0 * 1.6) * envl(n, 0.0005, 0.008) * g)
def noise(dur, lo, hi, g, a=0.4, d=0.5): n = int(dur * SR); t = np.arange(n) / SR; return st(bp(rng.standard_normal(n), lo, hi) * np.minimum(t / a, 1) * np.minimum((dur - t) / d, 1) * g)
def swish(dur=0.5, f0=600, f1=4000):
    n = int(dur * SR); x = rng.standard_normal(n); out = np.zeros(n); t = np.arange(n) / SR
    for k in range(0, n, 1024): f = f0 + (f1 - f0) * (k / n); out[k:k + 1024] = bp(x[k:k + 1024], f * 0.6, f * 1.4)
    return st(out * np.sin(np.pi * t / dur) * 0.16)
def gen(name, gl=1.0, dur=None, path=None): w = load(path or f'{VA}/{name}.mp3'); w = w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * 10 ** (-24 / 20) * gl; return edge(w[:int(dur * SR)] if dur else w, 0.01, 0.15)
sfx = np.zeros((N, 2), np.float32)
def walla(name, t0, dur, gdb, path=None):
    w = load(path or f'{VA}/{name}.mp3'); w = w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * 10 ** (-28 / 20); t = 0.0
    while dur - t > 1.0: seg_ = edge(w[:int(min(len(w), (dur - t) * SR))].copy(), 0.4, 0.4); place(sfx, seg_, t0 + t, gdb); t += len(w) / SR - 0.4
def horn(t, g=0.0, n=1.0, dur=2.4): place(sfx, gen('air_horn', 1.4 * n, dur), t, g)   # the signature: the dancehall air horn
# beds: every scene has its own ambience with voices in it (no dead air); they sit under the music
ROAR = T20 + 3.3
for name, a_, b_, gd, path in [('amb_yard', 0, T3, -2, None), ('amb_library', T3, T5, -2, None), ('amb_office', T5, T8, -2, None), ('amb_carpark', T8, T13, -2, None), ('amb_dentist', T13, T16, -2, None),
                               ('amb_stadium', T16, T20, 2, None), ('amb_carpark', T20, ROAR, -4, None), ('amb_sea', T23, TE, -2, None), ('snore', TE + 0.2, BRAP, 0, None)]:
    walla(name, a_, b_ - a_ + 0.4, gd - 6, path)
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


# ---------------- duck (9.18): the music keeps its kick, bass and hats (-4 dB under lines); only its speech band (250 Hz-4.5 kHz) ducks hard
H = int(0.01 * SR); ve = env_db(voice); n = len(ve); talk = ve > -50; idx = np.where(talk)[0]
for a_, b_ in zip(idx[:-1], idx[1:]):
    if 1 < b_ - a_ <= 45: talk[a_:b_] = True
def curve(d_line, d_shout):
    req = np.where(talk, d_line, 0.0)
    for c, tr in zip(DLG, dry):
        if c['kind'] == 'shout': nz = np.where(np.abs(tr).max(1) > 1e-4)[0]; req[nz[0] // H:nz[-1] // H] = d_shout
    req = np.concatenate([req[6:], np.zeros(6)]); g = np.zeros(n); cur = 0.0
    for k in range(n): cur += (req[k] - cur) * (0.5 if req[k] < cur else 0.05); g[k] = cur
    return np.interp(np.arange(N), np.arange(n) * H + H / 2, 10 ** (g / 20)).astype(np.float32)[:, None]
mid = np.stack([bp(music[:, k], 250, 4500) for k in (0, 1)], 1).astype(np.float32); rest = music - mid
music_d = rest * curve(-4.0, -5.0) + mid * curve(-13.0, -11.0)
bg_d = music_d + sfx * curve(-15.0, -12.0)   # crowd chatter in the beds masks words far more than the music does

mix = voice + bg_d; fo = int(0.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]

def wav(p, a): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', p], input=a.astype(np.float32).tobytes(), check=True)
wav(f'{D}/mix_pre.wav', mix); wav(f'{D}/stem_voice.wav', voice); wav(f'{D}/stem_bg.wav', bg_d); wav(f'{D}/stem_music.wav', music_d)
o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{D}/mix_pre.wav', '-af', 'loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
js = json.loads(o[o.rindex('{'):o.rindex('}') + 1])
ln = f"loudnorm=I=-14:TP=-1.0:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/mix_pre.wav', '-af', ln + ',aresample=44100', '-c:a', 'pcm_s16le', f'{D}/mix.wav'], check=True)

# ---------------- audible spans per cue (dry voice within 20 dB of its peak and >= 10 dB above the ducked background)
bge = env_db(bg_d)
for c, tr in zip(DLG, dry):
    e = env_db(tr)[:len(bge)]; pk = e.max(); aud = (e > pk - (20 if c['kind'] == 'shout' else 24)) & (e > bge[:len(e)] + 4) & (e > -45)   # +4 dB: the bed now only ducks 6 dB (9.18)
    spans, k = [], 0
    while k < len(aud):
        if aud[k]:
            j = k
            while j < len(aud) and aud[j]: j += 1
            spans.append([k / 100, j / 100]); k = j
        else: k += 1
    merged = []
    for a_, b_ in spans:
        if merged and a_ - merged[-1][1] < 0.30: merged[-1][1] = b_
        else: merged.append([a_, b_])
    c['spans'] = [[round(a_, 2), round(b_, 2)] for a_, b_ in merged if b_ - a_ >= 0.04]
json.dump(DLG, open(f'{D}/dialogue.json', 'w'), indent=1)
for c in DLG: print(f"{c['speaker']:8} {c['spans'][0][0]:6.2f}-{c['spans'][-1][1]:6.2f}  {' '.join(w['w'] for w in c['words'])}")
print('mix ok')
