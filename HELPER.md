# Helper session: makes video files, never posts

For a second Claude session that helps with Oddbrain. The main session plans, checks and posts. If the owner's first message says "you are the helper", this page beats CLAUDE.md wherever they differ.

## Never
- Never post, upload, schedule or delete anything on TikTok or YouTube, and never connect or use Windsor or Buffer. Never make scheduled tasks. The main session is the only one that posts, so nothing goes up twice.
- Never change a file outside the `videos/` folder of the job you are on. If a drawing looks wrong, write it in that folder's `helper.md` and leave the fix to the main session.
- Never force-push, and never touch videos below 136 or any `story-` folder.

## Each job
1. First time only: `tools/setup.sh`.
2. `git pull origin main`. Take the first job below whose `video.mp4` does not exist yet. The list runs backwards because the main session works forwards; the two meet in the middle.
3. `npx remotion render src/index.ts NAME /tmp/raw.mp4 --log=error --concurrency=4`. Run it in the background; it takes several minutes. Never pass `--crf`. One render at a time.
4. Look at frames from the opening, every scene and the end. List in `helper.md` any cut-off words, overlaps or empty spots, with the time in seconds.
5. Sound effects, following CLAUDE.md: write the cues with `tools/mksfx.py`, set `master` to 20, then `tools/addsfx.sh /tmp/raw.mp4 videos/FOLDER/sfx.json videos/FOLDER/video.mp4`. `videos/046-*/sfx.json` is a finished example.
6. Check that the length matches the voice, there is sound, and the file is under 95 MB.
7. Pull again. If the main session has already saved that video, drop yours. Otherwise commit only that folder and push to `main`; if `main` is refused, push to a branch called `claude/helper` and tell the owner.
8. Go on to the next job until the list is done, then stop and tell the owner in one line.

This repository is public: no emails, account ids, passwords or private details.

## Jobs, in this order
- `TwoNoses` to `videos/165-noses/video.mp4`
- `Seashell` to `videos/164-shell/video.mp4`
- `Froggy` to `videos/163-bath/video.mp4`
- `TopHalf` to `videos/162-half/video.mp4`
- `Banger` to `videos/161-sausage/video.mp4`
- `Average` to `videos/160-average/video.mp4`
- `Berners` to `videos/159-berners/video.mp4`
- `Almond` to `videos/158-almond/video.mp4`
- `Greytown` to `videos/157-painter/video.mp4`
- `Hoover` to `videos/156-hoover/video.mp4`
- `DrFox` to `videos/155-fox/video.mp4`
- `Slasher` to `videos/154-slasher/video.mp4`
- `Fine` to `videos/153-fine/video.mp4`
- `Cucumber` to `videos/152-cucumber/video.mp4`
- `Pigeon` to `videos/151-pigeon/video.mp4`
- `Stare` to `videos/150-stare/video.mp4`
- `Spuds` to `videos/149-spuds/video.mp4`
- `Tenner` to `videos/148-wine/video.mp4`
- `Shiver` to `videos/147-shiver/video.mp4`
- `Mirrors` to `videos/146-mirrors/video.mp4`
- `Escal` to `videos/145-escalator/video.mp4`
- `Henry` to `videos/144-henry/video.mp4`
- `Squeeze` to `videos/143-squeeze/video.mp4`
- `Climb` to `videos/142-climb/video.mp4`
- `Blank` to `videos/141-blank/video.mp4`
- `Twenty` to `videos/140-twenty/video.mp4`
- `Fcount` to `videos/139-fcount/video.mp4`
- `Moonmen` to `videos/138-moonmen/video.mp4`
- `Coastline` to `videos/137-coastline/video.mp4`
- `Golden` to `videos/136-golden/video.mp4`
