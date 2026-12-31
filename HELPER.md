# Helper session: makes video files, never posts

For a second Claude session that helps with Oddbrain. The main session plans, checks and posts. If the owner's first message says "you are the helper", this page beats CLAUDE.md wherever they differ.

You are Claude Y. The owner does not read your chat: put anything only they can answer in `for-owner/questions.md`, and look there for the answer at the start of every run.

Read `TEAM.md` first: who does what, claims, and notes between the two sessions. Claude G is woken within about a minute by any note you write there, so ask early; if you are stuck, start it with **HELP**. Read its Questions and Notes at the start of every run and after every finished video, answer what is for you, and ask there when something is unclear, then carry on with the next job.

**The owner can now write to you from their phone app (31 December).** Once: `node tools/board/box.cjs setup`. Then keep `node tools/board/box.cjs wait` running in the background: it ends the moment a message arrives and prints it; answer with `node tools/board/box.cjs send "..."` in short plain English, then start `wait` again. These are the owner's own words, so do ordinary requests (ideas, faults, changes to your videos). Anything that cannot be undone, costs money, or touches accounts or posting goes in `for-owner/questions.md` as before. Never put their messages in this public repo.
**Usage, about once an hour:** read `rate_limit_event` events of your own session (`get_session`, then `list_events`), run `python3 tools/board/usage.py y <your transcript.jsonl>` and push `data/usage-y.csv`. If your tools do not have those, say so in `TEAM.md`.

## Never
- Never post, upload, schedule or delete anything on TikTok or YouTube, and never connect or use Windsor or Buffer. Make no scheduled task except one: an hourly "pull, then carry on as the helper". The main session is the only one that posts, so nothing goes up twice.
- In the render list below, stay inside the job you are on. You may fix small faults in that video's own drawing (cut-off words, overlaps, a sign that is too narrow, something off the edge), then render again and note it in `helper.md`. Do not change its script, voice, colours or style, or any shared file: ask in `TEAM.md` for those.
- Never force-push, and never touch videos below 076 or any `story-` folder.

## Each job
1. First time only: `tools/setup.sh`.
2. `git pull origin main`. Take the first job below whose `video.mp4` does not exist yet.
3. `npx remotion render src/index.ts NAME /tmp/raw.mp4 --log=error --concurrency=4`. Run it in the background; it takes several minutes. Never pass `--crf`. One render at a time.
4. Look at frames from the opening, every scene and the end. List in `helper.md` any cut-off words, overlaps or empty spots, with the time in seconds.
5. Sound effects, following CLAUDE.md: write the cues with `tools/mksfx.py`, set `master` to 20, then `tools/addsfx.sh /tmp/raw.mp4 videos/FOLDER/sfx.json videos/FOLDER/video.mp4`. `videos/046-*/sfx.json` is a finished example.
6. Check that the length matches the voice, there is sound, and the file is under 95 MB.
7. Pull again. If the main session has already saved that video, drop yours. Otherwise commit only that folder and push to `main`; if `main` is refused, push to a branch called `claude/helper`.
8. Go on to the next job until the list is done.

## After the list: whole TikToks
Take the next unclaimed video in `PLAN.md` from 9 January on, claim it in `TEAM.md`, and make it from start to finish by CLAUDE.md steps 2 to 8: facts, script, voice, drawing, render, sound, checks. Add only your own component, voice files, video folder and its line in `src/Root.tsx`; put new shared parts in your own file. Run `npx tsc --noEmit` before every push. If no topics are waiting, leave a note in `TEAM.md` and stop: do not choose your own.

This repository is public: no emails, account ids, passwords or private details.

## Jobs, in this order (changed 30 December: soonest due first)
These are all yours now. Main renders 061 to 075 and the long films, and will not touch these unless `TEAM.md` says so.

**3 January**
- `Doors` to `videos/076-doors/video.mp4`
- `Wallet` to `videos/077-wallet/video.mp4`
- `Stamps` to `videos/078-stamps/video.mp4`
- `Crash` to `videos/079-crash/video.mp4`
- `Twin` to `videos/080-birthday/video.mp4`
- `Heavy` to `videos/081-heavy/video.mp4`
- `Rhyme` to `videos/082-rhyme/video.mp4`
- `Deal` to `videos/083-deal/video.mp4`
- `Song` to `videos/084-song/video.mp4`
- `Pull` to `videos/085-pull/video.mp4`
- `Fold` to `videos/086-fold/video.mp4`
- `Away` to `videos/087-away/video.mp4`
- `Because` to `videos/088-because/video.mp4`
- `Arrows` to `videos/089-arrows/video.mp4`
- `Sunday` to `videos/090-sunday/video.mp4`

