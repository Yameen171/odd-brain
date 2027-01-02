#!/bin/bash
# rebuild the phone page and the app's live numbers: board.sh "what Claude G is doing" ["what Claude Y is doing"]
exec 7>/tmp/oddbrain-update.lock; flock -w 60 7  # one at a time
cd /home/user/odd-brain; S=/tmp/claude-0/s/237804757908/scratchpad
G="$1" Y="$2" python3 -c "
import json,os
p='tools/board/now.json';d=json.load(open(p))
if os.environ['G']:d['g']=os.environ['G']
if os.environ['Y']:d['y']=os.environ['Y']
json.dump(d,open(p,'w'),ensure_ascii=False,indent=1)"
[ -z "$1" ] || timeout 50 node tools/board/now.cjs "$1" >/dev/null 2>&1 7>&- &  # the live line, at once
[ -n "$(find data/public.json -mmin -25 2>/dev/null)" ] || timeout 80 python3 tools/board/public.py  # live TikTok numbers, at most about twice an hour
[ -d $S/appdata ] || git clone -q --depth 1 -b appdata "$(git remote get-url origin)" $S/appdata
python3 tools/board/make.py tools/board/now.json $S/board/index.html $S/appdata | cut -c1-90
cd $S/appdata && git fetch -q --depth 1 origin appdata && git reset -q --soft FETCH_HEAD; git add -A && git commit -qm "Live numbers for the phone app

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01N1CWbdgU8zp14icwDA1Tyu"; git push -q origin appdata && { echo app updated; [ -z "$1$2$FRESH" ] || timeout 40 node /home/user/odd-brain/tools/board/now.cjs fresh $(git rev-parse HEAD) >/dev/null 2>&1 7>&-; }
