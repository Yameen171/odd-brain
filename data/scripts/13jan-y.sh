#!/usr/bin/env bash
# DRAFTS by Claude Y for 13 January, 232 to 240 (226 to 231 are in 13jan.sh). Facts and sources: 13jan-y.md. Read and approved by Claude G, 1 January. Voice: George.
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/say13y; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 232 "There's a man up here. At sixteen thousand feet." pause:0.3 "In a garden chair." \
"And an airline pilot's just gone past him. And now he's got to tell the tower." \
"It's nineteen eighty two, and Larry Walters drives a truck. And all he's ever wanted to do is fly. But the Air Force said no, because of his eyes." \
"So he buys a garden chair. And he ties on forty two weather balloons. And he packs some sandwiches, and some beer, and an air gun." pause:0.3 "And the gun's for getting down. You just pop a few." \
"And his friends let him go. And he's thinking that he'll drift along nicely." pause:0.3 "He doesn't drift. He goes up like a lift." \
"And now he's three miles high, and it's freezing. And he's right where the planes come in. So he gets the gun, and he pops a few balloons. And it works." pause:0.4 "And then he drops the gun." \
"So that's it. He's just got to sit there." \
"And slowly, he comes down. And he comes down on some power lines, and the lights go out in the whole neighbourhood. And he's dangling there, in his chair. And he's fine." \
"And the police are waiting. And he ended up with a fine for fifteen hundred dollars. And the chair's in a museum." \
"And somebody asked him, why did you do it?" pause:0.3 "And he said, a man can't just sit around." pause:0.5 "Larry. That's exactly what you did."
s 233 "You think that you can see all of this in colour." pause:0.4 "You can't." \
"You've got a little bit in the middle that's brilliant at colour. And the further out you go, the worse it gets. And your brain doesn't mention it. It just fills it in." \
"So some scientists put people in virtual reality, and they let them look around. And then they quietly took the colour away. Everywhere, except for one little circle, right where they were looking." \
"And nearly one in three of them never noticed." pause:0.4 "The whole world went grey, and they said, yeah, lovely." \
"So try it. Look straight ahead, and get somebody to bring a pen in from the side. And you'll see the pen." pause:0.4 "And you won't have a clue what colour it is."
s 234 "She's seventeen. And she's just fallen out of a plane." pause:0.4 "And she's waking up." \
"It's Christmas Eve, in nineteen seventy one. And Juliane Koepcke's flying over the rainforest in Peru, with her mum. And they go into a storm. And the plane comes apart." \
"And she's still strapped into her seat. And she falls for nearly two miles, into the trees." pause:0.5 "And the next day, she opens her eyes." \
"And she's hurt, and she's only got one shoe. And there's nobody else. There were ninety two people on that plane." \
"And she can hear the search planes. But the trees are too thick, and they can't see her." pause:0.4 "So nobody's coming. She's got to walk." \
"But Juliane grew up in this jungle. Her parents were scientists, and they'd had a little station out here. And her dad had told her one thing. If you're ever lost, find some water, and follow it. Because a stream goes to a river. And a river goes to people." \
"So she finds a stream. And she walks in it. And all she's got is a bag of sweets. And then she hasn't." \
"And it's day after day. And then she sees a boat. And there's a little hut. And the next day, there's voices." \
"It had been about eleven days. And she was the only one who lived." \
"And do you know what she did, when she grew up?" pause:0.4 "She went back. She's spent her life looking after that jungle." pause:0.5 "Because it was the only thing that showed her the way home."
s 235 "This is a rocket. And it's going to Venus." pause:0.3 "And they're about to blow it up, because of this." pause:0.4 "That little line there." \
"It's nineteen sixty two. And nobody's ever sent anything to another planet and had it work. And this one's called Mariner One, and off it goes." \
"And then it starts to wobble. And it's steering, all by itself. And it's going the wrong way." \
"And there's a man whose whole job is to watch it. And he's got a button. And if it comes down in the wrong place, people could get hurt." pause:0.5 "So he presses it." \
"So what happened? Well, two things. The radio on the rocket kept cutting out. And that's fine, because the computer on the ground can manage without it." \
"But somebody had copied out the instructions by hand. And there should've been a little line, over the top of one letter. And all that it means is, smooth it out. Don't panic about every little wobble." \
"And they'd missed it. So the computer panicked about every little wobble. And it kept on grabbing the wheel." \
"So they put the line back. And five weeks later, they sent up its twin. And it got there. It was the first time that we'd ever visited another planet." \
"And it's famous now. They call it the most expensive hyphen in history." pause:0.4 "And it wasn't a hyphen." pause:0.4 "They even copied that bit down wrong."
s 236 "Look in a spoon, and you're upside down." pause:0.3 "Turn it over, and you're fine." pause:0.3 "So what's it got against you?" \
"Well, the back of it bulges out. So it just makes you small, and a bit funny looking." \
"But the front's a bowl. So the light from your forehead hits the top, and it gets bounced down. And the light from your chin hits the bottom, and it gets bounced up. And they cross over." pause:0.3 "So your chin's on the top, and your hair's on the bottom." \
"And a big telescope does the same thing. It's a massive curved mirror, and it catches the light from the stars, and it flips it." \
"So the best picture of space that you've ever seen," pause:0.3 "came out of a really posh spoon."
s 237 "He went to the airport in nineteen eighty eight." pause:0.4 "And he left in two thousand and six." \
"His name's Mehran Nasseri. And he's from Iran, and he's a refugee. And he's trying to get to England. But he hasn't got his papers. So England sends him back to Paris." \
"And he can't go in, because he's got no papers. And he can't go back, because he's got no papers." pause:0.4 "So he sits down on a bench. In Terminal One." \
"And it's a day. And then it's a week. And then it's a year." \
"And he's got his suitcase, and his books. And he gets up early, and he has a shave, before the passengers come. And he writes in his diary. And the people who work there bring him a paper, and some food." \
"And he'd had a letter once, from Britain. And it said, Dear Sir, Alfred. With a comma in it. So he thought, well, that'll do. And that was his name. Sir, Alfred. With the comma." \
"And after years of this, they sort it out. And they say, here you are. Here's your papers. You can go." pause:0.5 "And he won't sign them. Because it's the wrong name." \
"So he stayed. And somebody made a film about it, with Tom Hanks. And in two thousand and six, he got ill, and he went to hospital. And he'd been there for eighteen years." \
"And sixteen years go by. And he's an old man, and he needs somewhere to go." pause:0.4 "And he went back to the airport. And that's where he died." pause:0.6 "Everybody else was just passing through. He was home."
s 238 "This man's hair's on fire." pause:0.3 "And he's not even surprised. Because it's the fourth time that he's been hit by lightning." \
"It's Roy Sullivan. And he's a park ranger, in the mountains in Virginia. And the first one got him in nineteen forty two. And it took his toenail off." \
"And then nothing, for twenty seven years. So he thinks, well, that's me done." pause:0.4 "He's not done." \
"The next one gets him in his truck. And then there's one in his front garden. And then he's indoors, at work, and it comes in and gets him there as well. And that's the hair." \
"And one day he's out walking with his boss. And there's a bit of lightning, miles away. And his boss says, I'll see you later, Roy." \
"And then it's number five, and number six. And number seven gets him when he's fishing. And he said that on the way back to the car, a bear tried to nick his fish." \
"And nobody else ever saw it hit him. They only saw him afterwards. But it's seven, and it's in the record books." \
"So was it following him? No. He was outside, all day, up a mountain, in all weathers. Somebody had to be the unluckiest man in the world. And he kept turning up for work." \
"But there was one more." pause:0.3 "And it's his wife. And she's hanging the washing out, and there's a storm coming, and it gets her." pause:0.4 "And Roy was standing right next to her. Helping." pause:0.5 "And it missed him."
s 239 "This face is going to follow you." pause:0.5 "And there's nothing there. It's hollow." \
"It's the inside of a mask. So the nose is going away from you, and so is everything else. But you can't see that, can you? It just looks like a face." \
"Because your brain's seen thousands of faces. And every single one of them stuck out. So it looks at this, and it says, no, I know what that is. That's a face." \
"So when it turns one way, it looks like it's turning the other way. And that's why it's staring at you." \
"And here's the annoying bit. I've told you now. You know that it's hollow." pause:0.5 "And look. It's still doing it."
s 240 "Somebody might have said hello to us." pause:0.4 "And we found out a few days late." \
"It's August, in nineteen seventy seven. And there's a big telescope in Ohio, and it's listening to space. All night, all on its own. And it prints everything out on paper." \
"And it's just ones and twos. And that means nothing. That's what space sounds like, most of the time. It's just a bit of hiss." \
"And a few days later, a man called Jerry Ehman's sat there with a big pile of it. And he's going down the page, one, two, one, one." pause:0.5 "And then he stops." \
"Six, E, Q, U, J, five. And the letters are for when it's too loud for the numbers. So something got louder, and louder, and then it faded away. And it took seventy two seconds." pause:0.3 "And he gets a red pen, and he writes one word. Wow." \
"And here's why it's so strange. That telescope doesn't move. The Earth turns it. So if something's really out there, in the stars, it slides past in about seventy two seconds. And it goes up, and it comes down. Exactly like that." \
"So they went back, and they listened again. And again. And people have been trying for nearly fifty years." pause:0.5 "Nothing." \
"And it might not be aliens. Some scientists think that it was a cloud of cold gas, and something lit it up for a moment. But nobody's proved it." \
"So the best one that we've ever had was seventy two seconds long." pause:0.5 "And nobody was listening. It was just the printer."
