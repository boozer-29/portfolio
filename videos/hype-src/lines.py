# "What if your hype men doubled every day?" — every voice line and SFX prompt, generated once by ../kit/run.sh voices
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

# ambience beds + SFX (ElevenLabs sound generation): name -> (prompt, seconds)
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
