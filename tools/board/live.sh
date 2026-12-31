#!/bin/bash
# Keeps the phone app fresh every 2 minutes (the owner, 31 December): numbers and film progress, then small copies of newly finished videos.
# Start it with: setsid nohup tools/board/live.sh >/dev/null 2>&1 &   A second copy stops by itself.
cd "$(dirname "$0")"; exec 9>/tmp/oddbrain-live.lock; flock -n 9 || exit 0
(exec 8>/tmp/oddbrain-relay.lock 9>&-; flock -n 8 && while true; do node ./now.cjs relay >/dev/null 2>&1; sleep 10; done) &  # the live line in the app
while true; do timeout 100 ./update.sh "" "" >/dev/null 2>&1 9>&-; ./small.sh 4 >/dev/null 2>&1 9>&- & sleep 120 9>&-; done
