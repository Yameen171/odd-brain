# After queue3: join skyscraper, Mona Lisa, 1 Jan TikToks, London Bridge, Pisa, molasses. Rerunnable, skips finished files.
cd /home/user/odd-brain; T=/tmp/claude-0/s/237804757908/scratchpad
ok() { until npx tsc --noEmit >/dev/null 2>&1; do sleep 15; done; }
tik() { local c d; while read -r c d; do fix; [ -z "$c" ] || [ -f videos/$d/video.mp4 ] || { ok; rm -f $T/part.mp4; npx remotion render src/index.ts $c $T/part.mp4 --log=error --concurrency=4 </dev/null >/dev/null 2>$T/err.txt && mv $T/part.mp4 videos/$d/video.mp4 && echo "TIK $d $(date +%T)" || { echo "FAILED $d"; tail -3 $T/err.txt; }; }; done < $1; }
join() { [ $(ls $T/$1/[0-9]*.mp4 | wc -l) = $4 ] && [ ! -f $T/joined-$1 ] && tools/join.sh $T/$1 $2 $3 1120 >/dev/null 2>&1 && touch $T/joined-$1 && echo "JOINED $1 $(date +%T)"; }
film() { [ -f $T/joined-$2 ] && return; for i in $(seq 0 $5); do [ -s $T/$2/$i.mp4 ] && continue; fix; ok; tools/story.sh $1 $T/$2 $i 2>/dev/null; done; join $2 $3 $4 $(($5+1)); }
# re-renders after a last check: lines "Comp dir" in fix.txt, saved to $T/fix-<dir>.mp4 until checked
fix() { local c d; while read -r c d; do [ -z "$c" ] || [ -f $T/fix-$d.mp4 ] || { npx remotion render src/index.ts $c $T/part.mp4 --log=error --concurrency=4 </dev/null >/dev/null 2>$T/err.txt && mv $T/part.mp4 $T/fix-$d.mp4 && echo "FIX $d $(date +%T)"; }; done < $T/fix.txt; }
while pgrep -f "remotion render" >/dev/null; do sleep 5; done; tik $T/todo1jan.txt; film Mona story3 public/monalisa/c videos/story-03-monalisa/video.mp4 12
film Lbridge story4 public/londonbridge/c videos/story-04-londonbridge/video.mp4 12; tik $T/todo2jan.txt
film Pisa story5 public/pisa/c videos/story-05-pisa/video.mp4  12; tik $T/todo3jan.txt
film Mol story6 public/molasses/c videos/story-06-molasses/video.mp4 13
tik $T/todo4jan.txt
film Win story7 public/winchester/c videos/story-07-winchester/video.mp4 13; echo DONE4