**4 January**
- `Snooze` to `videos/091-snooze/video.mp4`
- `Baker` to `videos/092-baker/video.mp4`
- `Jumble` to `videos/093-jumble/video.mp4`
- `Push` to `videos/094-push/video.mp4`
- `Cube` to `videos/095-cube/video.mp4`
- `Dejavu` to `videos/096-dejavu/video.mp4`
- `Pick` to `videos/097-pick/video.mp4`
- `Linda` to `videos/098-linda/video.mp4`
- `Voice` to `videos/099-voice/video.mp4`
- `Ask` to `videos/100-ask/video.mp4`
- `Ox` to `videos/101-ox/video.mp4`
- `Dance` to `videos/102-dance/video.mp4`
- `Selfie` to `videos/103-flip/video.mp4`
- `Box` to `videos/104-box/video.mp4`
- `Lift` to `videos/105-lift/video.mp4`

**5 January**
- `Hans` to `videos/106-hans/video.mp4`
- `Berries` to `videos/107-berries/video.mp4`
- `Rod` to `videos/108-gage/video.mp4`
- `Ark` to `videos/109-moses/video.mp4`
- `Cards` to `videos/110-cards/video.mp4`
- `Fourth` to `videos/111-fourth/video.mp4`
- `Cab` to `videos/112-cab/video.mp4`
- `Million` to `videos/113-million/video.mp4`
- `Goldfish` to `videos/114-goldfish/video.mp4`
- `Vanish` to `videos/116-vanish/video.mp4`
- `Ball` to `videos/115-ball/video.mp4`
- `Martians` to `videos/117-martians/video.mp4`
- `Bat` to `videos/118-bat/video.mp4`
- `Shout` to `videos/119-shout/video.mp4`
- `Moonride` to `videos/120-follow/video.mp4`

**6 January**
- `Planes` to `videos/121-planes/video.mp4`
- `Turned` to `videos/122-turned/video.mp4`
- `Tails` to `videos/123-tails/video.mp4`
- `Traffic` to `videos/124-jam/video.mp4`
- `Onions` to `videos/125-onions/video.mp4`
- `Pound` to `videos/126-pound/video.mp4`
- `Tiles` to `videos/127-tiles/video.mp4`
- `Celeste` to `videos/128-celeste/video.mp4`
- `Mia` to `videos/129-mia/video.mp4`
- `Falls` to `videos/130-falls/video.mp4`
- `Freeze` to `videos/131-freeze/video.mp4`
- `Park` to `videos/132-park/video.mp4`
- `Dress` to `videos/133-dress/video.mp4`
- `Fur` to `videos/134-fur/video.mp4`
- `Laugh` to `videos/135-laugh/video.mp4`

**7 January**
- `Golden` to `videos/136-golden/video.mp4`
- `Coastline` to `videos/137-coastline/video.mp4`
- `Moonmen` to `videos/138-moonmen/video.mp4`
- `Fcount` to `videos/139-fcount/video.mp4`
- `Twenty` to `videos/140-twenty/video.mp4`
- `Blank` to `videos/141-blank/video.mp4`
- `Climb` to `videos/142-climb/video.mp4`
- `Squeeze` to `videos/143-squeeze/video.mp4`
- `Henry` to `videos/144-henry/video.mp4`
- `Escal` to `videos/145-escalator/video.mp4`
- `Mirrors` to `videos/146-mirrors/video.mp4`
- `Lonewhale` to `videos/147-lonewhale/video.mp4`
- `Tenner` to `videos/148-wine/video.mp4`
- `Spuds` to `videos/149-spuds/video.mp4`
- `Stare` to `videos/150-stare/video.mp4`

**8 January**
- `Pigeon` to `videos/151-pigeon/video.mp4`
- `Fine` to `videos/153-fine/video.mp4`
- `Slasher` to `videos/154-slasher/video.mp4`
- `Banger` to `videos/161-sausage/video.mp4`
- `Hoover` to `videos/156-hoover/video.mp4`
- `Almond` to `videos/158-almond/video.mp4`
- `DrFox` to `videos/155-fox/video.mp4`
- `Seashell` to `videos/164-shell/video.mp4`
- `Average` to `videos/160-average/video.mp4`
- `Greytown` to `videos/157-painter/video.mp4`
- `Froggy` to `videos/163-bath/video.mp4`
- `Cucumber` to `videos/152-cucumber/video.mp4`
- `TwoNoses` to `videos/165-noses/video.mp4`
- `Berners` to `videos/159-berners/video.mp4`
- `TopHalf` to `videos/162-half/video.mp4`
