# Polygram episode kit: the shared mixer. Run from an episode folder; the episode's audio.py does `from mixlib import *`, builds its music bed and SFX bus, then calls finish().
#   voices(SPK, LIFT, FX, DROPW) -> voice bus, dry tracks, dialogue cues for title_audio + every step's audio in timeline.json
#     sh_* = the hero's pre-built shouts (audio/*.wav + audio/shout_words.json); ch_* = crowd chants (short offset layers); SPK maps a cue to its speaker (default hero)
#   finish(voice, dry, DLG, music, sfx) -> ducking (9.18), -14 LUFS master, stems, audible spans -> mix.wav, stem_*.wav, dialogue.json
import json, os, subprocess, numpy as np
D = os.getcwd(); VA = os.path.join(D, 'audio'); REPO = os.path.join(D, '..', 'assets', 'audio')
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
T = lambda d: TS[d]['t0']
def voices(SPK, LIFT={}, FX={}, DROPW={}):
    SHOUT_WORDS = json.load(open(os.path.join(VA, 'shout_words.json'))) if os.path.exists(os.path.join(VA, 'shout_words.json')) else {}   # word reveal offsets of each shout (from the episode's shouts.py)
    voice = np.zeros((N, 2), np.float32); dry = []; DLG = []; PAUSES = TLJ['PAUSES']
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
    return voice, dry, DLG
def gate(segs, fade=0.3):
    g = np.zeros(N, np.float32); t = np.arange(N) / SR
    for a_, b_ in segs: g = np.maximum(g, np.clip(np.minimum((t - a_) / fade + 1, (b_ - t) / fade + 1), 0, 1))
    return g[:, None]
# synth SFX (seeded: the same episode always gets the same clicks and whooshes, in call order)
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
def walla(bus, name, t0, dur, gdb, path=None):   # a looped ambience bed with voices in it (no dead air)
    w = load(path or f'{VA}/{name}.mp3'); w = w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * 10 ** (-28 / 20); t = 0.0
    while dur - t > 1.0: seg_ = edge(w[:int(min(len(w), (dur - t) * SR))].copy(), 0.4, 0.4); place(bus, seg_, t0 + t, gdb); t += len(w) / SR - 0.4
def finish(voice, dry, DLG, music, sfx):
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

