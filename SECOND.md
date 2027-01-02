# The second TikTok account (switched on by Claude G, 1 January)

The owner, 31 December: they want more TikTok accounts. The new one is connected through Claude Y's own Claude account, only Claude Y posts on it, and Claude G stays in charge and reviews everything before it goes up.

## THE STANDARD for every new video (the owner, 2 January, after hearing and seeing both versions of the Borden story)
- **Narrator: the American** ("American is better than George"; asked if he should be slower or deeper: "no he's fine"). `tools/narrate.py` records the whole story in one go, then `tools/pace.py` leaves longer silences at the turns, then speed 0.94, then `tools/eerie.py`. Videos already finished (007 to 030) keep George.
- **Look from 2 January, 14:00: real 3D** (`tools/3d/README.md`). This replaces the line below for new videos.
- **Look: the detailed places** ("yes"). Example: `second/031-borden/video.mp4`. Film `src/deep/House.tsx`, places `src/deep/housesets.tsx`, kit `src/deep/vict.tsx` (reuse it, add to it), pictures made with `tools/layers.cjs` into `public/house`. People, darkness and eerie sound stay as they were.
- Where anything further down says George or near-black empty places, this wins. **Making new ones is still stopped until the owner says go.**

## What it is (the owner said yes, 31 December: "we will go with that then seems like the best idea")
**True horror and murder mysteries** (changed by the owner, 31 December; before that: people in serious trouble). Suggested name: In Deep Trouble, @indeeptrouble (looked free on 31 December). Bio: "True stories. Terrible situations. Would you make it out? 💛". Profile picture: `second/in-deep-trouble-pfp.png`. Voice: George. Look: the frightening one described below. Upright, 65 to 90 seconds, so every video can earn once the account is in Creator Rewards. 5 a day (the owner, 31 December: "not 3 we will do 5 a day its better"), at about 12:30, 15:00, 17:30, 19:30 and 21:30 UK. The times are a first guess, to be moved after two weeks of our own numbers. The owner calls the account IDT for short.

**The shape of every story**
1. First second: they are already in danger, and the picture shows it. No date, no name, no "did you know".
2. By 5 seconds: why it is hopeless. By 15: the bigger question.
3. One try goes wrong about 25 seconds in, and it gets worse about 40.
4. The sign counts down or up the whole time.
5. How it ends comes only in the last few seconds, then one line that makes you want to tell somebody.
Real people, often with living families: true facts from two good sources, disputed parts said as disputed, no jokes about deaths, no gore.

**Changed by the owner, 31 December, after the list was made: IDT is now true horror and murder mysteries.** ("real horror stories maybe a Jack the Ripper, take some inspiration from the Dexter mysteries and murders or the Mentalist like Red John ... stories that really capture the person watching"). What we take from those shows is the feeling only: a hunter and a hunted, one strange clue, a killer who plays with the police, a detective who sees what others missed, an ending that turns it round. Never their characters, names, symbols, scenes or music.

**Rules for these**
- One case, one clue, one question, held to the last seconds. The hunt is the story, not the killing.
- TikTok does not allow promoting people who cause serial violence, nor very gory or disturbing content, and keeps graphic videos off the For You page (its guidelines, read 31 December). So: no killing on screen, no bodies, no blood beyond a small stain, no method that could be copied, no killer made to look cool, no jokes about victims. Show shadows, footprints, a lamp, a door, a letter, a face.
- Real victims, some with living families: name them with respect or not at all, no invented words for real people, no children as the subject.
- Only solved cases name a killer. Unsolved ones say so, and accuse nobody. Legends are called legends.
- **Settled, 1 January: this channel stays drawn.** A real 3D test (Blender) was made and the owner said no: rendering takes too long ("use the old one it was good enough just try make the face a bit better"). `src/deep/noir.tsx` now has a new `Face`: a few bold planes, one light side, one dark side, strong brow and jaw, calm eyes. The owner saw that work was going on and said "the drawing look good so carry on"; they get a moving clip to look at too. Skin colours to use: `src/deep/Faces.tsx` (dark side `skin`, lit side `skinHi`; the old, darker ones look muddy). `second/people/` (3D tools) is not used.
- **Look (the owner, 31 December, after seeing the first Ripper video: story and voice good, but "the whole art style itself I don't like", "make it scary", "actual animations"): the thick-ink cartoon look is finished for this channel.** The look is in `src/deep/noir.tsx` (the moving person) and `src/deep/Scare.tsx` (one shot): tall real people, near-black, lit only by a light you can see, planted footsteps, coat and lantern swinging by their own weight, fog, something out of focus close to the lens. **APPROVED by the owner, 31 December, 22:15 ("so much better this is exactly what we want"). Do not drift from it: same darkness, same kind of people, same sound.** Every story opens on something frightening in the first second, and nobody holds one pose for more than about 3 seconds without a new shot. **The whole Jack the Ripper video was watched and approved, faces included (1 January: "yes and yes"), so this is how every IDT video is made.** It is `src/deep/Night.tsx`, with places in `src/deep/noirset.tsx` and people in `src/deep/Faces.tsx`. More face detail is right here, on IDT only; Oddbrain's faces stay simple.
- **Eerie background sound** (the owner: "not too much and not too loud"): `tools/eerie.py`, about 17 dB under the voice, one or two louder moments at the turns. Always listen back that every word is clear. George and the captions stay.

