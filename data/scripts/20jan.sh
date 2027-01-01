#!/usr/bin/env bash
# TikToks of 20 January, 331 to 345 (331 to 337 Claude G, 338 to 345 Claude Y). Voice George: GEORGE=path/to/python ONLY="331" bash data/scripts/20jan.sh. Facts: 20jan.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/sayjan; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 331 "They've just bought a house in a country." pause:0.3 "And there isn't a country." \
"It's eighteen twenty two, and there's a Scottish soldier called Gregor. And he tells everybody in London that he's a prince. And his country's called Poyais, and it's lovely, and there's loads of room." \
"And he's got a guidebook. And it's over three hundred pages long. And it's all in there. The weather, and the farms, and the capital city." \
"And he wrote it himself. And he put somebody else's name on it." \
"And he's printed some money. And people swap their real money for it." pause:0.4 "And people lend him two hundred thousand pounds." \
"And about two hundred and fifty people sell everything they've got. And they get on two ships, and they sail for weeks and weeks." \
"And they get there. And they're looking for the city." pause:0.6 "And it's trees." \
"It's just jungle. And there's nobody to meet them. And then the rain starts, and they get ill. And most of them never went home." \
"And when a few of them finally get back to London, it's in all the papers. And do you know what some of them said?" pause:0.4 "It wasn't Gregor's fault. It must've been the people he put in charge." \
"Because if he'd made it up, they'd given everything away for nothing. And that's a lot harder to believe in than a country." \
"And Gregor's gone to Paris." pause:0.5 "And he's selling it again."
s 332 "They've built a cell just for him." pause:0.3 "Because he keeps leaving." \
"His name's Joe. And it's the eighteen sixties, in Australia. And he's in prison, and he gets out. And they catch him, and he gets out again." \
"So the governor's had enough. And he says, build me one that he can't get out of." \
"So it's made of stone. And then they line it with great big planks of wood. And they bang about a thousand nails in." \
"And the governor comes to have a look. And he's really pleased with it. And he says to Joe, if you get out of here, I'll forgive you." pause:0.5 "And he's being funny." \
"But Joe's not very well in there. So the doctor says, he needs some fresh air. So they put him out in the yard, and they give him a hammer, and they say, smash those rocks." \
"And there's a guard watching him. And every day, the pile gets a bit bigger. And nobody comes to take it away." \
"And after a while, you can only see the top half of Joe." pause:0.4 "And every now and then, he isn't hitting the rocks." \
"He's hitting the wall." \
"And one day, he's gone. And there's a hole." \
"And nobody can find him, for two years. And then one night he breaks into a place that makes wine. And the owner comes home." pause:0.4 "And he's brought some policemen back for a drink." \
"So they lock him up again. And there's a new governor now. And Joe says, excuse me. The last one said he'd forgive me." \
"And they checked." pause:0.5 "And he had said it. And they let him out."
s 333 "You've gone red." pause:0.3 "And saying it's just made it worse." \
"So somebody looks at you, and your body panics. And it opens up all the little pipes in your face. And they fill up with blood. And now everybody can see it." \
"And you can't stop it. And you can't do it on purpose, either. Go on. Try." pause:0.6 "See?" \
"So it's a really strange thing to have. It's a light on the front of your head, and it says, I'm embarrassed. And it turns out that chickens go red as well. Somebody checked." \
"And some scientists think that's what it's for. Because you can fake a smile. And you can fake being sorry. But you can't fake that." \
"So it's the one bit of your face that can't lie." pause:0.5 "And it's awful."
s 334 "This raccoon's been sent to the president." pause:0.3 "And he's supposed to eat her." \
"It's nineteen twenty six, and it's nearly Thanksgiving. And a man in Mississippi thinks, I'll send the president something nice for his dinner." \
"And he puts her in a box. And she's alive." \
"And the president's called Calvin Coolidge, and he hardly ever talks. And he's very serious. And he opens the box. And she looks at him, and he looks at her." pause:0.5 "And he has something else for dinner." \
"And they call her Rebecca. And at Christmas, she gets a collar. And it says, the White House raccoon." \
"And she's got the run of the place. And she plays in the bath with a bar of soap. And she goes for walks on a lead. And the most important man in America's on the other end of it." \
"And she hates being told what to do. So she keeps getting out. And she goes up a tree, and there's grown men in suits stood at the bottom of it, going, Rebecca." \
"And they think, maybe she's lonely. So a policeman finds her a boyfriend, and he's called Reuben." pause:0.4 "And she doesn't think much of him. And he runs away." \
"And people write about her in the newspapers. And at Easter, there's thousands of children on the lawn. And the president's wife brings her out to meet them, in her arms." \
"And when Calvin stops being president, they all have to move out. And she goes to live at the zoo." \
"And there's presidents who've done less than her, and they've got a statue." pause:0.3 "And she was only supposed to be there for one dinner." \
"She came for Thanksgiving." pause:0.5 "And she stayed for two years."
s 335 "Shut your eyes." pause:0.3 "I'm going to pour you a drink." \
"And you can't see it. And you can't touch it. And you'd still know if it was hot." \
"And they've tested it. They poured hot water and cold water, and people just listened. And most of them got it right." pause:0.3 "And they didn't know how they knew." \
"So cold water's a bit thicker. So when it lands, it makes tiny little bubbles. And they go, ting. And hot water's thinner, and it makes great big ones. And they go, blub." \
"And that's what you're hearing. It's the size of the bubbles." \
"And nobody ever taught you that. And you weren't born with it, either. Little kids can't do it. You picked it up, when you were about six, from listening to the kettle." \
"So you've had a superpower, all this time." pause:0.5 "And it's tea."
s 336 "He's sending coal to the one place that's full of coal." pause:0.3 "And he's about to get rich." \
"His name's Timothy Dexter, and it's seventeen something, in America. And he left school when he was eight. And all the posh people can't stand him." \
"So they give him bad advice. And they think it's really funny. And somebody says, you should sell bed warmers, Timothy. To the hottest islands in the world." pause:0.4 "So he sends thousands of them." \
"And they're pans, with a long handle. And it's where they make sugar. And they go, oh, brilliant. A massive spoon." pause:0.3 "And they buy the lot." \
"So somebody says, send some coal to Newcastle. And Newcastle's where the coal comes from. And he does it." \
"And the story goes, it turned up in the middle of a strike. And there wasn't any coal. And they paid him a fortune." \
"So now he's really rich. And he calls himself a lord. And he fills his garden with statues of famous people. And one of them's him." \
"And he wants to know if people like him. So he pretends that he's dead." pause:0.4 "And three thousand people come. And he's hiding, and he's watching them." \
"And his wife isn't crying. And he was horrible to her about it. So now we know." \
"And then he writes a book. And there isn't a single full stop in it. And there isn't a comma, and people complain." \
"So he prints it again. And he puts a page at the back." pause:0.5 "And it's nothing but full stops and commas." \
"And he says, there you go. Put them in yourself."
s 337 "He's been down this cave for two months." pause:0.3 "And he thinks it's been one." \
"It's nineteen sixty two, and his name's Michel. And he's twenty three. And he's looking for a way to find out what happens to you if nobody tells you the time." \
"So he goes down a cave, in the mountains. And there's ice at the bottom of it. And he doesn't take a watch. And there's no sun down there, so there's no morning." \
"And he's got a telephone. And when he wakes up, he rings the men at the top. And when he eats, he rings them. And they write down the real time." pause:0.3 "And they're not allowed to tell him." \
"And he does a little test with them. He's got to count to a hundred and twenty. One number every second. So it should take two minutes." \
"And he counts. And he gets to the end, and he's really pleased." pause:0.5 "And it took him five." \
"And he had no idea. And he'd have a little nap, and it'd been hours and hours. And he was saving his food, because he thought he had weeks to go." \
"And then the phone rings. And they say, that's it, Michel. You're done." \
"And he says, no. I've got nearly a month left." pause:0.4 "And he thought they were having him on." \
"So his head had lost nearly four weeks. But here's the strange bit. His body hadn't. They looked at all the phone calls. And he'd been getting up and going to bed about once a day, the whole time." \
"So there's a clock in you. And it works. And it just doesn't tell you." \
"And ten years later, he did it again." pause:0.5 "For six months."
s 338 "He's about to cut the rope." pause:0.3 "And he's the one stood in the lift." \
"So it's the eighteen fifties, in New York. And buildings are only about as tall as you can be bothered to walk up. And there are lifts. But they're for boxes." \
"Because it's a platform, on a rope. And ropes snap." pause:0.3 "So nobody's getting on one." \
"And there's a man called Elisha Otis. And he works in a factory that makes beds. And he's got to get all this heavy stuff upstairs, and he doesn't want it landing on anybody." \
"So he makes a brake. And it's so simple. There's a big spring on the top. And the rope's holding it down. So if the rope goes, the spring jumps out, and it grabs the sides." \
"And he starts a company. And he hardly sells any." pause:0.4 "Because people don't want to hear about it. They want to see it." \
"So there's a huge show on, in a glass palace. And he builds a lift in the middle of it, and there's nothing around it. And he gets on, and he goes right up. And there's a big crowd. And there's a man up there with an axe." \
"And Otis tells him to cut it." pause:0.7 "And it drops." \
"And it goes about as far as your hand. And it stops." \
"And everybody's screaming. And he says, all safe, gentlemen." \
"And that was that. Because if you can trust the lift, you can build as high as you like. So every tall building you've ever seen is there because he wasn't scared of one rope." \
"And look down, next time you get in one." pause:0.5 "His name's probably still on the floor."
s 339 "Stars don't twinkle." pause:0.3 "It's you." \
"Well, it's your sky. So the star's just sat there, and it's shining away, and it's perfectly steady. And its light goes on for years and years, in a dead straight line. And nothing touches it." \
"And then right at the end, it gets to us. And we've got air." \
"And the air's all wobbly. There's warm bits, and there's cold bits, and they're all sliding about. And every one of them bends the light a tiny bit. So it goes left, and right, and left." pause:0.4 "And that's your twinkle." \
"And planets are a lot closer, so they look bigger. So the wobbles mostly cancel out. So if it isn't twinkling, it's probably a planet." \
"So that light came trillions of miles, all on its own, and it never put a foot wrong." pause:0.5 "And then it tripped on the doorstep."
s 340 "Her heart's stopped." pause:0.3 "And it's about to stay stopped for hours." \
"It's nineteen ninety nine, in Norway. And Anna's a doctor. And she's skiing, with two friends from work. And she falls, and she goes head first through the ice on a stream." \
"And it's freezing water. And all they can see is her skis. And they've got hold of them, and they can't pull her out." \
"And there's a little pocket of air down there, and she finds it. And she's awake. And she keeps fighting for forty minutes." pause:0.5 "And then she stops moving." \
"And it's another forty minutes before they cut her out. And she isn't breathing. And her heart isn't going. And she's colder than anybody they've ever brought back." pause:0.3 "Thirteen point seven degrees." \
"And anybody else would've said, she's gone. And the doctor at the hospital says, we don't say that." pause:0.3 "Not until she's warm." \
"So they take her blood out, and they warm it up, and they put it back in. And there's more than a hundred people working on her. And they go on for nine hours." \
"And her heart goes." pause:0.7 "And then it goes again." \
"Because the cold that stopped her had saved her, too. It got to her brain before her heart stopped, and it turned everything right down. So it hardly needed any air." \
"And when she woke up, she couldn't move. And it took her a long time. And she got it back." \
"And that autumn, she went back to the hospital. And she met the people who wouldn't say it."
s 341 "You've got a stitch." pause:0.3 "And nobody knows what it is." \
"And I mean nobody. So you're running for the bus, and there's a knife in your side. And it's happened to nearly everybody. And scientists have been looking at it for years. And they can't agree." \
"So some of them said, it's the muscle that you breathe with. It isn't getting enough blood." pause:0.4 "But people get it on a horse. And it's the horse that's doing the running." \
"So now the best guess is, there's a thin bag around all your insides. And it's got two layers. And normally they slide. And when you're bouncing up and down, with a big lunch in you, they rub." \
"But it's still only a guess." \
"So we've been to the moon. And we've got robots on Mars." pause:0.5 "And we've got no idea why you can't run for a bus."
s 342 "This pineapple isn't for eating." pause:0.3 "They've only got it until ten o'clock." \
"So it's the seventeen hundreds, in England. And it's cold. And pineapples don't grow in the cold. So if you want one, you've got to build it a house." \
"And it needs a fire going, day and night, to keep it warm. And it needs its own gardener. And it can take years. And at the end of all that, you've got one pineapple." \
"So it costs thousands. In today's money, one pineapple was about the same as a car." \
"So nobody's going to cut it up. They put it in the middle of the table, and everybody looks at it." \
"And if you couldn't afford one." pause:0.4 "You could hire one." \
"So you're having a party. And there's a pineapple. And all your friends are going, oh, they must be doing well. And in the morning, it goes back to the shop." \
"And it goes to another party. And then another one. And it's getting a bit brown. And the same people are probably at all of them." pause:0.4 "And nobody's saying anything." \
"And in the end, they'd sell it to somebody really, really rich. And that person actually got to eat it." pause:0.3 "And by then, it was going off." \
"And people were so mad about them, they put them on their gateposts, in stone. And they're still there. You've walked past one." \
"And then the steamships came, and they brought thousands of them. And they got cheap, and the posh people went right off them." \
"So it was never about the pineapple." pause:0.5 "And now we put it on a pizza."
s 343 "This is a bad review." pause:0.3 "And it's nearly four thousand years old." \
"So there's a man called Ea-nasir, and he sells copper. And he lives in a city called Ur, and it's in Iraq now. And there's a customer called Nanni. And Nanni's furious." \
"And there isn't any paper. So he gets a lump of clay, and he gets a stick, and he starts poking it." \
"And he says, you promised me good copper. And it wasn't good copper. And I sent a man to get my money back." pause:0.3 "And you were rude to him." \
"And he's so cross that he fills up the front. So he turns it over, and he fills up the back." \
"And he says, what do you take me for? And he says, from now on, I'm going to pick it myself. In my own yard. One at a time." \
"And then he sent it. And it went to Ea-nasir's house." \
"And that should've been the end of it. And then the city's gone, and the sand comes in. And nearly four thousand years go by." \
"And some people are digging. And they find a house. And they find the letter." pause:0.5 "And then they find another one. And it's from somebody else. And he wants to know where his copper is, as well." \
"So he'd kept them. He had a pile of complaints, in his house." \
"And nobody knows why. Maybe he was going to sort it out." pause:0.4 "Maybe he wasn't." \
"But there were kings back then, and they built huge great towers, so that everybody would remember their names. And we've forgotten nearly all of them." pause:0.5 "And we all know that Ea-nasir sold rubbish copper."
s 344 "Why do they fly in a V?" pause:0.3 "Because the one at the front's doing all the work." \
"So when a goose flaps, it pushes the air down. And at the ends of its wings, some of it curls back up again. And it's like a little escalator. And it's free." \
"So the next one gets its wing right in that spot. And it gets a lift. And the one behind does it to him." \
"And it saves them loads of energy. And some scientists put heart monitors on pelicans. And the ones at the back were nice and calm." \
"And the one at the front gets nothing." pause:0.4 "So they swap." \
"And he drops back for a rest, and somebody else goes up. And nobody's in charge of it. They just take turns." \
"And people have been trying to work out how to do that in an office." pause:0.5 "For years."
s 345 "She's a princess from a faraway island." pause:0.3 "And she's from Devon." \
"It's eighteen seventeen, and there's a young woman wandering about in a village near Bristol. And she's got a black scarf round her head, and nobody can understand a word she's saying." \
"So they take her to the big house. And the lady there's really kind to her. And she sees a picture of a pineapple, and she gets excited. And she sleeps on the floor." \
"And they haven't got a clue. And then a sailor turns up, and he says, oh, I know that language." pause:0.5 "And he didn't. Nobody did. She'd made it up." \
"But he tells them the whole story. She's Princess Caraboo. And pirates took her, and she jumped off the ship, and she swam." \
"So now everybody wants to meet her. And she does a dance for them. And she fires a bow and arrow. And she's got her own god, and she says her prayers to him. And clever men come from all over, and they look at her writing. And they say, yes. It's real." \
"And it's in the newspapers. And that's the problem." \
"Because there's a woman in Bristol who rents out rooms. And she's reading the paper. And she goes, hang on." pause:0.4 "That's Mary." \
"She's a cobbler's daughter. And she'd been a servant, and she'd had a really hard time. And she used to make up a language, to make the children laugh." \
"And the lady in the big house had every right to be furious. And do you know what she did?" pause:0.5 "She paid for her to go to America. To start again." \
"And in the end, Mary came home. And she got a proper job, in Bristol." pause:0.5 "And she sold leeches to the hospital."
