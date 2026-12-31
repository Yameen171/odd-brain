#!/bin/bash
# Put a corrected voice (tools/resay.py) into a finished video without rendering it again, then the sound effects back on top.
# usage: tools/reswap.sh render.mp4 voice.wav out.mp4 [sfx.json]   (the picture comes from render.mp4 untouched; a finished video works too)
set -e; T=$(mktemp -d)
ffmpeg -v error -y -i "$1" -i "$2" -map 0:v -map 1:a -af apad -c:v copy -c:a pcm_s16le -shortest $T/v.mov
if [ -n "$4" ]; then "$(dirname "$0")/addsfx.sh" $T/v.mov "$4" "$3"
else ffmpeg -v error -y -i $T/v.mov -map 0 -c:v copy -c:a aac -b:a 192k -movflags +faststart "$3"; fi; rm -r $T
