#!/bin/bash
# Small copies of finished videos for the phone app (GitHub Pages serves them as real videos, so an iPhone plays them): small.sh [how many]
# Soonest first. Drops a copy two days after its day. Names that are live go in watchable.txt, which make.py reads.
R=/home/user/odd-brain; S=/tmp/claude-0/s/237804757908/scratchpad; A=$S/app; cd $R; exec 8>$S/small.lock; flock -n 8 || exit 0; mkdir -p $A/v; n=0
want=$(python3 - <<'P'
import glob,datetime,os
d0=datetime.date(2026,12,30); t=datetime.datetime.now(datetime.timezone.utc).date(); k=max(0,(t-d0).days-1)
L=[]
for i in range(k,k+40):
    s=glob.glob(f'videos/story-{i+1:02d}-*/video.mp4'); L+=[(f's{i+1:02d}',s[0])] if s else []
for i in range(k,k+40):
    for n in range(16+i*15,31+i*15):
        f=glob.glob(f'videos/{n:03d}-*/video.mp4'); L+=[(f'{n:03d}',f[0])] if f else []
print('\n'.join(' '.join(x) for x in L))
P
)
while read -r a f; do [ -n "$a" ] || continue; [ $n -ge ${1:-3} ] && break; o=$A/v/$a.mp4; [ -s $o ] && [ $o -nt $f ] && continue
  case $a in s*) v="scale=1280:-2,fps=30";; *) v="scale=720:-2";; esac
  nice -n 15 ffmpeg -v error -y -i $f -vf $v -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart $S/small-tmp.mp4 </dev/null && mv $S/small-tmp.mp4 $o && n=$((n+1)); done <<< "$want"
for o in $A/v/*.mp4; do b=$(basename $o .mp4); grep -q "^$b " <<< "$want" || rm -f $o; done
cd $A; git add -A v; git diff --cached --quiet || { git commit -qm "Small copies of finished videos for the phone app

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01N1CWbdgU8zp14icwDA1Tyu"; git push -q origin app && sleep 100; }
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/app)" ] && ls v | sed 's/.mp4//' > $S/watchable.txt; wc -l < $S/watchable.txt
