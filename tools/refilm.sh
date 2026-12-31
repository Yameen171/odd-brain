#!/bin/bash
# Put corrected chapter voices (tools/resay.py) into a finished story without rendering again. The picture is copied untouched.
# usage: tools/refilm.sh film.mp4 name out.mp4      (name is the folder in src/ and public/, such as monalisa)
set -e; T=$(mktemp -d); n=$(ls src/$2/c*.json | wc -l); sum=0; : > $T/l
for i in $(seq 0 $((n-1))); do f=$(python3 -c "import json;print(int(json.load(open('src/$2/c$i.json'))['total']*60))"); sum=$((sum+f))
  ffmpeg -v error -y -i public/$2/c$i.wav -af "apad,atrim=0:$(python3 -c "print($f/60)"),aresample=48000" -ac 2 $T/$i.wav; echo "file '$T/$i.wav'" >> $T/l; done
v=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 "$1"); [ "$v" = $sum ] || { echo "film has $v frames, the chapters make $sum: nothing written"; exit 1; }
ffmpeg -v error -y -f concat -safe 0 -i $T/l -c copy $T/v.wav; ffmpeg -v error -y -i "$1" -i $T/v.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -movflags +faststart "$3"; rm -r $T; ls -l "$3"
