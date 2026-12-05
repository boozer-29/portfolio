# Hype men: ambience beds + SFX (ElevenLabs sound generation), generated once. usage: python3 gen_sfx.py
import json, subprocess, os
KEY = os.environ['ELEVENLABS_API_KEY']
SFX = {'air_horn': ('a loud dancehall air horn, three quick blasts, BRAAP BRAAP BRAAAP, sound system style', 2.5),
       'amb_yard': ('a sunny Caribbean back yard in the morning, roosters, birds, a goat, a reggae radio playing faintly next door', 7),
       'amb_library': ('a quiet library, soft air conditioning hum, pages turning, a clock ticking, someone coughing quietly', 6),
       'amb_office': ('a quiet office interview room, air conditioning hum, distant keyboard typing, a phone ringing far away', 6),
       'amb_carpark': ('a driving test car park, a small car engine idling, an indicator ticking, birds, distant traffic', 6),
       'amb_dentist': ('a dentist surgery, a dental drill whining in the next room, a suction tube, soft waiting room radio', 6),
       'amb_stadium': ('a packed football stadium chanting and cheering, drums, dancehall air horns, a huge excited crowd', 8),
       'amb_sea': ('a huge crowd chanting by the sea, waves crashing, distant air horns, wind', 7),
       'books_fall': ('hundreds of books toppling off library shelves one after another like dominoes, thuds and paper flapping', 3),
       'door_burst': ('an office door bursting open, a crowd of men rushing in cheering and stomping', 2.5),
       'glass_blast': ('windows blowing in from a massive blast of air horns, glass shattering', 2.5),
       'egg_sizzle': ('an egg cracked into a hot frying pan, sizzling', 2),
       'goat': ('a single goat bleating, unimpressed', 1.5),
       'stomp_rumble': ('an entire stadium jumping at the same time, a thunderous stomp rumble, metal stands shaking', 3),
       'sneeze_roar': ('half a million people roaring BLESS UP across a whole city, a rolling wave of noise, car alarms going off, metal lids popping', 5)}
for k, (txt, d) in SFX.items():
    if os.path.exists(f'audio/{k}.mp3'): print('skip', k); continue
    r = subprocess.run(['curl', '-sS', '-H', 'xi-api-key: ' + KEY, '-H', 'Content-Type: application/json', '-d', json.dumps({'text': txt, 'duration_seconds': d, 'prompt_influence': 0.5}), 'https://api.elevenlabs.io/v1/sound-generation', '-o', f'audio/{k}.mp3', '-w', '%{http_code}'], capture_output=True, text=True)
    print(k, r.stdout)
