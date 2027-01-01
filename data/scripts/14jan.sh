#!/usr/bin/env bash
# TikToks of 14 January, 241 to 247 (Claude G; 248 to 255 are in 14jan-y.sh). Voice George: GEORGE=path/to/python ONLY="241" bash data/scripts/14jan.sh. Facts: 14jan.md
cd "$(dirname "$0")/../.."; s() { n=$1; shift; [ -z "$ONLY" ] || [[ " $ONLY " == *" $n "* ]] || return 0; [ -n "$AGAIN" ] || [ ! -f src/v$n.json ] || return 0; T=${TMPDIR:-/tmp}/say14; mkdir -p $T; "${GEORGE:-python3}" tools/george.py $T/v$n "$@" && ffmpeg -v error -y -i $T/v$n.wav -ar 48000 public/v$n.wav && cp $T/v$n.json src/v$n.json; }
s 241 "You are completely full. You can't manage one more chip." pause:0.4 "And then somebody says, there's cake." \
"And all of a sudden, there's room." pause:0.3 "You're not being greedy. It's your brain, and some scientists have caught it at it." \
"So they fed some mice, until the mice had properly finished." pause:0.3 "And then they gave them something sweet. And they went straight back in." \
"And here's the strange part. There's some cells in the brain whose whole job is to tell you that you're full. They say, stop. Put the fork down." \
"And when the sugar turned up, it was those cells. The very same ones. They were still saying stop. But they were letting out a little feel good chemical as well." pause:0.4 "So the cells that stop you eating were the ones that sold you the pudding." \
"And when they blocked that chemical, the full mice didn't want it any more. But if a mouse was hungry, it made no difference at all." pause:0.3 "It only works when you're full." \
"And it looks like people's brains do it too. They're still working on that bit." \
"And it makes sense. Sugar's rare in the wild. So if you found some, you'd eat it, full or not." pause:0.5 "So you haven't got a second stomach." pause:0.3 "You've got a brain that doesn't trust there'll be cake tomorrow."
s 242 "Why is somebody painting the railway?" pause:0.3 "And why's he painting it white?" \
"Well, rails are made of steel. And when steel gets hot, it grows. Not much. But a railway's really, really long, and it's got nowhere to go." \
"And on a hot day, the rail can be twenty degrees hotter than the air. So it pushes, and it pushes." pause:0.3 "And then it bends." \
"And a train can't do bends like that." \
"So they paint the worst bits white. Because white bounces the sunshine off. And it keeps the rail somewhere between five and ten degrees cooler." \
"So that's it." pause:0.3 "It's sun cream." pause:0.3 "For a train."
s 243 "This soldier's had his breakfast, and he's had a wrestle." pause:0.3 "And he's a bear." \
"It's nineteen forty two, and some Polish soldiers are in Iran. And they meet a boy who's got a bear cub in a sack. And his mum's gone." \
"So they take him in. And they feed him milk out of an old bottle. And they call him Wojtek." \
"And he grows. And he thinks he's one of them. He sleeps in the tent, and he rides in the truck." \
"And then they've got to get on a ship, to go and fight in Italy. And there's a rule. No pets. It's soldiers only." pause:0.5 "So they sign him up." \
"He's a private. He's got a number, and he's got his own pay book. And some poor man with a clipboard has got to tick off a bear." \
"And then it's Monte Cassino, and it's a terrible battle. And his friends are carrying boxes of shells up to the guns, all day long." pause:0.3 "And the men who were there said that the bear got up and carried them too. So they put him on their badge." \
"And then it's over. And they end up in Scotland, and he goes to live in Edinburgh Zoo." \
"And years later, the old soldiers still came to see him. And they'd shout to him, in Polish." pause:0.5 "And this great big bear would look up." pause:0.4 "Somebody was calling his name."
s 244 "You've just swallowed your chewing gum." pause:0.3 "And somebody's told you that it's in there for seven years." \
"So there's you, at school, doing the maths. I'll be nineteen." \
"But it's not true. Your stomach can't break it all down. That bit's right. There's a rubbery part that it just can't do anything with." \
"But it can't do much with sweetcorn either. And nobody's told you that you've got sweetcorn for seven years." \
"Your insides don't need to melt it. They just push it along, with everything else. And in a day or two," pause:0.3 "it's gone." \
"Don't go and eat a whole packet. But that one piece?" pause:0.3 "It left ages ago. You've been worrying about it on your own."
s 245 "Switzerland's just invaded another country." pause:0.4 "And it hasn't noticed." \
"It's March, in two thousand and seven. And it's the middle of the night, and it's tipping down. And there's about a hundred and seventy Swiss soldiers, out on a march, with rifles." \
"And somebody at the front takes a turning. And everybody else just follows the person in front." \
"And they go through a wood. And there's no fence. And there's no sign. There's just a lot of wet trees." \
"And then one of them has a proper look at where they are." pause:0.5 "And they're more than a mile inside Liechtenstein." \
"And Liechtenstein's tiny. It hasn't got an army. It got rid of it, a hundred and fifty years ago, because it cost too much." \
"So there's nobody to stop them." pause:0.4 "And they turn round, and they go home. Very quietly." \
"And in the morning, somebody's got to make that phone call. Hello. Sorry about this. We seem to have invaded you last night." \
"And Liechtenstein said, did you?" pause:0.4 "They hadn't noticed either." \
"And it wasn't even the first time. They'd done it in nineteen seventy six. Seventy five men, and some horses." pause:0.4 "And what do you do, when a foreign army's lost in your village?" pause:0.3 "They offered them a drink."
s 246 "Pepsi's just bought seventeen submarines." pause:0.4 "And a warship. And nobody's joking." \
"So it's the Cold War. And the leader of the Soviet Union's at a big American show in Moscow. And a man from Pepsi sees his chance, and he gives him a cup." pause:0.3 "And there's a photo." \
"So now they want Pepsi. But there's a problem. Nobody outside the country will take their money." pause:0.3 "So they pay in vodka. Pepsi goes in, and vodka comes out." \
"But they're drinking an awful lot of Pepsi. And by nineteen eighty nine, there's not enough vodka to cover it." pause:0.4 "So what else have you got?" \
"Well, they've got a navy." pause:0.4 "Seventeen old submarines, and three warships. And they say, go on then." \
"And the boss of Pepsi's supposed to have told the White House, I'm getting rid of their weapons faster than you are." \
"And people say that it made Pepsi the sixth biggest navy in the world." pause:0.5 "And it's a lovely story. And it's not true. They were old, and they were rusty, and they went straight off for scrap." \
"But then they did a deal worth three billion dollars. And this time, they'd get brand new ships." pause:0.4 "And then the country that was paying for it stopped existing." \
"So they'd sold all that Pepsi to the Soviet Union." pause:0.4 "And the Pepsi lasted longer."
s 247 "There's a thousand soldiers climbing down this wall, in the dark." pause:0.4 "And every single one of them's made of straw." \
"It's China, nearly thirteen hundred years ago. And there's a little town with a huge army outside it. And the man inside's called Zhang Xun. And he's got a few thousand men." pause:0.3 "And he's run out of arrows." \
"But he can see thousands of them." pause:0.3 "They're just on the wrong side of the wall." \
"So he gets his men to make a thousand dummies, out of straw. And he dresses them in black. And when it's dark, he lowers them down on ropes." \
"And the army outside sees all these shapes coming down the wall. And they shoot, and they shoot. All night." pause:0.4 "And in the morning, he pulls them back up. And they're full of arrows." pause:0.3 "Thank you very much." \
"So the army says, right. If you see anybody coming down that wall, you leave it. It's straw." \
"And the next night, down they come again. And everybody has a good laugh. And nobody shoots." pause:0.3 "And they go back to bed." \
"And now he's got exactly what he wanted." pause:0.6 "Because those ones weren't straw." \
"The old histories say that it was five hundred of his best men. And they ran straight into the camp, and the whole army ran away." \
"So the first night, he got their arrows." pause:0.4 "But that was never the clever bit. The clever bit was that he'd taught them not to look."
