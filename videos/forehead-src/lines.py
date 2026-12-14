# "What if your forehead doubled every day?" — every voice line. Script approved 2026-12-14 (episodes/ep-forehead-script.md).
# The voices live in the owner's second ElevenLabs account (Keychain service "elevenlabs2"):
#   ELEVENLABS_API_KEY=$(security find-generic-password -a "$USER" -s elevenlabs2 -w) ../kit/run.sh voices
KEVIN = 'eRcsJdPMOM0mtGC03ul7'     # the hero, always Jamaican: every take starts with the accent tag (MASTER_PROMPT 2)
SHANICE = 'Hf0cZuGYklGKWmv9iCpV'   # Magnal (Jamaican, Voice Library), new to the series; the owner is choosing between her and Audia WYVniJaavJI7evLoE5Xn (audio_cand/)
OFFICER = 'L3Rbw2x926dWSn7JEgHO'   # Ken Tucker (Jamaican, Voice Library), new to the series; the owner is choosing between him and Damian ow5u3b7AdwE1YZU3Bpkt (audio_cand/)
JA = '[strong Jamaican accent, thick patois, '
LINES = {   # cue -> (voice id, text). Tags stay short: long stage directions get read aloud (MASTER_PROMPT 9.28)
 'h0': (KEVIN, JA + 'confident, expert] Four finger pon yuh forehead. If dem fit, yuh safe.'),   # "yuh normal" was misheard as "you know them all"
 'h4': (KEVIN, JA + 'pleased, proud] Mi photograph well, yuh know.'),
 'h6': (KEVIN, JA + 'proud, cheerful] Come back Friday. Mi do fish.'),
 'h9': (KEVIN, JA + 'low voice, curious] Who win di fight? Who win?'),
 's12': (KEVIN, '[strong Jamaican accent, struggling to hold still, strained groan] Mmmmm... bomboclaaat...'),   # Day 12, trying not to move his face
 'h18': (KEVIN, JA + "polite, cheerful] Goin' up."),
 's31': (KEVIN, JA + 'quiet, worried] Bomboclaat.'),   # Day 31: cut at 0.70 s, in the silence before "claat", so the black lands mid-word
 'sh2': (SHANICE, '[strong Jamaican accent, awkward, sweet, lying] Yuh can barely notice it!'),
 'shEnd': (SHANICE, '[strong Jamaican accent, proud, warm] See? Barely notice it.'),
 'of4': (OFFICER, '[strong Jamaican accent, deadpan, satisfied] Mmm. Good likeness.'),
}
SFX = {
 'shh': ('a big outdoor crowd of people all shushing loudly together at once, one long shhhh', 1.5),
}
