# Builds the owner's phone page from the real files: python3 tools/board/make.py now.json out.html
# now.json: {"g": "...", "y": "...", "needs": ["..."], "steps": [["date","text",done]]}. Private page: publish it only as the owner's own artifact.
import re, json, sys, os, base64, subprocess, csv, datetime, glob
os.chdir(os.path.join(os.path.dirname(__file__), '../..'))
now = json.load(open(sys.argv[1])); plan = open('PLAN.md').read()
posted = {r['video'] if 'video' in r else list(r.values())[0]: list(r.values())[2] for r in csv.DictReader(open('data/videos.csv'))}
days = []
for m in re.finditer(r'^## Running order: (\d+) (December|January)\n(.*?)(?=^## |\Z)', plan, re.M | re.S):
    d = datetime.date(2026 if m[2] == 'December' else 2027, 12 if m[2] == 'December' else 1, int(m[1]))
    if d < datetime.date(2026, 12, 30): continue
    base = 16 + (d - datetime.date(2026, 12, 30)).days * 15; rows = []
    for r in re.finditer(r'^(\d+)\. (?:~~)?(LONG: )?(.*?) \[(\w+)\]', m[3], re.M):
        i = int(r[1]) - 1; n = f'{base + i:03d}'; f = glob.glob(f'videos/{n}-*'); f = f[0] if f else ''
        st = 'posted' if n in posted else 'ready' if f and os.path.exists(f + '/video.mp4') else 'drawn' if f else 'planned'
        t = posted[n][11:16] if n in posted else f'{7 + i:02d}:20'
        rows.append([t, r[3].strip(), r[4], 1 if r[2] else 0, st])
    k = (d - datetime.date(2026, 12, 30)).days + 1; s = glob.glob(f'videos/story-{k:02d}-*'); story = None
    if s:
        p = s[0] + '/post.md'; ti = re.search(r'^Title: (.*)', open(p).read(), re.M)[1] if os.path.exists(p) else now.get('story', {}).get(str(k), 'Next story'); th = ''
        if os.path.exists(s[0] + '/thumbnail.png'):
            th = 'data:image/jpeg;base64,' + base64.b64encode(subprocess.run(['ffmpeg', '-v', 'error', '-i', s[0] + '/thumbnail.png', '-vf', 'scale=560:-1', '-frames:v', '1', '-q:v', '5', '-f', 'mjpeg', '-'], capture_output=True).stdout).decode()
        story = [ti, 'posted' if d < datetime.date.fromisoformat(now['today']) or now.get('storyLive') else 'ready' if os.path.exists(s[0] + '/video.mp4') else 'drawn' if th else 'drawing', th]
        if d > datetime.date.fromisoformat(now['today']) and story[1] == 'posted': story[1] = 'ready' if os.path.exists(s[0] + '/video.mp4') else 'drawn' if th else 'drawing'
    days.append({'d': d.isoformat(), 'v': rows, 's': story})
data = {'at': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'days': days, **{k: now[k] for k in ('today', 'g', 'y', 'needs', 'steps')}}
app = sys.argv[3] if len(sys.argv) > 3 else ''  # folder for the app's data: data.json and small thumbnails
if app:
    os.makedirs(app, exist_ok=True); d2 = json.loads(json.dumps(data))
    for x in d2['days']:
        if x['s'] and x['s'][2]:
            f = 't' + x['d'] + '.jpg'; open(f'{app}/{f}', 'wb').write(base64.b64decode(x['s'][2].split(',')[1])); x['s'][2] = f
    if os.path.exists('tools/board/stats.json'): d2['a'] = json.load(open('tools/board/stats.json'))
    json.dump(d2, open(app + '/data.json', 'w'), ensure_ascii=False)
html = open('tools/board/page.html').read().replace('/*DATA*/null', json.dumps(data, ensure_ascii=False).replace('</', '<\\/'))
open(sys.argv[2], 'w').write(html)
for x in days: print(x['d'], len(x['v']), {s: sum(r[4] == s for r in x['v']) for s in ('posted', 'ready', 'drawn', 'planned')}, x['s'] and x['s'][:2])
