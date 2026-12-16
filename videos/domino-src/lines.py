# "What if your domino slam doubled every day?" — every voice line and SFX prompt. ../kit/run.sh voices generates the missing ones (existing files are kept).
# Script approved 2026-12-11 (episodes/ep-domino-script.md). Side voices are new to the series, added from the Voice Library on 2026-12-11.
KEVIN = 'eRcsJdPMOM0mtGC03ul7'   # the hero, always Jamaican: every take starts with the accent tag (MASTER_PROMPT 2)
PEARLINE, DESMOND, DRIVER, PASTOR, ANNOUNCER = 'dbMRkYguN03D7S4YMnqO', 'SpRW2POSc7NSHo2Dtnex', 'GLpuYaUYNnusyOVvP3PM', 'Jy39MnmC4E0kAZQ1uBFi', 'FQgUPi4jH6bRiCxESMYg'
JA = '[strong Jamaican accent, thick patois, '
LINES = {   # cue -> (voice id, text)
 # Kevin: 8 lines
 'h0': (KEVIN, JA + 'proud, deadpan, to camera, like a confession] Mi a di worst domino player inna Jamaica... But mi slam di hardest.'),
 'h1': (KEVIN, JA + 'smug, blowing on his fingers, cool] Yuh see dat? Pure skill.'),
 'h5': (KEVIN, JA + 'annoyed, blaming the furniture, kissing his teeth] Cho! Di table weak.'),
 'h8': (KEVIN, JA + 'small voice, squashed under a pile of people, embarrassed] ...Sorry, driva.'),
 'h11': (KEVIN, JA + 'hand on heart, solemn, sincere, a little guilty] Him did love domino, Pastor.'),
 'h18': (KEVIN, JA + 'deadpan, flat, looking at a river of coffee beans, dry pun] Well... it ground now.'),
 'h26': (KEVIN, JA + 'shouting across water, stretching, desperate, still in the game] Pass mi di double six!'),
 'hEnd': (KEVIN, JA + 'deadpan, stunned, quiet, betrayed] ...Him neva even slam it.'),
 # Kevin: the signature slam (3 takes so no two are identical) and the wind-up hum
 'pap1': (KEVIN, JA + 'one sharp short bark as he slams a domino, explosive, confident] PAP!'),
 'pap2': (KEVIN, JA + 'one sharp short bark, slamming a domino even harder, gritted teeth] PAP!'),
 'pap3': (KEVIN, JA + 'one huge short bark, slamming a domino with his whole body, roaring] PAP!'),
 'hum14': (KEVIN, JA + 'concentrating very hard, tense, one long steady hum] Hmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm...'),   # the Day 14 pause beat: a long held hum
 'hum': (KEVIN, JA + 'concentrating, tense, humming] Hmmmmmmmmmmmm...'),
 # Kevin: 2 shouts, new deliveries (MASTER_PROMPT 2: voiced, never pitch-shifted)
 's14': (KEVIN, JA + 'speaking in exaggerated slow motion, deep, stretched out, every syllable dragged, being blown backwards] Bommm... booooo... claaaat.'),
 's18': (KEVIN, JA + 'shouting, very loud, long] BOMBOCLAAAAAT!'),
 # Miss Pearline: the running "Play di ting!" (varied each time)
 'p1': (PEARLINE, '[Jamaican auntie, unimpressed, kisses her teeth first, sharp] Tchuups. Play di ting!'),
 'p22': (PEARLINE, '[Jamaican auntie, out of breath, dragging a heavy table, fed up] Play di ting!'),
 'p26': (PEARLINE, '[Jamaican auntie, shouting across the sea, furious, very loud] PLAY DI TING!'),
 # one-offs
 'drv': (DRIVER, '[Jamaican bus driver, shouting, wrestling the steering wheel, outraged] WHO A SLAM BACK DEH?!'),
 'pst': (PASTOR, '[Jamaican pastor, scandalised, booming, at a funeral wake] Have some respect!'),
 'ann': (ANNOUNCER, '[retro arcade fighting game announcer, huge, booming, echoing, hyped] BOMBO... CLAT! K.O.!'),
 'dEnd': (DESMOND, '[very old Jamaican man, quiet, calm, completely deadpan, barely moving his lips] Six love.'),
}
# ambience beds + SFX (ElevenLabs sound generation): name -> (prompt, seconds). Every scene has a bed with voices in it (no dead air)
SFX = {
 'slam': ('a domino tile slammed hard onto a wooden table, a sharp loud crack, tiles rattling', 1.2),
 'slam_big': ('a domino slammed so hard it sounds like a gunshot and a thunderclap, wood cracking, a deep boom', 2),
 'amb_beach': ('a Caribbean beach in the late afternoon, gentle waves, seagulls, people chatting and laughing at a domino table, distant reggae', 7),
 'amb_bus': ('inside a busy Jamaican city bus, diesel engine, passengers chatting, a conductor calling stops, horns outside', 6),
 'amb_wake': ('a Jamaican nine-night wake in a church hall, people chatting quietly, a hymn being sung softly, plates and cutlery', 7),
 'amb_airport': ('an airport tarmac, jet engines idling, a radio crackling with air traffic control, wind', 7),
 'amb_mountain': ('a misty mountain coffee farm, birds, a breeze through bushes, a farmer whistling far away', 7),
 'amb_square': ('a busy Kingston city square, traffic, street vendors calling, car horns, people talking', 6),
 'amb_coast': ('a coast road by the sea, waves, wind, distant car alarms and people shouting', 6),
 'amb_night_sea': ('calm sea at night, small waves lapping, crickets far away, a gentle breeze', 8),
 'table_snap': ('a wooden table snapping in half, a loud crack, then dominoes clattering and splashing into the sea', 2.5),
 'bus_wheelie': ('a bus suspension slamming down, the engine roaring as the bus lifts onto its back wheels, passengers screaming', 3),
 'candles_out': ('a sudden whoosh blowing out many candles at once, plates and cutlery crashing, a picture frame falling flat', 2.5),
 'jet_blast': ('a massive jet engine blast of wind, suitcases bursting open, clothes flapping, a deep roar', 4),
 'bean_river': ('a landslide of millions of coffee beans pouring down a mountain like a river, a huge rushing rattle', 4),
 'ko_hit': ('a retro arcade fighting game knockout hit, chunky 8-bit impact, metal bending', 2),
 'quake_split': ('the ground cracking open, a deep earthquake rumble, the sea rushing in', 4),
 'moon_boom': ('a deep cosmic boom rolling up into the sky, a long low rumble fading away', 4),
 'tik': ('a single domino placed very gently on a wooden table, one tiny soft click', 0.6),
}
