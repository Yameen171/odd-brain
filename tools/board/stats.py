# Turns the newest numbers read with Windsor's get_data in a session into tools/board/stats.json (the Analytics tab of the phone app)
# and one row per TikTok in data/snapshots.csv: python3 tools/board/stats.py <session transcript.jsonl>
# Read first, in the session: tiktok_organic videos (video_id, video_create_datetime, video_views_count, video_likes, video_comments, video_shares, video_favorites (saves),
# video_average_time_watched, video_full_watched_rate), tiktok_organic total_followers_count, and youtube (last_30dT) video, video_title, privacy_status, published_at, video_length,
# video_view_count, video_like_count, video_comment_count. After 08:00 UK also youtube subscriber_count alone (last_7dT), and video, average_view_duration, average_view_percentage.
# Windsor's YouTube allowance is shared and small, resets 08:00 UK: read each of the three once a run, and keep the old numbers when one is refused.
# Only totals and Oddbrain's own public videos are written: no ids, no private videos.
import sys, json, csv, re, os, glob, datetime
os.chdir(os.path.join(os.path.dirname(__file__), '../..'))
tt = fo = yt = sub = None; watch = {}; when = ''; age = [0]
def rows(x):
    if isinstance(x, str):
        if x.startswith('{"status":"done","data":['):
            try: r = json.loads(x); age.append(max([0, *(r.get('cache_age') or {}).values()])); yield r['data']
            except ValueError: pass
    elif isinstance(x, dict):
        for v in x.values(): yield from rows(v)
    elif isinstance(x, list):
        for v in x: yield from rows(v)
for l in open(sys.argv[1]):
    if 'status' not in l or 'total_rows' not in l: continue
    j = json.loads(l)
    for d in rows(j.get('message', j)):
        if not d: continue
        if 'video_views_count' in d[0] and 'video_full_watched_rate' in d[0] and 'video_create_datetime' in d[0]: tt = d; when = (datetime.datetime.fromisoformat(j['timestamp'][:19]) - datetime.timedelta(seconds=age[-1])).isoformat()
        elif 'total_followers_count' in d[0]: fo = d[-1]['total_followers_count']
        elif 'subscriber_count' in d[0]: sub = d[-1]['subscriber_count'] or sub
        elif 'average_view_duration' in d[0] and 'video' in d[0]: watch = {r['video']: r for r in d}
        elif 'video_view_count' in d[0] and 'privacy_status' in d[0]:
            if len(d) > 1: yt = d  # a check on one video is not the whole list
if not tt: sys.exit('no TikTok numbers in that session yet')
info = {r['id']: r for r in csv.DictReader(open('data/videos.csv'))}; old = json.load(open('tools/board/stats.json')) if os.path.exists('tools/board/stats.json') else {}
if when[:16] < old.get('at', '')[:16]: sys.exit('Windsor only had an older copy, from ' + when[:16] + ': kept the numbers from ' + old['at'][:16])
name = lambda n: re.sub(r'\s*\([^)]*\)$', '', open(glob.glob(f'videos/{n}-*/post.md')[0]).readline().lstrip('# ').strip())
M = lambda s: datetime.datetime.fromisoformat(s[:16]); got = {v[0]: v for v in old.get('v', [])}; new = []
for r in tt:
    n = min(info, key=lambda k: abs(M(info[k]['posted_utc']) - M(r['video_create_datetime'])))
    if abs(M(info[n]['posted_utc']) - M(r['video_create_datetime'])).seconds > 300: continue
    p = got.get(n) # Windsor sometimes sends 0 for a video that is fine (1 January, 13:13): a view count only goes up, so keep the last good row
    if p and r['video_views_count'] < p[4] * 0.9: new.append(n); continue
    got[n] = [n, name(n), info[n]['posted_utc'][:10], int(info[n]['seconds']), r['video_views_count'], r['video_likes'], r.get('video_comments', 0), r.get('video_shares', 0), r['video_average_time_watched'], round(r['video_full_watched_rate'] * 100, 1), r['video_favorites'] if 'video_favorites' in r else (p[10] if p and len(p) > 10 else 0)]; new.append(n)
def yts(): # title, views, day, seconds, likes, comments, average seconds watched, average share watched
    o = []
    for r in yt:
        if r['privacy_status'] != 'public': continue
        w = watch.get(r['video'], {}); sec = sum(int(x) * k for x, k in zip(r.get('video_length', '0:0:0').split(':'), (3600, 60, 1)))
        a, p = w.get('average_view_duration'), w.get('average_view_percentage')
        o.append([re.sub(r'[^\w\s\',.?!£&:-]', '', r['video_title']).strip(), r['video_view_count'], r.get('published_at', '')[:10], sec, r.get('video_like_count') or 0, r.get('video_comment_count') or 0, a and round(a, 1), p and round(p if p > 1.5 else p * 100, 1)])
    return sorted(o, key=lambda r: (-r[1], r[2]))
out = {'at': when[:16] + ':00+00:00', 'followers': fo or old.get('followers'), 'v': [got[k] for k in sorted(got)], 'subs': sub or old.get('subs'), 'yt': yts() if yt else old.get('yt', [])}
json.dump(out, open('tools/board/stats.json', 'w'), ensure_ascii=False, indent=0)
if out['at'][:16] not in open('data/snapshots.csv').read():
    with open('data/snapshots.csv', 'a') as f:
        for n in sorted(new, reverse=True): v = got[n]; f.write(f"{out['at'][:16]},{n},{v[4]},{v[5]},{v[8]},{v[9]}\n")
print(out['at'], 'followers', out['followers'], 'TikToks', len(out['v']), 'views', sum(v[4] for v in out['v']), 'YouTube', len(out['yt']))
