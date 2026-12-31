# runs watch6.sh until its first new line, then stops, which wakes Claude G
S=/tmp/claude-0/s/237804757908/scratchpad; coproc W { exec bash $S/watch6.sh; }
IFS= read -r l <&${W[0]}; echo "$l"; while IFS= read -r -t 3 l <&${W[0]}; do echo "$l"; done; kill $W_PID 2>/dev/null
