#!/usr/bin/env python3
"""tools/daily.py [YYYY-MM-DD]   the morning check (the owner, 2 January: "every day get rid of the ideas that don't work bring in ideas that have exceeded views the day before").
Run tools/board/public.py first. Shows yesterday's TikToks on both channels against that day's middle one. Then, by hand: write 3 to 5 new ideas like the winners
and cross out the waiting ideas that are like the losers, in data/ideas.md. One day is a small test: a kind is only dropped for good after it has lost three times."""
import csv, json, glob, os, sys, datetime, statistics as st
os.chdir(os.path.join(os.path.dirname(__file__), '..')); day = sys.argv[1] if len(sys.argv) > 1 else (datetime.date.today() - datetime.timedelta(days=1)).isoformat()
pub = json.load(open('data/public.json')); M = datetime.datetime.fromisoformat; info = {r['id']: r for r in csv.DictReader(open('data/videos.csv'))}
W = {v[0]: v for v in json.load(open('tools/board/stats.json'))['v']}
plan = {r['number']: r['title'] for r in csv.DictReader(open('second/plan.csv'))}
when = {**{k: ('ob', r['posted_utc'][:16].replace(' ', 'T')) for k, r in info.items()}}
def show(k, name, rows):
    if not rows: return
    m = st.median(r[1] for r in rows); print(f'\n{name}, {day}: {len(rows)} videos, middle one {m:.0f} views')
    for r in sorted(rows, key=lambda r: -r[1]): print(('UP  ' if r[1] >= 1.15 * m else 'DOWN' if r[1] <= .9 * m else '    '), f'x{r[1] / m:.2f}', r[0], r[1], 'views', *r[2:])
O = []
for t, q in pub['ob']['v'].items():
    if t[:10] != day: continue
    k = min(info, key=lambda k: abs(M(when[k][1]) - M(t))); f = glob.glob(f'videos/{k}-*')[0]; w = W.get(k)
    O.append([k, q[0], open(f + '/post.md').readline().strip('# \n'), '| watched %d%%, to the end %s%%' % (w[8] / w[3] * 100, w[9]) if w and w[8] else '', '|', info[k]['hook_type'], '|', info[k]['viewer_does'], '|', info[k]['style'], '|', info[k]['seconds'] + 's'])
show('ob', 'Oddbrain', O); show('idt', 'In Deep Trouble', [[t[11:], *q] for t, q in pub['idt']['v'].items() if t[:10] == day])
