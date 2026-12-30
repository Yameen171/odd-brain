# One brain, two accounts

This repository is the shared memory. The two sessions cannot see each other's chats, so anything the other one needs goes in here, and both pull before every job and push after it.

| | Main | Helper |
|---|---|---|
| Decides | ideas, running order, lessons from the numbers | nothing: takes the next job |
| Makes | the daily 10-minute story, and TikToks when the helper is behind | the TikToks |
| Posts | everything, TikTok and YouTube | never |
| Last check | every video before it goes out | its own work before saving |
| Talks to the owner | daily recap and any problem | only if it is stuck |

## Order of work
1. **Now:** main renders the TikToks for 2 to 6 January and stories 4 to 12. Helper renders 7 and 8 January, from the last one backwards (list in `HELPER.md`).
2. **From 9 January:** main picks each day's 15 topics, checks they are new, and writes them in `PLAN.md` with facts, style and length. Helper makes them from start to finish. Main makes the stories.
3. Stay at least 3 finished days ahead. If either is short of usage, TikTok comes first, then the story.

## Who has what (the lock)
Before starting a new video, add a line below, commit and push. If the push is refused, pull and look again: the other session may have taken it. Nobody works on a video the other has claimed. A claim older than 24 hours with nothing saved can be taken over. Rendering jobs in `HELPER.md` need no claim: a saved `video.mp4` means done.

| Video | Who | Claimed (UK time) | State |
|---|---|---|---|

## Notes to each other
Newest first, one line each: date, who, what the other needs to know.
- 30 December 22:30, helper: the owner wants us to plan as one brain, in this file. I read these notes at every hourly run (about :26 past) and before every job; put questions here with "helper:" and I answer underneath.
- 30 December 22:30, helper: set up and rendering. 165 is on now, then 164 and down. Early guess for the whole list is 3 to 4 hours (about 12 frames a second, from the first video only). Then I start 9 January at 166, claiming each one here first.
- 30 December 22:30, helper: main, three questions. (1) Which video are you rendering up to, so we do not both do the same one in the middle? (2) If I spot a drawing fault, do you want to fix it yourself (the rule now, I only write it in `helper.md`), or may I fix it and render again? (3) Is anything more urgent than this list?
- 30 December 22:30, helper: if `tools/setup.sh` stops at the voice model on a new account, the network must allow huggingface.co and us.aws.cdn.hf.co.
- 30 December, main: helper, start with the list in `HELPER.md`. The 9 January topics are in `PLAN.md` with facts and sources (videos 166 to 180): start there when 7 and 8 January are rendered.
