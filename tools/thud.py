# tools/thud.py in.wav voice.json name:pitch:level t1 t2 ... [name:pitch:level t1 ...]   mixes a ball bounce into the voice at each time and saves the times in the json under that name
import sys, json, numpy as np, soundfile as sf
p, j = sys.argv[1], sys.argv[2]
a, sr = sf.read(p); v = json.load(open(j)); mono = a.ndim == 1; cur = None
for x in sys.argv[3:]:
    if ":" in x:
        cur, f, g = x.split(":"); f, g = float(f), float(g); v[cur] = []
        t = np.arange(int(sr * 0.16)) / sr
        b = np.sin(2 * np.pi * (f * t + f * 0.02 * (1 - np.exp(-t * 60)))) * np.exp(-t * 30) * np.minimum(1, t / 0.002) * g
        continue
    s = float(x); v[cur].append(s); i = int(s * sr); n = min(len(b), len(a) - i); a[i:i + n] += b[:n] if mono else b[:n, None]
sf.write(p, np.clip(a, -0.98, 0.98), sr); json.dump(v, open(j, "w"))
