# Real 3D scenes (test, 2 January; the owner has not chosen it yet)
The owner sent a video by @whatif.sim and wrote "I need as much detail in the videos like this". Those videos are 3D worlds written in code (three.js style), not AI pictures. His "what if" videos had 1 to 3.6 million views each (read 2 January): one place, one question, a countdown sign, short captions, no narrator, hundreds of people and cars, real shadows.
`scene.js` is our own test: the Borden street at night. Our machine makes about 2 frames a second with three copies running, so 70 seconds at 30 a second takes about 20 minutes (Blender was far slower).
Run in an empty folder outside the repo: copy these files, `npm i three@0.180.0 esbuild`, `npx esbuild scene.js --bundle --outfile=b.js`, `node shot.cjs st 0 4 8` for stills, then `node film.cjs 0 3 8 30 fr` (and 1 3, 2 3 at the same time) for every frame.
Learn the craft only: never copy his scenes, titles or characters.

**The owner on the street test, 2 January: "Oh wow the 3d buildings look amazing even the scenery look insane".** Not yet decided: a full video, and which channels. Still to improve: people (doll-like), walking, hands.

**Decided by the owner, 2 January:** "If the 3d is gunna be like that I want that implemented immediately" and, about the people, "use them for now because they might like it the viewers". So 3D is THE LOOK for new videos, with the people in `people.js` as they are; the viewers decide. Finished videos stay as they are. Making new ones is still paused until the owner says go, apart from the first 3D one.

- `people.js`: `person({lady, police, coat, hair, skin, eye, tash, hat})`, with `.walk(t)`, `.feel({worry, blink, look})`, arms that bend, hands.
- `scene.js`: street with lamps that throw shadows, wet stones that mirror, soft corner shadows, film grain. Drawn at 810 wide and made bigger to 1080. About 1.1 seconds a frame with three running together.

**The owner, 2 January 14:00 (this is the rule now):** "No why only one light lamp it doesn't matter if it takes a bit longer I want the best don't cheap out" and "I want the 3d videos to be implemented into everything now and refine it make it look insanely good".
- 3D for EVERYTHING new: Oddbrain TikToks and Shorts, the 10-minute stories, In Deep Trouble. Finished videos still go out as they are.
- Never save time on light or size: every lamp lit, many lamps, lit windows, lights on the walls indoors, full 1080x1920, 60 frames a second. Look for anything stretched, empty or flat before rendering.
- Never make the suspect or stranger darker-skinned than the others: shadow hides them, not skin.
- Files now: `lib.js` (kit: pictures, light, camera paths), `street.js` (day and night), `inside.js` (hall, upstairs, barn, kitchen, cellar, court), `people.js`. Stills: `still.cjs`. Whole film: `film2.cjs part 3 60 dir 0`, then the same with 1 for the in-between frames. Then `src/deep/ThreeD.tsx` adds voice, sound and captions.
