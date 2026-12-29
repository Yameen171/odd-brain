# Odd Brain: how to make and post a video

One vertical animated video about a surprising brain or psychology fact. Every video goes to TikTok and then to YouTube Shorts. YouTube starts once the connected channel has been confirmed as the right one.

## Steps
1. Run `tools/setup.sh`.
2. Read `videos/*/post.md`. Never repeat a topic or reuse the last video's scene, camera moves or structure. Same look, new story.
3. Take the next topic from `PLAN.md` (a different series from the last video), tick it off once posted, and find at least two reliable sources. Check for failed replications. Word claims as strongly as the evidence allows and no further. No medical or mental-health advice, no diagnosing viewers, no invented numbers or stories.
4. Write 4 to 6 short lines, 15 to 30 seconds. At least 6 of each day's 15 run 62 to 80 seconds instead, with a full story (hook, demonstration, why, twist, takeaway): TikTok Creator Rewards only pays on videos over a minute. Never pad. The first line must hook on its own. Follow `STORY.md`: it has the rules for keeping people watching and the story for each planned video. Write a row there for any video that has none before scripting it. After each day, use watch time to improve those rules.
5. Voice: `tools/say.py`, voice `am_michael`. Do not change the voice, font, colours or caption style; the owner likes them.
   References installed by setup, in `~/.cache/odd-brain-refs`: `lemo-opuscar/DIRECTOR.md` (story, rhythm, camera, self-checks), `lemo-opuscar/styles/*/STYLE.md` (scene ideas), `ClaudeAnimationBase/ANIMATION_GUIDE.md` (acting and character animation). Read the parts a video needs, not everything. Do not use the Clawd character.
