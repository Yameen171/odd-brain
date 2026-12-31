# How much of a Claude plan is used, for the app's Team page (the owner, 31 December): python3 tools/board/usage.py g|y <session transcript.jsonl>
# Read first, in the session: list_events (claude-code-remote) on your OWN session id (get_session gives it), kinds ["rate_limit_event"], limit 100.
# Adds a row to data/usage-g.csv or data/usage-y.csv (percent used of the 5-hour and weekly allowance, and when each starts again). Nothing private: only percentages.
import sys, json, os, datetime
os.chdir(os.path.join(os.path.dirname(__file__), '../..')); who, src = sys.argv[1:3]; best = None
def look(x):
    global best
    if isinstance(x, str):
        if 'unifiedWindows' in x and x.lstrip()[:1] in '{[':
            try: look(json.loads(x))
            except ValueError: pass
    elif isinstance(x, list):
        for v in x: look(v)
    elif isinstance(x, dict):
        if 'created_at' in x and 'rate_limit_event' in x:
            w = json.loads(json.dumps(x)); r = w['rate_limit_event'].get('internal_anthropic_catchall', w['rate_limit_event']).get('rate_limit_info', {}).get('unifiedWindows', {})
            if 'seven_day' in r and (not best or x['created_at'] > best[0]): best = (x['created_at'], r)
        else:
            for v in x.values(): look(v)
for l in open(src):
    if 'unifiedWindows' in l: look(json.loads(l))
if not best: sys.exit('no usage in that session yet: read the rate_limit_event events first')
iso = lambda t: datetime.datetime.fromtimestamp(t, datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M'); f, w = best[1].get('five_hour', {}), best[1]['seven_day']
row = f"{best[0][:16]},{round(f.get('utilization', 0) * 100)},{iso(f['resetsAt']) if f else ''},{round(w['utilization'] * 100)},{iso(w['resetsAt'])}"
p = f'data/usage-{who}.csv'; old = open(p).read() if os.path.exists(p) else 'at,five_used,five_resets,week_used,week_resets\n'
if row not in old: open(p, 'w').write(old + row + '\n')
print(row)
