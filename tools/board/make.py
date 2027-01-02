# Builds the owner's phone page from the real files: python3 tools/board/make.py now.json out.html
# now.json: {"g": "...", "y": "...", "needs": ["..."], "steps": [["date","text",done]]}. Private page: publish it only as the owner's own artifact.
import re, json, sys, os, base64, subprocess, csv, datetime, glob
# Never more than 15 in any 24 hours: each post waits until the same number of yesterday's is a day old (30 December ran late, so the second goes at 10:15)
SLOTS = '07:20 10:15 11:06 11:57 12:48 13:40 14:31 15:22 16:13 17:05 17:56 18:47 19:38 20:29 21:20'.split()
os.chdir(os.path.join(os.path.dirname(__file__), '../..'))
now = json.load(open(sys.argv[1])); NOW = datetime.datetime.now(datetime.timezone.utc); now['today'] = NOW.date().isoformat(); now['storyLive'] = NOW.hour >= 17  # always the real day, never typed in
plan = open('PLAN.md').read()
posted = {r['video'] if 'video' in r else list(r.values())[0]: list(r.values())[2] for r in csv.DictReader(open('data/videos.csv'))}
S = '/tmp/claude-0/s/237804757908/scratchpad'  # where the render queue keeps its parts and small.sh its list
live = set(open(S + '/watchable.txt').read().split()) if os.path.exists(S + '/watchable.txt') else set()
film = {int(m[1]): int(m[2]) + 1 for m in re.finditer(r'film \w+ story(\d+) \S+ \S+ (\d+)', open(S + '/queue11.sh').read())} if os.path.exists(S + '/queue11.sh') else {}
parts = lambda k: len(glob.glob(f'{S}/story{k}/[0-9]*.mp4'))
line = [k for k in sorted(film) if not glob.glob(f'videos/story-{k:02d}-*/video.mp4')]  # films still to make, in order
def about(k, st):
    if st == 'posted': return 'On YouTube now'
    if st == 'ready': return 'Finished and ready to go up'
    if st == 'drawing': return 'Being written and drawn'
    if k in line and (line[0] == k or parts(k)): return f'Being turned into a video: {parts(k)} of {film[k]} parts done' if parts(k) < film[k] else 'All parts done. Being put together'
    q = line.index(k) if k in line else 0
    return 'Drawn. ' + ('Next to be turned into a video' if q == 1 else f'{q} films ahead of it to be turned into videos' if q else 'Waiting to be turned into a video')
shorts = {}  # YouTube Shorts per day, from data/shorts.csv (written when they are scheduled in Buffer)
for r in csv.DictReader(open('data/shorts.csv')):
    gone = datetime.datetime.fromisoformat(f"{r['date']}T{r['time']}:00+00:00") + datetime.timedelta(minutes=3) < datetime.datetime.now(datetime.timezone.utc)
    shorts.setdefault(r['date'], []).append([r['time'], r['title'], 'posted' if gone else 'ready', f"v/{r['video']}.mp4" if r['video'] in live else ''])
days = []
for m in re.finditer(r'^## Running order: (\d+) (December|January)\n(.*?)(?=^## |\Z)', plan, re.M | re.S):
    d = datetime.date(2026 if m[2] == 'December' else 2027, 12 if m[2] == 'December' else 1, int(m[1]))
    if d < datetime.date(2026, 12, 30): continue
    base = 16 + (d - datetime.date(2026, 12, 30)).days * 15; rows = []
    for r in re.finditer(r'^(\d+)\. (?:~~)?(LONG: )?(.*?) \[(\w+)\]', m[3], re.M):
        i = int(r[1]) - 1; n = f'{base + i:03d}'; f = glob.glob(f'videos/{n}-*'); f = f[0] if f else ''
        st = 'posted' if n in posted else 'ready' if f and os.path.exists(f + '/video.mp4') else 'drawn' if f else 'planned'
        t = posted[n][11:16] if n in posted else SLOTS[i]
        rows.append([t, r[3].strip(), r[4], 1 if r[2] else 0, st, f'v/{n}.mp4' if n in live else ''])
    k = (d - datetime.date(2026, 12, 30)).days + 1; s = glob.glob(f'videos/story-{k:02d}-*'); story = None
    if s:
        p = s[0] + '/post.md'; ti = re.search(r'^Title: (.*)', open(p).read(), re.M)[1] if os.path.exists(p) else now.get('story', {}).get(str(k), 'Next story'); th = ''
        if os.path.exists(s[0] + '/thumbnail.png'):
            th = 'data:image/jpeg;base64,' + base64.b64encode(subprocess.run(['ffmpeg', '-v', 'error', '-i', s[0] + '/thumbnail.png', '-vf', 'scale=560:-1', '-frames:v', '1', '-q:v', '5', '-f', 'mjpeg', '-'], capture_output=True).stdout).decode()
        story = [ti, 'posted' if d < datetime.date.fromisoformat(now['today']) or (d.isoformat() == now['today'] and now['storyLive']) else 'ready' if os.path.exists(s[0] + '/video.mp4') else 'drawn' if th else 'drawing', th]
    if story: story += [about(k, story[1]), f'v/s{k:02d}.mp4' if f's{k:02d}' in live else '']
    days.append({'d': d.isoformat(), 'v': rows, 's': story, 'y': shorts.get(d.isoformat(), [])})
