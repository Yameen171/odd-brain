# tools/buzz.py in.wav t1 t2 ...   mixes a phone-vibration sound (two pulses, about 0.5s) into the voice track at each time
import sys, numpy as np, soundfile as sf
p, times = sys.argv[1], [float(x) for x in sys.argv[2:]]
a, sr = sf.read(p); mono = a.ndim == 1
def pulse(d):
    t = np.arange(int(sr * d)) / sr
    w = sum(np.sin(2 * np.pi * 165 * k * t) / k for k in (1, 2, 3, 4, 6)) * (0.75 + 0.25 * np.sign(np.sin(2 * np.pi * 41 * t)))
    return w / abs(w).max() * np.minimum(1, np.minimum(t / 0.012, (d - t) / 0.03))
b = np.concatenate([pulse(0.2), np.zeros(int(sr * 0.07)), pulse(0.24)]) * 0.42
for t in times:
    i = int(t * sr); n = min(len(b), len(a) - i); a[i:i + n] += b[:n] if mono else b[:n, None]
sf.write(p, np.clip(a, -0.98, 0.98), sr)
