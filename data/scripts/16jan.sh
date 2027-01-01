#!/usr/bin/env bash
# TikToks of 16 January, 271 to 285 (271 to 277 Claude G, 278 to 285 Claude Y). Voice George: GEORGE=path/to/python ONLY="271" bash data/scripts/16jan.sh. Facts: 16jan.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/sayjan; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 271 "This lake's got a hole in it." pause:0.3 "And it's about to lose everything." \
"It's nineteen eighty, in Louisiana. And there's some men on a drilling rig, in the middle of a lake. And they're looking for oil." \
"And the drill gets stuck. And then the whole rig starts to lean over. So they get off, and they go to the side. And they watch it sink." \
"And that's a bit odd." pause:0.4 "Because the lake's only about ten feet deep. And the rig's a hundred and fifty feet tall." \
"So where's it gone?" pause:0.4 "Well, there's a salt mine under the lake. And they've drilled a hole in the roof." \
"And there's about fifty people down there, having a normal day at work. And somebody hears a noise, and there's muddy water coming down the tunnel." \
"And water melts salt. So the hole gets bigger, and bigger. And now it's a whirlpool. And it takes the boats, and it takes the trees, and it takes a bit of somebody's garden." \
"And there's a canal that goes from the lake to the sea. And it starts running backwards. So now the sea's coming in as well." \
"And everybody got out." pause:0.4 "All of them. Every single miner." \
"And two days later, the hole's full. And up come the boats. Pop, pop, pop. Nine of them." \
"And nobody could ever prove whose fault it was." pause:0.4 "Because the proof was at the bottom of the lake."
s 272 "You've got two holes in your nose." pause:0.3 "And right now, you're mostly using one." \
"Go on. Block one side, and have a sniff. And then do the other." pause:0.8 "One of them's easier, isn't it?" \
"You haven't got a cold. Your nose does that on purpose. One side puffs up a little bit, and it has a rest. And the other side does all the work." \
"And then, after a few hours, they swap." \
"And it might even help you smell. Because some smells like fast air, and some of them like it slow." pause:0.3 "So you get one of each." \
"And it's been doing that for your whole life." pause:0.4 "And nobody told you that there's a rota."
s 273 "This spy's got twenty seven people working for him." pause:0.3 "And not one of them's real." \
"It's the Second World War, and he's called Juan Pujol. And he hates the Nazis. So he goes to the British, and he says, can I be a spy? And they say no." \
"So he goes to the Nazis, and he says, can I be a spy? And they say, go on then. Go to London, and tell us what you see." \
"And he doesn't go to London." pause:0.4 "He goes to Lisbon. And he sits in a library, with a guide book, and he makes it all up." \
"And he's never even been to Britain. So he tells them that there's men in Glasgow who'd do anything for a bottle of wine." pause:0.4 "And they believe him." \
"So now the British want him after all. And together they make up a whole gang. There's a pilot, and there's a sailor, and there's a waiter. And the Germans are paying for all of them." \
"And one of them makes a mistake. So they say that he's died. And they put it in the newspaper." pause:0.4 "And the Germans send money for his wife." \
"And then it's D-Day. And he sends them a message. He says, this is a trick. The real one's coming somewhere else. And they keep a whole army waiting for it." pause:0.4 "And it never came." \
"And they were so pleased with him that they gave him a medal. And then the British gave him one as well." pause:0.4 "And the other twenty seven got nothing."
s 274 "This dog's just walked home." pause:0.3 "From two and a half thousand miles away." \
"It's nineteen twenty three, and he's called Bobbie. And his family have driven right across America for a holiday. And Bobbie's on the back of the car." \
"And they stop for petrol, in Indiana. And some other dogs start on him, and he runs off. And they look everywhere. They even put it in the newspaper." pause:0.4 "And he's gone." \
"So they have to drive home without him. All the way to Oregon. And that's that." \
"And it gets to winter. And six months go by. And one day, the youngest girl's walking down the street." pause:0.4 "And there's a dog." \
"He's skinny, and he's filthy, and his paws are worn right down. And she says, oh, look. It's Bobbie." pause:0.4 "And he goes mad." \
"And nobody can believe it. So they start to ask around. And letters come in from people all along the way. Because he'd been stopping at their houses." \
"He'd had his dinner with them, and he'd had a sleep. And there was one lady who'd looked after his feet. And then every time, he'd get up, and he'd go west." \
"And nobody knows how he did it. He'd swum across rivers, and he'd gone over the mountains in the snow." \
"And they gave him medals. And they gave him a little house of his own." pause:0.4 "And I've got to be honest. I can't find my car in a car park."
s 275 "There's a tiny hole in the plane window." pause:0.3 "And they put it there on purpose." \
"You're six miles up. And outside it's so thin that you couldn't breathe. So they pump the plane full of air. And all of that air's pushing on the window." \
"So there isn't one window. There's three. And the one by your nose is just to keep your fingers off." \
"And the hole's in the middle one. So the air goes straight through it, and the outside one does all the pushing." pause:0.3 "And the middle one just sits there, and waits. In case it's needed." \
"And it lets the damp out as well. So you can see." \
"So if you find it, leave it alone." pause:0.4 "It's the only one on the plane that's having a day off."
s 276 "This man's the Emperor of America." pause:0.3 "And nobody voted for him, because he just decided." \
"He's called Joshua Norton, and he lives in San Francisco. And he used to be rich. And then he put all of his money into rice, and he lost the lot." \
"And he disappears for a bit. And in eighteen fifty nine, he walks into a newspaper, and he hands them a note. And it says, I'm the Emperor of the United States." \
"And they think it's so funny that they print it." pause:0.4 "And then everybody just sort of goes along with it." \
"So he walks around all day in a big blue uniform. And he checks the pavements. And he checks that the trams are on time." \
"And he's got no money, so he prints his own. It's got his face on it." pause:0.4 "And the restaurants take it." \
"And then one day, a policeman arrests him. And the whole city's furious. And the chief of police lets him go, and he says sorry. And after that, when he goes past, they salute." \
"And he tells them all to build a great big bridge, across the bay. And everybody laughs." pause:0.4 "And sixty years later, they built it." \
"And in eighteen eighty, he dies, on his way to a talk. And when they looked in his room, he'd got almost nothing." \
"And about ten thousand people came to say goodbye." pause:0.5 "And he never ruled over anybody. They just liked having him."
s 277 "It's raining meat." pause:0.3 "And there isn't a cloud in the sky." \
"It's eighteen seventy six, in Kentucky. And Mrs Crouch is in her garden, and she's making soap. And something lands next to her. Splat." \
"And then there's another one. And it's all coming down, big lumps of it. And it goes on for a few minutes. And then it stops." \
"And there's enough of it to fill a wagon." pause:0.4 "And nobody knows what to do." \
"So two men come round to have a look. And they do what anybody would do." pause:0.4 "They taste it. And they said that it was lamb. Or it might've been deer." \
"So now it's in all the newspapers. And the scientists want some. And one of them says, it isn't meat, it's a sort of jelly that grows in the ground. But it hadn't been raining. And then they looked closer." pause:0.4 "And it was meat." \
"So how does meat get in the sky?" \
"Well, there's a lot of vultures round there. And when a vulture's had too much to eat, and it needs to get away, it does something to make itself lighter." pause:0.5 "It brings it all back up." \
"And when one of them does it, the others join in." pause:0.4 "And nobody can prove it. But it's still the best answer that we've got." \
"And there's still a piece of it, in a jar, in a museum." pause:0.5 "And two men in Kentucky had tasted it."
s 278 "There's a duck in the sea." pause:0.3 "And there's twenty eight thousand more behind him." \
"It's nineteen ninety two, and there's a ship in the middle of the Pacific, in a terrible storm. And some of the big boxes fall off the side." \
"And one of them breaks open. And it's full of bath toys. There's yellow ducks, and red beavers, and blue turtles, and green frogs." pause:0.3 "And they all float." \
"And nobody's that bothered. But ten months later, somebody's walking on a beach in Alaska. And there's a duck. And then there's another one." \
"And there's a scientist called Curtis, and he studies where the sea goes. And normally, he throws in about a thousand bottles, and he waits. And he's just been given twenty eight thousand ducks." \
"So he tells everybody on the beach to look out for them. And people start to ring him up. And he puts every single duck on a map." \
"And it turns out that there's a huge, slow circle in the sea. And it takes about three years to go round. So the ducks were going round and round, like a bath with no plug." \
"And then he worked out where they'd go next. And some of them went up north, and they got stuck in the ice." \
"And all the ducks had gone white by then. Because of the sun." \
"And nobody had planned it. But it's one of the best sea experiments that anyone's ever done." pause:0.5 "And it was done by a duck."
s 279 "You've just hit your funny bone." pause:0.3 "And it isn't funny, and it isn't a bone." \
"It's a nerve. And it's a long one. It goes from your neck, all the way down your arm, and into your little finger." \
"And nearly everywhere, it's tucked in nice and deep, where nothing can get it. Except for one place. It has to get round your elbow." \
"And just there, there's nothing on top of it but skin. So when you bang it, you're squashing it against the bone." \
"And your brain doesn't know that it was your elbow. It just knows which wire's shouting. So it says," pause:0.3 "ow, my little finger." \
"And nobody's sure why it's called that. But the big bone in your arm's called the humerus." pause:0.5 "So that might be the whole joke."
s 280 "They've dug up a giant." pause:0.3 "He's ten feet tall, and he's made of stone." \
"It's eighteen sixty nine, and some men are digging a well on a farm in New York. And they hit a foot." \
"And by the next day, there's a tent over him. And there's a queue. And it's fifty cents to have a look." pause:0.3 "And thousands of people come." \
"And some of them say that he's a real man who's turned into stone. And some of them say that it's just a very old statue. And nobody looks at the farmer." \
"Because the farmer's got a cousin, called George Hull." pause:0.4 "And George had him made. He bought a big block of stone, and he paid some men to carve it. And then he buried it, and he waited a whole year." \
"And there was a famous showman called Barnum. And he wants to buy the giant. And they say no." pause:0.4 "So he makes a copy. And he tells everybody that his is the real one, and the other one's a fake." \
"So now there's a fake giant, and there's a fake of the fake giant." pause:0.3 "And people are paying to see both of them." \
"So they take Barnum to court. Because he called their giant a fake." pause:0.4 "And by then, George has owned up. So the judge says, well, it is one." \
"And you can still go and see him, in a museum." pause:0.4 "And it still costs you money."
s 281 "There's a statue of this dog in New York." pause:0.3 "And it might be the wrong dog." \
"It's nineteen twenty five, and there's a little town in Alaska, called Nome. And the children are getting very ill. And the medicine's nearly seven hundred miles away." \
"And it's the middle of winter. The sea's frozen, and the planes can't fly in that. So there's only one way to get it there." pause:0.4 "Dogs." \
"So there's twenty teams of them, all in a line. And each one takes the medicine for a bit, and then they pass it on to the next." \
"And most of them go for about thirty miles. But there's a dog called Togo. And he's twelve, and he's small. And he used to be such a handful that they gave him away." pause:0.3 "And he jumped through a window, and he ran back." \
"And Togo goes for two hundred and sixty miles. And he goes straight across the frozen sea, in a storm, in the dark. And the ice breaks up just after them." \
"And he hands it on. And the last team takes it for about fifty miles, into the town. And the dog at the front's called Balto." pause:0.4 "So Balto's the one in the photograph." \
"And the children got their medicine. And Balto got a statue, in the middle of New York." \
"And Balto did nothing wrong. He was a good dog." pause:0.4 "But it took them about seventy five years to give Togo one." pause:0.5 "And it's a bit smaller."
s 282 "Why does mint feel cold?" pause:0.4 "Because it isn't." \
"If you put a thermometer in your mouth, and then you had a mint, it wouldn't really move. But it feels like you've opened a window." \
"So there's little alarms in your mouth, and their job's to tell you when something's cold. And there's a thing in mint that sets them off." pause:0.3 "It fits them just like a key." \
"So the alarm rings. And your brain doesn't check. It just says, ooh. Chilly." \
"And when you breathe in, or you have a drink of water, the alarm's already half way there." pause:0.3 "So it feels freezing." \
"And chilli does the same thing, but it's got the key for hot." pause:0.5 "So your mouth's been lied to by a plant. Twice."
s 283 "There's a whale on the beach." pause:0.3 "And they've decided to blow it up." \
"It's nineteen seventy, in Oregon. And a whale's washed up, and it's already dead. And it weighs eight tons, and it's starting to smell." \
"And nobody knows what to do with it. They can't bury it, because the sea'll dig it up again. And they can't burn it. So they ask the people who build the roads." \
"And they said, well. When there's a big rock in the way, we use dynamite." pause:0.4 "So they put half a ton of it under a whale." \
"And the plan is that it'll go into tiny little bits, and the seagulls will eat them." pause:0.3 "And there's a man there who knows about explosives. And he tells them that it's far too much. And they don't listen." \
"So everybody stands back, and they get their cameras out. And there's a big boom." pause:0.4 "And they all cheer." \
"And then it goes a bit quiet." pause:0.4 "And then it starts to land." \
"There's whale on the ground, and there's whale on the people. And there's a piece as big as a table. And it goes right over their heads, and it lands on a brand new car." \
"And it was his car. The man who told them." \
"And nobody was hurt. And most of the whale was still there." pause:0.4 "And the seagulls had all gone home, because of the noise."
s 284 "This planet's on all the maps." pause:0.3 "And it doesn't exist." \
"It's eighteen fifty nine. And there's a man in France called Le Verrier. And he's a bit of a star. Because he'd found a planet with nothing but a pencil." \
"He'd looked at how another planet was wobbling. And he said, something's pulling on it. Look there. And they looked there." pause:0.4 "And it was Neptune." \
"So now he's looking at Mercury. And that's wobbling as well. And it's only a tiny, tiny bit. So he says, easy. There's another planet. And he calls it Vulcan." \
"And then a doctor writes to him, and he says, I've seen it. I saw it go past the sun. And Le Verrier gets straight on a train, and he goes to his house. And he believes him." \
"So now everybody's looking for it. And some people see it. And some people don't. And it goes on like that for more than fifty years." \
"And then, in nineteen fifteen, there's another man. And he says, there's nothing there. You don't need a planet. You need a new idea of what gravity is." \
"He says that the sun's so heavy that it bends space. And he does the sums for Mercury." pause:0.4 "And it comes out right. And he was so excited that he couldn't work for days." \
"And that was Einstein." pause:0.5 "So the planet wasn't there. And it still changed everything."
s 285 "There's a little worm floating in your eye." pause:0.3 "Look at something bright, and you'll see it." \
"And when you try and look straight at it, it runs away." \
"But it isn't on your eye. It's inside it. Your eye's full of clear jelly. And as you get older, tiny little bits of it stick together." \
"And the light comes in, and it hits them. And they make a shadow, on the back of your eye. So you're not even seeing the thing." pause:0.3 "You're seeing its shadow." \
"And it runs away because it's in there with you. So when your eye moves, it moves as well." pause:0.4 "You can't chase it. You're carrying it." \
"Nearly everybody gets a few. And most of the time, your brain just hides them." pause:0.3 "And if you suddenly get a lot of new ones, get somebody to look at it." \
"Anyway. You're going to see it all day now." pause:0.4 "Sorry about that."
