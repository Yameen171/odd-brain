#!/usr/bin/env bash
# Installs everything needed to make a video on a fresh machine.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -x node_modules/.bin/remotion ] || npm ci
D="$HOME/.cache/kokoro"; mkdir -p "$D"
[ -d "$D/venv" ] || python3 -m venv "$D/venv"
"$D/venv/bin/pip" -q install kokoro-onnx soundfile
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
mkdir -p "$D/timed"; [ -s "$D/timed/model.onnx" ] || { curl -sSfL -o "$D/timed/m.part" https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped/resolve/main/onnx/model.onnx; mv "$D/timed/m.part" "$D/timed/model.onnx"; } # same voice, reports word times
for f in voices-v1.0.bin; do [ -s "$D/$f" ] || { curl -sSfL -o "$D/$f.part" "$B/$f"; mv "$D/$f.part" "$D/$f"; }; done
# Animation references, pinned to reviewed versions. Read them for ideas and technique; our own look stays.
R="$HOME/.cache/odd-brain-refs"; mkdir -p "$R" "$HOME/.claude/skills"
get() { # repo commit
  local d="$R/$(basename "$1")"
  [ "$(git -C "$d" rev-parse HEAD 2>/dev/null)" = "$2" ] && return
  rm -rf "$d"; git init -q "$d"; git -C "$d" remote add origin "https://github.com/$1"
  git -C "$d" config remote.origin.promisor true; git -C "$d" config remote.origin.partialclonefilter blob:none
  git -C "$d" sparse-checkout set --no-cone '/*' '!/styles/*/demo/' '!/styleboard/' '!/docs/' '!/assets/' '!/media/' '!/packages/' '!/iart-showcase.gif' '!/benchmarks/' '!/styles/*/poster.jpg'
  git -C "$d" fetch -q --depth 1 --filter=blob:none origin "$2"; git -C "$d" checkout -q FETCH_HEAD
}
get lemomo-ai/lemo-opuscar 439b98af08b04400f8fd8a8dd19cd773c0c96532 &
get JohnHeibel/ClaudeAnimationBase 0ac8bf2b31942376cb6b8c4074715595d512acd2 &
get iart-ai/motion-skills eaa73411fc299ef205c89ada88f0d74f018378d1 &
get bangtutorial/bang-motion 2383b228dca8497b6d046f7c215ceeb969b79c8a &
get alchaincyf/huashu-art-motion c55891be984aed48fa687809f2e3859382e2cf8d &
get alchaincyf/huashu-motion eae3d7ff7195b03eba2c386e9c5f163696abc28e &
get lottiefiles/motion-design-skill d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb &
get DietrichGebert/ponytail c01848810e995f356b91dfcf5d1d24fa8c5dda67 &
get remotion-dev/skills 82b4a2d87e24bab5384976b91a8aa2ed3da4162a &
wait
# Remotion's own skills, so both Claudes have the same ones whatever is installed on their account
for k in best-practices captions docs elements markup multimedia render; do cp -r "$R/skills/skills/remotion-$k" "$HOME/.claude/skills/"; done
cp -r "$R/ponytail/skills/ponytail" "$HOME/.claude/skills/"
echo ready
