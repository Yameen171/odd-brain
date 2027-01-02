# Free, without any Claude: .github/workflows/live.yml runs this on GitHub. Puts fresh public TikTok numbers into the app's data.json.
# usage: python3 tools/board/refresh.py folder-with-data.json   (after public.py). Only numbers change; everything else is left alone.
import csv, datetime, json, sys
P = sys.argv[1] + '/data.json'; d = json.load(open(P)); pub = json.load(open('data/public.json')); M = lambda t: datetime.datetime.fromisoformat(t[:16])
if pub.get('at', '') <= (d['a'].get('at') or ''): sys.exit('nothing newer')
def lay(a, k, when, mins):
    n = 0
    for v in a['v']:
        t = when.get(v[0]); q = t and next((x for p, x in pub[k]['v'].items() if abs((M(p) - M(t)).total_seconds()) <= mins * 60), None)
        if not q: continue
        v += [0] * (11 - len(v)); new = [max(x, y) for x, y in zip(v[4:8], q)]; n += new != v[4:8]; v[4:8] = new; v[10] = max(v[10], q[4])
    if pub[k]['followers'] is not None: a['followers'] = pub[k]['followers']
    a['at'] = pub['at']; return n
n = lay(d['a'], 'ob', {r['id']: r['posted'] if 'posted' in r else list(r.values())[2] for r in csv.DictReader(open('data/videos.csv'))}, 4)
nums = [r['number'] for r in csv.DictReader(open('second/plan.csv'))]
n += lay(d['idt']['a'], 'idt', {k: z[4] + 'T' + z[0] for k, z in zip(nums, d['idt']['v']) if z[4]}, 8)
bars = d['road']['idt'][0][3]; bars[0][1] = d['idt']['a']['followers'] or 0; mon = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=30)).strftime('%Y-%m-%dT%H:%M'); bars[1][1] = sum(v[0] for t, v in pub['idt']['v'].items() if t >= mon)
json.dump(d, open(P, 'w'), ensure_ascii=False); print('rows changed:', n)
