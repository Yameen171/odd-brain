# crunch.py: mixes a made-up crisp crunch into v042. A is the same crunch as B with the high notes turned down. Run once, straight after say.py.
import json, numpy as np, soundfile as sf
a, sr = sf.read('public/v042.wav'); d = json.load(open('src/v042.json')); L = d['lines']; assert 'bites' not in d, 'already done'
r = np.random.default_rng(7); n = int(sr * .62); c = np.zeros(n)
for t in np.sort(np.concatenate([r.uniform(0, .16, 26), r.uniform(.12, .56, 34)])):  # lots of tiny cracks, thick at first
    m = int(sr * r.uniform(.004, .016)); i = int(t * sr); m = min(m, n - i); c[i:i+m] += r.normal(size=m) * np.exp(-np.arange(m) / (m / 3.5)) * r.uniform(.3, 1) * (1 - t)
c /= abs(c).max(); F = np.fft.rfft(c); f = np.fft.rfftfreq(n, 1/sr)
dull = np.fft.irfft(F / (1 + (f / 900) ** 4), n); dull *= .2 / abs(dull).max(); crisp = c * .6
at = [L[0]['start'] + L[0]['dur'] + .25, L[1]['start'] + L[1]['dur'] + .25, d['total'] + .15]; total = at[2] + .85
a = np.concatenate([a, np.zeros(int(total * sr) - len(a))])
for s, w in zip(at, (dull, crisp, crisp)): i = int(s * sr); a[i:i+n] += w
d['bites'] = [round(float(x), 3) for x in at]; d['total'] = round(float(total), 3); sf.write('public/v042.wav', a, sr); json.dump(d, open('src/v042.json', 'w')); print(d['bites'], total)
