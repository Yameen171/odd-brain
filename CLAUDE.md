# Odd Brain: how to make and post a video

One vertical animated video about a surprising brain or psychology fact. These go to TikTok. YouTube gets one 10-minute story a day.

## Steps
1. Run `tools/setup.sh`.
2. Read `videos/*/post.md`. Never repeat a topic or reuse the last video's scene, camera moves or structure. Same look, new story.
3. Take the next topic from `PLAN.md` (a different series from the last video), tick it off once posted, and find at least two reliable sources. Check for failed replications. Word claims as strongly as the evidence allows and no further. No medical or mental-health advice, no diagnosing viewers, no invented numbers or stories.
4. Write 4 to 6 short lines, 15 to 30 seconds. At least 6 of each day's 15 run 62 to 80 seconds instead, with a full story (hook, demonstration, why, twist, takeaway): TikTok Creator Rewards only pays on videos over a minute. Never pad. The first line must hook on its own. Follow `STORY.md`: it has the rules for keeping people watching and the story for each planned video. Write a row there for any video that has none before scripting it. After each day, use watch time to improve those rules.
5. Voice: `tools/say.py`, voice `am_michael`. Do not change the voice, font, colours or caption style; the owner likes them. **The narration must flow (owner's request, 29 December):** write it as one person telling a story, with sentences that lead into each other (and, but, so, because), mixed lengths, no string of tiny statements. Lines between `pause:` marks are spoken in one take, so use `pause:` only for a real beat, never between ordinary sentences. The json holds the exact time of every word.
   References installed by setup, in `~/.cache/odd-brain-refs`: `lemo-opuscar/DIRECTOR.md` (story, rhythm, camera, self-checks), `lemo-opuscar/styles/*/STYLE.md` (scene ideas), `ClaudeAnimationBase/ANIMATION_GUIDE.md` (acting and character animation). Read the parts a video needs, not everything. Do not use the Clawd character.
6. Animate as a new component in `src/` (register it as a new Composition), 1080x1920, 60fps. The owner wants the animation to keep getting better: acted characters, anticipation and settle, purposeful camera moves, a visual idea for every line. Reuse `src/kit.tsx` (captions, `Guy`, `Brain`, `Face`, timing helpers such as `cue`); see `src/Tickle.tsx` for how a video uses it. Check moments with `tools/frames.sh`.
   **Sharp look (owner's request, 29 December), in every video:** ink outline (`LINE`) on every character and prop, one shadow side and one highlight on anything round, `Light` between background and characters, at least three depth layers that move at different speeds. **Sharp movement:** moves are quick and clear, with a small wind-up before big ones, `Hit` on impacts and `Dash` on fast moves. Never lower the picture settings in `remotion.config.ts` (lossless frames, bt709, CRF 15); do not pass `--crf`.
   **Movement timing** (from `~/.cache/odd-brain-refs/motion-skills/skills/animation-principles/SKILL.md` and `motion-art-direction/SKILL.md`; read only, do not run its scripts): enter fast and settle, `bezier(0.16, 1, 0.3, 1)` over 0.3 to 0.5s; leave slow then fast, `bezier(0.7, 0, 0.84, 0)` over 0.2 to 0.3s; pops overshoot, `bezier(0.34, 1.56, 0.64, 1)`. Wind up for 0.06 to 0.12s before a big move. Hair, props and labels settle 0.04 to 0.08s after the body. Move hands and thrown things in arcs. Stagger groups by 0.04 to 0.08s. One main thing moves at a time; the background only drifts. Linear is for loops only. Land hits on the spoken word.
   **Smooth flow (owner's request, 29 December: "don't hold back"), in every video and style; it replaces the old snap-and-hold rule.** Use `src/Flow.tsx`; `src/Eiffel.tsx` is the example.
   - Bodies: list the poses in `act`, which moves eyes, then hips, chest, hands, hair, each a little after the last. No pose switches in one frame. Nobody freezes: breathing, blinks and small shifts carry on through a hold.
   - Walking: `walk`, tied to distance, so feet never slide.
   - Camera and moving objects: `track`, which takes a new target without stopping. The camera eases from one framing to the next, and always for a reason.
   - Scenes: join them. Carry the camera, a prop, a shape or the character from one scene into the next (one unbroken shot, a push through an object, a match of shape, a pan that keeps going). No dips to black between scenes, and no plain cuts except for a joke or a shock.
   - Check: before posting, look at a strip of every fourth frame through each big move and each scene change, and fix any jump.
   **Clean motion style (owner asked to try it, 29 December).** `src/Blindspot.tsx` is the example, including its `go`, `out`, `flow` and `Wash` helpers. Flat calm background, one clear thing on screen at a time, lots of empty space, no decoration. One simple shape runs through the whole video and turns into the next thing; scenes change by a colour growing out of that shape. Same palette, voice, font and captions; the brain or the guy appears where they help. Use it for tests, illusions, "pick one" and how-it-works topics, about 5 of the 15 a day at first, and character scenes for stories. Mark `clean` or `character` in the `style` column of `data/videos.csv` and compare watch time before using it more. In a real perception test, never fake the effect on screen.
   **Cinematic style (owner wants the wow factor, 29 December).** `src/Hotel.tsx` is the example, using `src/Cinema.tsx`: `NightCity`, `Bedroom`, `Deep` (depth layers), `Cloud`, `City`, `Curtain` and `glide`. Build it from: a huge sky, five or more depth layers moving at different speeds, one clear light source with lit edges facing it, haze between layers, a blurred object close to the camera, and one long camera move that reveals something. Colour the character to match the light. Use it for the opening shot and the twist, about 3 to 5 seconds each; a whole video of it takes too long to make. All drawn in our own code: no AI image or video generators, since the owner wants Claude only, nothing paid and no AI label. Mark `cinematic` in the `style` column.
7. Render, then look at frames from the opening, every scene and the end. Fix empty edges, overlaps, cut-off text and stiff poses. The first frame must look finished.
8. Save to `videos/NNN-topic/video.mp4` with a `post.md` (caption and sources). Commit and push to main. Under 100 MB.
9. Check the raw.githubusercontent.com link returns the same file, then post once with Windsor.ai `tiktok_organic_create_video_post`, `is_ai_generated: false`: TikTok's Creator Academy does not require the label for stylised cartoons with generic text-to-speech. Set it to true if a video ever has realistic people or scenes, or a voice that sounds like a real known person.
10. Confirm the video appears on the account, and record its link in `post.md`.
11. YouTube (changed by the owner, 29 December): YouTube allows one upload a day, and it is the **daily 10-minute story** (see below), not a copy of a TikTok. In the first run after 08:00 UK, upload that day's finished story with Windsor.ai `youtube_upload_video`: private with `publish_at` 17:00 UK that day, `made_for_kids: false`, a hook title under 70 characters, a description with the sources. Check the action history first so nothing goes up twice, and record the link in its `post.md`. If no story passed its checks, upload that day's best TikTok as a public Short instead by 17:00, and tell the owner why. YouTube trouble never holds up TikTok. The connected channel was confirmed as the owner's on 29 December.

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
- Write the style next to each video in the running order before making it, and in `data/videos.csv` after posting. Videos 001 to 015 were made before the smoother voice and movement of 30 December, so leave them out of the result.
- Judge each video at 24 hours: share watched to the end and average watch time as a share of its length first, then views, then likes per view. Use the middle value for each style, long and short separately, so one lucky video does not decide it.
- Tuesday 5 January, evening: give the owner the result in plain English with the numbers. If it is close, say there is no clear winner. Do not switch styles until the owner has seen it.

## Learning from the numbers
- After posting, add the video to `data/videos.csv`. In the first run of each day and in the evening summary, add a row per video to `data/snapshots.csv` (all videos from the last 7 days).
- Compare videos at the same age, 24 hours after posting, and long with long, short with short. One result is a hint; call it a pattern only after at least 3 videos show it.
- When the owner sends a viral video or screenshot, break it down in `data/viral.md` and test its pattern in one of our next videos, with a new topic and our own script and scenes.
- Each day: about 10 videos use what has worked, about 5 test one new thing each. Change one thing per test. If a video gets more than 3 times our usual views at 24 hours, make 2 new videos in that format over the next 2 days, on different topics.
- Weekly, on Monday: tell the owner in plain English what is working, what is not and what changes. Update `STORY.md` to match.

## Effort
- The owner checked on 29 December: 17% of the weekly plan used, and double usage until 3 January. "Go harder on the animations, animate them better, don't hold back." Spend the effort on acting, detail and flow, with as many previews as a video needs.
- Still keep things tidy: one `get_data` call for the numbers, the action history read once right before posting, short command output, shared parts built into reusable components. If the owner says the limit is close, cut back then.

## Limits
- The owner wants exactly 15 posts each UK calendar day: no fewer, no more. Never more than 15 in any 24 hours, at least 45 minutes apart. Check the account and the action history first; if the limit is reached, stop. If a post's result is unclear, check before any retry so nothing is posted twice.
- If a topic or video fails a check, fix it or make a different one so the day still reaches 15. Never repost, clone or lightly reskin a video to get there.
- Move shared parts (character, captions, camera, props) into reusable components so each video costs less to make and more effort goes into the new scene.
- If facts or quality fall short, do not post. Say why.
- Never delete posts, reply to comments, spend money or change the account.
- This repository is public: no emails, account ids, passwords or private details.

## Daily YouTube story (separate from the 15 a day)
- One a day, seven a week (the owner, 29 December), about 10 minutes (9 to 10:30), 1920x1080, YouTube only, on the confirmed channel. The owner's idea (29 December): **one true, gripping story** about a landmark, a building or a piece of history, not a list of brain facts.
- One story running through it, not a list of old clips: new script, new scenes, the same character, voice, font and colours. Reuse components, never whole videos. Captions sit low and small enough for widescreen.
- Hook and promise in 10 seconds, a new question before each answer, a change of scene or idea at least every 20 seconds, the strongest part last. Never pad to reach the length.
- Same fact rules as the short videos, sources in the description. Render in parts, keep the file under 95 MB, and look at frames from every scene.
- Make it the evening before, after the 15th TikTok, and finish before the 05:12 run. Save to `videos/story-NN-topic/`. Upload private with `publish_at` set to 17:00 UK that day, so it goes public then.
- Story shape: open on the strangest moment, ask one question and hold the answer until near the end; a new turn at least every 60 to 90 seconds; end on a twist. Where it fits, one short "why people's brains fell for it" moment ties it to Oddbrain. Never state a legend as fact: say which parts are disputed. Check every name, date and number against at least two sources and list them in the description.
- Story ideas: the man who sold the Eiffel Tower (Victor Lustig); how the Leaning Tower of Pisa was saved; the Winchester Mystery House, legend against record. Add more as they are found.
- Look: cinematic style, wide 1920x1080, 60fps if it renders in time and fits under 95 MB, otherwise 30fps. GitHub refuses files over 100 MB, so keep the file under 95 MB and check that it still looks sharp. Render in parts and join them, only while no TikTok video is rendering.
- Never repeat a story. Keep at least 7 checked ideas in the list above, with a mix of places, cons, disasters, mysteries and discoveries.
- If the owner's Claude plan runs low, TikTok comes first; tell the owner plainly that the story was missed.