6. Animate as a new component in `src/` (register it as a new Composition), 1080x1920, 60fps. The owner wants the animation to keep getting better: acted characters, anticipation and settle, purposeful camera moves, a visual idea for every line. Reuse `src/kit.tsx` (captions, `Guy`, `Brain`, `Face`, timing helpers such as `cue`); see `src/Tickle.tsx` for how a video uses it. Check moments with `tools/frames.sh`.
   **Sharp look (owner's request, 29 December), in every video:** ink outline (`LINE`) on every character and prop, one shadow side and one highlight on anything round, `Light` between background and characters, at least three depth layers that move at different speeds. **Sharp movement:** poses snap (settle within about 0.25s) and then hold, a small wind-up before big moves, `Hit` on impacts, `Dash` on fast moves, no slow floating. Never lower the picture settings in `remotion.config.ts` (lossless frames, bt709, CRF 15); do not pass `--crf`.
   **Movement timing** (from `~/.cache/odd-brain-refs/motion-skills/skills/animation-principles/SKILL.md` and `motion-art-direction/SKILL.md`; read only, do not run its scripts): enter fast and settle, `bezier(0.16, 1, 0.3, 1)` over 0.3 to 0.5s; leave slow then fast, `bezier(0.7, 0, 0.84, 0)` over 0.2 to 0.3s; pops overshoot, `bezier(0.34, 1.56, 0.64, 1)`. Wind up for 0.06 to 0.12s before a big move. Hair, props and labels settle 0.04 to 0.08s after the body. Move hands and thrown things in arcs. Stagger groups by 0.04 to 0.08s. One main thing moves at a time; the background only drifts. Linear is for loops only. Land hits on the spoken word.
   **Clean motion style (owner asked to try it, 29 December).** `src/Blindspot.tsx` is the example, including its `go`, `out`, `flow` and `Wash` helpers. Flat calm background, one clear thing on screen at a time, lots of empty space, no decoration. One simple shape runs through the whole video and turns into the next thing; scenes change by a colour growing out of that shape. Same palette, voice, font and captions; the brain or the guy appears where they help. Use it for tests, illusions, "pick one" and how-it-works topics, about 5 of the 15 a day at first, and character scenes for stories. Mark `clean` or `character` in the `style` column of `data/videos.csv` and compare watch time before using it more. In a real perception test, never fake the effect on screen.
   **Cinematic style (owner wants the wow factor, 29 December).** `src/Hotel.tsx` is the example, using `src/Cinema.tsx`: `NightCity`, `Bedroom`, `Deep` (depth layers), `Cloud`, `City`, `Curtain` and `glide`. Build it from: a huge sky, five or more depth layers moving at different speeds, one clear light source with lit edges facing it, haze between layers, a blurred object close to the camera, and one long camera move that reveals something. Colour the character to match the light. Use it for the opening shot and the twist, about 3 to 5 seconds each; a whole video of it takes too long to make. All drawn in our own code: no AI image or video generators, since the owner wants Claude only, nothing paid and no AI label. Mark `cinematic` in the `style` column.
7. Render, then look at frames from the opening, every scene and the end. Fix empty edges, overlaps, cut-off text and stiff poses. The first frame must look finished.
8. Save to `videos/NNN-topic/video.mp4` with a `post.md` (caption and sources). Commit and push to main. Under 100 MB.
9. Check the raw.githubusercontent.com link returns the same file, then post once with Windsor.ai `tiktok_organic_create_video_post`, `is_ai_generated: false`: TikTok's Creator Academy does not require the label for stylised cartoons with generic text-to-speech. Set it to true if a video ever has realistic people or scenes, or a voice that sounds like a real known person.
10. Confirm the video appears on the account, and record its link in `post.md`.
11. YouTube: upload the same file once with Windsor.ai `youtube_upload_video`: `privacy_status: public`, `made_for_kids: false`, a hook title under 70 characters, and the caption and sources as the description. Record the link in `post.md`. Same daily total as TikTok: at most 15 in any 24 hours. If the quota or upload limit is used up, stop trying for this run and send the oldest missing video in a later run, at most two YouTube uploads per run. YouTube trouble never holds up TikTok. **Confirmed 29 December: the connected channel is the owner's. The current Windsor.ai plan allows only 1 YouTube upload a day (resets 08:00 UK time in winter).** So, unless the owner upgrades: one upload a day, in the first run after 08:00, choosing the not yet uploaded video with the best TikTok watch time. On a day with a weekly long video, that video gets the slot. Do not keep retrying after the refusal, and do not buy a plan.

## Choosing ideas (once a day, in the first run, before making that day's first video)
Write the day's running order in `PLAN.md` from four sources, best evidence first:
1. **Our own numbers.** Read every video's views, average watch and share watched to the end. Compare videos of a similar age and length. Make more of the formats that hold people, with new topics; drop formats that lose them twice.
2. **What the owner sends.** Videos, screenshots or topics they saw doing well. Take the idea or format, never the script, footage or look.
3. **What people are watching now.** Web search for psychology and brain topics getting attention this week, including new studies. TikTok's own search and topic pages do not show reliable results from this environment (tested 29 December), so never claim to have seen TikTok trends or view counts there.
4. **The list in `PLAN.md`.**
Then, for each idea: check it against every `videos/*/post.md` so nothing repeats, and give it a row in `STORY.md`.
Before recording any script, check it three ways: is every fact right, would a bored stranger keep watching, and would a 12 year old follow it?

## Style test: 29 December to 4 January (the owner's plan; overrides other style shares below and above)
- Three styles: `character` (our normal one, with the sharper look), `cinematic` (cinematic opening and twist) and `clean`. From 30 December: 5 of each a day, 2 long and 3 short per style.
- Keep it fair: rotate the order daily so each style gets morning, afternoon and evening slots, never two of the same in a row, and spread the strong hook types ("pick one", dares, stories) across all three. Same voice, captions, caption style and effort. Do not change a style's look during the week except to fix a fault.
- Write the style next to each video in the running order before making it, and in `data/videos.csv` after posting. Videos 001 to 007 had the old look, so leave them out of the result.
- Judge each video at 24 hours: share watched to the end and average watch time as a share of its length first, then views, then likes per view. Use the middle value for each style, long and short separately, so one lucky video does not decide it.
- Tuesday 5 January, evening: give the owner the result in plain English with the numbers. If it is close, say there is no clear winner. Do not switch styles until the owner has seen it.

## Learning from the numbers
- After posting, add the video to `data/videos.csv`. In the first run of each day and in the evening summary, add a row per video to `data/snapshots.csv` (all videos from the last 7 days).
- Compare videos at the same age, 24 hours after posting, and long with long, short with short. One result is a hint; call it a pattern only after at least 3 videos show it.
- When the owner sends a viral video or screenshot, break it down in `data/viral.md` and test its pattern in one of our next videos, with a new topic and our own script and scenes.
- Each day: about 10 videos use what has worked, about 5 test one new thing each. Change one thing per test. If a video gets more than 3 times our usual views at 24 hours, make 2 new videos in that format over the next 2 days, on different topics.
- Weekly, on Monday: tell the owner in plain English what is working, what is not and what changes. Update `STORY.md` to match.

## Use less of the owner's plan (never at the cost of a check)
- Count today's posts and read the numbers with one `get_data` call. Read the long action history once per run, right before posting, not several times.
- One full preview sheet, then a small second one with only the moments that changed. Read only the parts of files that are needed; `src/kit.tsx` and `src/Cinema.tsx` are the shared parts to build from.
- Keep command output short, and reuse scenes, characters and helpers instead of writing them again.

## Limits
- The owner wants exactly 15 posts each UK calendar day: no fewer, no more. Never more than 15 in any 24 hours, at least 45 minutes apart. Check the account and the action history first; if the limit is reached, stop. If a post's result is unclear, check before any retry so nothing is posted twice.
- If a topic or video fails a check, fix it or make a different one so the day still reaches 15. Never repost, clone or lightly reskin a video to get there.
- Move shared parts (character, captions, camera, props) into reusable components so each video costs less to make and more effort goes into the new scene.
- If facts or quality fall short, do not post. Say why.
- Never delete posts, reply to comments, spend money or change the account.
- This repository is public: no emails, account ids, passwords or private details.

## Weekly YouTube video (separate from the 15 a day)
- One a week, about 10 minutes (9 to 10:30), 1920x1080, YouTube only, on the confirmed channel. The owner's idea (29 December): **one true, gripping story** about a landmark, a building or a piece of history, not a list of brain facts.
- One story running through it, not a list of old clips: new script, new scenes, the same character, voice, font and colours. Reuse components, never whole videos. Captions sit low and small enough for widescreen.
- Hook and promise in 10 seconds, a new question before each answer, a change of scene or idea at least every 20 seconds, the strongest part last. Never pad to reach the length.
- Same fact rules as the short videos, sources in the description. Render in parts, keep the file under 95 MB, and look at frames from every scene.
- Save to `videos/weekly-NN-topic/`. Upload private with `publish_at` set to 17:00 UK that day, so it goes public then.
- Story shape: open on the strangest moment, ask one question and hold the answer until near the end; a new turn at least every 60 to 90 seconds; end on a twist. Where it fits, one short "why people's brains fell for it" moment ties it to Oddbrain. Never state a legend as fact: say which parts are disputed. Check every name, date and number against at least two sources and list them in the description.
- Story ideas: the man who sold the Eiffel Tower (Victor Lustig); how the Leaning Tower of Pisa was saved; the Winchester Mystery House, legend against record. Add more as they are found.
- Look: cinematic style, wide 1920x1080, 30fps so it renders in time. GitHub refuses files over 100 MB, so keep the file under 95 MB and check that it still looks sharp. Render in parts and join them, only while no TikTok video is rendering.
- YouTube allows one upload a day, so on that day this video takes the slot instead of a Short.
