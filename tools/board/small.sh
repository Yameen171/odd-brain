#!/bin/bash
# Small copies of finished videos for the phone app (GitHub Pages serves them as real videos, so an iPhone plays them): small.sh [how many]
# Soonest first. Drops a copy two days after its day. Names that are live go in watchable.txt, which make.py reads.
R=/home/user/odd-brain; S=/tmp/claude-0/s/237804757908/scratchpad; A=$S/app; cd $R; exec 8>$S/small.lock; flock -n 8 || exit 0; mkdir -p $A/v; n=0
want=$(python3 - <<'P'
import glob,datetime,os
d0=datetime.date(2026,12,30); t=datetime.datetime.now(datetime.timezone.utc).date(); k=max(0,(t-d0).days-1)
L=[]
def tik(a,b):
    for i in range(a,b):
        for n in range(16+i*15,31+i*15):
            f=glob.glob(f'videos/{n:03d}-*/video.mp4'); L.extend([(f'{n:03d}',f[0])] if f else [])
tik(k+1,k+2)  # today first, today's Shorts, then the stories, then the coming days, then yesterday
import csv
L+=[(r['video'],glob.glob(f"videos/{r['video']}-*/video.mp4")[0]) for r in csv.DictReader(open('data/shorts.csv')) if r['date']==t.isoformat()]
for i in range(k+1,k+40):
    s=glob.glob(f'videos/story-{i+1:02d}-*/video.mp4'); L+=[(f's{i+1:02d}',s[0])] if s else []
tik(k+2,k+40); tik(k,k+1)
L[:0]=[('i'+f.split('/')[1][:3],f) for f in sorted(glob.glob('second/*/video.mp4'))[-15:]]  # In Deep Trouble
print('\n'.join(' '.join(x) for x in dict.fromkeys(L)))
P
)
while read -r a f; do [ -n "$a" ] || continue; [ $n -ge ${1:-3} ] && break; o=$A/v/$a.mp4; [ -s $o ] && [ $o -nt $f ] && continue
  case $a in s*) v="scale=960:-2,fps=30"; q=30;; *) v="scale=720:-2"; q=28;; esac
  nice -n 15 ffmpeg -v error -y -i $f -vf $v -c:v libx264 -preset veryfast -crf $q -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart $S/small-tmp.mp4 </dev/null && mv $S/small-tmp.mp4 $o && n=$((n+1)); done <<< "$want"
for o in $A/v/*.mp4; do b=$(basename $o .mp4); grep -q "^$b " <<< "$want" || rm -f $o; done
cd $A; git add -A v; git diff --cached --quiet || { git commit -qm "Small copies of finished videos for the phone app

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01N1CWbdgU8zp14icwDA1Tyu"; git push -q origin app && sleep 100; }
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/app)" ] && ls v | sed 's/.mp4//' > $S/watchable.txt; wc -l < $S/watchable.txt