data = {'at': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'days': days, **{k: now[k] for k in ('today', 'g', 'y', 'needs', 'steps')}}
# Team page: what each Claude has next, the production line, and what has just been finished
names = {re.search(r'/([^/]+)/$', d)[1]: (re.search(r'^Title: (.*)', q, re.M) or re.search(r'^# (.*)', q, re.M))[1] for d in glob.glob('videos/*/') if os.path.exists(d + 'post.md') and (q := open(d + 'post.md').read())}
log = []; who = 'G'; at = 0
for l in subprocess.run(['git', 'log', '--since=36 hours', '--no-merges', '--diff-filter=A', '--name-only', '--format=@%ct %(trailers:key=Claude-Session,valueonly,separator=%x20)', '--', 'videos/*/video.mp4'], capture_output=True, text=True).stdout.split('\n'):
    if l.startswith('@'): at, _, u = l[1:].partition(' '); who = 'G' if 'session_01N1CWbdgU8zp14icwDA1Tyu' in u else 'Y'
    elif l: n = l.split('/')[1]; log.append([int(at), who, 'Finished', names.get(n, n)])
for n, t in posted.items():
    f = glob.glob(f'videos/{n}-*')
    try: log.append([int(datetime.datetime.fromisoformat(t[:16].replace(' ', 'T') + '+00:00').timestamp()), 'G', 'Posted on TikTok', names[os.path.basename(f[0])]])
    except (ValueError, IndexError, KeyError): pass
nd = datetime.datetime.now(datetime.timezone.utc).date().isoformat(); day0 = datetime.datetime.fromisoformat(nd + 'T00:00:00+00:00').timestamp()
log.sort(key=lambda x: -x[0]); fin = {w: sum(x[1] == w and x[2] == 'Finished' and x[0] >= day0 for x in log) for w in 'GY'}
cnt = {s: sum(r[4] == s for x in days for r in x['v']) for s in ('planned', 'drawn', 'ready', 'posted')}
# what each Claude is on right now, read from the files themselves so it is never out of date
ti = lambda k: next((names[os.path.basename(d.rstrip('/'))] for d in glob.glob(f'videos/story-{k:02d}-*/') if os.path.basename(d.rstrip('/')) in names), now.get('story', {}).get(str(k), 'Next story'))
todo = [f"{r[1]}" + ('' if r[4] == 'drawn' else ' (still to draw)') + '|' + x['d'] for x in days for r in x['v'] if r[4] in ('drawn', 'planned')]
work = {'G': {'what': 'Film being made', 'now': ti(line[0]), 'did': parts(line[0]), 'of': film[line[0]], 'left': f'{len(line)} films left to make', 'next': [ti(k) for k in line[1:4]]} if line else {'what': '', 'now': '', 'next': []},
        'Y': {'what': 'TikToks being made', 'now': '', 'left': f'{len(todo)} TikToks left to make', 'next': [t.split('|')[0] + ', for ' + str(int(t[-2:])) + ' January' for t in todo[:3]]}}
