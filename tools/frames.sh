#!/usr/bin/env bash
# tools/frames.sh CompositionId out.png 0 1.5 3 ...   contact sheet of moments (seconds), eight per row at most
set -e
cd "$(dirname "$0")/.."; id=$1; out=$2; shift 2
d=$(mktemp -d); npx remotion bundle src/index.ts --out-dir "$d/b" --log=error >/dev/null
printf '%s\n' "$@" | xargs -P 4 -I{} sh -c 'f=$(python3 -c "print(round({}*60))"); npx remotion still "$1/b" "$2" "$1/$(printf %06d $f).png" --frame=$f --scale=0.33 --log=error >/dev/null' _ "$d" "$id"
n=$(ls "$d"/*.png | wc -l); c=$(( n < 8 ? n : (n+1)/2 < 8 ? (n+1)/2 : 8 ))
mkdir "$d/r"; for f in "$d"/*.png; do ffmpeg -v error -i "$f" -pix_fmt rgb24 "$d/r/${f##*/}"; done # same pixel format first, or the sheet fails
ffmpeg -v error -y -pattern_type glob -i "$d/r/*.png" -vf "tile=${c}x$(( (n+c-1)/c ))" -frames:v 1 "$out"; rm -rf "$d"
