# Polygram episode kit: start a new episode folder from kit/template.
# usage (from videos/): python3 kit/new_episode.py <slug> "What if your <thing> doubled every day?"   ->  <slug>-src/
import os, re, sys
K = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(K)
if len(sys.argv) != 3: sys.exit('usage: python3 kit/new_episode.py <slug> "What if your <thing> doubled every day?"')
slug, premise = sys.argv[1], sys.argv[2]
assert re.fullmatch(r'[a-z0-9][a-z0-9-]*', slug), 'slug: lower-case letters, digits and dashes'
dst = os.path.join(V, f'{slug}-src')
if os.path.exists(dst): sys.exit(f'{dst} already exists')
m = re.fullmatch(r'What if your (.+?) doubled every day\??', premise.strip(), re.I)
big = m.group(1) if m else 'TODO'
os.makedirs(os.path.join(dst, 'audio'))
for f in sorted(os.listdir(os.path.join(K, 'template'))):
    s = open(os.path.join(K, 'template', f)).read().replace('{{PREMISE}}', premise).replace('{{BIG}}', big).replace('{{STAT}}', big.upper())
    open(os.path.join(dst, '.gitignore' if f == 'gitignore' else f), 'w').write(s)
os.symlink('../kit/node_modules', os.path.join(dst, 'node_modules'))
print(f'''{slug}-src created. Next, from {slug}-src/:
  1. write story.py (days, captions, cues), lines.py (takes), chars.js, sets.js, shots_*.js, look.js, audio.py (pick the music)
  2. ../kit/run.sh voices      # ElevenLabs: only the missing takes
  3. ../kit/run.sh timeline    # then: check, test <t>, mix, captions, render, encode, qa, phone (or: all)''')
