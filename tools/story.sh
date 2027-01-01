#!/usr/bin/env bash
# tools/story.sh Comp out n...   renders chapters Comp0..CompN (silent) into out/, one at a time; skips finished ones; a failed one gets a second go, and out/err.log says why
cd "$(dirname "$0")/.."; comp=$1; out=$2; shift 2; mkdir -p "$out"; rm -rf "$out/bundle"; npx remotion bundle src/index.ts --out-dir "$out/bundle" --log=error >/dev/null 2>>"$out/err.log" || { echo "FAILED bundle $comp $(date +%T)"; exit 1; }
for i in "$@"; do [ -s "$out/$i.mp4" ] || { r() { npx remotion render "$out/bundle" "$comp$i" "$out/tmp$i.mp4" --muted --concurrency=4 --log=error 2>>"$out/err.log"; }; { r || r; } && mv "$out/tmp$i.mp4" "$out/$i.mp4" && echo "$(date +%T) $i" || echo "FAILED $comp$i $(date +%T)"; }; done
rm -rf "$out/bundle"  # 2 GB each: they filled the disk on 31 December
