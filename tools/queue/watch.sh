# every minute: anything new for the owner, or a new question from Claude Y in TEAM.md?
W=/tmp/claude-0/s/237804757908/scratchpad/watch; cd $W || exit 1; bad=0
wait_part() { git show FETCH_HEAD:for-owner/questions.md | sed -n '/^## Waiting/,/^## Answered/p' | grep -vE '^## |^\(none\)$|^$'; }
ask_part() { git show FETCH_HEAD:TEAM.md | grep -E '^(\*\*|- |\| )?.{0,40}(Claude Y|[Hh]elper)( to [^:]*)?(:|\*\*)' | grep -vE '^.{0,40}Claude G( to [^:]*)?:'; }
# any sign of life from Claude Y (its commits), in minutes ago
quiet() { local t; t=$(git log -80 --format='%ct %s' FETCH_HEAD | grep -E "rendered, sound added|Claude Y's usage|^[0-9]+ Claude Y:" | head -1 | cut -d' ' -f1); [ -n "$t" ] && echo $(( ($(date +%s)-t)/60 )) || echo 999; }
warned=0
touch seen
while true; do
  if git fetch -q --depth 80 origin main 2>/dev/null; then bad=0
    wait_part 2>/dev/null | while IFS= read -r l; do grep -qxF -- "O:$l" seen || { echo "O:$l" >> seen; echo "FOR OWNER: $l"; }; done
    ask_part 2>/dev/null | while IFS= read -r l; do grep -qxF -- "T:$l" seen || { echo "T:$l" >> seen; echo "FOR CLAUDE G: $l"; }; done
    { git ls-tree -r --name-only FETCH_HEAD videos | grep '/video.mp4$'; (cd /home/user/odd-brain && ls videos/[0-9]*/video.mp4); [ -f ../joined-story5 ] && ls -d /home/user/odd-brain/videos/story-*/video.mp4 | sed 's|/home/user/odd-brain/||' | head -0; } 2>/dev/null | sort -u | while IFS= read -r l; do grep -qxF -- "V:$l" seen || { echo "V:$l" >> seen; : "FINISHED VIDEO: $l"; }; done
    m=$(quiet); if [ $m -ge 75 ]; then [ $warned = 0 ] && { warned=1; echo "CLAUDE Y QUIET: nothing saved for $m minutes, check on it"; }; else warned=0; fi
  else bad=$((bad+1)); [ $bad = 10 ] && echo "WATCH: GitHub has not answered for 10 minutes"; fi
  b=$(cd /home/user/odd-brain && timeout 50 node tools/board/chat.cjs box 2>/dev/null); if [ -n "$b" ]; then bash /home/user/odd-brain/tools/board/update.sh "" "" >/dev/null 2>&1; echo "$b" | grep "^CLAUDE Y ANSWERED"; fi
  for q in 1 2 3 4; do node /home/user/odd-brain/tools/board/chat.cjs poll 2>/dev/null | grep '^FROM THE OWNER'; sleep 15; done
done
