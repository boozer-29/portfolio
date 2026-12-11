# Reel cover: a clean engine frame (rendered with the overlays switched off) + the series title at the bottom.
#   python3 kit/tools/cover.py <frame.jpg> <out.jpg> "HYPE MEN" "#7dff6a"
# Text sits at y 1150-1590 so it stays inside Instagram's 3:4 grid crop (y 240-1680) and clear of the faces above.
import sys
from PIL import Image, ImageDraw, ImageFont
src, out, word, accent = sys.argv[1:5]
F = '/System/Library/Fonts/Supplemental/Arial Black.ttf'
im = Image.open(src).convert('RGB').resize((1080, 1920))
grad = Image.new('L', (1, 1920))
for y in range(1920): grad.putpixel((0, y), int(215 * min(1, max(0, (y - 1050) / 350))))
im.paste(Image.new('RGB', (1080, 1920), (14, 16, 26)), (0, 0), grad.resize((1080, 1920)))
d = ImageDraw.Draw(im)

def line(text, y, size, fill, maxw=980):
    while ImageDraw.Draw(im).textlength(text, font=ImageFont.truetype(F, size)) > maxw: size -= 4
    f = ImageFont.truetype(F, size)
    d.text((540, y), text, font=f, fill=fill, anchor='mm', stroke_width=max(4, size // 18), stroke_fill=(0, 0, 0))
    return f

line('WHAT IF YOUR', 1215, 92, 'white')
line(word.upper(), 1365, 150, accent)
line('DOUBLED EVERY DAY?', 1480, 84, 'white')
pf = ImageFont.truetype(F, 46); pw = d.textlength('×2 EVERY DAY', font=pf)
d.rounded_rectangle((540 - pw / 2 - 28, 1520, 540 + pw / 2 + 28, 1590), 10, fill=(226, 30, 60))
d.text((540, 1555), '×2 EVERY DAY', font=pf, fill='white', anchor='mm')
im.save(out, quality=92)
print('ok', out)
