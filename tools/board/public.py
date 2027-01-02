# Live TikTok numbers from the two public pages, free and never old: python3 tools/board/public.py  -> data/public.json
# {at, ob|idt: {followers, v: {"2027-01-02T12:48": [views, likes, comments, shares, saves]}}}. No ids. make.py matches each row by its posting time.
# Watch time and "watched to the end" are not public: those still come from Windsor through stats.py, about every 6 hours.
import json, os, re, subprocess, datetime, concurrent.futures as cf
os.chdir(os.path.join(os.path.dirname(__file__), '../..')); P = 'data/public.json'; old = json.load(open(P)) if os.path.exists(P) else {}
Y = ['uv', 'run', '-q', '--no-project', '--with', 'yt-dlp[default,curl-cffi]', 'yt-dlp', '--flat-playlist', '-I', '1:90', '-J']
def get(k, name):
    o = old.get(k, {'followers': None, 'v': {}})
    try:
        r = subprocess.run(Y + ['https://www.tiktok.com/@' + name], capture_output=True, text=True, timeout=75, cwd='/tmp', env={**os.environ, 'UV_SYSTEM_CERTS': '1'})
        for e in json.loads(r.stdout)['entries']:
            t = datetime.datetime.fromtimestamp(e['timestamp'], datetime.timezone.utc)
            if t.date().isoformat() < '2026-12-29' or e.get('view_count') is None: continue
            t = t.strftime('%Y-%m-%dT%H:%M'); o['v'][t] = [max(a or 0, b) for a, b in zip([e.get(x + '_count') for x in ('view', 'like', 'comment', 'repost', 'save')], o['v'].get(t, [0] * 5))]
        ok = True
    except Exception as x: ok = False; print(k, 'not read:', type(x).__name__)
    h = subprocess.run(['curl', '-s', '-m', '20', '-A', 'Mozilla/5.0', 'https://www.tiktok.com/@' + name], capture_output=True, text=True).stdout
    m = re.search(r'"followerCount":(\d+)', h)
    if m: o['followers'] = int(m[1])
    return k, o, ok
with cf.ThreadPoolExecutor() as x: R = list(x.map(lambda a: get(*a), [('ob', 'odddbrain'), ('idt', 'indeeptrouble')]))
if all(r[2] for r in R): old['at'] = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds')
old.update({k: o for k, o, _ in R}); json.dump(old, open(P, 'w'), indent=0)
for k, o, _ in R: print(k, 'followers', o['followers'], 'videos', len(o['v']), 'views', sum(v[0] for v in o['v'].values()))
