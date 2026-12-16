# contact sheets of the rendered frames: python3 scan.py  -> test/scan_N.jpg, one frame every 0.4 s, time in the corner; also lists single-frame jumps that are not cuts
import os, json, numpy as np
from PIL import Image, ImageDraw
fs = sorted(os.listdir('frames')); w, h, c, r, st = 200, 356, 9, 5, 12
pick = list(range(0, len(fs), st))
for n in range(0, len(pick), c * r):
    S = Image.new('RGB', (c * w, r * h))
    for i, k in enumerate(pick[n:n + c * r]): im = Image.open('frames/' + fs[k]).resize((w, h)); ImageDraw.Draw(im).text((6, h - 16), f'{k / 30:.1f}', fill='yellow'); S.paste(im, ((i % c) * w, (i // c) * h))
    S.save(f'test/scan_{n // (c * r)}.jpg', quality=85)
g = [np.asarray(Image.open('frames/' + f).convert('L').resize((54, 96)), np.float32) for f in fs]; d = np.array([np.abs(a - b).mean() for a, b in zip(g, g[1:])])
print('jumps:', [(round((i + 1) / 30, 2), round(float(d[i]), 1)) for i in range(len(d)) if d[i] > 18])
