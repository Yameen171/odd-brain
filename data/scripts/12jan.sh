#!/usr/bin/env bash
# Narration for the TikToks of 12 January (211 to 225). One quoted argument is one line; pause: is silence. ONLY="211 212" records just those.
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/say12; mkdir -p $T; ~/.cache/kokoro/venv/bin/python tools/say.py $T/v$n am_michael "$@" >/dev/null && mv $T/v$n.wav public/ && mv $T/v$n.json src/ && echo "voice $n"; }
s 211 "Tomorrow morning, everybody drives on the other side of the road." pause:0.5 "And that really happened. It's nineteen sixty seven, and it's Sweden. And they drive on the left. And next door, everybody drives on the right." \
"So they'd asked people, do you want to swap? And eighty three percent of them said no." pause:0.3 "And they did it anyway." \
"So one Sunday, at ten to five in the morning, every car in the country has to stop. And then they all creep across to the other side of the road. And they wait there." pause:0.6 "And at five o'clock, off they go." \
"And you'd think it'd be carnage. It wasn't. There were fewer crashes than on a normal day." pause:0.3 "And that went on for ages. So is the right just safer?" \
"No. They were terrified. Everybody was going slowly, and looking twice, and thinking about every single corner." "And then they got used to it. And after a couple of years, the crashes came back." \
"So the road never got any safer. For a little while, the drivers did." pause:0.4 "The dangerous bit isn't when you're scared. It's when you've stopped thinking about it."
s 212 "There's twelve black dots here. How many can you see?" pause:1.6 "And now look at a different one." pause:1.2 "Yeah. They keep running off." \
"But they're not moving. This is just a picture. I promise." \
"You only see properly in a tiny little spot, right where you're looking. And everything round the edge is a bit of a blur. So your brain has a guess. And it sees all those grey lines, and it says, yeah, it's probably just more of that." \
"So the dots are there. Your brain's painting over them." pause:0.4 "Now what else is it not telling you?"
s 213 "The computer says that there's a nuclear missile coming. And you've got a few minutes to decide." pause:0.6 "It's nineteen eighty three, and it's just after midnight. And Stanislav Petrov's in a bunker near Moscow, watching for an American attack." \
"And the siren goes. And there's a big red screen, and it says, launch." pause:0.3 "And then there's another one. And another one. Five missiles. And the computer says that it's sure." \
"And his job's to pick up the phone, and tell them. And they've got a few minutes to fire back." pause:0.4 "But something's bothering him. If you were going to start a war, would you really send five?" \
"And the radar on the ground can't see anything. But he doesn't know. He said afterwards that it was fifty fifty." pause:0.5 "So he picks up the phone. And he says, it's a false alarm." \
"And then he has to wait." pause:1.0 "And nothing happens." \
"And do you know what it was? It was the sun. It was shining off the top of some clouds, and the satellite thought that it was a rocket." \
"So the machine was certain, and it was wrong. And he wasn't sure at all." pause:0.4 "And you're here, because one man had a bit of doubt."
s 214 "Shuffle a pack of cards. And you're holding something that's probably never existed before." pause:0.5 "It's only fifty two cards. And people have been shuffling them for hundreds of years. So surely somebody's had this one?" \
"Well, let's count. There's fifty two cards that could be on the top. And then there's fifty one for the next one. And then there's fifty. And you times all of that together." \
"And you get an eight, with sixty seven zeros after it." pause:0.4 "And that's not a number. That's just silly." \
"So let's try and use them up. Get everybody on Earth, all eight billion of us, and give them a pack each. And they do a new shuffle every second. And they started at the Big Bang." pause:0.5 "And they still haven't done them all. They've not even made a dent." \
"But there's a catch. It's got to be a proper shuffle. And two people worked it out, and it takes about seven good ones. If you do it twice and you say, that'll do, then there's still a load of the old order hiding in there." \
"So do it seven times. And then have a look at it. Because nobody's ever seen that before." pause:0.4 "And nobody ever will again. And you're going to use it to play snap."
s 215 "You walk out into the sun, and you sneeze." pause:0.5 "And if that's never happened to you, then you think that I'm making it up." \
"But it's real. And it's about one in four people. And it runs in families, so if you do it, have a look at your mum." \
"And nobody's really sure why. But the best guess is that it's crossed wires. The nerve for your eyes, and the nerve for your nose, go right past each other. So the light says, that's bright. And your nose says, what, me?" \
"And scientists have given it a name. It's called ACHOO." pause:0.4 "No, really. They made the letters fit." pause:0.3 "So, do you do it? Or are you one of the weird ones?"
s 216 "Somebody's just broken into your telly." pause:0.5 "It's Chicago, in nineteen eighty seven, and it's a Sunday night. And the sports news is on. And then it goes black." \
"And there's a man in a rubber mask. And he's just rocking about, and there's a horrible buzzing noise." pause:0.3 "And then he's gone. And the sports man comes back on, and he says, well, if you're wondering what's happened, so am I." \
"And two hours later, it's a different channel. And people are watching Doctor Who. And he's back." "And this time he's talking. And he's laughing, and he's humming, and he's throwing things about. And it goes on for a minute and a half. And the people at the station can't stop him." \
"Because he hadn't gone in the building. They think that he'd pointed his own signal at the top of their tower. And it was stronger than theirs. So the tower just sent him to everybody." \
"And you'd need to really know what you were doing. So how many people in Chicago could even do that?" pause:0.4 "Not many. So they'd find him, wouldn't they?" \
"And the government looked for him. And people on the internet are still looking." pause:0.5 "And nobody's ever found him." \
"And he got into thousands of living rooms, and he had the whole city listening. And he had absolutely nothing to say."
s 217 "You've just won a million. And so has everybody else." pause:0.5 "It's nineteen ninety two, in the Philippines. And Pepsi's putting numbers under the bottle tops. And if yours comes up on the telly, you win. And the top prize is a million pesos." \
"And everybody goes mad for it. And one night in May, they read out the number. And it's three four nine." \
"And there's a family looking at their bottle top. And it says three four nine. And they're screaming. And then they hear next door. And they're screaming as well." \
"Because there was meant to be two of them. And there'd been a mistake. And they'd printed about eight hundred thousand." \
"So what do you do? If you pay everybody, that's billions and billions of dollars. So they said, sorry, those ones don't have the right code on. And they offered them five hundred pesos. And that's about eighteen dollars." \
"And nearly half a million people took it. But a lot of them didn't. And there were riots, and lorries on fire. And people died." \
"And it went to court. And it took fourteen years, and Pepsi won." pause:0.4 "And here's the thing. Nobody was poorer than they'd been the day before. But for one night, they'd been rich." pause:0.4 "And you can't give somebody a million, and then ask for it back."
s 218 "Get a pencil. I'm going to make it go soft." pause:0.6 "Hold it near the end, nice and loose. And wobble it up and down. Not too fast." pause:0.8 "And look at that. It's gone all rubbery." \
"But the pencil's fine. It's as hard as it ever was. It's your eyes that can't keep up." \
"Because they don't let go of things straight away. So you're not seeing the pencil. You're seeing where it is, and where it just was, all smudged together. And some bits move more than others. So it looks like it bends." \
"So everybody who's ever done this at school was right." pause:0.3 "And everybody who said, do your work, was missing it."
s 219 "This island was on Google Maps. And then some scientists went to have a look, and it wasn't there." pause:0.5 "It's called Sandy Island. And it's near Australia, and it's bigger than Manhattan. And it'd been on the charts for over a hundred years." \
"And it's twenty twelve, and there's a ship going past. And they notice something funny. One map says that there's an island. And the other one says that the water's more than a kilometre deep." \
"So they go and look. And they're creeping up on it, in the dark, in case they hit it." pause:0.6 "And there's nothing. It's just sea. And they sail right through the middle of it." \
"So who made it up?" pause:0.4 "Probably nobody. It goes back to a whaling ship, in eighteen seventy six, that wrote down that it'd seen some land. And they might have seen a floating island of rock, that'd come out of a volcano. Because that's a real thing." \
"And then somebody copied it on to a map. And somebody else copied that map. And everybody thought that the last person must've checked." pause:0.4 "And it went all the way up to the satellites." \
"So nobody lied. And nobody looked." pause:0.4 "And that's how you get an island. So where did you hear the last thing that you're sure about?"
s 220 "I can tell if you've made your numbers up." pause:0.5 "Have a look at any big list. Rivers, or towns, or what's in people's bank accounts. And just look at the first number. You'd think that it'd be all of them the same, wouldn't you? One to nine." \
"It isn't. About a third of them start with a one. And hardly any start with a nine." \
"And a man called Simon Newcomb worked it out from a dirty book. It was full of tables of numbers, and everybody used it. And the pages at the front were filthy, and the ones at the back were clean." \
"But why?" pause:0.3 "Well, say you've got a hundred pounds, and it's growing. To get off the ones, it's got to double. And that takes ages. But when you get to nine hundred, you only need a little bit more, and you're back on a one." \
"So things spend most of their life starting with a one. And here's the good bit. People don't know that." "So when somebody makes up their expenses, they spread them all out. Loads of sixes, and loads of sevens. Because it looks more random." \
"And there's people who check for that. It doesn't prove that you did it. But it tells them where to look." pause:0.4 "So if you're ever going to lie about a number." pause:0.4 "Don't."
s 221 "One of your eyes is the boss. And I can show you which one." pause:0.5 "Put your hands out, and make a little hole. And look through it at something across the room. With both eyes open." pause:0.8 "Now shut your left eye." pause:1.0 "Is it still there?" \
"If it is, then your right eye's the boss. And if it jumped, then it's your left." \
"And it's the right one for about two out of three people. And you've gone your whole life, and nobody's ever told you that one of them's been getting the final say." \
"So go on. Left, or right?" pause:0.4 "And try not to upset the other one."
s 222 "This woman was on the Titanic. And that wasn't even her worst one." pause:0.5 "She's called Violet Jessop, and she works on the ships. And there's three of them, and they're sisters. The Olympic, the Titanic, and the Britannic." \
"So it's nineteen eleven, and she's on the first one. And it crashes into a warship. And it just about gets home." pause:0.3 "And seven months later, they move her to a nice new one." \
"And you know what happens to that one. And she's getting in a lifeboat, and somebody gives her a baby. And she holds it all night. And in the morning, on the rescue ship, a woman runs up, and grabs it, and runs off. And she never even said a word." \
"So would you ever go on a boat again?" pause:0.4 "She did. It's the war, and she's a nurse, and she's on the third one. And it hits a mine." \
"And her lifeboat's getting pulled into the propellers. So she jumps. And she goes under, and she bangs her head. And she's had a fractured skull, and she gets out of that as well." \
"And she'd learnt one thing from the Titanic. Take your toothbrush." \
"And then she went back to work. On the ships. For years and years." pause:0.5 "So was she the unluckiest woman in the world? Or the luckiest?"
s 223 "This chicken lived for eighteen months. Without his head." pause:0.5 "It's nineteen forty five, in Colorado. And a farmer called Lloyd's getting the dinner ready. And he does what farmers do." pause:0.4 "And one of them just gets up, and walks off." \
"And the next morning, he's still going. He's trying to peck the ground. And he's trying to sleep with his head under his wing." pause:0.4 "And there's a bit of a problem with that." \
"So how's he doing it? Well, a chicken's brain doesn't sit like ours. A lot of it's right down at the back, by the neck. And the axe went a bit high. And it missed the bit that does the breathing, and the walking, and the balance." \
"So Lloyd gives him food with an eye dropper. And he calls him Mike. And Mike gets fat." "And then Mike goes on tour. And people queue up, and they pay to see him, and he's in the magazines." \
"And it all came to an end in a motel in Phoenix. And Lloyd was properly upset about it." pause:0.4 "And there's still a festival for him, every year." \
"So all the clever bits had gone. And he could still walk about, and eat, and look busy." pause:0.5 "And I think that we've all worked with somebody like that."
s 224 "Shut your eyes. What colour is it?" pause:1.2 "You're going to say black. But have a proper look." pause:0.8 "It's not, is it? It's more of a dark grey." \
"And it's got a name. It's called eigengrau. And it means your own grey." \
"Because your eyes never switch off. Even when there's no light at all, there's still little bits of them going off by accident. And your brain can't tell. So it thinks that it's seeing something, everywhere, very, very faintly." \
"So you've never seen nothing." pause:0.5 "Even in the dark, you're looking at yourself."
s 225 "They built a new road. And it made everybody late." pause:0.5 "And I can prove it. There's four thousand cars, and they all want to get from here to here. And there's two ways to go. And each way's got a big road, that's always forty five minutes. And a little one, that gets slower when it's busy." \
"So they split up, half and half. And everybody gets there in sixty five minutes. Lovely." \
"And now we build a shortcut, right in the middle. And it's so quick that it takes no time at all. So everybody thinks, I'll use both of the little roads, and I'll skip the big ones." pause:0.5 "And everybody does. So the little roads are jammed. And now it takes eighty." \
"So go back to the old way, then." pause:0.3 "You can't. If you're the only one who does, it takes you eighty five." "So everybody's stuck. And nobody did anything silly." \
"And it's a proper bit of maths. A man called Braess worked it out, in nineteen sixty eight. And in nineteen ninety, New York shut one of its busiest streets for the day. And everybody was waiting for chaos." pause:0.4 "And the papers said that the traffic got better." \
"So sometimes the way to get there faster is to take a road away." pause:0.4 "But you try telling that to the bloke who's built it."
