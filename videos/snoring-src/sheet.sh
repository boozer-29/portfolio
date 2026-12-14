# contact sheet of test stills: ./sheet.sh out.jpg t1 t2 ...  (renders them first)
set -e; o=$1; shift; ../kit/run.sh test "$@" 2>&1 | grep -vE '404|^ok' || true
/opt/homebrew/bin/python3 - "$o" "$@" <<'P'
import sys
from PIL import Image
o, ts = sys.argv[1], sys.argv[2:]; w, h = 432, 768; c = min(len(ts), 4); r = -(-len(ts) // c); S = Image.new('RGB', (c * w, r * h))
for i, t in enumerate(ts): S.paste(Image.open(f'test/t{t}.jpg').resize((w, h)), ((i % c) * w, (i // c) * h))
S.save(f'test/{o}', quality=88)
P
