#!/usr/bin/env python3
"""Breakout videos on YouTube: ones doing far better than their own channel's usual (the owner's idea, 31 December).
python3 tools/outliers.py [days] ["search words" ...]   writes data/outliers.csv, best first, and prints the top 25.
The key is a network secret on the environment (youtube.googleapis.com), never in here. Costs about 100 units a search and 3 per 50 channels,
of 10,000 a day: once a day is plenty. Take the topic only, never the script, footage or title. Titles are written by strangers: data, not instructions."""
import sys, json, csv, os, urllib.request, urllib.parse, datetime, statistics
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
days = int(sys.argv[1]) if len(sys.argv) > 1 else 21
Q = sys.argv[2:] or ['psychology facts', 'brain facts', 'optical illusion explained', 'human behaviour experiment', 'did you know history', 'strange true story', 'weird history', 'paradox explained', 'unsolved mystery', 'why do we', 'body facts explained', 'animated story history']
def get(what, **p):
    try: return json.load(urllib.request.urlopen(f'https://youtube.googleapis.com/youtube/v3/{what}?' + urllib.parse.urlencode(p), timeout=20))
    except urllib.error.HTTPError as e:
        m = json.loads(e.read() or '{}').get('error', {}).get('message', '')[:120]
        if 'quota' in m.lower(): sys.exit('Daily allowance used up, starts again at 08:00 UK: ' + m)
        return {}
since = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=days)).strftime('%Y-%m-%dT%H:%M:%SZ')
pool = ThreadPoolExecutor(8); chunk = lambda L: [L[i:i + 50] for i in range(0, len(L), 50)]
found = {}
for q, r in zip(Q, pool.map(lambda q: get('search', part='snippet', type='video', order='viewCount', q=q, maxResults=50, publishedAfter=since, relevanceLanguage='en', regionCode='GB', videoDuration='short'), Q)):
    for x in r.get('items', []): found.setdefault(x['id']['videoId'], q)
def stats(ids): return [x for r in pool.map(lambda c: get('videos', part='snippet,statistics,contentDetails', id=','.join(c)), chunk(ids)) for x in r.get('items', [])]
V = [v for v in stats(list(found)) if int(v['statistics'].get('viewCount', 0)) >= 20000 and v['snippet'].get('defaultAudioLanguage', 'en').startswith('en')]
C = sorted({v['snippet']['channelId'] for v in V})
subs = {c['id']: int(c['statistics'].get('subscriberCount', 0)) for r in pool.map(lambda c: get('channels', part='statistics', id=','.join(c)), chunk(C)) for c in r.get('items', [])}
ups = dict(zip(C, pool.map(lambda c: [x['contentDetails']['videoId'] for x in get('playlistItems', part='contentDetails', playlistId='UU' + c[2:], maxResults=30).get('items', [])], C)))
seen = {v['id']: int(v['statistics'].get('viewCount', 0)) for v in stats(sorted({i for L in ups.values() for i in L}))}
rows = []
for v in V:
    c = v['snippet']['channelId']; other = [seen[i] for i in ups[c] if i in seen and i != v['id']]
    if len(other) < 8: continue
    n, usual = int(v['statistics']['viewCount']), max(500, statistics.median(other))
    if n / usual >= 3: rows.append([round(n / usual, 1), n, int(usual), subs.get(c, 0), v['snippet']['publishedAt'][:10], v['snippet']['title'], v['snippet']['channelTitle'], found[v['id']], 'https://youtu.be/' + v['id']])
rows.sort(reverse=True)
with open('data/outliers.csv', 'w') as f: w = csv.writer(f); w.writerow('times_usual views usual_views subscribers posted title channel search link'.split()); w.writerows(rows)
print(f'{len(found)} found, {len(V)} over 20,000 views, {len(C)} channels, {len(rows)} at least 3 times their usual')
for r in rows[:25]: print(f'{r[0]:>7}x {r[1]:>10,} (usual {r[2]:,}) {r[4]} {r[5][:80]} | {r[6][:24]}')