# plan usage (usage.py): left this week and in this 5-hour stretch, and when the week runs out at the pace so far
def usage(w):
    p = f'data/usage-{w}.csv'
    if not os.path.exists(p): return None
    T = lambda t: datetime.datetime.fromisoformat(t + '+00:00'); r = list(csv.DictReader(open(p))); z = r[-1]; at, end, used = T(z['at']), T(z['week_resets']), int(z['week_used'])
    same = [q for q in r if q['week_resets'] == z['week_resets'] and at - T(q['at']) <= datetime.timedelta(hours=26)]; a, u = end - datetime.timedelta(days=7), 0
    if at - T(same[0]['at']) >= datetime.timedelta(hours=20): a, u = T(same[0]['at']), int(same[0]['week_used'])  # the last day says more than the whole week
    h = max(.1, (at - a).total_seconds() / 3600); pace = (used - u) / h; out = at + datetime.timedelta(hours=(100 - used) / pace) if pace > 0 else end
    return {'at': at.isoformat(), 'five': 100 - int(z['five_used']), 'fiveAt': T(z['five_resets']).isoformat() if z['five_resets'] else '', 'week': 100 - used, 'weekAt': end.isoformat(), 'out': out.isoformat() if out < end else ''}
data['team'] = {'use': {'G': usage('g'), 'Y': usage('y')}, 'work': work, 'gn': now.get('gn', []), 'yn': now.get('yn', []), 'fin': fin, 'cnt': cnt, 'log': log[:14]}
# the second TikTok account, In Deep Trouble (SECOND.md): titles from second/plan.csv, the rest read from its folders and review.csv; numbers from second/stats.json (Claude Y)
rev = {r['number']: r for r in csv.DictReader(open('second/review.csv'))} if os.path.exists('second/review.csv') else {}
iv = []
for r in csv.DictReader(open('second/plan.csv')):
    f = glob.glob(f"second/{r['number']}-*"); f = f[0] if f else ''; z = dict(rev.get(r['number'], {}))
    m = re.search(r'^Posted: (\d+ \w+ \d{4}), (\d\d:\d\d)', open(f + '/post.md').read(), re.M) if f and os.path.exists(f + '/post.md') else None
    if m: z['posted'] = datetime.datetime.strptime(m[1], '%d %B %Y').strftime('%Y-%m-%dT') + m[2]
    st = 'posted' if z.get('status', '').startswith('POSTED') else 'ready' if f and os.path.exists(f + '/video.mp4') else 'drawn' if z.get('status', '').lower().startswith('drawn') else 'planned'
    iv.append([z.get('posted', '')[11:16], r['title'], st, f"v/i{r['number']}.mp4" if 'i' + r['number'] in live else '', z.get('posted', '')[:10]])
data['idt'] = {'on': bool(re.search(r'^ON\b', open('SECOND.md').read(), re.M)), 'start': now.get('idtStart', ''), 'slots': '12:30 15:00 17:30 19:30 21:30'.split(), 'v': iv, 'a': json.load(open('second/stats.json')) if os.path.exists('second/stats.json') else None}
# the live public TikTok numbers (public.py) laid over the ones from Windsor, which can be hours old
pub = json.load(open('data/public.json')) if os.path.exists('data/public.json') else {}; M = lambda t: datetime.datetime.fromisoformat(t[:16].replace(' ', 'T'))
near = lambda k, t, mins: next((v for q, v in pub.get(k, {}).get('v', {}).items() if abs((M(q) - M(t)).total_seconds()) <= mins * 60), None)
def lay(a, k, rows, mins):  # rows: number, title, posting time, seconds
    a = a or {'followers': None, 'v': []}; have = {v[0]: v for v in a['v']}
    for num, ti, t, sec in rows:
        q = near(k, t, mins)
        if not q: continue
        v = have.get(num) or [num, ti, t[:10], sec, 0, 0, 0, 0, 0, 0, 0]; v += [0] * (11 - len(v))
        v[4:8] = [max(x, y) for x, y in zip(v[4:8], q)]; v[10] = max(v[10], q[4]); have[num] = v
    a['v'] = [have[x] for x in sorted(have)]
    if pub.get(k, {}).get('followers') is not None: a['followers'] = pub[k]['followers']
    a['yat'] = a.get('at'); a['at'] = pub.get('at') or a.get('at'); return a
