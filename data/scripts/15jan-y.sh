#!/usr/bin/env bash
# DRAFTS by Claude Y for 15 January, 263 to 270. Facts and sources: 15jan-y.md. Waiting for Claude G to read them before anything is recorded. Voice: George.
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/say15y; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 263 "Why's ice slippery?" pause:0.4 "No, go on. Because the scientists are still arguing." \
"So you probably got told that you press on it, and it melts, and you slip on the water. And that's lovely. And it doesn't work. You're not heavy enough." \
"So then they said, it's rubbing. You rub it, and it gets warm, and it melts. And that might be some of it. But it's slippery before you've even moved." \
"So here's the best bit. In ice, everything's in neat rows. But right on the top, there's nobody to hold on to. So it's all loose. It's like marbles on a floor." \
"But what sets them off? They had another go at that in twenty twenty five, and now they're arguing about that as well." pause:0.5 "So if you fall over, don't be embarrassed. You're doing research."
s 264 "This man's on trial." pause:0.3 "And he's not saying anything." pause:0.4 "Because he died seven months ago." \
"It's Rome, in the year eight hundred and ninety seven. And his name's Formosus, and he used to be the Pope. And the new Pope's called Stephen. And Stephen can't stand him." \
"So he has him brought out of his tomb. And they put his robes back on, and they sit him up on a throne. And there's a room full of bishops. And nobody knows where to look." \
"And it's got to be fair. So they give him somebody to speak for him. And it's a deacon, and he's got to stand there, and do the answers." \
"And they say that Stephen was shouting. Why did you do it? Why did you take the job? And everybody looks at Formosus." pause:0.6 "And everybody looks at the deacon." \
"And it turns out that he's guilty. So they say that nothing he ever did counts. And they throw him in the river." \
"And that should've been the end of it. But people were furious. And by the summer, it was Stephen who was in prison. And he didn't come out." \
"And somebody had got Formosus out of the river. And the next Popes said that none of it counted. And they put him back where he belonged." \
"And then they made a rule. And you wouldn't think that you'd have to write it down." pause:0.5 "No more trials for dead people."
s 265 "Fifteen thousand people are out looking for her." pause:0.4 "And she's reading about it in the paper." \
"It's December, in nineteen twenty six. And Agatha Christie writes murder mysteries. And one night she gets in her car, and she drives off. And they find the car, right at the top of a drop. And there's nobody in it." \
"And it's on every front page. And they're searching the fields, and the woods. And there's a hundred pounds if you find her. So everybody thinks that they're a detective." \
"And things hadn't been good at home. Her husband had just asked her for a divorce. And there was somebody else, and her name was Miss Neele." \
"And it's been a week. And then it's ten days." \
"And there's a smart hotel, right up in Yorkshire. And there's a lady staying there, all by herself. And there's music in the evenings. And the man who plays the banjo keeps looking at her." pause:0.4 "And then he looks at the paper." \
"And it's her. And she's fine. And she's sitting in the dining room. And do you know what name she'd given them, when she came in?" pause:0.5 "Neele." \
"And she never explained it. And people have been guessing for a hundred years. And then she wrote a big book, all about her own life. And everybody went straight to nineteen twenty six." pause:0.6 "And she'd left it out." pause:0.4 "She knew exactly how to leave you with a mystery."
s 266 "Every river in the world's putting salt in the sea." pause:0.4 "So why isn't the river salty?" \
"Well, it is. You just can't taste it. So the rain lands on the rocks, and it nicks a tiny bit of salt. And it takes it down to the river. And the river's in a hurry, so off it goes." \
"And then it gets to the sea." pause:0.3 "And there's nowhere else to go." \
"So the sun comes out, and the water goes back up in the sky. And it leaves the salt behind. And then it rains, and it does it all again. And it's been doing that for billions of years." \
"And there's some that comes out of hot cracks at the bottom, as well." \
"So the sea's not a big river." pause:0.5 "It's what's left in the pan."
s 267 "This bit of land doesn't belong to anybody." pause:0.4 "And there's two countries making sure of it." \
"It's called Bir Tawil. And it's in the desert, between Egypt and Sudan. And it's bigger than London." \
"And it's all because of a ruler. In eighteen ninety nine, the British were in charge, and they drew a border. And it's a nice straight line. And then three years later, they drew another one. And it's got a wiggle in it." \
"And the wiggle makes two bits. And this one's just sand and rocks. But this one's ten times bigger, and it's got the sea." \
"So Egypt says, it's the straight one. Because then they get the good bit. And Sudan says, no, it's the wiggly one. Because then they get the good bit." \
"And here's the problem. Whichever line you pick, you get the good bit, and the other side gets the rubbish bit. So if you ever say, that's mine, then you've just lost the seaside." pause:0.4 "So they both go, no, no. After you." \
"And in twenty fourteen, a dad from Virginia went out there with a flag. Because his little girl wanted to be a princess. And he said that it was a kingdom." pause:0.3 "And nobody agreed." \
"But it's not empty. There's people who've been bringing their animals there for longer than anybody's had a map." pause:0.5 "So it's the land that nobody wants. Unless you ask the people who use it."
s 268 "There's spots on this film. And nobody's even opened it." pause:0.4 "And it was an atom bomb that did it." \
"It's nineteen forty five. And Kodak makes film for X-rays. And some of it's coming out all foggy. And they can't work out why." \
"So there's a scientist there, and he's called Julian Webb. And he thinks that it's the cardboard. It's what they pack the film in, and there's something in it. And it's radioactive." \
"So he tests it. And it's not one of the normal ones, that you get out of the ground. It's fading away much too fast. It's the kind of thing that you only get when you've split an atom." \
"So he goes back to where the cardboard came from. And it's a mill in Indiana, and it's next to a river. And then there's some more, and it's from a mill in Iowa. And that one's next to a river too." pause:0.4 "So it's in the water." \
"And three weeks before they made that cardboard, in a desert, more than a thousand miles away, they'd let off the first ever atom bomb. And it had gone up in a cloud. And the cloud had gone for a wander." \
"And then in nineteen fifty one it happens again. And this time it's in the snow, right outside Kodak. And they say, we're going to take you to court." \
"So the government does a deal. They'll tell the film companies before every test. So that they can look after the film." pause:0.6 "And nobody told the people standing in the snow."
s 269 "Your tummy's just made that noise, in the quietest room in the world." pause:0.4 "And you're not even hungry." \
"So what's it doing? Well, it's cleaning. When you've not eaten for a bit, there's a big squeeze that starts at the top, and it goes all the way down. And it's pushing out the crumbs, and the air, and the leftovers." \
"And it does it about every hour and a half. And it only does it when you're not eating. You can't hoover when there's people round." \
"And it's loud because it's empty. There's nothing in there to muffle it. It's like moving house, when you shout in the empty room." \
"So next time, it's not saying, feed me." pause:0.5 "It's saying, lift your feet up."
s 270 "There's eight people up here. And four of them are children." pause:0.4 "And they made this balloon at home." \
"It's nineteen seventy nine. And they're in East Germany, and they're not allowed to leave. There's a fence, and there's guards, and there's guns." pause:0.3 "But there's nothing over the top." \
"So there's two dads, Peter and Günter, and they work together. And they don't know anything about balloons. So they buy some cloth. And Günter sews it, on an old sewing machine, for two weeks." \
"And the first one's no good. So they burn it, and they start again." \
"And the next one flies. And it's Peter's family, and they're up in the dark, and they go into a cloud. And the cloth gets wet, and it gets heavy, and they come down." pause:0.4 "And they're still on the wrong side." \
"So they creep home. But they've had to leave the balloon behind. And now the police have got it. And they're looking for whoever made it." \
"So they've got to make another one. And it's got to be twice as big, for all of them, and it's got to be quick. So they buy a bit of cloth here, and a bit of cloth there, so that nobody asks." \
"And it's the middle of the night. And they all get in. And they go up, and up. And there's searchlights. And then they come down in the dark. And they don't know which side they're on." \
"And there's two policemen coming." pause:0.6 "And they're the right policemen."
