#!/usr/bin/env bash
# TikToks of 15 January, 256 to 262 (Claude G; 263 to 270 are in 15jan-y.sh). Voice George: GEORGE=path/to/python ONLY="256" bash data/scripts/15jan.sh. Facts: 15jan.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/say15; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 256 "Look at the bottom of the Declaration of Independence." pause:0.3 "There's a woman's name on it." \
"It's seventeen seventy six, and America's told the king that it's leaving. And that's treason. So if it goes wrong, every man who signed it could hang." \
"So when they first print it, they're a bit shy. It's only got two names on it. And everybody else keeps quiet." \
"But then it starts to go better. And they want a proper one, with all of the names. So they need a printer who isn't scared." pause:0.3 "And there's one in Baltimore." \
"She's called Mary Katharine Goddard. And she runs the newspaper, and she runs the print shop, and she runs the post office as well." \
"And she normally puts her initials on things. Just M, K, Goddard. So that nobody asks any questions." pause:0.4 "But not this time." \
"She sets all of their names. And then, right at the bottom, she puts her own. And she spells out every single letter of it. Printed by Mary Katharine Goddard." pause:0.4 "So if they hang, she's in trouble too." \
"And they win. And she's run that post office for fourteen years." pause:0.4 "And they give her job to a man." \
"And they said that there'd be too much travelling for a woman. And more than two hundred people signed a letter to get her back. And it didn't work." \
"And it says, all men are created equal." pause:0.4 "And she'd printed it. So she can't say that she hadn't read it."
s 257 "This rat's got a button. And he can't stop pressing it." \
"It's the nineteen fifties, and two scientists have put a tiny wire into his brain. And they give him a little buzz. And he keeps going back to the spot where he got it." \
"So they let him do it himself. And he presses it. And he presses it. Some of them did it more than a thousand times an hour." \
"So everybody said, they've found it. That's the happy button." \
"But now some scientists aren't so sure. Because you can want something like mad," pause:0.3 "and not even like it that much." \
"Those are two different things in your brain." pause:0.4 "So he might not be having a lovely time. He might just want the next one." pause:0.5 "Anyway. You've been scrolling for a while."
s 258 "This tree's got no landlord." pause:0.3 "Because it owns itself." \
"It's in Athens, in Georgia. And it's an oak tree, in the middle of a quiet little street. And the road has to go around it." \
"And the story goes that there was a man called William Jackson. And when he was a little boy, he loved that tree." \
"And when he got old, he started to worry. Because one day, somebody's going to buy this land. And they're going to want to put a shed there." pause:0.4 "So he gave the tree to the tree." \
"And he said that it owns itself, and it owns all the ground for eight feet around it. So nobody can ever chop it down." \
"But there's a problem. You can't do that. A tree can't own things. And nobody's ever found the piece of paper." pause:0.3 "So it might not even be true." \
"But the whole town just decided that it was." \
"And then, in nineteen forty two, it fell down. And you'd think that's the end of it." pause:0.5 "But somebody had grown a little one, from one of its acorns." \
"So they all got together, and they planted it. In the very same hole. And it's massive now." \
"And if you ask the people there who owns it, they'll tell you that it still does." pause:0.5 "Because its parent left it everything."
s 259 "He's pulled the plug out." pause:0.3 "And the machine's still talking to him." \
"It's eighteen fifty nine. And there's no phones, and there's no lights. There's just the telegraph. It's a very long wire, a battery, and a man going beep." \
"And one night in September, they all go mad. There's sparks coming off them. And some of the operators get a shock." \
"And outside, the whole sky's gone red, and green. And it's so bright that some miners in the mountains get up, and they start making their breakfast. And it's the middle of the night." \
"So a man in Boston sends a message to a man in Portland. And he says, turn your battery off." pause:0.4 "And he does. And Boston turns his off too." \
"So now there's no power at all. And there's a hundred miles between them. And Boston says, can you hear me?" pause:0.5 "Yes. Better than before." \
"So what's running it?" pause:0.4 "The sun." \
"The day before, a man called Richard Carrington had been looking at the sun, and he'd seen a flash on it. And about seventeen hours later, a great big cloud from the sun hit the Earth. And it put electricity into the wires." \
"And back then, it was just a strange night. But that was when we had one machine that used a wire." pause:0.4 "And now look around the room." \
"And it'll happen again. Nobody knows when." pause:0.4 "So there's people whose whole job is to watch the sun. Just in case it sends us another message."
s 260 "Why have you got two little bits of hair, in the middle of nowhere?" \
"Well, they're gutters. So when you're hot, or it's raining, it runs down to the side, and it stays out of your eyes." \
"But that's probably not the best thing about them. Because other people can see them from right across the room." \
"So do this. Somebody you like walks in." pause:0.5 "And they just went up, didn't they?" pause:0.3 "You didn't even ask them to." \
"And people do that all over the world. It means, I know you. And, I'm not going to hit you." \
"So some scientists think that's why we lost the big bony ridge that the old humans had. So that our faces could move." pause:0.3 "They can't prove it." \
"But try being surprised without them."
s 261 "Everybody got off this ship, because it was about to sink." pause:0.4 "And then it sailed around for thirty eight years." \
"It's nineteen thirty one, and she's called the Baychimo. And she's up at the top of Alaska, full of furs. And the sea freezes, and she's stuck." \
"So most of the crew get flown home. But the captain and a few of the men stay, and they build a little hut on the ice. And they sit there, and they watch her, all winter." \
"And there's a terrible storm. And in the morning, they look out." pause:0.5 "And she's gone." \
"So they think, well, that's that. She's sunk." pause:0.3 "And a few days later, somebody comes and says, I've just seen your ship." \
"So they find her, and they take the best of the furs off. And the captain says, leave her. She won't last the winter." \
"And she does. And the next one." pause:0.3 "And people keep on seeing her. She's just drifting about, with nobody on her. And some of them even climb on board." \
"One lot got caught in a storm, and they hid on her for a week. And then they got off again. And off she went." \
"And the last time that anybody saw her was nineteen sixty nine. She was stuck in the ice." pause:0.4 "Exactly where she'd started." \
"And then nothing. So she's probably at the bottom of the sea." pause:0.5 "But they've said that before."
s 262 "He's inspecting the soldiers." pause:0.3 "And he's a penguin. And they've all got to stand up straight." \
"So it starts in nineteen sixty one. And there's a soldier from Norway, and he's come to Scotland to march in a big show. And on his day off, he goes to the zoo." pause:0.3 "And he can't stop looking at the penguins." \
"And eleven years later, he comes back. And he's had an idea. He says, can we have one?" pause:0.4 "And they don't take him home. They sign him up." \
"And they call him Nils Olav. And he's a lance corporal." \
"But every few years, the soldiers come back to Scotland. And every time, they promote him." pause:0.3 "And he's never done anything." \
"So he's a sergeant. And then, in two thousand and eight, they make him a knight. And the king said yes. And somebody touched him with a sword. On one side, and then on the other." \
"So that's Sir Nils. And then he's a brigadier." \
"And in two thousand and twenty three, he walks down the line, and he has a look at them all. And they make him a major general." \
"But hang on. How long does a penguin live?" pause:0.5 "Well, yeah. He's the third one." \
"They just keep passing it on. Same name, and same rank. And one day there'll be another one." pause:0.4 "And he'll be born a general." pause:0.3 "And he still won't know what it means."
