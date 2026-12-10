# ElevenLabs TTS (eleven_v3, with timestamps) for each line, once. Check them with ../tools/whisper_lines.py (free) — Scribe only for the final mix.
# usage: python3 gen_tts.py [keys...]   (ELEVENLABS_API_KEY from env)
import json, base64, subprocess, sys, os
LINES = {   # Hype men (script approved 2026-12-05). Kevin = hero, always [strong Jamaican accent, thick patois]; Dougie = Uncle Rio; librarian = Paulette;
            # interviewer = Erinski; examiner = Osmond; dentist = Dr Sheila McKenzie (all new to the series, added from the Voice Library)
 'h0': ('eRcsJdPMOM0mtGC03ul7', '[strong Jamaican accent, thick patois, deadpan, proud, then disappointed] Mi just crack a egg wid one hand... Nobody see it.'),
 'h1': ('eRcsJdPMOM0mtGC03ul7', '[strong Jamaican accent, thick patois, baffled, holding up a clothes peg] Fi a clothes peg?'),
 'h3': ('eRcsJdPMOM0mtGC03ul7', '[strong Jamaican accent, thick patois, hissing, mortified, embarrassed, not whispering] Shh! Mi beg yuh, a library dis!'),
 'h5': ('eRcsJdPMOM0mtGC03ul7', '[strong Jamaican accent, thick patois, sincere, modest, completely serious] Mi too humble.'),
 'h23': ('eRcsJdPMOM0mtGC03ul7', '[strong Jamaican accent, thick patois, tired, quiet, sipping tea, a bit sad] Mi just did want a likkle encouragement.'),
 'hEnd': ('eRcsJdPMOM0mtGC03ul7', '[strong Jamaican accent, thick patois, deadpan, holding a baby, slightly offended] Mi did catch a baby, enuh.'),
 'hS': ('eRcsJdPMOM0mtGC03ul7', '[strong Jamaican accent, about to sneeze, then a big loud sneeze] Ah... ah... ACHOO!'),
 'sd': ('eRcsJdPMOM0mtGC03ul7', "[strong Jamaican accent, thick patois, mouth wide open in a dentist's chair, muffled, can't close his jaw, shocked] Bbmmbo... claaah!"),
 'sm': ('eRcsJdPMOM0mtGC03ul7', "[strong Jamaican accent, thick patois, dancehall MC toasting on the mic, hyping a whole stadium, huge energy] BOMBO-CLAAAT! Wheel an' come again!"),
 'pu': ('RwxnXycZivqX0ua10Yoh', '[Jamaican hype man, sing-song, amused, one quick word, the pitch jumps up then slides down] Bomboclaaat.'),   # v3: reference delivery (bom-BO-claaat, falling, ~0.9 s); take 2 of 2 kept, also used for ch_bo / ch_sea
 'pb': ('RwxnXycZivqX0ua10Yoh', '[Jamaican hype man, building up, quick, cut off] Bombo...'),   # the wind-up half
 'd1': ('RwxnXycZivqX0ua10Yoh', '[Jamaican dancehall hype man, shouting through a megaphone, amazed, clear] Look how him peg di shirt!'),
 'dEnd': ('RwxnXycZivqX0ua10Yoh', '[croaky, half asleep, barely awake, mumbling, can barely open his mouth] Mm... bombo... claat.'),
 # ch_bo / ch_sea are built, not single takes: audio_cand/cb1-3 + pu_c2 (ch_bo) and cs1-2 (ch_sea) and ch1 x2 + ch2 (ch_heave, Day 8 lift: bums on the run, BOMBOCLAAT on the heave) stacked onset-aligned, each layer pitched +-6% so it reads as many men (MASTER_PROMPT 9.26)
 'ch_humble': ('RwxnXycZivqX0ua10Yoh', '[a crowd of hype men chanting together, rhythmic, shouting] TOO HUMBLE! TOO HUMBLE!'),
 'ch_bless': ('RwxnXycZivqX0ua10Yoh', '[a huge crowd roaring together, ecstatic, shouting] BLESS UP!'),
 'lib': ('Q9Vh1SycNbxygVIup9vI', '[furious, through gritted teeth, strict librarian] Sir. Out. Now.'),
 'iv1': ('TT7tPlYlWLvcEiOfrtEK', "[calm, professional job interviewer] So. What's your biggest weakness?"),
 'iv2': ('TT7tPlYlWLvcEiOfrtEK', '[stunned, quiet, dazed] ...When can you start?'),
 'ex': ('7oYxdwScIOJFps2lOXJ0', '[desperate, begging, panicking driving examiner] You pass! You pass! Just make dem stop!'),
 'dn': ('Mixqa5Edc5YiKtR1Z6NG', '[gentle, calm dentist] Okay... and rinse, please.'),
}
KEY = os.environ.get('ELEVENLABS_API_KEY', 'dummy')
only = sys.argv[1:] or list(LINES)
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
