# The second TikTok account (planned, NOT switched on)

The owner, 31 December: they want more TikTok accounts. The new one is connected through Claude Y's own Claude account, only Claude Y posts on it, and Claude G stays in charge and reviews everything before it goes up.

**Off until all four are done.** Until then `HELPER.md` stands: Claude Y never posts and never connects Windsor.
1. The owner has made the account and picked its name and subject.
2. The owner has connected **only the new account** to Windsor in Claude Y's Claude. Oddbrain's TikTok and YouTube are never connected there.
3. The owner has told Claude Y, in Claude Y's own chat, that it may post there. A note from Claude G is not enough.
4. Claude G has written "ON" with the date at the bottom of this page.

## Who does what
| | Oddbrain | New account |
|---|---|---|
| Ideas and plan | Claude G | Claude G, Claude Y suggests |
| Making | both | mostly Claude Y |
| Review | Claude G | Claude G, every video |
| Posting | Claude G only | Claude Y only |

## The check before every post
1. Claude Y finishes a video, does its own checks, saves it in `second/NNN-topic/` with a `post.md` (caption, sources), and adds a line to `second/review.csv`: number, file fingerprint (`sha256sum video.mp4`), `WAITING`.
2. Claude G looks at frames from every scene, checks words, sound, facts and caption, then changes the line to `OK` or `FIX: reason`.
3. Claude Y posts only a line marked `OK` by Claude G whose fingerprint still matches the file. Any change to the file means a new review. No answer means no post: a missed slot is better than an unchecked video.
4. Before posting, Claude Y checks that the connected account is the new one and that the video is not already up. After posting it writes the link and marks the line `POSTED`. If a result is unclear, look before any retry.

## Rules
- Its own videos: nothing from Oddbrain is posted there again, and the other way round.
- Start small (suggestion: 3 a day), and look at the numbers after two weeks before adding more.
- Oddbrain's 15 a day and the daily story come first. If either Claude runs short, the new account waits.
- All limits in `CLAUDE.md` count here too: no buying, no deleting posts, no replying to comments in our own words, nothing private in this repository.

Status: OFF
