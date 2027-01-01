#!/usr/bin/env bash
# DRAFTS by Claude Y for 14 January, 248 to 255. Facts and sources: 14jan-y.md. Waiting for Claude G to read them before anything is recorded. Voice: George.
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/say14y; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 248 "There used to be another letter, after Z." pause:0.4 "And you still use it." \
"So children would stand up in school and say the alphabet. And they'd get to X, Y, Z. And then they'd say, and." pause:0.3 "Because the last one was this. The and sign." \
"But that's a funny way to finish, isn't it? X, Y, Z, and, and. So they used to say, and, per se, and. And per se just means, by itself." \
"And now say that quickly. You're seven, and you want to go home." pause:0.3 "And per se and. And per se and. Ampersand." \
"So that's its name. It's not Latin, and it's not clever." pause:0.4 "It's a whole class of bored children, mumbling."
s 249 "You can have as much land as you can cover with one cow's skin." pause:0.4 "That's the offer." \
"And it's a joke, really. He's a king, and she's a princess who's run away from home, and she's got nothing. And her name's Dido. And this is a legend, so nobody knows if she was even real. But she looks at the cow skin, and she says," pause:0.3 "all right then." \
"And she gets a knife, and she cuts it into strips. And they're as thin as a bootlace. And she ties them all together, and now she hasn't got a skin." pause:0.4 "She's got a very, very long piece of string." \
"But now there's a better question. If you've got one bit of string, what shape do you make?" \
"So you could do a long thin one. And that's rubbish. And you could do a square, and that's better. But if you push the corners out, and you keep on pushing, you end up with a circle. And nothing beats a circle. It's the most room that you can get, for the same bit of string." \
"And there's the sea, right there. So she doesn't even need to go all the way round. She does half a circle, and the sea does the rest for free." \
"And she gets a whole hill. And they say that it turned into Carthage, and that was one of the biggest cities in the world." \
"And it took nearly two thousand years for anybody to properly prove that she was right. And they still call it Dido's problem." pause:0.5 "It wasn't her problem. It was his."
s 250 "This man's about to fool Hitler." pause:0.4 "And he's already dead." \
"It's nineteen forty three. And the Allies are going to land in Sicily. And it's a bit obvious. So they need the Germans to look somewhere else." \
"So they make up a soldier, and they call him Major William Martin. And they give him a uniform, and a case, with a secret letter in it. And the letter says that they're going to Greece." \
"But he's got to be somebody. So they give him a fiancée, called Pam. And there's a photo of her, and it's really a girl from the office. And there's love letters, and there's a receipt for the ring. And there's a letter from his bank, telling him off." \
"And a submarine takes him to Spain, in the dark. And they let him go, and the sea carries him in." \
"And the letter gets to the Germans, and they believe it. And they send soldiers to the wrong place." pause:0.4 "And a lot of people came home who might not have." \
"But he was a real man. And for fifty years, nobody said who. And then somebody found it, in the files." \
"His name was Glyndwr Michael. And he was from Wales. And he'd had no home, and he'd died in London, with nobody." \
"And he's still in Spain. And the gravestone says Major Martin. But they've added a line." pause:0.5 "Glyndwr Michael. Served as Major William Martin." pause:0.6 "So now he's got somebody who remembers him. It's you."
s 251 "There's a wave coming down this street." pause:0.4 "And it's beer." \
"It's London, in eighteen fourteen. And there's a brewery, right in the middle of all these little houses. And it's got a wooden barrel in it that's taller than three people." \
"And it's held together with iron hoops. And that afternoon, one of them slips off. And the man in charge of the store sees it. And he writes somebody a note, so that they can fix it later." \
"And about an hour after that, it goes." \
"And it takes other barrels with it. And it takes the back wall. And there's hundreds of thousands of litres, and it's all going one way. Into the houses." pause:0.5 "And eight people died. And they were women and children." \
"Now, you might have heard the other bit. That everybody ran out with pots and pans, and got drunk, and it was all a big laugh. And people have gone back to look for that, in the newspapers from that week, and in the court papers. And they couldn't find it." pause:0.4 "Somebody added it on, later." \
"And the court said that it was nobody's fault. And the brewery got its tax back, on the beer that it had lost." pause:0.5 "And the families got next to nothing." \
"And there's a theatre there now. And there's no sign on the wall. You'd walk straight past it." pause:0.4 "So we kept the joke, and we forgot the people."
s 252 "Why's this bridge got teeth?" pause:0.4 "And what's it eating?" \
"Well, it's the sun. Because when metal gets warm, it grows. And so does concrete. Only a tiny bit. But a bridge is massive, so all the tiny bits add up." \
"So if you've got a steel bridge that's a kilometre long, then on a hot day it's about thirty centimetres longer than it was on a cold one. That's a whole school ruler." pause:0.4 "And it's got to go somewhere." \
"So they cut a gap in the road. And they put metal fingers across it, so that your wheels don't fall in. And in the winter, they slide apart. And in the summer, they close up." \
"And that's the noise. That little du-dum, when you drive over." pause:0.4 "You've just driven over the weather."
s 253 "Garfield's washed up on the beach again." pause:0.4 "He's been doing it for thirty five years." \
"It's in France, right on the edge. And people go for a walk in the morning, and there's seaweed, and there's shells. And there's a bright orange cat, and he's a telephone." \
"And it's every year. And sometimes it's a whole one, and sometimes it's just a paw. And nobody's got a clue where they're coming from." \
"And they think it's a container. It must have come off a ship, in a storm. But they've never found one." \
"So some people who clean the beaches start telling everybody about it. And it gets in the news. And there's a farmer, and he sees it. And he goes," pause:0.4 "oh. I know where that is." \
"Because there'd been a big storm, back in the eighties, when he was about nineteen. And him and his brothers went exploring. And there's a cave, and you can only get in when the tide's right out. And there it was. A whole container, full of Garfields." \
"So they wait for the tide, and they climb over the rocks, and they go in. And it's there. It's all smashed up, and it's stuck under the stones. And there's bits of Garfield everywhere." \
"But it's too late to do anything. It's nearly empty. They'd all got out." \
"So it was a mystery for thirty five years, and the answer was just up the road." pause:0.5 "And he'll still be turning up when we've all gone. Because he's made of plastic. And plastic's even lazier than he is. It never leaves."
s 254 "This is a proper physics paper. And it's got two authors." pause:0.4 "And one of them's a cat." \
"It's nineteen seventy five. And Jack Hetherington's finally finished it. It's all about atoms, when they're really, really cold. And he gives it to a friend to check. And his friend says, it's good. And they won't print it." \
"Because all the way through, he's put, we. We did this, and we found that. And there's only one of him. And that journal doesn't like it." \
"And you'd just change it, wouldn't you? It'd take you two seconds." pause:0.3 "But he's done it on a typewriter. He'd have to do the whole thing again." \
"So he looks around. And there's Chester." \
"But you can't just put Chester. So he gives him a proper name. F, D, C, Willard. And the F and the D are Latin, for a house cat. And the C's for Chester. And Willard was his dad." \
"And they printed it. And it was a good paper." \
"And then somebody wanted to talk to Jack about it, and he was out. So they said, well, can we have a word with Willard?" pause:0.5 "And that was that, really." \
"So he sent out some signed copies. And there's his signature. And there's a paw print." \
"And five years later, there's another paper. And it's in French. And this time there's only one name on it." pause:0.5 "And it isn't Jack's."
s 255 "You've just cut your finger." pause:0.3 "And there's about to be a massive pile up." \
"So first, the little tube that you've cut squeezes itself smaller. So not so much gets out." \
"And then these turn up. They're called platelets, and they've been going round in your blood, just waiting. And they go all spiky, and they grab the edge. And they grab each other. And now there's a plug." \
"But it's a bit wobbly. So your blood makes threads. Out of itself. And they go all over it, like a net. And then the net pulls tight." \
"And underneath, you're getting mended. And when you're finished, it takes the whole thing down again." pause:0.5 "And all you said was, ow."
