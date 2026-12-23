# The beat grid of TIKI TIKI (the owner's choice for this episode, 14 Dec 2026) and the BWOOOM drop. Everything on screen moves on thump(n).
#   from beat import thump, near, bwoom, DROP      python3 beat.py  -> checks the grid against the real song
import numpy as np, os, subprocess
SR = 44100; BPM = 168.0; THUMP = 2 * 60 / BPM   # half-time: one heavy thump every 0.714 s
PHASE = 0.100   # seconds into the song of the first thump
SONG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'music', 'tiki_tiki.mp3')
thump = lambda n: PHASE + n * THUMP   # song time of thump n
DROP = thump(11)   # 7.957 s: the full beat comes in
near = lambda t: PHASE + round((t - PHASE) / THUMP) * THUMP   # the thump closest to song time t
rng = np.random.default_rng(75)
def filt(x, lo=0, hi=22050, k=4):   # zero-phase band filter with soft edges, so it never rings
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9
    return np.fft.irfft(X / np.sqrt(1 + (lo / f) ** (2 * k)) / np.sqrt(1 + (f / hi) ** (2 * k)), len(x))
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / d) * np.minimum((n - np.arange(n)) / (0.005 * SR), 1)
def bwoom(k=1.0):   # the drop: a chest-hitting dive with harmonics, longer and deeper as k grows
    d = 0.7 + 1.5 * k; n = int(d * SR); t = np.arange(n) / SR; f0, f1 = 130, 46 - 8 * k; ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t / 0.09)) / SR
    x = np.sin(ph) + 0.6 * np.tanh(4 * np.sin(ph)) * np.exp(-t / (0.5 * d)) + 0.25 * np.sin(2 * ph); return np.tanh((1.1 + k) * x * env(n, 0.003, 0.4 * d)) + 0.2 * filt(rng.standard_normal(n), 80, 900) * env(n, 0.002, 0.12)
def flux(lo, hi, sr=22050, hop=64):   # how sharply the song's energy jumps, over time
    from scipy.signal import stft
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', SONG, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    f, t, Z = stft(x, sr, nperseg=512, noverlap=512 - hop); M = np.log1p(200 * np.abs(Z)); return t[1:], np.maximum(np.diff(M[(f >= lo) & (f < hi)], axis=1), 0).sum(0)
def hit(t, e, p, a=8, b=92): n = np.arange(np.ceil((a - p) / THUMP), (b - p) / THUMP); return np.interp(p + n * THUMP, t, e).mean() / e[(t > a) & (t < b)].mean()
if __name__ == '__main__':
    t, e = flux(0, 9000); e = np.convolve(e, np.ones(7) / 7, 'same'); P = np.arange(0, THUMP, 0.004); H = [hit(t, e, p) for p in P]; best = P[int(np.argmax(H))]
    lo = flux(20, 160)[1]; lo = np.convolve(lo, np.ones(7) / 7, 'same'); half = (best + THUMP / 2) % THUMP
    print(f'best phase {best:.3f} (hit {max(H):.2f}x the average, low end {hit(t, lo, best):.2f}x); the in-between beats at {half:.3f}: {hit(t, e, half):.2f}x, low end {hit(t, lo, half):.2f}x')
    for a in range(8, 80, 18): h = [hit(t, e, p, a, a + 18) for p in P]; print(a, round(P[int(np.argmax(h))], 3))
    assert hit(t, e, PHASE) > 0.9 * max(H), f'PHASE {PHASE} is off the beat, the song says {best:.3f}'
