# "What if your sound system bass doubled every day?" — every voice line. Script approved 2026-12-14 (episodes/ep-bass-script.md).
# The voices live in the owner's second ElevenLabs account (Keychain service "elevenlabs2"):
#   ELEVENLABS_API_KEY=$(security find-generic-password -a "$USER" -s elevenlabs2 -w) ../kit/run.sh voices
KEVIN = 'eRcsJdPMOM0mtGC03ul7'   # the hero, always Jamaican: every take starts with the accent tag (MASTER_PROMPT 2)
IVY = 'mrDMz4sYNCz18XYFpmyV'     # Granny Ivy: Nicole (Jamaican, Voice Library), directed to play 90; new to the series
JA = '[strong Jamaican accent, thick patois, '
LINES = {   # cue -> (voice id, text). Tags stay short: long stage directions get read aloud (MASTER_PROMPT 9.28)
 'h0': (KEVIN, JA + 'wounded, proud] Everybody seh mi music too loud. Mi only have one box.'),
 'wait': (KEVIN, JA + 'excited, sly] Wait fi it...'),             # the signature, before every BWOOOM
 'wait12': (KEVIN, JA + 'slow, suspenseful, clear] Wait... fi... it...'),   # Day 12, the pause beat
 'h16': (KEVIN, JA + 'calm, professional] Salted?'),
 'hEnd': (KEVIN, '[strong Jamaican accent, horrified] Granny... no!'),
 's8': (KEVIN, JA + 'shivering, vibrating voice, shouting] BOMBOCLA-A-A-A-AAT!'),   # his voice wobbles in the bass
 's24': (KEVIN, JA + 'amazed, sing-song] Bombo-claat! ...Yuh welcome.'),
 'g1': (IVY, '[elderly, croaky, slow, confused] Eh? ...Is it on yet?'),     # owner picked this take (C) on 2026-12-14
 'gEnd': (IVY, '[elderly, croaky, slow, confused] Eh? ...Is it on yet?'),   # the same words on purpose: the callback
}
# ambience beds (every scene has one with life in it: no dead air) and effects. The bass, thumps, plate hops and bricks' clacks are synthesised in audio.py
SFX = {
 'amb_veranda': ('a sunny Caribbean morning in a quiet lane, tropical birds, a distant rooster, people chatting far away', 7),
 'amb_room': ('an old lady snoring softly in an armchair, a mantel clock ticking in a cosy living room', 7),
 'amb_wedding': ('an outdoor garden wedding reception, guests chatting and laughing, glasses clinking, birds', 7),
 'amb_pool': ('an indoor swimming championship, an excited cheering crowd, splashing water, whistles', 7),
 'amb_jail': ('a big crowd of men cheering, whooping and dancing at an outdoor party, clapping', 7),
 'amb_farm': ('a sunny dairy farm, cows mooing gently, birds, a light breeze, a cowbell', 7),
 'amb_pisa': ('a busy sunny tourist square in Italy, many people chatting, camera shutters, pigeons', 7),
 'amb_snow': ('soft cold winter wind with gently falling snow, very quiet', 8),
 'china_smash': ('a porcelain plate smashing on a wooden floor, one clean crash, small pieces scattering', 1.5),
 'cup_smash': ('a small teacup falling and shattering on a wooden floor, delicate', 1.5),
 'gasp': ('a crowd of wedding guests gasping in shock all together', 1.5),
 'water_up': ('a huge body of water whooshing up out of a swimming pool, a giant wet swell', 2.5),
 'water_down': ('a gigantic wave of water crashing down, an enormous splash, dripping afterwards', 3),
 'wall_fall': ('a large brick wall collapsing, hundreds of bricks tumbling down', 3),
 'cows_shake': ('several cows mooing in surprise with a fast vibrating trembling wobble', 2.5),
 'page': ('a large thick cardboard pop-up book page being opened slowly, paper creaking and folding', 1.5),
 'tourists_fall': ('a group of surprised tourists falling over together, yelps and soft thuds', 2),
 'knob': ('one firm click of a vintage amplifier volume knob', 0.5),
}
