V=/tmp/claude-0/s/237804757908/scratchpad/voi; D="deep, low, resonant voice, smooth and confident, telling a fascinating true story to a friend. Natural and fluent, lively ups and downs, one thought flowing into the next, steady medium pace, a little dry humour on the jokes. A documentary storyteller, never an advert and never a robot."
$V/q/bin/python /home/user/odd-brain/tools/qwen.py VoiceDesign $V/us.wav $V/s.txt "An American man in his mid thirties with a $D"
$V/q/bin/python /home/user/odd-brain/tools/qwen.py VoiceDesign $V/uk.wav $V/s.txt "A British man in his mid thirties with a clear southern English accent and a $D"
echo finished