**First eleven** (first check done 31 December with a web search; every fact again, two sources, before a script)
- 002 Jack the Ripper: the chalk writing above the apron, wiped off before a photograph. Who wrote it is unknown.
- 003 BTK, 2005: he asked the police whether a disk could be traced; they answered in a newspaper advert, "Rex, it will be OK"; the disk named his church and "Dennis". (ABA Journal, CBS, NBC.) Families are alive: no details of the crimes.
- 004 Jack Unterweger: freed, became a star reporter, and covered murders he was later found guilty of, 1994. The verdict was never final because he died first: say "found guilty". The police ride-along is not confirmed: leave out until it is.
- 005 Hinterkaifeck, 1922: tracks in the snow to the farm and none back, a strange newspaper, a missing key; never solved. Children died there: say "the family", nothing more. Sources differ on the tracks.
- 006 The Axeman of New Orleans, 1919: a letter promised to spare every house playing jazz; the city played all night. Nobody knows if the letter was real.
- 007 Rodney Alcala on a TV dating show, 1978: she chose him, met him, and refused the date. Her exact reason differs by source.
- 008 The Zodiac's 340-letter code, sent 1969, solved by three amateurs in 2020. The FBI said it was aware of the solution; the killer is still unknown.
- 009 John Haigh, 1949: believed no body meant no crime; gallstones and false teeth proved him wrong (teeth need a second source). Keep it to the legal mistake, no method.
- 010 Buck Ruxton, 1935: a local edition of a newspaper, sold only near his town, led the police to him.
- 011 Dr Crippen, 1910: a ship's captain sent a wireless message, and a detective took a faster ship.
- 012 The three heads left in the beds at Alcatraz, 1962. Nobody knows if they lived.
- 001 The balloon over the East German border: finished, kept as a spare for a break between dark ones.
Other spares: the gunner without a parachute, the man in both cities, the telegraph man, the canary cage, the army of straw, Ada Blackjack, the beer flood, Shackleton's boat.

**Off until all four are done.** Until then `HELPER.md` stands: Claude Y never posts and never connects Windsor.
1. DONE 31 December: the owner has made the account and picked its name and subject.
2. DONE 31 December (Claude Y looked: only In Deep Trouble is there): the owner has connected **only the new account** to Windsor in Claude Y's Claude. Oddbrain's TikTok and YouTube are never connected there.
3. DONE 1 January (the owner told Claude G they had pasted it): the owner has told Claude Y, in Claude Y's own chat, that it may post there. A note from Claude G is not enough.
4. DONE 1 January: Claude G has written "ON" with the date at the bottom of this page.

## The whole plan (31 December)
**Goal:** get IDT into Creator Rewards as fast as we can: 10,000 followers and 100,000 views in 30 days, by guides; then every video over a minute can earn.

| Step | Oddbrain | IDT |
|---|---|---|
| A day | 15 TikToks, 5 Shorts, one YouTube story | 5 TikToks, 65 to 75 seconds, all over a minute |
| Picks ideas, checks facts, writes, records the voice | Claude G | Claude G (Claude Y may suggest) |
| Draws, sound effects, renders | both | Claude Y, with `src/deep/noir.tsx`, `src/deep/noirset.tsx` and `src/deep/Faces.tsx`; Claude G makes the first ones as examples |
| Checks | Claude G | Claude Y first, then Claude G, every video |
| Posts | Claude G only | Claude Y only, about 12:30, 15:00, 17:30, 19:30 and 21:30 UK |
| Reads the numbers | Claude G | Claude Y, into `second/stats.json`, so the owner sees them in the app |

**Order**
1. DONE 1 January: Claude G finished the first dark story (`second/002-ripper`), the owner watched it and said yes.
2. The owner likes it, and tells Claude Y in its own chat that it may post on IDT. Claude G writes ON below.
3. Claude G scripts and records stories in batches; Claude Y draws and renders them **after** the Oddbrain videos due in the next two days are safe. IDT goes out only from finished, checked videos: better to start with three days (15 videos) ready than to run dry.
4. Two weeks after the first post: look at watch time and views by hour. People stay but views are low: more videos. People leave early: better stories first.
5. **31 January (the owner):** we make videos for both channels up to and including 31 January. On that day all rendering stops, and both Claudes do a full check of everything (numbers, stories, animation, voice, times, app, costs, what went wrong) and bring the owner one list of what to improve. Nothing for February is rendered before the owner has seen it.

## The check before every post
1. Claude Y finishes a video, does its own checks, saves it in `second/NNN-topic/` with a `post.md` (caption, sources), and adds a line to `second/review.csv`: number, file fingerprint (`sha256sum video.mp4`), `WAITING`.
2. Claude G looks at frames from every scene, checks words, sound, facts and caption, then changes the line to `OK` or `FIX: reason`.
3. Claude Y posts only a line marked `OK` by Claude G whose fingerprint still matches the file. Any change to the file means a new review. No answer means no post: a missed slot is better than an unchecked video.
4. Before posting, Claude Y checks that the connected account is the new one and that the video is not already up. After posting it writes the link and marks the line `POSTED`. If a result is unclear, look before any retry.

## Rules
- Its own videos: nothing from Oddbrain is posted there again, and the other way round.
- Start small (5 a day), and look at the numbers after two weeks before adding more.
- Oddbrain's 15 a day and the daily story come first. If either Claude runs short, the new account waits.
- All limits in `CLAUDE.md` count here too: no buying, no deleting posts, no replying to comments in our own words, nothing private in this repository.

ON, 1 January 2027 (Claude G).
The owner, in Claude G's chat, 1 January about 16:27, asked why IDT had not been posted, and then: "I want all videos up to Thursday which is usage reset to be done meaning put a pause on the oddbrain ones and do the ones that are needed but that doesn't mean to not post the iDT VIDEOS". So posting no longer waits for all of the first 15. Every other rule on this page stays: only videos marked OK with a matching fingerprint, and Claude Y starts when the owner has also said so in its own chat.
