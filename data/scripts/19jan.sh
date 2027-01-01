#!/usr/bin/env bash
# TikToks of 19 January, 316 to 330 (316 to 322 Claude G, 323 to 330 Claude Y). Voice George: GEORGE=path/to/python ONLY="316" bash data/scripts/19jan.sh. Facts: 19jan.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/sayjan; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 316 "There's a lion in this furniture shop." pause:0.3 "And he isn't for sale." \
"It's nineteen sixty nine, in London. And John and Ace go into Harrods, and there's a lion cub. In the shop. With a price on it. And you could just do that, back then." \
"So they buy him. And they call him Christian. And he lives downstairs, under the shop. And he goes for a run in the churchyard, and he goes out in the back of a Bentley." \
"And people come in for a table, and there's a lion looking at them." \
"But he gets big. And he gets big really quickly. And they know that they can't keep him." \
"And then two actors walk in, to buy a desk. And they'd just been in a film about lions. And they know a man in Africa, called George." \
"So Christian gets on a plane. And George teaches him how to be a lion." pause:0.4 "And John and Ace have to go home." \
"And a year goes by. And they miss him. And they say, can we come and see him? And people tell them, don't bother. He's wild now. It'll be a wasted trip." \
"And they stand there, on this hill. And a big lion comes round the rocks. And he stops. And he looks at them." pause:0.6 "And he starts to run." \
"And he jumps up, and he puts his paws around their necks. And he hugs them. And he goes from one to the other, and back again." \
"And then he takes them to meet his two girlfriends."
s 317 "This scab's a building site." pause:0.3 "And you keep knocking the roof off." \
"So you cut your finger. And the first thing that happens is, the pipe gets squeezed. So not so much can get out." \
"And there's these tiny little things in your blood, and they've been floating about all your life, waiting for this. And they turn sticky. And they pile into the hole, and they grab each other." \
"And then somebody throws a net over the top. An actual net, made of threads. And it all sets hard." pause:0.4 "And that's your scab." \
"So it isn't the cut. It's the tent. And underneath, they're building you some new skin. And they've nearly finished." \
"And then you get bored in front of the telly." pause:0.5 "And they all look up."
s 318 "He's stuck on a desert island." pause:0.3 "And all he's got is a coconut." \
"It's nineteen forty three, and there's a war on. And there's a little American boat, in the middle of the night. And a big warship comes out of the dark, and it goes straight through it." \
"And there's eleven of them left, in the sea. And one of them's so badly burned, he can't swim. So the captain puts the strap of his life jacket in his teeth. And he swims for about four hours, and he tows him." \
"And they get to an island. And there's nobody there. And there's nothing to eat. And the enemy's all around them." \
"And after a few days, two local men turn up, in a canoe. They're called Biuku and Eroni, and they're on their side. But they can't understand each other." \
"So the captain needs to send a message, and there isn't any paper." pause:0.4 "So he scratches it on a coconut." \
"And it says, eleven alive. Need small boat." \
"And Biuku and Eroni paddle it for miles and miles, right past the enemy. And if they'd been caught with it, that would've been that." \
"And it got there. And a boat came. And all eleven of them went home." \
"And the captain kept the coconut." pause:0.3 "And he had it put on his desk." \
"And it was quite a big desk." pause:0.6 "Because his name was John F Kennedy. And he was the president."
s 319 "He's a postman." pause:0.3 "And he's just tripped over a stone." \
"And it changes his whole life. It's eighteen seventy nine, in France, and his name's Ferdinand. And he's walking about twenty miles a day, on his own. And he falls over this stone. And he picks it up, and it's a really funny shape. And he puts it in his pocket." \
"And the next day, he goes back. And there's more of them." \
"So he fills up his pockets. And then he takes a basket. And then he takes a wheelbarrow." pause:0.3 "And he's still got the post to do." \
"And his neighbours think that he's gone a bit strange. Because he's in his vegetable patch, in the dark. And he's building something." \
"And he's never built anything in his life. He's seen some pictures, on postcards. And he does it for thirty three years." \
"And it's a palace." pause:0.5 "It's got towers, and giants, and waterfalls, and animals. And it's longer than two buses. And he made the whole thing, on his own, out of stones from his round." \
"And he says, I'd like to be buried in it, please. And they say, you can't. It isn't allowed." \
"So he's nearly eighty. And he says, alright then. And he gets the wheelbarrow out again." pause:0.3 "And he spends eight more years building himself a tomb, in the proper graveyard." \
"And he finished it. And he lived just long enough to use it." \
"And over a hundred thousand people go and see his vegetable patch, every year." pause:0.5 "So pick your feet up. Or don't."
s 320 "Your shower curtain's trying to get you." pause:0.3 "And a scientist worked out why." \
"So you turn the shower on. And the curtain starts creeping towards you, and it sticks to your leg. And it's horrible." \
"And people said, it's the heat. The warm air goes up, and it sucks the curtain in. But it does it with cold water too." pause:0.4 "So it isn't that." \
"So a man called David put a shower in a computer. And he cut it up into fifty thousand little boxes, and he left it running for two weeks." \
"And he found a tornado." pause:0.5 "It's a tiny one, lying on its side. The water makes the air spin. And in the middle of it, the air's thinner. So everything gets sucked in." \
"And that's the curtain. And then it's you." \
"And he won a prize for it. It's called the Ig Nobel." pause:0.5 "It's for things that make you laugh, and then you go and check behind the curtain."
s 321 "He owned a tenth of Apple." pause:0.3 "And he sold it for eight hundred dollars." \
"It's nineteen seventy six. And there's two lads called Steve, and they want to start a company. And they keep arguing. So they ask an older man from work to sort it out. And he's called Ronald." \
"And he's the grown up. So they say, you can have ten per cent. And if we fall out, you decide." \
"So he types up the contract. And he draws the first logo. And it's a man sat under a tree, and there's an apple over his head." \
"And then he goes home, and he thinks about it." pause:0.4 "One of the Steves has just borrowed thousands of dollars. And if it goes wrong, they'll come for the money. And the two lads haven't got anything. And Ronald's got a house." \
"So twelve days later, he goes back, and he crosses his name off." \
"And they give him eight hundred dollars." \
"And today, that ten per cent would be worth hundreds of billions." pause:0.5 "With a b." \
"And people always ask him if he's sorry. And he says no. He says he'd have been the richest man in the graveyard." \
"But he did still have the contract. His own one, with all the names on it. And he sold it, for five hundred dollars." \
"And then it went to an auction." pause:0.6 "And it sold for over a million and a half."
s 322 "This goat's about to be set on fire." pause:0.3 "And everybody knows it." \
"It's in a town called Gävle, in Sweden. And every Christmas, they build a goat out of straw. And it's massive. It's as tall as a house." \
"And the first one went up in nineteen sixty six. And it was lovely. And on New Year's Eve, somebody burned it down." \
"So they made another one. And somebody burned that one down." pause:0.3 "And it's been going on for sixty years." \
"And it's against the law. So they put a fence up. And they get guards in. And it gets really cold, so the guards pop into the restaurant to warm up." pause:0.4 "And it's gone." \
"And one year, it was Father Christmas and a gingerbread man. And they shot it with burning arrows." \
"And one year, somebody hit it with a car. And one year, somebody tried to pay the guard to look the other way, so they could steal it." pause:0.5 "With a helicopter." \
"And there was an American man on his holidays. And he burned it down, and he got arrested. And he had to spend some of Christmas in a cell." \
"So now it's got two fences, and cameras, and guards all day and all night. And nobody could get near it." \
"And in twenty twenty three, the straw still had seeds in it." pause:0.5 "And the birds ate it."
s 323 "He's a pirate." pause:0.3 "And he can't sail a boat." \
"His name's Stede Bonnet. And it's seventeen seventeen, and he's rich. He's got a big house, and a wife, and children. And one day he says, I'm going to be a pirate." \
"And nobody knows why. But people at the time said that he didn't get on with his wife." \
"So you're supposed to steal a ship. And he buys one. He pays for it, with his own money. And he puts ten guns on it, and he gets seventy men. And he calls it the Revenge." pause:0.4 "And nobody had done anything to him." \
"And off he goes. And he's terrible at it. He doesn't know what any of the ropes do. And he picks a fight with a great big warship, and he gets hurt." \
"And then he meets Blackbeard." pause:0.4 "And Blackbeard takes one look at him. And he says, you seem tired. Why don't you come and have a rest, on my ship? And I'll look after yours." \
"And that's how he lost his ship. To the nicest robbery there's ever been." \
"And in the end, Blackbeard gives it back. And he takes all the treasure, and he leaves." \
"And Bonnet's furious. And now he really does want revenge. And he goes looking for him." pause:0.3 "And he never found him." \
"But some other ships found Bonnet." \
"And they hanged him, in seventeen eighteen. And he was a pirate for about a year and a half." pause:0.5 "He could've just gone for a walk."
s 324 "You've eaten asparagus." pause:0.3 "And now your wee smells funny." \
"Or it doesn't. And that's where it gets weird." \
"So there's something in asparagus, and your body breaks it up. And the bits really stink. And they come out again, in about half an hour." \
"And some scientists asked nearly seven thousand people about it. And only four out of ten of them said that they could smell it." \
"And the rest of them said, what are you on about? Mine's fine." pause:0.5 "And it might not be fine." \
"Because there's a bit in your genes that decides if your nose can smell it or not. So you could be walking around your whole life, and nobody's told you." \
"So now you know." pause:0.5 "And so does everybody who's been in after you."
s 325 "This whole family's blue." pause:0.3 "And nobody knows why." \
"So it's about two hundred years ago, in Kentucky. And there's a man called Martin, and he lives up a creek. And it's called Troublesome Creek. And he marries a girl called Elizabeth. And they have seven children." pause:0.4 "And four of them are blue." \
"And they're fine. They're not ill. They're just blue. And they grow up, and they live for ages." \
"And there's no roads. And there's hardly anybody else up there. So they marry the people next door, and the people next door are mostly their cousins." pause:0.3 "So there's more of them." \
"And it goes on for over a hundred years. And some of them are embarrassed about it. And people stare." \
"And then in the nineteen sixties, there's a doctor called Madison, and he goes looking for them. And he walks up and down the hills. And one day, a brother and sister come into the clinic. And they're as blue as anything." \
"And he works it out. Their blood's missing one tiny thing. And without it, the blood goes a funny colour. And they'd both got it from Martin and Elizabeth." \
"And he knows how to fix it. And it's the silliest thing. He has to give them an injection of something." pause:0.5 "And it's blue dye." \
"And they think he's having a laugh. And he does it anyway." \
"And a few minutes later, they're pink. For the first time in their lives." pause:0.5 "And their wee was blue instead."
s 326 "His chocolate's melted." pause:0.3 "And he's about to get very excited about it." \
"It's nineteen forty five, and his name's Percy. And he works for a company that makes radar. So he's stood next to this machine, and it's sending out waves. And he puts his hand in his pocket, and it's just goo." \
"And other people had noticed it. And they'd gone, oh, that's annoying." pause:0.3 "And Percy goes and gets some popcorn." \
"And he holds it next to the machine. And it goes everywhere." \
"So the next day, he gets an egg. And one of the other scientists leans in, to have a proper look." pause:0.6 "And it goes in his face." \
"And Percy never finished school. He'd taught himself everything, out of books. And he thinks, what if we put this in a box?" \
"So they make one. And it's the first microwave. And it's as tall as a man, and it weighs more than four men. And it costs more than a car." \
"And nobody wants one in the kitchen." \
"And it took about twenty years before they got it small enough to go next to the kettle." \
"And now nearly everybody's got one. And it's worth billions. And do you know what the company gave Percy for it?" pause:0.5 "Two dollars." \
"It's what they gave everybody, for an idea." pause:0.5 "So at least he could get some more eggs."
s 327 "It's twelve o'clock in India." pause:0.3 "And next door, it's quarter past." \
"So normally, when you cross a border, the clocks change by an hour. Or half an hour, if somebody's being difficult." \
"And Nepal's the one that says, no. Fifteen minutes." \
"Because every country gets to pick a spot. And when the sun's right over that spot, it's twelve o'clock. And most countries pick something handy. And Nepal picked a mountain." \
"And it's called Gaurishankar. And it's very holy, and it's over seven thousand metres high. And when you work out the time up there, it's five hours and forty five minutes ahead of London." \
"So they put the clocks forward, in nineteen eighty six. By a quarter of an hour." pause:0.5 "And everybody in Nepal was late for work."
s 328 "These waiters are on strike." pause:0.3 "And it's about their moustaches." \
"So it's nineteen oh seven, in Paris. And nearly every man in France has got a moustache. It's just what you do. The policemen have got them, and the soldiers have to have them." \
"And there's one group of people who aren't allowed." pause:0.4 "And it's the waiters." \
"Because the customers have got moustaches. And they're posh. And you can't have the man with the soup looking as posh as the man eating it." \
"So one evening in April, it's half past six, and the cafés are packed. And all over Paris, the waiters take their aprons off. And they walk out." \
"And there's people sat there, with half a dinner." \
"And they want more money, and they want a day off. And they want a moustache. And thousands of them march about. And it's in all the papers." \
"And it goes on for a couple of weeks. And then the bosses give in." pause:0.4 "Well. Sort of." \
"They didn't get the day off. They hardly got any money." pause:0.5 "But they got the moustaches." \
"And you can't pay the rent with that. But imagine it. The next morning, the whole of Paris goes out for a coffee. And every single waiter's got three hairs, and he's so proud."
s 329 "Nobody else has got this." pause:0.3 "Not even your twin." \
"So have a look at your finger. And all those little lines were there before you were born. You were about four months along. And you were floating about in the dark, and you didn't even have a name." \
"And your genes did the big bit. They said, do a swirl here. Or do a loop." \
"But then it's all the little things. It's which way up you were. And it's what you were leaning on. And it's how fast that finger was growing." pause:0.4 "And it changed the lines." \
"So twins have got the same genes. But they weren't in the same spot. So they got different fingers." \
"So that's not just a pattern." pause:0.5 "It's the first thing that ever happened to you. And you've been carrying it around ever since."
s 330 "This war's been going for three hundred and thirty five years." pause:0.3 "And everybody forgot." \
"So it's sixteen fifty one, and England's fighting itself. And the king's side is losing. And they've been pushed right back, to some tiny islands off Cornwall. They're called the Isles of Scilly." \
"And their ships keep robbing the Dutch. So a Dutch admiral turns up, with a lot of big boats. And he says, I want my things back." pause:0.3 "And they say no." \
"So the story goes, he declared war. Not on England. Just on the islands." \
"And then the king's side gave up. So there wasn't anybody to fight. So the Dutch went home." pause:0.5 "And nobody said that it was over." \
"And three hundred years go by." \
"And then it's nineteen eighty five. And there's a man on the islands called Roy, and he looks after the history. And everybody's always told this story, and he thinks it's made up. So he writes a letter to the Dutch, and he says, this isn't true, is it?" \
"And they have a look." pause:0.6 "And they say, we can't find a peace treaty." \
"So the ambassador came all the way over to the islands. And they signed one. In nineteen eighty six." \
"And some people say that it was never a proper war. And nobody fired a shot. And nobody got hurt." \
"But he did say one thing. He said, it must've been awful." pause:0.5 "To know that we could've attacked at any moment."
