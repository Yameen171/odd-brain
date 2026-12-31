"""Quiet, eerie background sound for the In Deep Trouble stories, all made here (no samples).
usage: python tools/eerie.py voice.wav cues.json out.wav   (needs numpy; the kokoro venv has it)
cues.json: {"bed_db": -17, "cues": [{"t": 1.2, "s": "bell|step|swell|heart|creak|drip|hit|breath", "db": -20}]}  db is against the voice level."""
import json, sys, wave
import numpy as np
SR = 48000
def load(p):
    w = wave.open(p); a = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768; a = a.reshape(-1, w.getnchannels()).mean(1)
    return np.interp(np.arange(int(len(a) / w.getframerate() * SR)) / SR, np.arange(len(a)) / w.getframerate(), a)
def band(x, lo, hi):  # smooth band-pass in one go
    f = np.fft.rfftfreq(len(x), 1 / SR); g = 1 / (1 + (f / hi) ** 4) * (1 - 1 / (1 + (f / max(lo, 1e-3)) ** 4)); return np.fft.irfft(np.fft.rfft(x) * g, len(x))
R = np.random.default_rng(1888); nz = lambda n: R.standard_normal(n); unit = lambda x: x / (np.sqrt(np.mean(x ** 2)) + 1e-9); T = lambda s: np.arange(int(s * SR)) / SR
def slow(n, f):  # slow random swell between 0 and 1
    k = max(4, int(n / SR * f) + 4); y = np.interp(np.linspace(0, k - 3, n), np.arange(k), R.random(k)); return y * y * (3 - 2 * y)
def bed(n):
    t = np.arange(n) / SR; wind = unit(band(nz(n), 170, 520)) * (0.25 + 0.75 * slow(n, 0.35)) + 0.5 * unit(band(nz(n), 620, 900)) * slow(n, 0.5) ** 3
    low = sum(a * np.sin(2 * np.pi * f * t + p) for f, a, p in ((55, 1, 0), (58.27, .75, 1), (82.4, .4, 2), (110.4, .22, 0.4), (116.5, .16, 3))) * (0.7 + 0.3 * slow(n, 0.2))
    high = (np.sin(2 * np.pi * 1318 * t + 2 * np.sin(t * 1.1)) + np.sin(2 * np.pi * 1396 * t)) * slow(n, 0.25) ** 3
    return unit(unit(low) * 0.8 + wind * 0.75 + 0.07 * high)
def snd(s):
    if s == 'bell': t = T(6); return sum(a * np.exp(-t * d) * np.sin(2 * np.pi * 146 * r * t) for r, a, d in ((.5, .6, .5), (1, 1, .8), (1.19, .7, 1.1), (1.5, .5, 1.5), (2.01, .6, 1.8), (2.74, .3, 2.8), (3.8, .2, 4))) * (1 - np.exp(-t * 300))
    if s == 'step': t = T(.4); return band(nz(len(t)), 300, 1500) * np.exp(-t * 42) + 1.1 * np.sin(2 * np.pi * 85 * t) * np.exp(-t * 32) + .35 * np.roll(band(nz(len(t)), 900, 3500) * np.exp(-t * 60), int(.05 * SR))
    if s == 'swell': t = T(2.6); e = np.where(t < 1.5, (t / 1.5) ** 3, np.exp(-(t - 1.5) * 3)); return e * (band(nz(len(t)), 90, 420) * 5 + sum(np.sin(2 * np.pi * f * t) for f in (103.8, 110, 155.6, 164.8)) * .5)
    if s == 'heart': t = T(.9); b = lambda d, a: a * np.where(t > d, np.sin(2 * np.pi * (52 - 14 * np.clip(t - d, 0, 1)) * (t - d)) * np.exp(-np.clip(t - d, 0, 9) * 17) * (1 - np.exp(-np.clip(t - d, 0, 9) * 220)), 0); return b(0, 1) + b(.24, .7)
    if s == 'creak': t = T(.8); f = 420 + 120 * np.sin(t * 6); return band(np.sign(np.sin(np.cumsum(f) / SR * 2 * np.pi * .12)) * nz(len(t)) * .4 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR), 500, 2200) * np.sin(np.pi * t / .8) ** 2
    if s == 'drip': t = T(.35); return np.sin(2 * np.pi * (900 * t + 1500 * t * t)) * np.exp(-t * 26)
    if s == 'breath': t = T(1.3); return band(nz(len(t)), 500, 1900) * np.sin(np.pi * np.clip(t / 1.3, 0, 1)) ** 2
    if s == 'hit': t = T(2.6); return np.sin(2 * np.pi * (48 * t + 14 * np.exp(-t * 9))) * np.exp(-t * 2.4) + .5 * band(nz(len(t)), 40, 260) * np.exp(-t * 5) + .16 * sum(np.sin(2 * np.pi * f * t) for f in (622, 659, 698)) * np.exp(-t * 2.2) * np.minimum(1, t * 14)
def room(x, wet):  # a dark stone passage
    t = T(2.4); h = [band(nz(len(t)), 150, 2600) * np.exp(-t * 2.9) for _ in 'LR']; N = 2 ** int(np.ceil(np.log2(len(x) + len(t)))); X = np.fft.rfft(x, N); return np.stack([x + wet * unit(np.fft.irfft(X * np.fft.rfft(q, N), N)[:len(x)]) * np.sqrt(np.mean(x ** 2)) for q in h])
if __name__ == '__main__':
    v = load(sys.argv[1]); c = json.load(open(sys.argv[2])); n = len(v); act = np.abs(v) > .02; ref = np.sqrt(np.mean(v[act] ** 2)); g = lambda d: ref * 10 ** (d / 20); t = np.arange(n) / SR
    env = np.convolve(np.pad(np.abs(v), 4800, 'edge'), np.ones(9600) / 9600, 'same')[4800:4800 + n]; duck = 1 - .35 * np.clip(env / (ref * .5), 0, 1)
    b = bed(n) * g(c.get('bed_db', -17)) * duck * np.minimum(1, t / .8) * np.minimum(1, (n / SR - t) / .8); fx = np.zeros(n + SR * 8)
    for q in c['cues']:
        x = snd(q['s']); x = x / np.abs(x).max() * g(q['db']) * 2.2; i = int(q['t'] * SR); fx[i:i + len(x)] += x[:len(fx) - i]
    o = room(fx[:n], .55) + np.stack([b, np.roll(b, 700)]) + v; o = np.tanh(o * .98); w = wave.open(sys.argv[3], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(o.T, -1, 1) * 32767).astype('<i2').tobytes())
    q = o.mean(0) - v; print('background under the voice while speaking: %.1f dB; loudest moment %.1f dB' % (20 * np.log10(np.sqrt(np.mean(q[act] ** 2)) / ref), 20 * np.log10(np.abs(q).max() / np.abs(v).max())))
