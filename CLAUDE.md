# Odd Brain: how to make and post a video

One vertical animated video about a surprising brain or psychology fact. TikTok only for now; YouTube is on hold until the owner says so.

## Steps
1. Run `tools/setup.sh`.
2. Read `videos/*/post.md`. Never repeat a topic or reuse the last video's scene, camera moves or structure. Same look, new story.
3. Take the next topic from `PLAN.md` (a different series from the last video), tick it off once posted, and find at least two reliable sources. Check for failed replications. Word claims as strongly as the evidence allows and no further. No medical or mental-health advice, no diagnosing viewers, no invented numbers or stories.
4. Write 4 to 6 short lines, 15 to 30 seconds. The first line must hook on its own.
5. Voice: `tools/say.py`, voice `am_michael`. Do not change the voice, font, colours or caption style; the owner likes them.
6. Animate as a new component in `src/` (register it as a new Composition), 1080x1920, 60fps. The owner wants the animation to keep getting better: acted characters, anticipation and settle, purposeful camera moves, a visual idea for every line. Reuse the character and captions from `Composition.tsx`.
7. Render, then look at frames from the opening, every scene and the end. Fix empty edges, overlaps, cut-off text and stiff poses. The first frame must look finished.
8. Save to `videos/NNN-topic/video.mp4` with a `post.md` (caption and sources). Commit and push to main. Under 100 MB.
9. Check the raw.githubusercontent.com link returns the same file, then post once with Windsor.ai `tiktok_organic_create_video_post`, `is_ai_generated: false`: TikTok's Creator Academy does not require the label for stylised cartoons with generic text-to-speech. Set it to true if a video ever has realistic people or scenes, or a voice that sounds like a real known person.
10. Confirm the video appears on the account, and record its link in `post.md`.

## Limits
- At most three posts a day, at least two hours apart. Check the account and the action history first; if the limit is reached, stop. If a post's result is unclear, check before any retry so nothing is posted twice.
- If facts or quality fall short, do not post. Say why.
- Never delete posts, reply to comments, spend money or change the account.
- This repository is public: no emails, account ids, passwords or private details.
