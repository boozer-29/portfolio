# Polygram episode kit: generate an episode's voice lines (ElevenLabs eleven_v3, with timestamps) and SFX (sound generation), once each.
# usage (from the episode folder): python3 ../kit/audio/voices.py [keys...]   LINES and SFX come from the episode's lines.py; files that exist are skipped (delete one to regenerate it).
# Check takes with ../tools/whisper_lines.py (free); Scribe only for the final mix.
import json, base64, subprocess, sys, os
sys.path.insert(0, os.getcwd()); import lines
LINES = lines.LINES; SFX = getattr(lines, 'SFX', {}); os.makedirs('audio', exist_ok=True)
KEY = os.environ.get('ELEVENLABS_API_KEY', 'dummy')
only = [k for k in (sys.argv[1:] or list(LINES)) if k in LINES]
for k in only:
    vid, text = LINES[k]
    if os.path.exists(f'audio/{k}.mp3'): print('skip', k); continue
    body = json.dumps({'text': text, 'model_id': 'eleven_v3'})
    r = subprocess.run(['curl', '-sS', '-H', 'xi-api-key: ' + KEY, '-H', 'Content-Type: application/json', '-d', body, f'https://api.elevenlabs.io/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128'], capture_output=True, text=True)
    try: j = json.loads(r.stdout)
    except Exception: print(k, 'ERR', r.stdout[:300]); continue
    if 'audio_base64' not in j: print(k, 'ERR', json.dumps(j)[:300]); continue
    open(f'audio/{k}.mp3', 'wb').write(base64.b64decode(j['audio_base64']))
    json.dump(j['alignment'], open(f'audio/{k}.json', 'w'))
    print(k, 'ok')

for k, (txt, d) in SFX.items():
    if sys.argv[1:] and k not in sys.argv[1:]: continue
    if os.path.exists(f'audio/{k}.mp3'): print('skip', k); continue
    r = subprocess.run(['curl', '-sS', '-H', 'xi-api-key: ' + KEY, '-H', 'Content-Type: application/json', '-d', json.dumps({'text': txt, 'duration_seconds': d, 'prompt_influence': 0.5}), 'https://api.elevenlabs.io/v1/sound-generation', '-o', f'audio/{k}.mp3', '-w', '%{http_code}'], capture_output=True, text=True)
    print(k, r.stdout)
