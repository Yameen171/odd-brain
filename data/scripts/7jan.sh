#!/usr/bin/env bash
# 147 again, 7 January: the first 147 (goosebumps songs) was too close to 134, so this is a new story. AGAIN=1 to record over it.
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/say7; mkdir -p $T; ~/.cache/kokoro/venv/bin/python tools/say.py $T/v$n am_michael "$@" >/dev/null && mv $T/v$n.wav public/ && mv $T/v$n.json src/ && echo "voice $n"; }
s 147 "This whale's been calling out for years. And nobody knows if anyone's ever answered." \
"They found it in nineteen eighty nine, on the American navy's microphones. The ones for catching submarines." \
"But this wasn't a submarine. It was a whale, and its voice was far too high. No other whale that they knew of sang up there." \
"So they followed it, year after year, right across the Pacific. And it was always by itself. And nobody's ever seen it." \
"And people heard about it, and it broke their hearts. They called it the loneliest whale in the world." \
"But then in twenty ten, two microphones, a long way apart, picked up that same strange call." pause:0.5 "So maybe it's not one whale." pause:0.3 "Maybe somebody answered."
