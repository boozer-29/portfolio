# "What if your forehead doubled every day?" — every voice line. Script approved 2026-12-14 (episodes/ep-forehead-script.md).
# The voices live in the owner's second ElevenLabs account (Keychain service "elevenlabs2"):
#   ELEVENLABS_API_KEY=$(security find-generic-password -a "$USER" -s elevenlabs2 -w) ../kit/run.sh voices
KEVIN = 'eRcsJdPMOM0mtGC03ul7'     # the hero, always Jamaican: every take starts with the accent tag (MASTER_PROMPT 2)
SHANICE = 'Hf0cZuGYklGKWmv9iCpV'   # Magnal (Jamaican, Voice Library), new to the series; picked by the owner 2026-12-14
OFFICER = 'L3Rbw2x926dWSn7JEgHO'   # Ken Tucker (Jamaican, Voice Library), new to the series; picked by the owner 2026-12-14
JA = '[strong Jamaican accent, thick patois, '
LINES = {   # cue -> (voice id, text). Tags stay short: long stage directions get read aloud (MASTER_PROMPT 9.28)
 'h0': (KEVIN, JA + 'confident, expert] Four finger pon yuh forehead. If dem fit, yuh safe.'),   # "yuh normal" was misheard as "you know them all"
 'h4': (KEVIN, JA + 'pleased, proud] Mi photograph well, yuh know.'),
 'h6': (KEVIN, JA + 'proud, cheerful] Come back Friday. Mi do fish.'),
 'h9': (KEVIN, JA + 'low voice, curious] Who win di fight? Who win?'),
 's12': (KEVIN, '[strong Jamaican accent, struggling to hold still, strained groan] Mmmmm... bomboclaaat...'),   # Day 12, trying not to move his face
 'h18': (KEVIN, JA + "polite, cheerful] Goin' up."),
 's31': (KEVIN, JA + 'quiet, worried] Bomboclaat.'),   # Day 31: the hair leaves on "claat"
 'hE': (KEVIN, JA + 'calm, polite, cheerful] Same time tomorrow.'),   # the closing line, after the hair has landed again (owner: the first ending cut off too abruptly)
 'sh2': (SHANICE, '[strong Jamaican accent, awkward, sweet, lying] Yuh can barely notice it!'),
 'shEnd': (SHANICE, '[strong Jamaican accent, proud, warm] See? Barely notice it.'),
 'of4': (OFFICER, '[strong Jamaican accent, deadpan, satisfied] Mmm. Good likeness.'),
}
SFX = {   # places and gags. Ambience reused from earlier episodes sits in audio/ too (amb_office, amb_mountain, walla_cheer)
 'shh': ('a big outdoor crowd of people all shushing loudly together at once, one long shhhh', 1.5),
 'shing': ('one bright magical cartoon sparkle shine, a long glossy metallic shiiing that slides up and glints at the end', 1.3),
 'tape': ('a steel tape measure blade shooting out fast, metallic zip rattle and a small clack', 0.8),
 'printer': ('a small photo printer feeding out one sheet of paper in little jerks, whirring motor', 1.5),
 'shutter': ('one studio camera shutter click with a big flash pop and recharge whine', 1.2),
 'sizzle': ('chicken sizzling loudly on a hot grill, spitting fat, close up', 4.0),
 'amb_jerk': ('busy roadside food stand in the sunny countryside, cheerful people chatting and laughing in a queue, birds, no music', 8.0),
 'kungfu': ('old 1970s kung fu film fight, big exaggerated whoosh and punch smack hits, scratchy vintage film sound, no music, no voices', 3.0),
 'crumple': ('a big sheet of paper being crumpled quickly', 0.8),
 'amb_cinema': ('outdoor film night in a field at night, a crowd of people murmuring and giggling, crickets, popcorn rustling, no music', 8.0),
 'amb_cricket': ('tense cricket match crowd outdoors, low murmuring voices waiting, a few claps, birds, no music', 7.0),
 'mosquito': ('one mosquito buzzing very close, whining, landing and buzzing again', 4.0),
 'bat': ('one cricket bat hitting a cricket ball hard, a clean wooden crack', 0.6),
 'tumble': ('a group of men yelling and laughing in surprise as they tumble over soft bouncing waves, cartoon boings', 2.0),
 'amb_hill': ('quiet grassy hilltop at sunset, evening crickets, soft breeze, a few birds, distant voices of a village', 8.0),
 'skitter': ('a small furry thing scampering fast through dry grass, getting closer', 2.2),
}