secs = {r['id']: int(float(r['seconds'])) for r in csv.DictReader(open('data/videos.csv'))}
A = lay(json.load(open('tools/board/stats.json')) if os.path.exists('tools/board/stats.json') else None, 'ob', [[k, names[os.path.basename(glob.glob(f'videos/{k}-*')[0])].split(' (')[0], t, secs[k]] for k, t in posted.items() if glob.glob(f'videos/{k}-*')], 4)
data['idt']['a'] = lay(data['idt']['a'], 'idt', [[r['number'], z[1], z[4] + 'T' + z[0], 80] for r, z in zip(csv.DictReader(open('second/plan.csv')), iv) if z[4]], 8)
# how long the finished videos last, per channel: name, videos left, how many a day, last day they cover
day = lambda k: (NOW.date() + datetime.timedelta(days=k)).isoformat(); rd = [x['d'] for x in days for r in x['v'] if r[4] == 'ready']; sr = [x['d'] for x in days if x['s'] and x['s'][1] == 'ready']
ir = sum(v[2] == 'ready' for v in iv); i0 = max(0, 5 - sum(v[4] == now['today'] for v in iv)); lastT = max(rd) if rd else now['today']
data['left'] = {'ob': [['TikTok', len(rd), '15 a day', lastT], ['YouTube Shorts', sum(r[2] != 'posted' for r in shorts.get(now['today'], [])) + 5 * max(0, (datetime.date.fromisoformat(lastT) - NOW.date()).days + 1), '5 a day, the best TikToks of the day before', (datetime.date.fromisoformat(lastT) + datetime.timedelta(days=1)).isoformat()], ['10-minute stories', len(sr), '1 a day', max(sr) if sr else now['today']]],
                'idt': [['TikTok', ir, '5 a day', day(-(-max(0, ir - i0) // 5))]]}
# the road to getting paid: title, done or not, note, bars [label, have, need]. Rules read 2 January (YouTube changes on 1 February 2027)
mon = (NOW - datetime.timedelta(days=30)).strftime('%Y-%m-%dT%H:%M'); long = [v for v in A['v'] if v[3] >= 60]; hrs = now.get('ythours', 0)
data['road'] = {'ob': [['TikTok Creator Rewards', 1, f"You are in. Only videos over a minute can earn: {len(long)} so far, with {sum(v[4] for v in long):,} views.", []],
                       ['YouTube: tips and memberships', 0, 'Both bars have to be full. Hours from Shorts do not count, so the 10-minute stories do this job. We can only see the last 28 days of hours; YouTube Studio shows the full year.', [['Subscribers', A.get('subs') or 0, 500], ['Hours watched in a year', hrs, 3000]]],
                       ['YouTube: money from ads', 0, 'The new rule from 1 February. It was 4,000 hours before.', [['Subscribers', A.get('subs') or 0, 1000], ['Hours watched in a year', hrs, 8000]]]],
                'idt': [['TikTok Creator Rewards', 0, 'Both bars have to be full, then you can apply. Every story is already over a minute.', [['Followers', data['idt']['a'].get('followers') or 0, 10000], ['Views in the last 30 days', sum(v[0] for t, v in pub.get('idt', {}).get('v', {}).items() if t >= mon), 100000]]]]}
lv = os.path.expanduser('~/.config/oddbrain/live.json'); data['live'] = json.load(open(lv)) if os.path.exists(lv) else None  # the live line (now.cjs), for a phone that has only just opened
app = sys.argv[3] if len(sys.argv) > 3 else ''  # folder for the app's data: data.json and small thumbnails
if app:
    os.makedirs(app, exist_ok=True); d2 = json.loads(json.dumps(data))
    for x in d2['days']:
        if x['s'] and x['s'][2]:
            f = 't' + x['d'] + '.jpg'; open(f'{app}/{f}', 'wb').write(base64.b64decode(x['s'][2].split(',')[1])); x['s'][2] = f
    d2['a'] = A
    json.dump(d2, open(app + '/data.json', 'w'), ensure_ascii=False)
html = open('tools/board/page.html').read().replace('/*DATA*/null', json.dumps(data, ensure_ascii=False).replace('</', '<\\/'))
open(sys.argv[2], 'w').write(html)
for x in days: print(x['d'], len(x['v']), {s: sum(r[4] == s for r in x['v']) for s in ('posted', 'ready', 'drawn', 'planned')}, x['s'] and x['s'][:2])
