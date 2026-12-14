# "What if your sound system bass doubled every day?" — every voice line and SFX prompt. ../kit/run.sh voices generates the missing ones (existing files are kept).
KEVIN = 'eRcsJdPMOM0mtGC03ul7'   # the hero, always Jamaican: every take starts with the accent tag (MASTER_PROMPT 2)
JA = '[strong Jamaican accent, thick patois, '
LINES = {   # cue -> (voice id, text). Side characters are new voices from the Voice Library, never reused across episodes
 'h0': (KEVIN, JA + 'deadpan] TODO the hook, in patois.'),
 'h1': (KEVIN, JA + 'baffled] TODO Day 1 line.'),
 'h2': (KEVIN, JA + 'annoyed] TODO Day 2 line.'),
 'hEnd': (KEVIN, JA + 'tired] TODO the ending line.'),
}
# ambience beds + SFX (ElevenLabs sound generation): name -> (prompt, seconds). Every scene needs a bed with voices in it (no dead air)
SFX = {}
