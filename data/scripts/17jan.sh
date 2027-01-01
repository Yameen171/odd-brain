#!/usr/bin/env bash
# TikToks of 17 January, 286 to 300 (286 to 292 Claude G, 293 to 300 Claude Y). Voice George: GEORGE=path/to/python ONLY="286" bash data/scripts/17jan.sh. Facts: 17jan.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/sayjan; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 286 "He's in space." pause:0.3 "And he's got a sandwich in his pocket." \
"It's nineteen sixty five, and there's two astronauts in a tin can, going round the Earth. And there's Gus, and there's John. And everything on there's been planned for years." \
"And they've got special space food. It's little cubes, and it's stuff in a tube. And it's John's job to test it." pause:0.3 "And it's horrible." \
"So two hours in, he reaches into his suit, and he says, do you want a corned beef sandwich?" pause:0.4 "And Gus says, where did that come from?" \
"And he says, I brought it with me. And his friend had got it from a shop, two days before." \
"So Gus has a bite. And it starts to fall apart." pause:0.4 "And down here, you drop a crumb, and it goes on the floor. But up there, there isn't a floor. It just floats about. And it could get into the switches, or in your eye." \
"So he puts it away in his pocket. And the whole thing lasted about a minute." \
"And then they get home. And there's a meeting about it, in the government." pause:0.4 "And one man called it the thirty million dollar sandwich. And NASA had to promise that it'd never happen again." \
"And John didn't get into that much trouble. Because later on, he walked on the moon. And then he flew the very first space shuttle." \
"And do you know what was on the menu?" pause:0.5 "Corned beef."
s 287 "Your mouth isn't burning." pause:0.3 "But your brain's rung the fire brigade." \
"So you've had a chilli. And now your face is red, and your nose is running, and you're sweating. And nothing's hot. You could've kept it in the fridge." \
"But there's an alarm in your mouth. And it goes off when something's hot enough to hurt you. And the stuff in chilli sets it off." pause:0.3 "So as far as your brain knows, you've eaten a candle." \
"So it does everything it can to cool you down." \
"And water doesn't help. Because it's more like an oil, so you're just giving it a lift around your mouth. But milk does. It grabs hold of it, and it washes it off." \
"And birds hardly feel it at all." pause:0.3 "So they eat the chillies, and they drop the seeds all over the place. Which is probably what the plant wanted." \
"It wanted birds." pause:0.5 "And it got us. With a can of lager."
s 288 "This town doesn't get any sun." pause:0.3 "So they put three giant mirrors on a mountain." \
"It's called Rjukan, and it's in Norway. And it's at the bottom of a very deep valley. And every autumn, the sun goes behind the mountain." pause:0.4 "And it doesn't come back until March." \
"And it isn't dark. They can see that it's sunny. They can look up, and it's shining on the hill. It just never gets down to them." \
"And a man called Sam Eyde built the town, for his factory. And in nineteen thirteen, there's this idea, to put a mirror up there. And nobody knew how to do it." \
"So they built a cable car instead. So people could go up, and stand in the sun for a bit, and come back down." \
"And a hundred years go by. And an artist called Martin moves in. And he's got a little one. And every day, he has to push the pram a bit further down the valley, just to find some sun." \
"So he says, can't we move it?" pause:0.4 "And a lot of people thought that it was a waste of money." \
"But they built it. There's three big mirrors, and a computer that turns them. So they follow the sun all day. And they throw one patch of light, right onto the town square." \
"And on the first day, everybody came out. And they had sunglasses on, and there were deckchairs." \
"And it's only the size of a couple of tennis courts." pause:0.5 "But it's the first time they'd ever had a winter sun. And they'd had to fetch it themselves."
s 289 "This doctor's about to drink something horrible." pause:0.3 "Because nobody'll believe him." \
"It's nineteen eighty four, in Australia, and he's called Barry Marshall. And back then, if you had a sore in your stomach, everybody knew what it was. It was stress. You need to calm down, and have some milk." \
"And Barry's friend Robin keeps finding these tiny, curly little germs, in the stomachs of people who've got them." pause:0.3 "And they think, what if it's that?" \
"And everybody laughs. Because nothing can live in your stomach. It's full of acid." \
"And he can't test it on animals, because it doesn't work. And he can't just give it to somebody. So there's only one person left." pause:0.4 "So he gets a cup of the germs, and he stirs it up, and he drinks it." \
"And he doesn't tell his wife." \
"And he's fine. And then after a few days, he's being sick. And his mum says, your breath's terrible." pause:0.4 "So then he had to tell his wife." \
"And they look in his stomach, and it's red, and it's sore. And it's full of them. And he was delighted." \
"And it still took years before people listened. But now, a lot of the time, doctors can get rid of it with a couple of weeks of tablets." \
"And in two thousand and five, him and Robin won the Nobel Prize." pause:0.5 "So if he ever offers you a drink, just ask him what's in it."
s 290 "You're blinking too much." pause:0.3 "And nobody knew why." \
"So you blink about fifteen times a minute. And it's to keep your eyes wet. But you'd only need to do it about three times." pause:0.3 "So what's all the rest for?" \
"So some scientists in Japan sat people down, and they showed them Mr Bean." pause:0.4 "And everybody was blinking at the same time." \
"They didn't do it at the good bits. They waited. And when he'd finished doing something, or he'd gone out of the door, then they'd all blink." \
"And they looked in their brains. And every time, just for a second, the bit that's paying attention goes quiet." \
"So it might be a tiny little rest. Like a full stop." pause:0.5 "And now you're doing it on purpose, and it feels really weird."
s 291 "He's flying to California." pause:0.3 "And he's just landed in Ireland." \
"It's nineteen thirty eight, and he's called Douglas Corrigan. And he's got an old plane that he's fixed up himself. And it's his dream to fly across the Atlantic." \
"And he asks for permission. And they look at his plane, and they say no. And he asks them again, and they say no." pause:0.3 "Because it's a wreck. The door's tied on with wire." \
"So he says, fine. I'll just fly home to California then. And that's west." \
"And he takes off from New York, and it's foggy. And everybody's watching." pause:0.4 "And he goes east. And he just keeps going." \
"And there's petrol leaking onto his feet. So he gets a screwdriver, and he makes a hole in the floor, and lets it out. And he's got two boxes of fig biscuits, and some chocolate." \
"And twenty eight hours later, he lands in Dublin. And he gets out, and he says," pause:0.3 "where am I?" \
"And he says that it was cloudy, and he'd read his compass wrong." pause:0.4 "And he kept a straight face." \
"And they couldn't stop laughing. So they took his licence away for two weeks. And it took him about that long to get home on the boat." \
"And when he got to New York, there were a million people waiting for him. And one newspaper printed the whole headline backwards." \
"And people asked him about it for the rest of his life." pause:0.5 "And he never, ever admitted it."
s 292 "This isn't the banana that your great grandad ate." pause:0.3 "His one's nearly gone." \
"So about a hundred years ago, there was a banana called the Gros Michel. It means Big Mike. And it was bigger, and people say that it was creamier, and it didn't bruise." pause:0.3 "And every shop in the world sold that one." \
"And here's the strange bit. A banana hasn't got any proper seeds. So when you want a new plant, you cut a piece off an old one." pause:0.4 "So every single one of them's the same banana. They're all twins." \
"And that's brilliant. Until one of them gets ill." \
"And there's a fungus, and it lives in the ground. And it got one. And if it can get one, it can get all of them." pause:0.3 "And it went from farm to farm, and there was nothing that they could do." \
"And by about nineteen sixty, they'd run out of places to hide. So the banana people had to find a new one, fast. And there was a banana that the fungus couldn't touch." \
"And it's called the Cavendish. And they weren't even that keen on it." pause:0.4 "And that's the one in your kitchen." \
"And they fixed it. Except that they did the same thing again. They're all twins." \
"And there's a new fungus now. And this one can get them." pause:0.4 "So scientists are trying to make the next one." \
"So eat your banana." pause:0.5 "And tell your grandkids what it was like."
s 293 "They're having a funeral." pause:0.3 "And it's for his leg. He's stood right there." \
"He's called Santa Anna, and he's the boss of Mexico. And in eighteen thirty eight, the French are attacking, and he gets hit by a cannon. And he loses his leg." \
"And he was quite unpopular before that. But now he's a hero. So he makes sure that nobody forgets it." \
"And four years later, he's back in charge. So he digs the leg up. And he puts it in a glass box, and it goes through the city in a fancy carriage. And there's cannons, and there's poems." pause:0.4 "For a leg." \
"And it gets its own monument." \
"But then he puts the taxes up. And everybody goes off him. So they pull down his statues. And then they go and get the leg." pause:0.4 "And they drag it round the streets." \
"So he's got a new one by now. It's made of cork, and it's got a boot on it. And he's in another war, and it's with America. And he stops for his lunch." \
"And some American soldiers turn up. And he has to go, right now." pause:0.4 "And he gets away. And he leaves his lunch, and he leaves his leg." \
"And the soldiers took it home with them. And it's in a museum in Illinois. And people in Texas have asked if they could have it. And they've said no." \
"So he lost the same leg twice." pause:0.5 "And the second time, it was at lunch."
s 294 "This onion's not being mean." pause:0.3 "It thinks that you're eating it. And you are." \
"So an onion can't run away. So it's got a trap instead. There's two things inside it, and it keeps them in different rooms. And as long as they're apart, nothing happens." \
"And then you come along, with a knife." pause:0.3 "And you've knocked all the walls down." \
"So they mix. And they make a gas. And it floats up, and it gets into your eyes. And it stings." \
"So your eyes say, right, wash it out. And they start to cry." \
"And it's meant for something small, that wants to have a nibble. It's meant to say, go and eat something else." pause:0.4 "And everything else did." \
"And you looked at it, and you thought," pause:0.3 "lovely. I'll put that in with the mince."
s 295 "This spaceship cost a hundred and twenty five million dollars." pause:0.3 "And they lost it because of a ruler." \
"It's nineteen ninety nine, and it's going to Mars. And it's been flying for nine months. And all it has to do is slow down, and go behind the planet, and come out of the other side." \
"And everybody's watching the screen. And it goes behind." pause:0.5 "And it doesn't come back." \
"So they start to look for what went wrong. And it isn't the engine, and it isn't the computer." pause:0.3 "It's two teams." \
"Because one of them was working in the old American way, in pounds. And the other one thought that it was the metric way, in newtons. And nobody had said." \
"So every time that it gave itself a little push, the numbers were wrong. It was more than four times bigger than they thought. And it was only tiny pushes. But they did it for nine months." \
"So when it got to Mars, it was supposed to be about ninety miles up." pause:0.4 "And it was about thirty five. And it went straight into the air, and that was the end of it." \
"And here's the bit that hurts. A couple of them had noticed. They said, it's not where it's supposed to be." pause:0.3 "And they were told that they hadn't filled in the right form." \
"So that's the whole thing. All that maths, and all those clever people." pause:0.5 "And nobody asked, is that in inches?"
s 296 "This man's just eaten an aeroplane." pause:0.3 "And it took him two years." \
"He's French, and he's called Michel Lotito. And when he was a boy, he was having a drink, and the glass broke. And he ate it. And he was fine." \
"So then he did it for a living. And he'd go on stage, and he'd eat a bike. He ate beds, and he ate televisions, and he ate shopping trolleys." \
"And doctors had a look at him. And the lining of his stomach was twice as thick as yours." pause:0.3 "So please don't try it." \
"And he had a system. He'd cut it all up into little bits, and he'd have some oil first, and then loads of water. And he'd get through about two pounds of metal in a day." \
"And then, in nineteen seventy eight, somebody gets him a plane. It's a real one. It's a little Cessna." pause:0.4 "And he gets his saw out." \
"And by nineteen eighty, it had gone. The wheels, and the seats, and the wings. That's the story, anyway. And nobody had sat there and watched every bite." \
"But the record people believed him. And they said that he'd eaten nine tons of metal. And they gave him a lovely big brass sign, to say well done." pause:0.5 "And he ate it."
s 297 "You've stopped spinning." pause:0.3 "So why hasn't the room?" \
"It's because there's three tiny loops in your ear, and they're full of liquid. And when you turn round, the liquid gets left behind. And it pushes on some little hairs. And that's how you know that you're moving." \
"But if you keep on spinning, the liquid catches up. So now it all feels normal." \
"And then you stop." pause:0.4 "And the liquid doesn't." \
"So your ears say, we're still going. And your feet say, no we're not. And your eyes believe your ears, so they keep on sliding across the room." pause:0.3 "And you walk into the sofa." \
"And it's only for a few seconds, until it all settles down." \
"And little kids do it again, straight away." pause:0.5 "And you have to have a sit down if you've looked for something under the bed."
s 298 "This town's been on fire for more than sixty years." pause:0.3 "And you can't see it. It's under the road." \
"It's called Centralia, and it's in Pennsylvania. And there used to be a thousand people there. And there's coal under all of it." \
"And in nineteen sixty two, there's a fire down at the tip. And most people think that they were just burning the rubbish. And they thought that they'd put it out." pause:0.4 "But there was a hole." \
"And behind the hole, there's an old mine. And the coal catches light. And it's got miles and miles of it to eat." \
"So they tried to dig it out. And they tried to fill it in. And every time, they ran out of money, and the fire just went round them." \
"And people got used to it. They had warm cellars. And the snow melted on the grass." \
"And then, in nineteen eighty one, there's a boy in his gran's garden. And there's a bit of smoke, so he goes to look. And the ground opens up." pause:0.4 "And he grabs hold of a tree root. And his cousin pulls him out." \
"So after that, they paid for everybody to move. And they knocked down the houses. And they even took away the postcode." \
"But a few people said no. And they went to court, and they won. So they can stay there for the rest of their lives." pause:0.3 "And there's only a handful of them now." \
"And there's enough coal to keep it going for a very long time." pause:0.5 "So the streets are still there. And nobody's ever turned the heating off."
s 299 "She's lost her son." pause:0.3 "And this man says, hello mum. It's me." \
"It's the eighteen fifties, and Roger Tichborne's from a very rich family. And his ship goes down, and he's never seen again. But his mother won't believe it. So she puts adverts in newspapers, all over the world." \
"And twelve years later, a letter comes. It's from a butcher in Australia, in a town called Wagga Wagga. And he says, I'm Roger." \
"And there's a few little problems." pause:0.4 "Roger was thin. And this man's enormous. And Roger grew up in France, and this man can't speak any French." \
"And she takes one look at him." pause:0.4 "And she says, that's my boy." \
"And she gives him a thousand pounds a year. And the rest of the family are going mad." \
"And then she dies. So now there's nobody to say that it's him. And he wants the house, and the money. So it goes to court." \
"And it's one of the longest trials that there's ever been. And the whole country picks a side. There's songs about it, and there's plates with his face on." \
"And Roger had a tattoo on his arm." pause:0.4 "And this man didn't." \
"So they said that he was really called Arthur, and he was from London. And he got fourteen years in prison." pause:0.3 "And most people think that they were right." \
"And when he died, he had no money at all. But the family let them put a name on his coffin." pause:0.5 "And it said, Sir Roger Tichborne."
s 300 "Why's there sixty minutes in an hour?" pause:0.3 "Why isn't there a hundred?" \
"Well, you can blame some people from about four thousand years ago, in what's now Iraq. Because we count in tens, and they counted in sixties." \
"And it sounds mad. But try and share out a hundred between three people." pause:0.4 "It's a mess. And you can share sixty by two, and three, and four, and five, and six. And there's never any left over." \
"So they used it for the stars. And then the Greeks copied it. And then somebody made a clock." \
"And in seventeen ninety three, the French said, this is silly. And they made a new one. So there's ten hours in a day, and a hundred minutes in an hour." \
"And everybody hated it. And they gave up after about a year and a half." \
"So you're late for work." pause:0.5 "And it's because of a man who liked sharing."
