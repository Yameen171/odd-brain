# every minute: anything new for the owner, or a new question from Claude Y in TEAM.md?
W=/tmp/claude-0/s/237804757908/scratchpad/watch; cd $W || exit 1; bad=0
wait_part() { git show FETCH_HEAD:for-owner/questions.md | sed -n '/^## Waiting/,/^## Answered/p' | grep -vE '^## |^\(none\)$|^$'; }
ask_part() { git show FETCH_HEAD:TEAM.md | grep -E '(helper|Claude Y) to (main|Claude G)' | grep -v '\*\*Yes\|\*\*No\|Answer'; }
touch seen
while true; do
  if git fetch -q --depth 1 origin main 2>/dev/null; then bad=0
    wait_part 2>/dev/null | while IFS= read -r l; do grep -qxF -- "O:$l" seen || { echo "O:$l" >> seen; echo "FOR OWNER: $l"; }; done
    ask_part 2>/dev/null | while IFS= read -r l; do grep -qxF -- "T:$l" seen || { echo "T:$l" >> seen; echo "FOR CLAUDE G: $l"; }; done
    { git ls-tree -r --name-only FETCH_HEAD videos | grep '/video.mp4$'; (cd /home/user/odd-brain && ls videos/[0-9]*/video.mp4); [ -f ../joined-story5 ] && ls -d /home/user/odd-brain/videos/story-*/video.mp4 | sed 's|/home/user/odd-brain/||' | head -0; } 2>/dev/null | sort -u | while IFS= read -r l; do grep -qxF -- "V:$l" seen || { echo "V:$l" >> seen; echo "FINISHED VIDEO: $l"; }; done
  else bad=$((bad+1)); [ $bad = 10 ] && echo "WATCH: GitHub has not answered for 10 minutes"; fi
  sleep 60
done
