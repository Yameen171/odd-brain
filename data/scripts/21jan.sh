#!/usr/bin/env bash
# TikToks of 21 January, 346 to 360 (346 to 352 Claude G, 353 to 360 Claude Y). Voice George: GEORGE=path/to/python ONLY="346" bash data/scripts/21jan.sh. Facts: 21jan.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/sayjan; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 346 "He's holding a mirror, and a knife." pause:0.3 "And the patient's him." \
"It's nineteen sixty one, and he's called Leonid. And he's in Antarctica, with twelve other men. And he's their doctor." \
"And one morning his tummy hurts. And it gets worse. And he knows exactly what it is. It's his appendix, and it's going to burst." \
"So they need a doctor." pause:0.5 "And he is the doctor." \
"And there's no ship coming. And there's a blizzard, so there's no plane. And if he does nothing, he'll die." \
"So he gets three of his friends. And none of them's ever done anything like this. And one of them's the driver." \
"And one holds the lamp. And one holds the mirror. And he says, if I pass out, here's how you wake me up." \
"And he lies back, and he starts. And in the mirror, everything's the wrong way round. So he stops looking." pause:0.3 "And he does it by feel." \
"And it takes nearly two hours. And every few minutes, he has to have a little rest. And his friends are as white as the snow. And one of them nearly faints." pause:0.3 "And Leonid's fine." \
"And he finds it. And he takes it out. And he thinks it only had about a day left." \
"And he sews himself up. And two weeks later, he's back at work." \
"And these days, some places won't let you be the doctor in Antarctica until you've had your appendix out." pause:0.4 "By somebody else."
s 347 "Your nose is running." pause:0.3 "And you haven't even got a cold." \
"So it's freezing outside. And your lungs don't like cold air. They want it warm, and a bit damp." \
"So your nose has got about a second to fix it. So it warms the air up, and it makes it wet, and it sends it down." \
"And when it's really cold, it has to work really hard. So it makes more and more water. And it makes too much." \
"And then you breathe out. And all that lovely warm air hits the cold end of your nose. And it does what your bathroom window does, when you have a shower." \
"So that drip's not you being ill. Some of it's just weather." \
"And your nose makes loads of it every single day, anyway. You just don't notice, because you swallow it." pause:0.5 "You're welcome."
s 348 "This rocket's just been hit by lightning." pause:0.3 "And there's three people in it." \
"It's nineteen sixty nine, and they're going to the moon. And they've been flying for thirty six seconds. And bang. And a few seconds later, it happens again." \
"And every light on the wall comes on. And all the alarms are going. And down on the ground, the numbers on the screens have turned into rubbish." \
"And everybody's looking at each other. And they've got to decide, right now, if they're going to call it off." \
"And there's a man at one of the desks, called John. And he's only in his twenties. And he's staring at the rubbish." pause:0.4 "And he thinks, I've seen that rubbish before." \
"Because there'd been a test, ages ago. And something had gone wrong, and the numbers had gone funny, just like that. And John had gone and found out why." \
"So he says, try S C E to aux." pause:0.4 "And nobody knows what he's on about." \
"And his boss doesn't know. And the captain says, what's that? But there's a man in the rocket called Alan, and he knows where it is." \
"It's one little switch. And he flicks it." pause:0.4 "And all the numbers come back." \
"And then somebody on the ground thinks, what if the lightning broke the parachutes? And there's no way to check, and nobody can fix it. So they didn't tell them." \
"And they went to the moon. And they walked on it. And they came all the way home. And the parachutes opened." pause:0.3 "And they hit the water, and a camera fell on Alan's head."
s 349 "This church is going for a walk." pause:0.3 "And it weighs as much as a hundred elephants." \
"It's in Sweden, in a town called Kiruna. And it's made of wood, and it's over a hundred years old. And everybody loves it." \
"And there's a problem. And it's under the floor." \
"There's a great big mine. And it's the whole reason there's a town. And they've been digging for so long that now the ground's starting to crack." \
"So they can't stop the mine. So they're moving the town." \
"And they're doing it a bit at a time. And most of it's just knocked down, and built again. But they couldn't do that to the church." \
"So they pick it up. The whole thing, in one piece. And they put it on wheels. And they make the road wider, all the way there." \
"And in twenty twenty five, it sets off. And it's only got to go three miles. And it takes two days." \
"And in the first hour, it goes thirty metres." pause:0.4 "You've been overtaken by snails faster than that." \
"And the streets are packed. And the king comes. And it's on the telly, all day long. And people are at home, watching a church not really move." \
"And there's a man walking next to it, with a little box. And he's steering it. Like a toy car." \
"And it got there. And nothing was broken." pause:0.3 "And it's the only time the church has ever come to you."
s 350 "That itch isn't from the mosquito." pause:0.3 "You did that." \
"So she lands on you. And it's always a she. The boys just drink flowers. And she needs your blood to make her eggs." \
"And she's got a problem. Your blood wants to go hard. So she spits in you first, and it keeps it all runny." \
"And she has her dinner, and she goes. And it didn't even hurt." \
"And then your body finds the spit. And it goes mad. And it sends everybody. And it all swells up, and it goes red, and it itches." \
"And she's long gone. So you're having a fight with some dribble." \
"And when you scratch it, your body thinks it's being attacked again." pause:0.4 "So it sends some more."
s 351 "He's going to get this flat really cheap." pause:0.3 "He's just got to wait for her to die." \
"It's nineteen sixty five, in France. And she's called Jeanne. And she's ninety. And he's a lawyer, and he's forty seven." \
"And over there, you can do this deal. He gives her two and a half thousand francs, every month, until she dies. And then he gets her flat." \
"And she's ninety. So he thinks, that'll be a couple of years." \
"And she has a birthday. And she has another one. And she's a hundred. And she's still riding her bike." \
"And she likes chocolate. And she likes a little glass of port. And she still has a cigarette after her dinner." \
"And she's a hundred and ten. And he's still paying." \
"And he's a grandad now. And he's paid for that flat twice." pause:0.4 "And he's never lived in it." \
"And it's nineteen ninety five. And it's Christmas Day. And somebody dies." pause:0.6 "And it's him." \
"And she's a hundred and twenty. And they told her. And she said, well, sometimes in life, you make a bad deal." \
"And here's the worst bit. The deal doesn't stop. So his family had to keep paying her." \
"And she got to a hundred and twenty two. And as far as anybody knows, nobody's ever lived longer." pause:0.4 "So he'd picked the one old lady in the whole world."
s 352 "These cars are racing from New York to Paris." pause:0.3 "And there's a sea in the way." \
"It's nineteen oh eight, and cars are brand new, and they break down on the way to the shops. And there's six of them, and off they go. And about a quarter of a million people are watching." \
"And there's no roads. There's hardly any maps. And it's the middle of winter. And one of them's given up by the end of the day." \
"And there's an American car, and there's a mechanic in it, called George. And they get stuck in the snow, and they dig. And they get stuck in the mud, and they dig." \
"And when there's no road at all, they drive along the train tracks." pause:0.3 "And they really hope there's no train." \
"And they get a boat across the sea. And then it's Japan. And then it's Russia. And it's just mud, for weeks and weeks." \
"And there's a German car, and it gets to Paris first." pause:0.5 "But they'd put it on a train for some of it. So they got a whole month added on." \
"So George has won. He's just got to get there." \
"And he's nearly in Paris. It's been five and a half months. And a policeman stops him." \
"Your light's broken. You can't come in." pause:0.6 "And he means it." \
"And there's a man going past on a bike. And the bike's got a lamp. And he says, have mine. And they can't get the lamp off." \
"So they put the whole bike in the car." pause:0.3 "And that's how he won."
s 353 "This cat's a spy." pause:0.3 "And she's just seen a pigeon." \
"It's the nineteen sixties, and the C I A want to listen to some people, and they're sat on a park bench. And you can't just go and sit next to them." \
"And then somebody says, what about a cat? Because nobody ever looks at a cat and thinks, she's taking notes." \
"So they make one. And there's a tiny microphone by her ear. And the aerial goes all the way down to her tail. And it takes years. And one man said that it cost millions and millions." \
"And it works. You can hear everything. And there's only one problem with it." pause:0.5 "It's a cat." \
"So they say, go over there. And she goes over there. Or she goes over there. Or she has a sit down. Or she's hungry, and that's it, she's off." \
"So they work on that, for ages. And they take her to a park, and they let her out of the van. And everybody holds their breath." \
"And you might've heard the next bit. That she went straight under a taxi. And the man who said it told people later that he was joking." \
"And another man who worked there said no, she was fine. She just wouldn't do as she was told." \
"So they gave up. And somebody had to write a report about it. And it's real, and you can read it. And it's called, views on trained cats." \
"And it says that they'd really done it. They'd proved that a cat can be trained to go a short way." pause:0.5 "If she wants to."
s 354 "There's a tiny pocket in your jeans." pause:0.3 "And nothing fits in it." \
"You can get a coin in there. And you can't get it out again." \
"So it's the eighteen seventies, and jeans are for work. And if you wanted to know the time, you had a watch on a chain." \
"And you're bending, and you're digging, and it's getting bashed about. So they gave it a little house." \
"And then somebody put a strap on a watch, and it went on your wrist. And nobody needed the pocket any more." \
"And they kept it. And that's about a hundred and fifty years ago. And it's still on nearly every pair." \
"So you've been carrying a pocket around, all your life, for something that you've never owned." pause:0.4 "And now your phone tells the time. And that doesn't fit, either."
s 355 "He's making them pack their bags." pause:0.3 "And nobody's coming." \
"It's nineteen sixteen, and there's twenty two men on a rock, near Antarctica. And their ship's at the bottom of the sea. And nobody in the whole world knows they're there." \
"And their boss has gone to get help. In a little wooden boat. Across the worst sea there is. And he's left a man called Frank in charge." \
"And there's nowhere to live. So they turn the last two boats upside down, and they all squeeze in underneath. And there's penguin for breakfast. And there's penguin for tea." \
"And Frank's got a much bigger problem than the cold. It's that they might give up." \
"So every time the sea's clear, he wakes them all up. And he says, roll up your sleeping bags, boys. The boss might come today." \
"And he doesn't come." pause:0.4 "So the next day, he says it again." \
"And there's a man with a banjo, and he plays it every week, and they make up rude songs about each other. And it goes on for weeks. And then it's months." \
"And the boss did make it. And he's been trying to get back to them. And the ice stops him. And he tries again, and it stops him. And he tries again." \
"And it's the thirtieth of August. And they're having their lunch. And somebody looks up." pause:0.5 "And there's a ship." \
"And there's a little boat coming in. And he's stood up at the front of it. And he's counting them." \
"Twenty two." pause:0.5 "And they were already packed."
s 356 "Never bite tin foil with a filling." pause:0.3 "You'll turn into a battery." \
"So you've got a bit of chocolate, and there's a bit of foil still on it. And you bite it. And it's like somebody's plugged your tooth in." \
"And that's nearly what's happened. Because to make a battery, you only need three things. You need two different metals, and something wet and salty." \
"So there's the foil. And there's your metal filling. And there's your spit." \
"And they touch, and there's a tiny bit of electricity. And it goes straight down your tooth, and there's a nerve in there, minding its own business." \
"And some people are sat there now, and they've got no idea what I'm on about. And that's because they've got no metal in their mouth." \
"And everybody else has just put their hand on their cheek."
s 357 "These ladies are having a race." pause:0.3 "And it takes ten years." \
"It's nineteen twenty six, in Toronto. And there's a rich lawyer, and he's called Charles. And he's got no wife, and no kids. And he loves a joke. And he dies." \
"And they open his will. And he's left his holiday house to three men." pause:0.4 "And they can't stand each other." \
"And there's some men from the church, and they're always telling people not to drink. So he's left them a bit of a beer company." \
"And everybody's laughing. And then they get to the last bit." \
"All the rest of his money goes to the lady in Toronto who has the most babies. And they've got ten years. Go." \
"And people think that he's joking. And then there's no jobs, and there's no money, and everybody's really poor. And his money keeps on growing. And now it's about half a million dollars." \
"So it's in all the newspapers. And they print the scores. And they've got photographers waiting outside the houses." \
"And Charles has got some cousins, and they want it. So they go to court. And they say, he can't have meant it. And the judge has a look." pause:0.4 "And he says, he meant it." \
"And the ten years is up. And they count all the babies. And it's a draw." \
"There's four of them. And they've got nine each. So they shared it. And they bought houses, and they sent their kids to school." \
"And he was the one who never had any." pause:0.4 "So he told one joke. And it grew up, and it had thirty six birthdays a year."
s 358 "This is the mayor." pause:0.3 "And he's licking his foot." \
"There's a little town in Alaska, called Talkeetna. And there's only about nine hundred people. And it hasn't got a proper mayor." \
"And in nineteen ninety seven, there's a box of kittens outside the shop. And one of them's got no tail. So they call him Stubbs." \
"And the story goes that there was a vote. And nobody liked any of the people. So they all wrote down the cat." \
"And that bit's probably made up. But he was mayor. For twenty years." \
"And he had an office. It was the shop. And people came from all over the world for a meeting." \
"And he never put the taxes up. And he never told a lie." pause:0.4 "And when he didn't like a question, he just left."
s 359 "He's already got out." pause:0.3 "And he's going back in." \
"It's nineteen seventeen, in Halifax, in Canada. And he's called Vince. And he sends the messages for the trains. Dots and dashes, down a wire." \
"And there's two ships, and they've bumped into each other. And one of them's on fire. And people are standing at their windows, watching the smoke." \
"And a sailor comes running in. And he says, get out. That ship's full of bombs." \
"So Vince gets out. And he's running." pause:0.4 "And he looks at the time." \
"Because there's a train. And it's been coming all night, and it's got about three hundred people on it. And it's due any minute. And it goes right past that ship." \
"And nobody else knows. And nobody else can tell them. So he goes back, and he sits down, and he starts to tap." \
"Hold up the train. There's a ship on fire, and it's going to explode. I think this'll be my last message." pause:0.6 "Goodbye, boys." \
"And it was." \
"And the train stopped, a few miles up the line. And the windows blew in. And nearly everybody on it was fine." \
"And people still argue about that. Because the train was running late. And some of them think it would've been all right anyway." \
"But he didn't know that." pause:0.5 "And all down the line, they'd heard him. And that's how the rest of the world found out that Halifax needed help."
s 360 "Who put the letters in this order?" pause:0.3 "And why did everybody let him?" \
"So you look at your phone. And it's Q, and W, and E. And that's not the alphabet. That's nothing." \
"And there's a good story about it. The first typewriters had little metal arms. And if you typed too fast, they got tangled up. So he mixed all the letters up, to slow you down." \
"And I bet you've heard that one." pause:0.4 "And it's probably wrong." \
"Because the E and the R are right next to each other. And you use them together all the time. So that's the worst place you could put them." \
"So two people in Japan went back and looked at all the old machines. And at the start, it was the alphabet. And you can still see it. Have a look at the middle row." pause:0.3 "D, F, G, H, J, K, L." \
"And then it keeps on changing. A bit at a time. And they think it's because of the people who had the first ones." \
"And they were listening to messages in Morse code, and typing them out, all day long. And they kept saying, can you move that one? Can you put that one over there?" \
"And then a big company started making it. So everybody learned it. So nobody could change it." \
"And people have made better ones, or they say that they have. And nobody can be bothered." \
"So you've got a computer in your pocket. And it's got no little metal arms. And there's nothing to get stuck." pause:0.4 "And it's laid out for some people who were listening to beeps." \
"And here's one for you. You can write the word typewriter." pause:0.3 "And you only need the top row."
