# The episode's own dub riddim, built in code (no samples, no copyright, no credits). 150 BPM steppers with a half-time 75 BPM feel:
# one 16th step = 0.1 s = 3 video frames, one thump (half note) = 0.8 s = 24 frames, one bar = 3.2 s of 32 steps. Everything on screen can move exactly on it.
#   python3 riddim.py            -> riddim_demo.wav (the whole build, one stage per story day) and the checks
#   from riddim import layers, stage, bwoom, STEP, THUMP, BAR    (for audio.py)
import numpy as np, subprocess, sys
SR = 44100; STEP = 0.1; THUMP = 0.8; BAR = 3.2; NB = 24
rng = np.random.default_rng(75)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def filt(x, lo=0, hi=22050, k=4):   # zero-phase band filter with soft edges, so it never rings
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9
    return np.fft.irfft(X / np.sqrt(1 + (lo / f) ** (2 * k)) / np.sqrt(1 + (f / hi) ** (2 * k)), len(x))
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / d) * np.minimum((n - np.arange(n)) / (0.005 * SR), 1)
def add(bus, x, t, g=1.0): i = int(round(t * SR)); n = min(len(x), len(bus) - i); bus[i:i + n] += g * x[:n] if n > 0 else 0
def kick(): n = int(0.32 * SR); t = np.arange(n) / SR; return np.tanh(2.2 * np.sin(2 * np.pi * (48 * t + 110 * 0.03 * (1 - np.exp(-t / 0.03)))) * env(n, 0.001, 0.12)) + 0.25 * filt(rng.standard_normal(n), 1500, 6000) * env(n, 0.0005, 0.006)
def snare(): n = int(0.3 * SR); t = np.arange(n) / SR; return 0.8 * np.sin(2 * np.pi * 196 * t) * env(n, 0.001, 0.05) + 0.7 * filt(rng.standard_normal(n), 900, 7500) * env(n, 0.001, 0.07)
def hat(d): n = int(0.12 * SR); return filt(rng.standard_normal(n), 6500, 15000) * env(n, 0.0005, d)
def note_bass(m, d):   # a round sine sub plus warm harmonics: the harmonics are what a phone speaker can actually play
    n = int(d * SR); t = np.arange(n) / SR; p = 2 * np.pi * hz(m) * t
    return (np.sin(p) + 0.55 * np.tanh(3 * (np.sin(p) + 0.4 * np.sin(2 * p) + 0.2 * np.sin(3 * p)))) * np.minimum(t / 0.008, 1) * np.exp(-t / 1.2) * np.minimum((n - np.arange(n)) / (0.03 * SR), 1)
def chop(ms):   # the off-beat skank: a short bright chord
    n = int(0.16 * SR); t = np.arange(n) / SR; return filt(sum(np.sign(np.sin(2 * np.pi * hz(m) * t)) * 0.5 + np.sin(2 * np.pi * hz(m) * t) for m in ms), 350, 3200) * env(n, 0.002, 0.05)
def organ(ms): n = int(0.11 * SR); t = np.arange(n) / SR; return sum(np.sin(2 * np.pi * hz(m) * t) + 0.5 * np.sin(4 * np.pi * hz(m) * t) for m in ms) * env(n, 0.006, 0.06)
def melodica(m, d): n = int(d * SR); t = np.arange(n) / SR; v = 0.006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(t / 0.25, 1); p = 2 * np.pi * hz(m) * (t + np.cumsum(v) / SR); return filt(sum(np.sin(k * p) / k for k in (1, 2, 3, 4, 5)), 300, 4200) * np.minimum(t / 0.03, 1) * np.minimum((n - np.arange(n)) / (0.06 * SR), 1)
def echo(x, dt=0.3, fb=0.5, n=6):   # dub delay: each repeat is quieter and duller
    i = int(dt * SR); out = x.copy()
    for k in range(1, n): out[i * k:] += filt(x, 250, 3200 - 350 * k)[:len(x) - i * k] * fb ** k
    return out
