# Real 3D scenes (test, 2 January; the owner has not chosen it yet)
The owner sent a video by @whatif.sim and wrote "I need as much detail in the videos like this". Those videos are 3D worlds written in code (three.js style), not AI pictures. His "what if" videos had 1 to 3.6 million views each (read 2 January): one place, one question, a countdown sign, short captions, no narrator, hundreds of people and cars, real shadows.
`scene.js` is our own test: the Borden street at night. Our machine makes about 2 frames a second with three copies running, so 70 seconds at 30 a second takes about 20 minutes (Blender was far slower).
Run in an empty folder outside the repo: copy these files, `npm i three@0.180.0 esbuild`, `npx esbuild scene.js --bundle --outfile=b.js`, `node shot.cjs st 0 4 8` for stills, then `node film.cjs 0 3 8 30 fr` (and 1 3, 2 3 at the same time) for every frame.
Learn the craft only: never copy his scenes, titles or characters.

**The owner on the street test, 2 January: "Oh wow the 3d buildings look amazing even the scenery look insane".** Not yet decided: a full video, and which channels. Still to improve: people (doll-like), walking, hands.
