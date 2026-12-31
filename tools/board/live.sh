#!/bin/bash
# Keeps the phone app fresh every 5 minutes: numbers and film progress, then small copies of newly finished videos. Run it in the background.
cd "$(dirname "$0")"; while true; do ./update.sh "" "" >/dev/null 2>&1; ./small.sh 4 >/dev/null 2>&1 & sleep 300; done
