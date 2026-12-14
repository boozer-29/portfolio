# Swipe post: numbered 1080x1350 slides from clean engine frames (overlays off, like the covers).
#   python3 kit/tools/swipe.py <spec.json>     run from videos/; writes covers/<slug>_swipe/01.jpg ...
# spec: {"slug", "word", "accent", "cover": [frame, y0], "slides": [[frame, y0, "DAY 4", "60 cm", "A CAR TYRE", "joke line"], ...]}; y0 = first picture row taken from the 1080x1920 frame
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
S = json.load(open(sys.argv[1])); OUT = f"covers/{S['slug']}_swipe"; os.makedirs(OUT, exist_ok=True)
W, H, TOP, BOT = 1080, 1350, 180, 150
F = lambda n: ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Black.ttf', n)
def fit(d, t, n, w):
    while d.textlength(t, font=F(n)) > w: n -= 2
    return F(n)
def put(d, xy, t, n, w, fill, anchor='mm', stroke=0): d.text(xy, t, font=fit(d, t, n, w), fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
def crop(f, y0, h): im = Image.open(f).convert('RGB'); assert im.size == (1080, 1920) and y0 + h <= 1920, f; return im.crop((0, y0, W, y0 + h))
im = crop(S['cover'][0], S['cover'][1], H); g = Image.new('L', (1, H))
for y in range(H): g.putpixel((0, y), int(225 * min(1, max(0, (y - 820) / 230))))
im.paste(Image.new('RGB', (W, H), (14, 16, 26)), (0, 0), g.resize((W, H))); d = ImageDraw.Draw(im)
put(d, (540, 935), 'WHAT IF YOUR', 80, 980, 'white', stroke=5); put(d, (540, 1062), S['word'], 138, 980, S['accent'], stroke=8); put(d, (540, 1168), 'DOUBLED EVERY DAY?', 78, 980, 'white', stroke=5)
d.rounded_rectangle((390, 1226, 690, 1304), 12, fill=(226, 30, 60)); d.text((515, 1265), 'SWIPE', font=F(46), fill='white', anchor='mm'); d.polygon([(624, 1243), (624, 1287), (660, 1265)], fill='white'); im.save(f'{OUT}/01.jpg', quality=93)
for i, (f, y0, day, size, cmp, joke) in enumerate(S['slides'], 2):
    im = Image.new('RGB', (W, H), (20, 20, 24)); im.paste(crop(f, y0, H - TOP - BOT), (0, TOP)); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, W, TOP), fill=(255, 210, 58)); d.rectangle((0, TOP - 4, W, TOP), fill=(28, 28, 32))   # the tape measure from the reel
    for k in range(55): d.rectangle((k * 20 + 8, TOP - (34 if k % 5 == 0 else 18), k * 20 + 11, TOP), fill=(28, 28, 32))
    put(d, (48, 72), day, 62, 300, (28, 28, 32), 'lm'); d.rounded_rectangle((372, 22, W - 40, 126), 18, fill=(28, 28, 32)); n = fit(d, size, 66, 330); d.text((396, 73), size, font=n, fill='white', anchor='lm'); x = 396 + d.textlength(size, font=n) + 24
    put(d, (x, 74), cmp, 34, W - 64 - x, (255, 210, 58), 'lm'); put(d, (540, H - BOT / 2), joke, 54, 1000, 'white'); im.save(f'{OUT}/{i:02d}.jpg', quality=93)
print('ok', OUT, len(S['slides']) + 1, 'slides')
