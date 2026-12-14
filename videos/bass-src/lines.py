# "What if your sound system bass doubled every day?" — every voice line. Script approved 2026-12-14 (episodes/ep-bass-script.md).
# The voices live in the owner's second ElevenLabs account (Keychain service "elevenlabs2"):
#   ELEVENLABS_API_KEY=$(security find-generic-password -a "$USER" -s elevenlabs2 -w) ../kit/run.sh voices
KEVIN = 'eRcsJdPMOM0mtGC03ul7'   # the hero, always Jamaican: every take starts with the accent tag (MASTER_PROMPT 2)
IVY = 'mrDMz4sYNCz18XYFpmyV'     # Granny Ivy: Nicole (Jamaican, Voice Library), directed to play 90; new to the series
JA = '[strong Jamaican accent, thick patois, '
LINES = {   # cue -> (voice id, text). Tags stay short: long stage directions get read aloud (MASTER_PROMPT 9.28)
 'h0': (KEVIN, JA + 'wounded, proud] Everybody seh mi music too loud. Mi only have one box.'),
 'wait': (KEVIN, JA + 'excited, sly] Wait fi it...'),             # the signature, before every BWOOOM
 'wait12': (KEVIN, JA + 'very slow, tense, quiet] Wait... fi... it...'),   # Day 12, the pause beat
 'h16': (KEVIN, JA + 'calm, professional] Salted?'),
 'hEnd': (KEVIN, JA + 'tiny, scared] ...Granny, no.'),
 's8': (KEVIN, JA + 'shaking, shivering, shouting] Bo-o-om-bo-o-o-cla-a-aat!'),   # his voice wobbles in the bass
 's24': (KEVIN, JA + 'modest, pleased] Bomboclaat... Yuh welcome.'),
 'g1': (IVY, '[elderly, croaky, slow, confused] Eh? ...Is it on yet?'),     # owner picked this take (C) on 2026-12-14
 'gEnd': (IVY, '[elderly, croaky, slow, confused] Eh? ...Is it on yet?'),   # the same words on purpose: the callback
}
SFX = {}
