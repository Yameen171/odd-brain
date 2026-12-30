"""Sounds that belong inside a video's voice track, made here from plain sine waves.
  tones.py shepard in.wav out.wav        endless rising tone, quiet under words, louder in the gaps
  tones.py build in.wav out.wav DROP     soft chords that build, then open up at DROP seconds"""
import json, sys, wave
import numpy as np
kind, src, dst = sys.argv[1:4]
w = wave.open(src); sr, ch = w.getframerate(), w.getnchannels()
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float).reshape(-1, ch) / 32768
x = np.vstack([x, np.zeros((int(sr * 2.2), ch))]); n = len(x); t = np.arange(n) / sr
# how loud the voice is, smoothed: the tone ducks under it
env = np.abs(x).max(1); k = int(sr * 0.25); env = np.convolve(env, np.ones(k) / k, 'same'); duck = 1 - np.clip(env / 0.05, 0, 1) * 0.6
if kind == 'shepard':
    y = np.zeros(n); N = 8; rate = 1 / 9.0
    for i in range(N):
        p = (i + t * rate) % N; f = 55 * 2 ** p
        y += np.sin(2 * np.pi * np.cumsum(f) / sr + i) * np.exp(-((p - 3.4) / 1.35) ** 2)
    y *= 0.07
else:
    drop = float(sys.argv[4]); y = np.zeros(n); beat = 2.4
    chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]]
    for b in range(int(n / sr / beat) + 1):
        for f in chords[b % 4]:
            for m, a in ((1, 1), (2, .35), (.5, .5)):
                u = t - b * beat; e = np.clip(u / .5, 0, 1) * np.clip((beat + .5 - u) / .5, 0, 1); y += np.sin(2 * np.pi * f * m * t) * a * e
    grow = np.clip(t / drop, 0, 1) ** 2 * .8 + .2; hold = np.where((t > drop - .5) & (t < drop), .12, 1); hold = np.convolve(hold, np.ones(int(sr * .04)) / int(sr * .04), 'same')
    y *= .022 * grow * hold * np.where(t > drop, 1.35, 1)
    for j in range(6):  # a small bright run at the drop
        u = t - drop - j * .11; y += np.where(u > 0, np.sin(2 * np.pi * [523, 659, 784, 1047, 1319, 1568][j] * u) * np.exp(-np.clip(u, 0, None) * 5) * .05, 0)
y *= duck * np.clip(t / .4, 0, 1) * np.clip((n / sr - t) / .8, 0, 1)
out = np.clip(x + y[:, None], -.98, .98); o = wave.open(dst, 'wb'); o.setnchannels(ch); o.setsampwidth(2); o.setframerate(sr); o.writeframes((out * 32767).astype(np.int16).tobytes())
