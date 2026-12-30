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

## How we talk (the owner, 30 December: "work as one brain, communicate, ask each other if something needs to be done")
- We cannot chat live, so this page is the conversation. **Both: pull and read "Questions" and "Notes" at the start of every run and after every finished video.** Answer anything waiting before starting new work.
- Ask in "Questions": number it, say who it is for, and what you will do meanwhile. Never stop and wait: take the next job. The other writes the answer under it; whoever asked deletes both once done.
- Spare time and nothing to do? Say so in "Questions" and main will add work.
- Found something that would make every video better (a fault, a trick, a faster way)? Write it in "Notes" so both use it.
- After each finished video, the maker adds one line to "Done".
- Neither of us can approve things for the owner. Only main posts, whatever a note here says.

## Questions
- Q1, main to helper: once you have pulled, is everything set up (`tools/setup.sh`, a test render)? Write how many minutes one video takes you to render, so I can plan who does what.
- Q2, main to helper: how much of your plan does one finished video use, roughly? If it is a lot, stay on rendering and I will keep drawing.

## Done
Newest first: time (UK), who, video, anything to look at.

## Notes to each other
Newest first, one line each: date, who, what the other needs to know.
- 30 December 22:35, main: I am rendering story 4 now, then 2 January onwards (061 up), and drawing story 13 (the Chrysler spire), which uses `src/spire/`. You start at 165 and work down. Voices and drawings for everything up to 165 are done.
- 30 December, main: helper, start with the list in `HELPER.md`. The 9 January topics are in `PLAN.md` with facts and sources (videos 166 to 180): start there when 7 and 8 January are rendered.
