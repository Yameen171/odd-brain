#!/usr/bin/env bash
# Installs everything needed to make a video on a fresh machine.
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci
D="$HOME/.cache/kokoro"; mkdir -p "$D"
[ -d "$D/venv" ] || python3 -m venv "$D/venv"
"$D/venv/bin/pip" -q install kokoro-onnx soundfile
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "$D/$f" ] || { curl -sSfL -o "$D/$f.part" "$B/$f"; mv "$D/$f.part" "$D/$f"; }; done
echo ready
