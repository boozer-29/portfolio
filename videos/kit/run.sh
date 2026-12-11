#!/bin/bash
# Polygram episode pipeline. Run from an episode folder:  ../kit/run.sh <step> [args]
#   voices [keys]   generate missing voice lines + SFX from lines.py (existing files are kept), then the episode's shouts.py if it has one
#   timeline        lock the timing from story.py -> timeline.json (asserts no overlaps / overruns), then build
#   build           ep.js = kit engine + the episode's chars.js, sets.js, shots_*.js, look.js
#   mix             the episode's audio.py -> mix.wav, stems, dialogue.json
#   captions        Scribe the mix, retime/pin caption words, rebuild, per-frame caption check   (gate: ERRORS: 0)
#   check           solidity: nothing passes through a body, car or prop                        (gate: TOTAL 0)
#   test t1 t2 ...  render single frames to test/ (GPU)
#   render          fresh full render to frames/ (captions must be final first: the page reads dialogue.json at start-up)
#   encode          frames + mix.wav -> ../polygram-<slug>-1080p.mp4 (no -shortest: it drops the last frame)
#   qa              full QA on the MP4                                                           (gate: ALL CHECKS PASSED)
#   phone           720p phone copy under 30 MB -> <slug>_phone_copy.mp4
#   all             timeline mix captions check render encode qa phone, stopping at the first failed gate (voices must exist)
set -e
K="$(cd "$(dirname "$0")" && pwd)"; PY=/opt/homebrew/bin/python3
SLUG="$(basename "$PWD")"; SLUG="${SLUG%-src}"; MP4="../polygram-$SLUG-1080p.mp4"
[ -f story.py ] || { echo "run this from an episode folder (there is no story.py here)"; exit 1; }
key() { [ -n "$ELEVENLABS_API_KEY" ] || export ELEVENLABS_API_KEY=$(security find-generic-password -a "$USER" -s elevenlabs -w); }
gate() { echo "$1" | tail -${3:-14}; echo "$1" | grep -q "$2" || { echo "STOPPED: '$2' not reached"; exit 1; }; }
step() { case "$1" in
  voices) key; shift; $PY "$K/audio/voices.py" "$@"; if [ -f shouts.py ]; then $PY shouts.py; fi ;;
  timeline) $PY "$K/audio/timeline.py"; "$K/tools/build.sh" ;;
  build) "$K/tools/build.sh" ;;
  mix) $PY audio.py | tail -40 ;;
  captions) key; ffmpeg -v error -y -i mix.wav -b:a 128k _stt.mp3
    curl -sS -H "xi-api-key: $ELEVENLABS_API_KEY" -F model_id=scribe_v1 -F timestamps_granularity=word -F file=@_stt.mp3 https://api.elevenlabs.io/v1/speech-to-text -o mix_stt.json; rm -f _stt.mp3
    $PY "$K/audio/fix_spans.py" | tail -40; "$K/tools/build.sh"; node "$K/tools/capcheck.js"
    gate "$($PY "$K/audio/verify_captions.py")" "^ERRORS: 0$" ;;
  check) gate "$(node "$K/tools/collide.js" 0.1)" "^TOTAL 0$" ;;
  test) shift; GPU=1 TDIR="${TDIR:-test}" node "$K/tools/render.js" test "$@" ;;
  render) NF=$($PY -c "import json; print(round(json.load(open('timeline.json'))['DUR'] * 30))"); rm -rf frames; mkdir frames
    GPU=1 node "$K/tools/render.js" all 0 "$NF" frames | tail -3; [ "$(ls frames | wc -l | tr -d ' ')" = "$NF" ] || { echo "STOPPED: frames missing"; exit 1; }; echo "$NF frames" ;;
  encode) ffmpeg -v error -y -framerate 30 -i frames/%05d.jpg -i mix.wav -c:v libx264 -preset medium -crf 19 -c:a aac -b:a 256k -movflags +faststart "$MP4"; echo "$MP4" ;;
  qa) key; gate "$($PY "$K/audio/qa_final.py" "$MP4" frames)" "ALL CHECKS PASSED" 40 ;;
  phone) ffmpeg -v error -y -i "$MP4" -vf scale=720:1280 -c:v libx264 -preset slow -b:v 2200k -maxrate 2700k -bufsize 5400k -c:a aac -b:a 128k -movflags +faststart "${SLUG}_phone_copy.mp4"
    S=$(stat -f%z "${SLUG}_phone_copy.mp4"); echo "${SLUG}_phone_copy.mp4 $((S / 1048576)) MB"; [ "$S" -lt 31457280 ] || { echo "STOPPED: phone copy over 30 MB"; exit 1; } ;;
  all) for s in timeline mix captions check render encode qa phone; do echo "== $s"; step "$s"; done ;;
  *) sed -n '2,15p' "$0"; exit 1 ;;
esac; }
step "$@"
