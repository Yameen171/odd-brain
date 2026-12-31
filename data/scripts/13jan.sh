#!/usr/bin/env bash
# Narration for the TikToks of 13 January (226 to 240). One quoted argument is one line; pause: is silence. ONLY="226 227" records just those.
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/say13; mkdir -p $T; ~/.cache/kokoro/venv/bin/python tools/say.py $T/v$n am_michael "$@" >/dev/null && mv $T/v$n.wav public/ && mv $T/v$n.json src/ && echo "voice $n"; }
s 226 "This man's posting himself to Australia. In a box." "And he's doing it because he can't afford the plane." \
"It's nineteen sixty four. And Reg Spiers throws the javelin, and he's stuck in London, and he's skint. And it's nearly his little girl's birthday. And she's on the other side of the world." \
"But he's worked with cargo. And he knows that you can send a parcel now, and pay for it when it gets there." pause:0.3 "So he thinks, well, I could be a parcel." \
"So his mate John builds him a box. And in he gets. With some tins, and a torch, and a pillow, and two bottles." pause:0.3 "And you can guess about the bottles." \
"And there's fog, so he's a day late. And then he's stuck on a runway in Bombay, and it's boiling. And he can't shout for help, can he? He's a parcel." \
"And three days later, the doors open. And somebody's swearing about the size of this box." pause:0.3 "And he thinks, that's an Australian. I'm home." \
"So he lets himself out. And he hitchhikes right across the country. And he makes it for the birthday." \
"But he's forgotten about John. And John's shut his best mate in a box, and he's not heard a thing. So he's told the papers. And now the airline knows." pause:0.3 "And they want paying." \
"And Reg said that the bill was half as much again as the ticket." pause:0.4 "It would've been cheaper to sit down."
s 227 "There's a hole in your hand. Do you want to see it?" \
"Roll up a bit of paper, and look down it with one eye. And keep the other one open. And now bring your hand up, right next to it." pause:0.6 "There it is. You can see straight through." \
"So one eye's got a tunnel, and the other one's got a hand. And your brain only wants one picture. So it takes the best bit of each, and it sticks them together." \
"So your left eye's telling the truth. And your right eye's telling the truth." pause:0.4 "And you've still got a hole in your hand."
s 228 "This man's fighting a war." pause:0.3 "And it finished twenty nine years ago." \
"It's nineteen forty four, and Hiroo Onoda's a Japanese soldier. And they send him to a little island in the Philippines. And they tell him, whatever happens, you don't give up." \
"And then the war ends. And there's four of them, hiding in the jungle. And a plane goes over, and it drops these leaflets. It's over. Come out." pause:0.3 "And they say, it's a trick." \
"So they drop letters, from their own families. And photographs." pause:0.3 "It's a trick. And then it's newspapers, and men with loudspeakers. And that's a trick as well." \
"And it isn't a funny story. Because they still thought that it was a war. And they're blamed for killing about thirty people, who just lived there." \
"And one of them gives up. And two of them get shot. And then he's on his own." \
"And then this lad turns up. And he'd said that he was going to find three things. Lieutenant Onoda, a panda, and the abominable snowman." pause:0.3 "And he found him in four days." \
"And he says, come home. And Onoda says, I can't. Not until I get an order." \
"So they had to go and find the officer. And he wasn't in the army any more. He sold books. And he flew all the way out there, and he read it out loud." pause:0.5 "And that was it. He put his rifle down." \
"So everybody had told him the truth, for years." pause:0.4 "He was just waiting for the right person to say it."
s 229 "This man left his money to whoever had the most babies." pause:0.4 "And he meant it." \
"It's Toronto, in nineteen twenty six. And Charles Millar's a lawyer, and he's rich, and he's got no children. And he loves a joke. And he's just died." \
"So they open the will. And there's shares in a brewery, for the people who want beer banned. And there's a house in Jamaica, and he's already sold it. And everybody's having a laugh." \
"And then they get to the end. And it says, all the rest goes to the mother in Toronto who has the most children. And you've got ten years." pause:0.3 "Go." \
"And then everything goes wrong. It's the Depression, and there's no work, and people can't pay the rent. And suddenly it's not that funny. It's a way out." \
"And the papers are keeping score. And his family says, this can't be allowed. And it goes all the way to the top court in the country. And they said, no, it's a proper will." \
"So the ten years are up. And who won?" pause:0.4 "It's a draw. Four families, and they'd had nine each. And they all got a fortune. Well over a hundred thousand dollars." \
"And nobody knows why he did it. Maybe he just wanted to see what people would do." \
"But that's four families, and it's nine in each." pause:0.3 "So that's thirty six children." pause:0.4 "From a man who never had any."
s 230 "This water's hot. And it's cold." pause:0.3 "At the same time." \
"So here's three bowls. That one's cold. And that one's hot, but not too hot. And the one in the middle's just normal. So one hand in each, and give them a minute. And now put them both in the middle." \
"And this hand says, ooh, that's freezing. And this one says, what are you on about? It's lovely." \
"And it's the same bowl. Because your skin's not a thermometer. It gets used to things, and then it only tells you what's changed." \
"So that's why the sea's horrible, and then it's fine once you're in." pause:0.4 "The sea didn't get any warmer. You just stopped complaining."
s 231 "He's all on his own, in the middle of the ocean." pause:0.3 "And he's going to be there for a hundred and thirty three days." \
"It's nineteen forty two, and Poon Lim's a steward on a ship. And it gets hit by a torpedo. And he comes up, and the ship's gone. And there's a little wooden raft. And it's about as big as your bed." \
"And there's some biscuits on it, and some water. And then it runs out." \
"So he pulls a nail out of the raft, and he bends it. And that's a hook. And he picks a rope apart, and that's a fishing line. And when it rains, he catches that as well." \
"And then there's a ship. And he's waving, and he's shouting. And he said that they saw him." pause:0.4 "And they kept going." \
"And then it's a submarine. And he said that they laughed at him, and they waved him off." pause:0.5 "So nobody's coming. And he's got to do this himself." \
"So he fishes. And he dries it on a string. And he does it again the next day. And the next day. And the next day." \
"And then, in April, there's a little sail. And it's three fishermen. And it's Brazil." \
"And he'd lost a lot of weight. But he got up, and he walked." \
"And they gave him a medal, and they put him in the navy's survival book." pause:0.4 "All those ships went past. And he got himself home with a nail."