def room(x, d=1.1): n = int(d * SR); ir = filt(rng.standard_normal(n), 250, 5000) * np.exp(-np.arange(n) / SR / (d / 4)); ir /= np.sqrt(np.sum(ir ** 2)); N2 = len(x) + n; return np.fft.irfft(np.fft.rfft(x, N2) * np.fft.rfft(ir, N2), N2)[:len(x)]
# ---------------- the tune: A minor, 4-bar phrase Am | Am | F G | Am. Steps are 0-31 in a bar; the thumps fall on 0, 8, 16, 24
CH = [[57, 60, 64]] * 2 + [[53, 57, 60]] + [[57, 60, 64]]; CH2 = {2: [55, 59, 62]}   # bar 3 turns from F to G halfway
BASS = [[(0, 33, 6), (8, 33, 3), (12, 36, 3), (16, 40, 6), (24, 38, 3), (28, 36, 3)], [(0, 33, 6), (8, 33, 3), (12, 31, 3), (16, 33, 10)], [(0, 29, 6), (8, 29, 3), (12, 33, 3), (16, 31, 6), (24, 31, 3), (28, 35, 3)], [(0, 33, 6), (8, 28, 3), (12, 31, 3), (16, 33, 12)]]
TUNE = [[(4, 76, 4), (8, 72, 3), (12, 74, 3), (16, 76, 8)], [(4, 79, 3), (8, 76, 3), (12, 74, 3), (16, 72, 4), (20, 69, 8)], [(4, 72, 4), (8, 69, 3), (12, 72, 3), (16, 74, 6), (24, 71, 6)], [(0, 69, 12)]]
def layers(bars=NB):   # name -> mono track, all on the same grid
    N = int(bars * BAR * SR); L = {k: np.zeros(N) for k in ('kick', 'snare', 'hats', 'bass', 'skank', 'organ', 'tune')}; K, Sn = kick(), snare()
    for b in range(bars):
        t0 = b * BAR; q = b % 4
        for s in (0, 8, 16, 24): add(L['kick'], K, t0 + s * STEP)
        for s in (16,) + ((30,) if q == 3 else ()): add(L['snare'], Sn, t0 + s * STEP)
        for s in range(0, 32, 2): add(L['hats'], hat(0.05 if s % 8 == 4 else 0.018), t0 + s * STEP, 1.0 if s % 8 == 4 else 0.45)
        for s in (4, 12, 20, 28): c = CH2.get(q, CH[q]) if s >= 16 else CH[q]; add(L['skank'], chop([m + 12 for m in c]), t0 + s * STEP); add(L['skank'], chop([m + 12 for m in c]), t0 + (s + 1) * STEP, 0.35)
        for s in range(32):
            if s % 4 in (2, 3): c = CH2.get(q, CH[q]) if s >= 16 else CH[q]; add(L['organ'], organ(c), t0 + s * STEP)
        for s, m, d in BASS[q]: add(L['bass'], note_bass(m, d * STEP), t0 + s * STEP)
        if b % 8 < 4 or b >= bars - 3:
            for s, m, d in TUNE[q]: add(L['tune'], melodica(m, d * STEP * 0.92), t0 + s * STEP)
    L['snare'] += 0.5 * room(L['snare']); L['skank'] = echo(L['skank'], 0.3, 0.38); L['tune'] = echo(L['tune'], 0.6, 0.45)
    return {k: v / (np.abs(v).max() + 1e-9) for k, v in L.items()}
G = {'kick': 0.42, 'snare': 0.42, 'hats': 0.16, 'bass': 0.4, 'skank': 0.36, 'organ': 0.2, 'tune': 0.36}; LOW = ('kick', 'bass')
def stage(L, k):   # k 0..1: Day 1 is a tinny little box, the last day is enormous (deeper, wider, heavier), stereo
    tiny = filt(sum(G[n] * L[n] for n in L), 420, 3600) * 0.95
    w = int(0.011 * SR); side = np.zeros(len(tiny))
    for n, g in (('skank', 0.5), ('tune', 0.35), ('hats', 0.4), ('organ', 0.4)): side += g * G[n] * (L[n] - np.roll(L[n], w))
    # lows and mids are driven apart, so the sub never squashes the tune; the growl is the bass's own harmonics: it is how a phone speaker hears the bass getting bigger
    low = np.tanh(1.1 * sum(G[n] * L[n] for n in LOW) * (1 + 0.35 * k)); growl = filt(np.tanh(5 * L['bass']), 130, 1300) * 0.42 * k
    big = low + growl + np.tanh((1 + 0.45 * k) * sum(G[n] * L[n] for n in L if n not in LOW))
    mid = (1 - k ** 0.5) * tiny + k ** 0.5 * big; return np.stack([mid + k * side, mid - k * side], 1)
def bwoom(k=1.0):   # the drop: a chest-hitting dive with harmonics, longer and deeper as k grows
    d = 0.7 + 1.5 * k; n = int(d * SR); t = np.arange(n) / SR; f0, f1 = 130, 46 - 8 * k; ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t / 0.09)) / SR
    x = np.sin(ph) + 0.6 * np.tanh(4 * np.sin(ph)) * np.exp(-t / (0.5 * d)) + 0.25 * np.sin(2 * ph); return np.tanh((1.1 + k) * x * env(n, 0.003, 0.4 * d)) + 0.2 * filt(rng.standard_normal(n), 80, 900) * env(n, 0.002, 0.12)
if __name__ == '__main__':
    L = layers(); N = len(L['kick']); out = np.zeros((N, 2)); DAYS = 8; per = NB // DAYS; f = int(0.02 * SR)
    for i in range(DAYS):   # three bars per stage: hear the whole climb
        a, b = int(i * per * BAR * SR), int((i + 1) * per * BAR * SR); out[a:b] += stage(L, i / (DAYS - 1))[a:b]
        if i: bw = bwoom(i / (DAYS - 1)); add(out[:, 0], bw, i * per * BAR, 0.55); add(out[:, 1], bw, i * per * BAR, 0.55)
    out /= np.abs(out).max() * 1.06; out[-int(1.0 * SR):] *= np.linspace(1, 0, int(1.0 * SR))[:, None]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', 'riddim_demo.wav'], input=out.astype(np.float32).tobytes(), check=True)
    on = [int(np.argmax(np.abs(L['kick'][int(round(t * SR)):int(round((t + 0.4) * SR))]) > 0.05)) for t in np.arange(0, NB * BAR - 0.01, THUMP)]
    assert max(on) - min(on) <= 2 and max(on) < 0.005 * SR, f'kick off the grid: {min(on)}-{max(on)} samples'
    assert abs(THUMP * 30 - round(THUMP * 30)) < 1e-9 and abs(STEP * 30 - 3) < 1e-9, 'the grid must land on whole frames'
    ph = [20 * np.log10(np.sqrt(np.mean(filt(stage(L, i / (DAYS - 1)).mean(1), 200, 6000) ** 2))) for i in range(DAYS)]   # what a phone plays: it must keep growing day by day
    assert all(b > a for a, b in zip(ph, ph[1:])), f'a later day sounds smaller on a phone: {np.round(ph, 1)}'
    print(f'ok: {N / SR:.1f} s, every thump within {max(on) / SR * 1000:.1f} ms of the grid; phone-speaker level by stage (dB): {np.round(ph, 1)}')
