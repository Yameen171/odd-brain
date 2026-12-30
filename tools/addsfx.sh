#!/bin/bash
# Put soft sound effects under the voice of a finished video, without rendering it again.
# usage: tools/addsfx.sh in.mp4 cues.json out.mp4   (cues.json: see tools/sfx.py; effects dip while the voice speaks)
set -e; P=~/.cache/kokoro/venv/bin/python; T=$(mktemp -d); H=$(dirname "$0")
ffmpeg -v error -y -i "$1" -vn -ac 2 -ar 48000 $T/voice.wav
$P $H/sfx.py campur "$2" $T/fx.wav --redam $T/voice.wav; $P $H/sfx.py ukur "$2" $T/fx.wav $T/voice.wav
$P $H/sfx.py campur "$2" $T/mix.wav --redam $T/voice.wav --gabung $T/voice.wav >/dev/null
ffmpeg -v error -y -i "$1" -i $T/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$3"; rm -r $T
