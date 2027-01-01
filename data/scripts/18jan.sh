#!/usr/bin/env bash
# TikToks of 18 January, 301 to 315 (301 to 307 Claude G, 308 to 315 Claude Y). Voice George: GEORGE=path/to/python ONLY="301" bash data/scripts/18jan.sh. Facts: 18jan.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/sayjan; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 301 "This diver's just reached for a dead man's hand." pause:0.3 "And it grabbed him back." \
"So three days before, there's a little tugboat, off the coast of Nigeria. And there's twelve people on it. And Harrison's the cook." \
"And it's nearly five in the morning, and he gets up to go to the toilet. He's just in his pants." pause:0.3 "And the boat turns upside down." \
"And the water comes in, and it throws him along the corridor, and it pushes him into a tiny little bathroom. And the boat goes all the way down to the bottom." \
"And it stops." pause:0.5 "And he's still breathing." \
"Because there's a bubble. There's a bit of air, trapped up by the ceiling, and his head's in it. And it's pitch black, and it's freezing. And he's got one bottle of Coke." \
"And he builds a little platform, to keep himself out of the cold. And he waits. And he prays. He said that he prayed about a hundred times." \
"And up at the top, everybody thinks that they're all gone. So they send the divers down, just to bring the bodies home." pause:0.4 "And one of them sees a hand in the water. So he reaches out for it." \
"And he says, he's alive. He's alive." \
"He'd been down there for about sixty hours. And he was the only one who made it." \
"And he said that he'd never go near the sea again." pause:0.6 "And a couple of years later, he trained to be a diver."
s 302 "There's a hole in your eyelid." pause:0.3 "And it goes to your nose." \
"So go and look in the mirror. And pull your bottom eyelid down a tiny bit, right in the corner, next to your nose. And there's a little dot." \
"And that's a plughole." \
"Because your eyes are making tears all day long, to keep them clean. And they've got to go somewhere. So they go down the plughole, and down a little pipe, and into the back of your nose." \
"And then you swallow them." pause:0.5 "Sorry." \
"But when you have a proper cry, there's too much. The pipe's full. So some of it goes down your face, and the rest of it comes out of your nose." \
"So that's not even snot." pause:0.5 "You're crying out of your nose."
s 303 "This cat's just walked out of a fire." pause:0.3 "And now she's going back in." \
"It's nineteen ninety six, in New York. And there's an old garage, and it's burning. And there's a firefighter there called David. And he sees a tiny kitten, sat outside on its own." \
"And then there's two." \
"And then he sees her. She's a stray cat, and she hasn't even got a name. And she's got four weeks old kittens in there, and there's five of them. And a cat can only carry one at a time." \
"So she goes in, and she comes out with one. And she goes in again. And every time she comes out, she's hurt a bit more. And by the end, she can't even open her eyes." \
"And she still goes back." pause:0.4 "Five times." \
"And then she does this thing. She can't see them. So she goes along the line, and she touches every one of them with her nose." pause:0.4 "She's counting them." \
"And then she lies down." \
"And David put them all in a box, and he drove them to the vet. And they called her Scarlett. And one of the kittens was too poorly. But the other four were fine. And so was she." \
"And seven thousand people wrote in, and asked if they could have her." \
"And out of all of them, they picked a lady called Karen. Because she'd been hurt as well, in a car crash." pause:0.5 "And Scarlett lived with her for twelve years. And she never had to count anything again."
s 304 "This is a country." pause:0.3 "And it's just been invaded." \
"So it's an old fort from the war. It's two big legs, and a platform on top, sticking out of the sea. And nobody wants it. So in nineteen sixty seven, a man called Roy moves in. And he says, this is mine now." pause:0.3 "I'm a prince." \
"And he makes his wife a princess. And they've got a flag, and stamps, and passports. And it's called Sealand." \
"And then one day, Roy goes on a business trip. And a helicopter turns up. And it's full of men, and they tie up his son Michael, and they take the country." \
"And it's only about the size of two tennis courts." \
"So they let Michael go. And he goes to find his dad. And you'd think that they'd ring the police." pause:0.5 "They got a helicopter." \
"And they came back as the sun was coming up. And they slid down the ropes. And they took it back." \
"And now Sealand's got a prisoner of war. And he's German. So Germany has to do something. And they ask Britain, and Britain says, it's nothing to do with us." \
"So they have to send a diplomat. All the way from the embassy, to a rusty fort, to ask a man called Roy, very nicely, if they can have him back." \
"And Roy said yes." pause:0.4 "Because he'd got something better. He said, if you've sent a diplomat, then it must be a real country." \
"And nobody agrees with him. But it's still there."
s 305 "Your stomach didn't drop." pause:0.3 "The chair did." \
"So you're on a roller coaster, and you go over the top. And you get that feeling, like somebody's taken your tummy out." \
"So normally, everything inside you is sat on everything else. Your stomach isn't bolted down. It's just hanging there, like washing. And the ground's pushing up on you all day, and you don't even notice." \
"And then the chair falls, and you fall with it. And there's nothing pushing up." pause:0.4 "And for a second, all your insides float." \
"They don't weigh anything. And there's nerves in there, and they notice." \
"And it's the same feeling that astronauts get." pause:0.5 "And they have it for six months."
s 306 "He's got the hiccups." pause:0.3 "And he's had them since nineteen twenty two." \
"So his name's Charles Osborne, and he's a farmer. And one day, he's trying to weigh a pig. And it's a massive pig. And he picks it up, and he falls over." pause:0.3 "And he goes, hic." \
"And he thinks, that'll stop in a minute." \
"And it doesn't stop. And it's the next day. And it's the next week. And it's the next year." \
"So he tries everything. And then he finds a doctor, and the doctor gives him a gas to breathe. And it works. The hiccups stop." pause:0.5 "And there's just one problem. The gas is poisonous." \
"So it's the hiccups, or it's breathing. So he picks breathing." \
"So he learned how to breathe in between, so you could hardly hear it. And he just got on with it." \
"And he got married. And he got married again. And he had eight children." pause:0.3 "With the hiccups." \
"And he even got a job at auctions, doing all the talking. And I bet every single person he ever met knew how to cure it." \
"And then in nineteen ninety, he's ninety six years old. And one day, they stop." pause:0.5 "Just like that. And nobody knows why." \
"And it's sixty eight years. And somebody worked it out, and it's about four hundred and thirty million hiccups." \
"And he got about a year of peace and quiet." pause:0.5 "So next time, just hold your breath, and don't pick up a pig."
s 307 "America nearly had hippos." pause:0.3 "For dinner." \
"It's nineteen ten, and they've got two problems. And the first one is, there isn't enough meat. And the second one's a flower." \
"It's a pretty purple flower, and somebody brought it over for a show. And it got into the rivers, and it grew, and it grew. And now the boats can't get through." \
"And a politician called Robert Broussard has an idea. And he says, what eats a lot, and lives in a river?" pause:0.5 "And you can have it with chips." \
"So he writes a law. It's two hundred and fifty thousand dollars, for hippos. And he needs some experts. So he gets Burnham, and he gets Duquesne." \
"And there's something he should probably know about them." pause:0.4 "They used to be on opposite sides of a war. And they'd both been told to kill each other." \
"And now they're sat next to each other, talking about hippos." \
"And the newspapers loved it. One of them called it lake cow bacon." \
"And nobody mentions that a hippo weighs as much as a car. And it's really, really angry. And it mostly eats grass." pause:0.3 "On land." \
"And they ran out of time, and it never happened." \
"And Duquesne turned out to be a spy. In nineteen forty one, they caught him, with a whole gang of them." pause:0.5 "So out of everybody in that room, the hippo was probably the safest."
s 308 "They nearly had a war." pause:0.3 "Because of this pig." \
"So it's eighteen fifty nine, and there's an island between America and Canada. And both sides think that it's theirs. And they're all getting on fine." \
"And an American called Lyman's got a garden. And he comes out one morning, and there's a pig in it. And it's eating his potatoes. And it's not the first time." pause:0.4 "So he shoots it." \
"And it's a British pig." \
"So he goes round, and he says sorry, and he offers ten dollars. And the man says, it's a hundred. And Lyman says, it was in my potatoes. And now they want to arrest him." \
"So America sends some soldiers. So Britain sends a warship. So America sends some more, with cannons. So Britain sends more ships." \
"And they're all stood there, looking at each other, over a pig." \
"And the British admiral gets told to land. And he says no. He says, I'm not starting a war between two great nations, over a squabble about a pig." \
"So they both agree to just stay there, and behave. And for twelve years, there's two little armies, at two ends of one little island. And nobody fires a thing." \
"And in the end, they ask the Kaiser of Germany to pick. And he thinks about it for a year, and he picks America." \
"And everybody shook hands, and they went home. And in the whole of the Pig War, nobody died." pause:0.6 "Well. One."
s 309 "When you lose weight, where does it go?" pause:0.3 "It has to go somewhere." \
"And most people say, it turns into energy. And they asked a hundred and fifty doctors and trainers and food experts. And more than half of them got it wrong." \
"So it doesn't just disappear. And it doesn't turn into muscle. And it isn't what you think it is, either." pause:0.4 "You breathe it out." \
"So fat's made of tiny little bits. And your body pulls them apart, and it mixes them with the air you've breathed in. And it turns into a bit of water, and a lot of gas." \
"So if you lost ten kilos, more than eight of them went out of your mouth." \
"And no, you can't just breathe faster. You'd only fall over." pause:0.5 "But somebody on this bus is breathing out a pizza."
s 310 "How do you win the lottery?" pause:0.3 "Easy. You buy all the tickets." \
"So Stefan Mandel's from Romania, and he's good at sums. And he's hardly got any money. So he works out a system, and he wins a lottery, and he uses it to get his family out." \
"And he ends up in Australia. And he has a thought. Every lottery's only got so many numbers. And sometimes, the prize is bigger than what it costs to buy every single one." \
"And it takes him years to find the right one. And in nineteen ninety two, it's in Virginia, in America. There's seven million ways it can go. And the prize is twenty seven million dollars." \
"So he gets thousands of people to chip in. And he prints the tickets himself, in Australia, and he puts them on a ship. And it's a ton of paper." pause:0.3 "An actual ton." \
"And they've got a few days to get them all paid for, in shops all over the place." \
"And then one of the shops says, we're too busy. And they stop." pause:0.5 "And there's about seven hundred thousand numbers that they haven't got." \
"So now it's just gambling." \
"And the balls come out. And they have to go through all of it, to find out." pause:0.5 "And they've got it." \
"And they looked into it for years, the F B I and everybody. And he hadn't broken any rules. So they changed the rules." \
"So you can't do it now." pause:0.5 "And a few years later, he went bankrupt."
s 311 "She's having a nap." pause:0.3 "And she's about to get hit by something from space." \
"It's nineteen fifty four, in Alabama. And Ann Hodges isn't feeling very well. So she's lying on the sofa, under her blankets." \
"And there's a bang. And there's a hole in the ceiling. And there's a rock, and it bounces off the radio, and it hits her on the hip." \
"And she thinks that something's blown up. And the whole town saw it. It was a fireball. And some of them think it's a plane, and some of them think it's the Russians." \
"And it's a bit of a star." pause:0.4 "Well, it's a rock. It's four and a half billion years old. And it's come all that way, and it's landed on Ann." \
"And she's got a bruise the size of a football. But she's alright." \
"And then everybody wants it. The air force takes it away. And then her landlady says, that's my roof. So that's my rock." pause:0.4 "And Ann says, you'll have to take me to court. It hit me." \
"And they argue about it for a year. And Ann gets to keep it, and she pays the landlady five hundred dollars. And by then, nobody wants to buy it." \
"But there was another piece. And a farmer called Julius found it on the road, the day after. And he just sold it. And he bought a house, and a car." \
"And Ann gave hers to a museum." pause:0.5 "And they still can't find anybody else that it's definitely happened to."
s 312 "There's a door in your ear." pause:0.3 "And it's stuck." \
"So behind your eardrum, there's a tiny little room, and it's full of air. And normally, it's the same as the air outside. So you don't feel anything." \
"And then you go up in a plane. And the air outside gets thinner. And the air inside your ear's still from the airport." pause:0.4 "So it pushes. And your eardrum bends." \
"And that's why everybody sounds like they're in a bucket." \
"But there's a little tube, and it goes from your ear to the back of your throat. And it's shut, most of the time. But when you yawn, or you swallow, it opens." \
"And the air rushes through." pause:0.5 "Pop." \
"So that noise isn't your ear breaking." pause:0.3 "It's just somebody opening a window."
s 313 "He's the most famous man in Paris." pause:0.3 "And he's famous for farting." \
"His name's Joseph, and he's from Marseille. And when he's a boy, he goes for a swim in the sea. And he puts his head under, and he holds his breath. And he feels something cold." pause:0.5 "In his bottom." \
"And he runs out, and the water comes out. And it turns out, he can do it whenever he wants. And he can do it with air, too." \
"And that's different. Because it isn't really a fart. There's no smell. He's just breathing with the wrong end." \
"So he grows up, and he's a baker. And he does it for his friends, for a laugh. And in eighteen ninety two, he goes to Paris, to the Moulin Rouge. And he says, I've got an act." \
"And he comes out on stage, and he's very serious. And he's got a red coat on, and a little white bow tie." pause:0.4 "And he does a cannon. And he does thunder. And he blows out a candle." \
"And people are crying. They're falling off their chairs." \
"And there's a famous actress, called Sarah Bernhardt. And she's the biggest star in France. And they say that he made more money than she did." \
"And he did it for over twenty years. And then the war came, and real cannons. And he didn't think that it was funny any more." pause:0.4 "So he went home." \
"And he opened a bakery." pause:0.6 "And I bet nobody asked him how he got the bread to rise."
s 314 "Your spoon isn't cold." pause:0.3 "It's exactly as warm as the table." \
"So touch something metal. And now touch something wooden. And the metal feels freezing." \
"But they've been in the same room all night. So they're the same." \
"It's you. You can't feel how cold a thing is. You can only feel how fast your own heat's leaving." \
"And you're warm. So you touch the wood, and the wood takes a tiny bit of your heat, and it can't be bothered to take any more. But the metal grabs it, and it runs off with it, all the way down the spoon." \
"So you're not feeling the cold." pause:0.5 "You're feeling yourself getting robbed."
s 315 "She's all alone in the Arctic." pause:0.3 "With a cat." \
"Her name's Ada Blackjack. And it's nineteen twenty one, and she's twenty three. And her little boy's poorly, and she can't pay for the doctor. And there's four men going on an adventure, and they need somebody to sew." pause:0.3 "So she says yes." \
"And it's an island, with nobody on it. And they've got food for six months. And a ship's coming for them in the summer." \
"And the summer comes. And the ice is too thick. And there's no ship." \
"And the food's going. So three of the men set off across the ice, to get help. And nobody ever saw them again." \
"So it's just Ada, and a man who's too ill to get up. And she looks after him. And she's terrified of bears, and she's never fired a gun. And then he dies as well." pause:0.5 "So now it's her, and Vic the cat." \
"So she teaches herself to shoot. And she sets traps. And she makes a boat, out of skins, so she can go after seals. And she's still terrified of the bears. And there's a lot of bears." \
"And she keeps a diary, every day. And she sews. And she talks to the cat." \
"And one day in August, she looks up. And there's a ship." pause:0.4 "And it's nearly two years since they left." \
"And they thought that they were coming to rescue four men." \
"And Ada got on the boat, with the cat, and she went home. And she got her little boy to a doctor." pause:0.5 "And all the explorers were gone. It was the lady who did the sewing."
