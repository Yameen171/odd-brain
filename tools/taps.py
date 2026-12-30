# taps.py: knocks the rhythm of Happy Birthday (public domain) into the two gaps of v040 and once more at the end. Run once, straight after say.py.
import json, numpy as np, soundfile as sf
a, sr = sf.read('public/v040.wav'); d = json.load(open('src/v040.json')); L = d['lines']
assert 'taps' not in d, 'already tapped'
rng = np.random.default_rng(4); n = int(sr * .16); x = np.arange(n) / sr
knock = (np.sin(2*np.pi*175*x) * np.exp(-x*38) + .5*np.sin(2*np.pi*410*x) * np.exp(-x*60) + .35*rng.normal(size=n) * np.exp(-x*220)); knock *= .55 / abs(knock).max()
beats = np.cumsum([0, .75, .25, 1, 1, 1, 2, .75, .25, 1, 1, 1]) * .3
end = lambda l: l['words'][-1]['end'] if isinstance(l['words'][-1], dict) and 'end' in l['words'][-1] else l['start'] + l['dur'] if 'dur' in l else l['end']
starts = [end(L[0]) + .4, end(L[1]) + .4, d['total'] + .2]
total = starts[2] + beats[5] + .5; a = np.concatenate([a, np.zeros(int(total * sr) - len(a))]); taps = []
for i, s in enumerate(starts):
    for b in beats[:12 if i < 2 else 6]:
        p = int((s + b) * sr); a[p:p+n] += knock[:len(a)-p] if p + n > len(a) else knock; taps.append(round(float(s + b), 3))
d['taps'] = taps; d['total'] = round(total, 3); sf.write('public/v040.wav', a, sr); json.dump(d, open('src/v040.json', 'w'))
print(taps, total)
