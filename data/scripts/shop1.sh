#!/usr/bin/env bash
# First 8 TikTok Shop videos, 901 to 908 (rules in SHOP.md). Voice George: GEORGE=path/to/python ONLY="901" bash data/scripts/shop1.sh. Facts: shop1.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/sayjan; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 901 "Your pillow might be dead." pause:0.3 "And you can find out in ten seconds." \
"Take the cover off. Put it flat on the bed. And fold it in half." \
"Hold it there for a bit." pause:0.6 "And let go." \
"If it jumps back open, it's fine. Go to sleep." \
"But if it just lies there, folded, like a sad taco," pause:0.3 "then it isn't holding your head up. You are." \
"And most people only find out because their neck tells them." \
"So go and do it tonight. And if yours fails, this is a pack of them, and they're very bouncy." pause:0.3 "They're linked down there."
s 902 "You're holding your umbrella wrong." pause:0.3 "And that's why it dies." \
"Everybody holds it straight up. And the wind comes along, and it gets underneath." \
"And now there's loads of air pushing up, inside the bowl. And it's got nowhere to go." \
"So it bends the thin bits, one by one." pause:0.3 "And bang. It's a satellite dish." \
"So point it at the wind. Like a shield. Then the air slides round the outside." \
"And the other thing is how many ribs it's got. Because every rib takes a bit of the push." \
"This one's got ten. And it opens with a button." pause:0.3 "It's linked down there. And please, point it at the wind."
s 903 "This is the same face, twice." pause:0.3 "So why do they look so different?" \
"A scientist took one face, and he made two copies. And he didn't change the shape at all." \
"On one of them, he made the eyes and the lips a little bit darker. And on the other one, a bit lighter." \
"And then he asked people, is this a man, or a woman?" \
"And the darker one looked like a woman. And the lighter one looked like a man." pause:0.4 "And it's the same person." \
"So your brain isn't really looking at the lips. It's looking at the edge. At how much they stand out." \
"And that's all a lip liner is. It's a pencil for the edge." pause:0.3 "This is the one that everybody's buying. It's linked down there."
s 904 "Those dots on your nose?" pause:0.3 "They're probably not blackheads." \
"Go and look in the mirror. If they're tiny, and flat, and a bit grey, and there's loads of them, then they've got another name." \
"They're called sebaceous filaments. And everybody's got them. They're little tubes, and they carry oil up to your skin." \
"So you can squeeze them all day. And they'll just fill up again." pause:0.3 "Because that's their job." \
"A real blackhead is a blocked one. It's darker, and it's bigger." \
"So don't squeeze. If you want something for the oil, people use clay. Because clay soaks it up." \
"This is a clay one, and it's three minutes, and then it's off." pause:0.3 "It's linked down there. But honestly, your nose is normal."
s 905 "Find the pink in this rainbow." pause:0.8 "You can't. There isn't any." \
"Every colour in a rainbow is one kind of light. There's a red one, and a green one, and a blue one." \
"But there's no pink one. Nobody's ever found it. Because it isn't there." \
"So what are you looking at, when you look at something pink?" \
"Well, it's sending you a mix. And your brain gets the mix, and it thinks, I haven't got a name for this." pause:0.3 "So it makes you a colour." \
"So pink is a thing that your head does." \
"Which means that this lot" pause:0.3 "is the most brain made shelf in the whole shop." pause:0.3 "It's linked down there, if your head likes pink."
s 906 "They tied couples together, and made them crawl." pause:0.3 "For science." \
"Half the couples did something boring. They just went slowly across a room." \
"And the other half got an obstacle course. On their hands and knees. Against the clock." \
"It took seven minutes. And then they asked them, so, how's your relationship?" \
"And the ones who'd been crawling about liked each other more." \
"It wasn't the crawling. It was doing something new, together. And nobody does, because nobody can think of anything." \
"So somebody wrote a book of them. There's ninety nine, and you fill it in as you go." pause:0.3 "It's linked down there. And no, you don't have to crawl."
s 907 "Why is there a green light in your watch?" pause:0.3 "It's looking at your blood." \
"Blood's red. And red things eat green light." \
"So the light goes into your skin. And some of it comes back out. And there's a little eye in there, counting it." \
"And then your heart beats. And there's more blood. So less green comes back." pause:0.3 "And then there's less blood, so more comes back." \
"So it's just counting blinks. Every blink is one beat." \
"And it's only a few tiny lights. So now they can fit it in a ring." \
"And nobody can see it. It just looks like a ring." pause:0.3 "This one's linked down there. And it isn't a doctor. It's a very small green torch."
s 908 "There's a word for what you do with books." pause:0.3 "You buy them. And you don't read them." \
"It's Japanese. And it's called tsundoku." pause:0.3 "It means letting them pile up." \
"And it's about a hundred and fifty years old. And they were using it to make fun of a teacher, who had loads of books, and hadn't read them." \
"And in Japan it isn't even rude. It just means that you've got plans." \
"And here's how you get out of it. Don't read a book. Read two pages." \
"Put it on your pillow. So you have to pick it up, to go to bed." pause:0.3 "Two pages a night is a couple of books a year, and you never even tried." \
"Or you could get five more." pause:0.4 "They're linked down there. I'm not helping, am I?"
