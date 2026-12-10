# Polygram episode kit

One shared engine for every 2x.poly episode. An episode folder holds only what is unique to it; the kit holds the rest.

## Start an episode

```bash
python3 kit/new_episode.py <slug> "What if your <thing> doubled every day?"
cd <slug>-src
```

That writes a working three-day sample: one set, Kevin plus a side character, the title card, the stat card and four placeholder lines. Replace each file with the episode's own content:

| file | what it holds |
|---|---|
| `story.py` | title length and hook cue, the days (stat, comparison, captions, cues, length), `CUTS`, caption `PIN`s, `QA` expectations |
| `lines.py` | every voice take (Kevin always starts with the `[strong Jamaican accent, thick patois, …]` tag) and every SFX prompt |
| `chars.js` | `const S = {}`, `makeHero()` (Kevin, rig v2) and the episode's own characters/crowds |
| `sets.js` | the sets, each `S.<name> = { sc, key, hero, ... }` |
| `shots_1.js`, `shots_2.js` … | the shots in order: `shot(t0, t1, scene, camera, (lt, O) => {...}, { grade })`; `tS(day)` / `tE(day)` give a day's start/end |
| `look.js` | `TITLE` timing and `LOOK`: title words, accent colour, stat label, speaker names, grades, solids; optional `drawStat`, `drawTitle`, `styleBreak` |
| `audio.py` | speakers, lifts and filters per cue, the music bed (an unused track), ambience beds and SFX; then `finish()` |

## Run it

All steps run from the episode folder and stop at the first failed gate.

```bash
../kit/run.sh voices      # ElevenLabs: generates only the missing takes/SFX (existing files are kept)
../kit/run.sh timeline    # story.py -> timeline.json (asserts: captions fit, nothing overruns, no voices overlap), then build
../kit/run.sh check       # gate: collide TOTAL 0
../kit/run.sh test 2.0 9.5
../kit/run.sh mix         # audio.py -> mix.wav, stems, dialogue.json
../kit/run.sh captions    # Scribe + fix_spans + per-frame check; gate: ERRORS: 0
../kit/run.sh render      # fresh frames/ (captions must be final first)
../kit/run.sh encode      # ../polygram-<slug>-1080p.mp4
../kit/run.sh qa          # gate: ALL CHECKS PASSED
../kit/run.sh phone       # <slug>_phone_copy.mp4, under 30 MB
../kit/run.sh all         # timeline -> phone in one go
```

## What is where

- `engine/core.js`: renderer, materials, rig v2, faces, poses, animation helpers
- `engine/props.js`: generic props (phones, TVs, rings, sparkles, npc())
- `engine/shots.js`: camera, `shot()`, `hp()`, `talking()`, `resetRig()`
- `engine/frame.js`: captions, the default title card and stat card, grading, `renderFrame`, collide
- `tools/`: `build.sh`, `render.js`, `probe.js`, `collide.js`, `capcheck.js`, `dbg.js` (they work on the current folder)
- `audio/`: `voices.py`, `timeline.py`, `mixlib.py`, `fix_spans.py`, `verify_captions.py`, `snr_check.py`, `qa_final.py`

`ep.js`, `_steps.js` and `index.html` are build outputs (gitignored). Never edit them.

## Migrated so far

Only `hype-src` runs on the kit. It was proven against the pre-kit build:
- identical scene state at 313 sample times, cuts and flashes;
- identical timeline.json, captions_per_frame.json and dialogue.json;
- a bit-identical mix.wav;
- collide TOTAL 0 and qa_final ALL CHECKS PASSED.

The older folders (luck, laziness, wifi, drip2, mums-cooking, afro and the rest) are still standalone copies.
