#!/usr/bin/env bash
# tools/join.sh chapters_dir public/voice_dir/c out.mp4 [video kbit/s]
# joins chapter videos, adds each chapter's voice cut to its exact length, and compresses to fit GitHub's 100 MB limit
set -e
d=$1; voice=$2; out=$3; kb=${4:-1120}; w="$d/join"; mkdir -p "$w"; n=$(ls "$d" | grep -cE '^[0-9]+\.mp4$'); : > "$w/v"; : > "$w/a"
for i in $(seq 0 $((n-1))); do f=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$d/$i.mp4"); echo "file '$d/$i.mp4'" >> "$w/v"; echo "file '$w/$i.wav'" >> "$w/a"
  s=$(python3 -c "print($f/60)"); ffmpeg -v error -y -i "$voice$i.wav" -af "apad,atrim=0:$s,aresample=48000" -ac 2 "$w/$i.wav"; done
ffmpeg -v error -y -f concat -safe 0 -i "$w/a" -c copy "$w/voice.wav"
cap=$(python3 -c "print(int(93.5e6*8/$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$w/voice.wav")/1000-170))"); [ $kb -gt $cap ] && kb=$cap || true  # longer films get a slightly lower rate, so the file stays under 95 MB
x="-c:v libsvtav1 -preset 8 -b:v ${kb}k -g 300 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709"  # AV1 looked clearly better than x264 and x265 at this size; preset 8 takes 20 minutes, 5 over an hour, for almost the same sharpness
ffmpeg -v error -y -f concat -safe 0 -i "$w/v" -i "$w/voice.wav" $x -c:a aac -b:a 160k -movflags +faststart -shortest "$out"
ls -l "$out"
