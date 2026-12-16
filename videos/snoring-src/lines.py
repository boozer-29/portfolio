# "What if your snoring doubled every day?" — every voice line. Script approved 2026-12-14 (episodes/ep-snoring-script.md); voices picked by the owner the same day (snore A, Kadian B, producer A).
# The voices live in the owner's second ElevenLabs account (Keychain service "elevenlabs2"):
#   ELEVENLABS_API_KEY=$(security find-generic-password -a "$USER" -s elevenlabs2 -w) ../kit/run.sh voices
KEVIN = 'eRcsJdPMOM0mtGC03ul7'     # the hero, always Jamaican
KADIAN = 'WYVniJaavJI7evLoE5Xn'    # Audia (Jamaican, Voice Library), new to the series
PRODUCER = 'QD0DF22O6Twznwp3J7yr'  # The Bushman (Jamaican, Voice Library), new to the series
JA = '[strong Jamaican accent, thick patois, '
LINES = {
 'snore': (KEVIN, '[inhales with a loud rattling snore] Kkkhhhhrrrrrr... [exhales through lips] Phhhhewwwww...'),   # the signature: shouts.py cuts it into the breath in and the breath out
 'h0': (KEVIN, JA + 'deeply offended] Mi? ... Mi nuh SNORE!'),
 'h5': (KEVIN, JA + 'sleepy, slow, encouraging] Nearly... dere.'),
 'h9': (KEVIN, JA + 'sleepy, slow, polite train announcer] Mind... di gap.'),
 's12': (KEVIN, '[strong Jamaican accent, snoring in, rising, rumbling] BOMMMMM-BOOO... [explosive exhale, very loud] CLAAAAAAAAAT!'),
 's21': (KEVIN, '[strong Jamaican accent, blissful, deeply relieved sigh] Ahhhhh... bomboclaat.'),
 'hE': (KEVIN, JA + 'bright, refreshed, curious] Wah? Who mek dat noise?'),
 'hZ': (KEVIN, '[strong Jamaican accent, sleepy, slow mumble, content] Mmm... mi nuh snore.'),
 'ka12': (KADIAN, '[Jamaican accent, worried, hushed] Him... stop?'),
 'kaE': (KADIAN, '[strong Jamaican accent, sleepy, soft, loving] Go back a sleep, baby.'),
 'pr12': (PRODUCER, '[strong Jamaican accent, cool, impressed, slow] Dat a di one.'),
}
SFX = {   # reused ambience sits in audio/ too (amb_night_sea, amb_hill, amb_wind, amb_room)
 'van_bend': ('thin metal and wood walls of a camper van creaking and bending inwards, cartoon rubber stretch', 1.5),
 'van_pop': ('a big rubber balloon inflating fast and stretching tight, comic, with rattling cutlery', 1.4),
 'sail': ('a big canvas sail snapping full of wind with a loud whump, ropes creaking', 1.4),
 'train_in': ('a small old steam train rushing into a tunnel very fast, sucked in with a whoosh, wheels rattling', 1.5),
 'train_out': ('a small old steam train shooting out of a tunnel backwards, comic whistle toot and clattering wheels', 1.5),
 'foam': ('many foam panels ripping off a wall and flying away in a huge gust of wind, flapping', 1.6),
 'glass_wob': ('a big sheet of glass wobbling like jelly, deep comic wobble', 1.4),
 'ink': ('a quill pen scratching quickly on old parchment, paper rustling', 1.6),
 'ships': ('wooden sailing ships creaking and bumping into each other, soft wooden knocks, bells', 1.8),
 'lava': ('an erupting volcano, deep roar, lava bubbling and spitting', 5.0),
 'fizz': ('a huge fire being blown out all at once, big whoosh then a long hiss of steam', 2.2),
 'town_sigh': ('a big crowd of sleepy people sighing happily together, one long relaxed ahhh', 1.8),
 'sheets': ('many people quickly sitting up in bed, blankets and sheets rustling, bed springs creaking', 1.3),
}
