#!/bin/bash
# tools/hum.sh video.mp4 : an In Deep Trouble video must have the eerie sound under the voice. Dead silent pauses mean it was left out (happened to 017, 018 and 019 on 1 January).
n=$(ffmpeg -hide_banner -nostats -i "$1" -vn -af silencedetect=noise=-60dB:d=0.3 -f null - 2>&1 | grep -c silence_end)
if [ "$n" -gt 3 ]; then echo "NO EERIE SOUND in $1 ($n silent pauses)"; exit 1; fi; echo "eerie sound ok"
