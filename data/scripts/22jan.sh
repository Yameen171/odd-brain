#!/usr/bin/env bash
# TikToks of 22 January, 361 to 375 (361 to 367 Claude G, 368 to 375 Claude Y). Voice George: GEORGE=path/to/python ONLY="361" bash data/scripts/22jan.sh. Facts: 22jan.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/sayjan; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 361 "There's an arrow in his face." pause:0.3 "And he's sixteen. And one day, he's going to be the king." \
"It's fourteen oh three, and he's called Henry. And he's in a battle, and he looks up at the wrong time. And it goes in next to his nose." \
"And he won't go home. He stays there, and he carries on." \
"And afterwards, they pull it. And the stick comes out." pause:0.4 "But the pointy bit doesn't." \
"It's stuck in the bone, about six inches in. And all the doctors have a go. And they give him special drinks. And nothing works." \
"And then a man turns up called John. And he has a think. And he goes off and invents something." \
"So it's a tiny pair of tongs, and it goes in the same hole. And there's a screw down the middle, and when you turn it, the end gets wider. So it grips the arrow from the inside." \
"And he wiggles it a bit. And he wiggles it a bit more." pause:0.5 "And out it comes." \
"But now there's a hole in the prince. So he fills it up with honey. And every day, he makes it a little bit smaller. And it takes him twenty days." \
"And nobody knew about germs. Not for another four hundred years. But germs hate honey." pause:0.3 "So he'd got it right by accident." \
"And Henry did get to be king. And his painting's from the side. And some people think that's why." \
"And he had one really famous battle, and everybody said he'd lose. And he won it." pause:0.4 "With arrows."
s 362 "Leave a biscuit out, and it goes soft." pause:0.3 "Leave some bread out, and it goes hard." \
"And it's the same kitchen. And it's the same air." \
"So a biscuit's got hardly any water in it. And the air's got loads. So the biscuit drinks it." pause:0.3 "And now it's bendy." \
"And you'd think that bread's just doing the opposite. You'd think it's drying out. And it is, a bit." \
"But somebody sealed some bread up, so it couldn't dry out at all. And it still went hard." \
"So bread's full of starch. And when you bake it, the starch goes all loose and floppy. And then it cools down, and it starts to get back in line. And it holds on to the water, and it goes stiff." \
"So it isn't dry." pause:0.3 "It's just tidied itself up." \
"And that's why toast works. You get it hot, and it all goes floppy again." \
"And don't put it in the fridge. It goes hard even faster in there."
s 363 "He's in space, and his country's just disappeared." pause:0.3 "And they've asked him to stay a bit longer." \
"So it's nineteen ninety one. And Sergei goes up from the Soviet Union. And it's for five months. And he's fixing a space station." \
"And down on the ground, it's all going wrong. There's tanks in the streets. And there's no money for anything. So they cancel a rocket." \
"And they ask him, can you stay up there? And he's never planned for it. But he says yes." \
"And there is a way home. There's a little ship on the side, and he could just get in it." pause:0.3 "But then there'd be nobody left to look after the station." \
"So he stays. And he goes round, and round, and round. Sixteen times a day." \
"And the place where he took off is in a different country now. And the city that he's from has got a new name." \
"And on Boxing Day, they vote, and that's it. There's no more Soviet Union." pause:0.4 "And there's still one of them up there." \
"And in March, they finally get him down. And it's been three hundred and eleven days. And he can't stand up. So they have to carry him, and they give him some soup." \
"And it still says U S S R on his suit." \
"And you'd think he'd never go back." pause:0.3 "He went back four more times." \
"And when you go that fast, for that long, time goes a tiny bit slower. So he's about a fiftieth of a second younger than he should be." pause:0.4 "So he missed his country. But he did get that."
s 364 "They're throwing their clothes into the sea." pause:0.3 "And they're in a balloon." \
"It's seventeen eighty five, and nobody's ever flown across the Channel. And there's two of them. There's Jean-Pierre, and he's got the balloon. And there's John, and he's got the money." \
"And Jean-Pierre doesn't want to share. So on the day, he says, oh no, we're too heavy. You'll have to stay here." \
"And John has a look. And Jean-Pierre's got lead weights sewn in his clothes." \
"So they both go." pause:0.4 "And it's awkward." \
"And it's January, and it's freezing. And halfway across, they start to sink. So they throw out the sandbags. And they're still sinking." \
"So they throw out the food. And they throw out the anchors. And they throw out the silly oars that Jean-Pierre brought, to row through the sky." \
"And they're still sinking. And you can see the waves. So off come the coats." pause:0.4 "And off come the trousers." \
"And then the wind picks up. And it lifts them, and there's France. And they've done it." \
"And now there's a forest, and they've got no way to stop. And they've got nothing left to throw." pause:0.3 "Well." \
"So John wrote it all down. And he says that they'd drunk a lot before they left. And they did what they could." \
"So that's how it happened. The first people to ever fly to another country, they landed in a tree." pause:0.5 "In their pants."
s 365 "Your shoelace is untying itself." pause:0.3 "And nobody's touching it." \
"And for ages, nobody knew why. So some scientists in America got on a treadmill, and they filmed a shoe really, really slowly." \
"And there's two things, and they work together." \
"So every time your foot hits the floor, it's a proper thump. And it squashes the knot. And then the knot relaxes, and it's a tiny bit looser." \
"And while that's going on, your leg's swinging. So the ends of the lace get whipped about. And it's like a little invisible hand, and it's pulling them." \
"So it's thump, pull, thump, pull. And nothing happens, for ages." \
"And then one end moves. Just a bit. And now it's longer, so it pulls harder. So it moves more." pause:0.4 "And two steps later, it's gone." \
"So it isn't slow. It's fine, and it's fine, and it's fine." pause:0.3 "And then you're on the floor."
s 366 "He's going two hundred and forty miles." pause:0.3 "On a lawnmower." \
"It's nineteen ninety four, and he's called Alvin, and he's seventy three. And his brother Henry's had a stroke. And they haven't seen each other for years." \
"And Alvin can't see very well. So he's got no driving licence. And he doesn't like being driven by other people." \
"But nobody said anything about lawnmowers." \
"So he gets a little trailer, and he puts his food in it, and some petrol, and a bed. And off he goes, down the side of the road. And it's about as fast as jogging." \
"And four days in, it breaks down. And he's done twenty one miles." pause:0.3 "So he fixes it. And he carries on." \
"And then he runs out of money. So he camps for a bit, until there's some more. And then he carries on." \
"And people say, come and sleep in our house. And he says no thank you. And he sleeps in his trailer." \
"And it's six weeks. And he's nearly there. He's two miles away." pause:0.4 "And it breaks down again." \
"So a farmer stops, and he helps him push it. And they push it to his brother's house." \
"And Henry got better. And he moved back near Alvin." \
"And then everybody wanted him. The biggest shows on telly rang him up." pause:0.3 "And he said no. He didn't want to go that far."
s 367 "This man's going to move house to get away from a war." pause:0.3 "And it's going to follow him." \
"It's eighteen sixty one, in America. And he's called Wilmer. And he's a grocer, and he's got a nice farm." \
"And an army turns up. And the general says, can I borrow your house? So he's having his dinner there." pause:0.3 "And a cannonball comes down the chimney." \
"And three days later, there's the first big battle of the war. And it's on his farm." \
"So Wilmer's had enough. So he takes his family, and he moves a hundred and twenty miles away. To a tiny little village, where nothing ever happens." \
"And nothing does. For over a year." \
"And then it's eighteen sixty five. And there's a man at the door. And he says, have you got a room we can use? Somebody important's coming." \
"So Wilmer shows him an empty old building. And the man says, no. Something nicer." pause:0.4 "So he says, well. There's my living room." \
"And in walks General Lee. And in walks General Grant. And they sit down. And they end the war." pause:0.3 "In his front room." \
"And then everybody wants a souvenir. So the soldiers take the tables. And they take the chairs. And some of them pay, and some of them don't." \
"And they even took his little girl's doll." \
"So they say that he used to tell people, the war started in my garden." pause:0.4 "And it finished in my living room."
s 368 "He's about to jump out of this plane." pause:0.3 "And nobody will ever see him again." \
"It's nineteen seventy one, in America. And a man in a suit gets on a plane. And he orders a drink. And he gives the lady a note." \
"And she thinks it's his phone number. So she puts it in her bag." pause:0.3 "And he says, you'd better read that. I've got a bomb." \
"And he's very polite. And he wants two hundred thousand dollars, and some parachutes. And he pays for his drink." \
"So they land, and he gets his money. And he lets all the passengers go. And most of them didn't even know." \
"And then they take off again. And it's night, and it's raining. And he tells the crew to stay at the front. And he opens the stairs at the back." pause:0.4 "And he walks down them." \
"And that's it. He's gone. And they look for months, and there's no parachute, and there's no man." \
"And nine years go by. And a little boy's on holiday. And he's digging in the sand, by a river. And he finds some money." \
"And it's old, and it's rotten. And it's nearly six thousand dollars. And the numbers match." pause:0.4 "It's his." \
"So did he drop it? Or did he bury it? And where's the rest?" \
"And the police looked for forty five years. And then they gave up." \
"And the planes got a new little part, so you can't open those stairs in the air." pause:0.3 "And it's named after him."
s 369 "Water's see-through." pause:0.3 "So why does it make your jeans go dark?" \
"So you've dropped some on your leg. And it's just water. There's no colour in it at all. And now you look like you've had an accident." \
"So here's what's going on. When your jeans are dry, light lands on them. And some of it gets soaked up, and the rest bounces off, and it goes in your eye. And that's the colour." \
"And when they're wet, there's a thin little layer of water on top. So the light goes in, and it bounces. And it tries to get out." pause:0.3 "And it hits the water, and it gets sent back in." \
"So it gets another go at being soaked up. And another one. And less of it ever gets out." \
"So it isn't darker because of the water. It's darker because the light got stuck." \
"And it's the same with sand. And it's the same with pavements." \
"And then it dries, and it's like it never happened." pause:0.4 "Tell that to everybody who saw."
s 370 "This doctor's worked out how to save them." pause:0.3 "And it's really going to annoy the other doctors." \
"It's the eighteen forties, in Vienna. And he's called Ignaz. And there's two wards, and it's where you go to have a baby. And one's got midwives. And one's got doctors." \
"And in the doctors' one, three times as many mums are dying. And everybody knows. So they get down on their knees, and they beg for the other one." \
"And he can't work it out. It's the same food. It's the same hospital." \
"And then his friend cuts his finger at work. And he gets ill, and he dies. And it's the same illness as the mums." \
"So Ignaz thinks, where do the doctors go before they come here?" pause:0.4 "They've been with dead bodies. And then they come upstairs." \
"So he gets a bowl, and he puts it by the door. And he says, wash your hands." \
"And it works. It goes right down. Some months, nobody dies at all." \
"And you'd think they'd give him a medal." pause:0.3 "But he's just told them that it was them." \
"So they laugh at him. And he loses his job. And nobody knows about germs yet, so he can't say why it works. And he gets angrier, and angrier." \
"And he died before anybody believed him. And it was from a wound that got infected." \
"And twenty years later, everybody knew." pause:0.3 "So next time you wash your hands. That's Ignaz."
s 371 "Your teeth are having a fight." pause:0.3 "And you can't stop them." \
"So you've been outside too long. And there's a little thermostat in your brain. And it's just gone off." \
"And it can't put the heating on. You haven't got any. But you have got muscles. And when they move, they get warm." \
"So it turns them on and off. Really, really fast. And it isn't trying to go anywhere. It just wants the heat." \
"And that's shivering. And it's your arms, and it's your back, and it's your legs." \
"And there's muscles in your jaw as well. They're some of the strongest ones you've got. So they join in." pause:0.3 "And they've got teeth on the end." \
"So that noise is just your face." pause:0.4 "Trying to be a radiator."
s 372 "He's just survived an atom bomb." pause:0.4 "And tomorrow, he's going home. To Nagasaki." \
"It's the sixth of August, nineteen forty five. And he's called Tsutomu. And he's in Hiroshima for work. And it's his last day." \
"And he's walking along, and he sees a plane. And there's two little parachutes. And then the whole sky goes white." \
"And he's burned, and he can't hear in one ear. And he sleeps in a shelter. And in the morning, he hears that there's a train." \
"So he gets on it. And he gets home. And his mum thinks that he's a ghost." \
"And on the ninth, he goes back in to work. And he's covered in bandages." \
"And his boss says, what happened? And he says, there was one bomb. And it took the whole city. And his boss can't believe it. One bomb can't do that." pause:0.6 "And the room goes white." \
"And he lived. And so did his wife, and so did his baby. And his wife was out that morning." pause:0.3 "She was getting some cream, for his burns." \
"And he went back to work. And he was a teacher for a while. And he didn't really talk about it." \
"And then when he was old, he did. He told everybody. He went all the way to New York, to say it. Please don't ever do this again." \
"And he lived to ninety three."
s 373 "Why do clocks go this way?" pause:0.3 "They could've gone the other way." \
"So before clocks, you had a stick in the ground. And the sun went over. And the shadow went round." \
"And in the top half of the world, it goes round like this. And that's where they made the first clocks. So they just copied the shadow." \
"But if you go to the bottom half of the world, the sun's on the other side. So the shadow goes backwards." \
"So if somebody in Australia had got there first, then your clock would go the other way. And so would every jar you've ever opened." pause:0.3 "Well, maybe." \
"And in twenty fourteen, somebody did it. There's a big clock on the parliament in Bolivia. And they turned it round. So it's right. It's just backwards." pause:0.4 "And everybody was late." \
"They weren't. But imagine."
s 374 "This man's about to operate on somebody." pause:0.3 "And he isn't a doctor." \
"His name's Fred. And he's really good at pretending. He's been a monk, and he's been a teacher. And he never even finished school." \
"And in nineteen fifty one, he borrows a real doctor's name. And he goes to the Canadian navy, and he says, do you need a doctor? And there's a war on." pause:0.3 "So yes, they do." \
"So they put him on a ship, and they send him to Korea. And at first it's just sore throats. And he's got pills for that." \
"And the captain's got a bad tooth. So Fred stays up all night, and he reads a book about teeth. And in the morning, he pulls it out. And the captain's delighted." \
"And then one day, a boat pulls up. And it's full of wounded soldiers. And everybody looks at Fred." \
"So they say that he went to his cabin, and he got out his book. And he read really, really fast. And he came back, and he did it." pause:0.4 "And they lived." \
"And it's such a good story that it gets in the papers. This amazing doctor. And back in Canada, the real doctor's mum is reading it." \
"And she rings her son. And she says, are you in Korea?" pause:0.4 "And he's at home." \
"So they tell the captain. And the captain doesn't believe it. He says, he's the best doctor I've ever had." \
"And they didn't even lock him up. They just sent him home." \
"And he kept on doing it." pause:0.3 "Please check your doctor." 
s 375 "The sea's gone fizzy." pause:0.3 "And only one person on this beach knows what that means. And she's ten." \
"It's Boxing Day, two thousand and four. And she's called Tilly. And she's on holiday in Thailand, with her mum and her dad and her sister." \
"And they're going for a walk. And the water's coming in. But it isn't going back out. And it's all frothy, like the top of a beer." \
"And everybody's just looking at it." \
"And two weeks ago, she was in a geography lesson. And her teacher showed them a video. And it was a big wave, in Hawaii. And before it came, the sea did this." \
"So she tells her mum. And her mum can't see any wave. It's a lovely day. And Tilly's getting really upset. And she's shouting." \
"And her dad thinks, she's never like this." pause:0.3 "So he goes and tells a guard. And he says, this sounds mad. But my daughter thinks there's going to be a tsunami." \
"And the guard believes him. So they get everybody off the beach." \
"And they've got a few minutes." pause:0.5 "And then it comes." \
"And it was one of the worst days there's ever been. All round that ocean. But on that beach, nobody died. And there were about a hundred people on it." \
"And they asked her how she knew." pause:0.3 "And she said, it was Mister Kearney. He taught us it." \
"So if you're a teacher, and you think that nobody's listening." pause:0.4 "Somebody is."
