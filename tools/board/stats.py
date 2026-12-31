# Turns the newest numbers read with Windsor's get_data in a session into tools/board/stats.json (the Analytics tab of the phone app)
# and one row per TikTok in data/snapshots.csv: python3 tools/board/stats.py <session transcript.jsonl>
# Read first, in the session: tiktok_organic videos (video_id, video_create_datetime, video_views_count, video_likes, video_comments, video_shares,
# video_average_time_watched, video_full_watched_rate), tiktok_organic total_followers_count, and youtube video, video_title, privacy_status, video_view_count.
# Only totals and Oddbrain's own public videos are written: no ids, no private videos.
import sys, json, csv, re, os, glob, datetime
os.chdir(os.path.join(os.path.dirname(__file__), '../..'))
tt = fo = yt = None; when = ''
def rows(x):
    if isinstance(x, str):
        if x.startswith('{"status":"done","data":['):
            try: yield json.loads(x)['data']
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
        if 'video_views_count' in d[0] and 'video_full_watched_rate' in d[0] and 'video_create_datetime' in d[0]: tt = d; when = j.get('timestamp', '')
        elif 'total_followers_count' in d[0]: fo = d[-1]['total_followers_count']
        elif 'video_view_count' in d[0] and 'privacy_status' in d[0]: yt = d
if not tt: sys.exit('no TikTok numbers in that session yet')
info = {r['id']: r for r in csv.DictReader(open('data/videos.csv'))}; old = json.load(open('tools/board/stats.json')) if os.path.exists('tools/board/stats.json') else {}
name = lambda n: re.sub(r'\s*\([^)]*\)$', '', open(glob.glob(f'videos/{n}-*/post.md')[0]).readline().lstrip('# ').strip())
M = lambda s: datetime.datetime.fromisoformat(s[:16]); got = {v[0]: v for v in old.get('v', [])}; new = []
for r in tt:
    n = min(info, key=lambda k: abs(M(info[k]['posted_utc']) - M(r['video_create_datetime'])))
    if abs(M(info[n]['posted_utc']) - M(r['video_create_datetime'])).seconds > 300: continue
    got[n] = [n, name(n), info[n]['posted_utc'][:10], int(info[n]['seconds']), r['video_views_count'], r['video_likes'], r.get('video_comments', 0), r.get('video_shares', 0), r['video_average_time_watched'], round(r['video_full_watched_rate'] * 100, 1)]; new.append(n)
out = {'at': when[:16] + ':00+00:00', 'followers': fo or old.get('followers'), 'v': [got[k] for k in sorted(got)], 'yt': sorted([[re.sub(r'[^\w\s\',.?!£&:-]', '', r['video_title']).strip(), r['video_view_count']] for r in yt if r['privacy_status'] == 'public'], key=lambda r: -r[1]) if yt else old.get('yt', [])}
json.dump(out, open('tools/board/stats.json', 'w'), ensure_ascii=False, indent=0)
if out['at'][:16] not in open('data/snapshots.csv').read():
    with open('data/snapshots.csv', 'a') as f:
        for n in sorted(new, reverse=True): v = got[n]; f.write(f"{out['at'][:16]},{n},{v[4]},{v[5]},{v[8]},{v[9]}\n")
print(out['at'], 'followers', out['followers'], 'TikToks', len(out['v']), 'views', sum(v[4] for v in out['v']), 'YouTube', len(out['yt']))
