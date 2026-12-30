#!/usr/bin/env bash
# tools/sheet.sh out.png cols Comp:t1,t2,... [Comp:t1,...]   contact sheet from one or more compositions, one bundle, times in seconds (60fps)
set -e
cd "$(dirname "$0")/.."; out=$1; cols=$2; shift 2; d=$(mktemp -d); npx remotion bundle src/index.ts --out-dir "$d/b" --log=error >/dev/null
k=0; for a in "$@"; do for s in $(echo "${a#*:}" | tr , ' '); do k=$((k+1)); echo "${a%%:*} $(python3 -c "print(round($s*60))") $(printf %04d $k)"; done; done > "$d/l"
xargs -P 4 -L 1 sh -c 'npx remotion still "$0/b" "$1" "$0/$3.png" --frame=$2 --scale=${SCALE:-0.33} --log=error >/dev/null || echo "failed $1 $2"' "$d" < "$d/l"
mkdir "$d/r"; for f in "$d"/*.png; do ffmpeg -v error -i "$f" -pix_fmt rgb24 "$d/r/${f##*/}"; done
n=$(ls "$d/r" | wc -l); rm -f "$out"; ffmpeg -v error -y -pattern_type glob -i "$d/r/*.png" -vf "tile=${cols}x$(( (n+cols-1)/cols ))" -frames:v 1 "$out"; rm -rf "$d"
