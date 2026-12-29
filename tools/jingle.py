"""Puts our own 8 note tune into a voice track. python tools/jingle.py public/v007.wav src/v007.json 0 7
Plays it whole after the first given line and without its last note after the second."""
import json, sys, wave
import numpy as np
wav, js, first, last = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
NOTES = [79, 76, 79, 81, 77, 74, 71, 72]
AT = [0, .2, .4, .6, 1.0, 1.2, 1.4, 1.7]
w = wave.open(wav); sr = w.getframerate(); assert w.getnchannels() == 1 and w.getsampwidth() == 2
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
def tone(m, d=.7):
    t = np.arange(int(sr * d)) / sr; f = 440 * 2 ** ((m - 69) / 12)
    y = np.sin(2*np.pi*f*t)*np.exp(-t*6) + .35*np.sin(2*np.pi*4*f*t)*np.exp(-t*22) + .4*np.sin(np.pi*f*t)*np.exp(-t*7)
    return y * np.minimum(1, t / .004)
def tune(n, dur):
    y = np.zeros(int(sr * dur))
    for m, a in list(zip(NOTES, AT))[:n]:
        s = tone(m); i = int(a * sr); e = min(len(y), i + len(s)); y[i:e] += s[:e - i]
    return y * .3
d = json.load(open(js)); L = d["lines"]
cut = int((L[first]["start"] + L[first]["dur"] + .06) * sr); g1 = tune(8, 2.45); g2 = tune(7, 2.3)
for l in L[first + 1:]: l["start"] += len(g1) / sr
d["tune"] = [cut / sr + .05, 0]
end = int((L[last]["start"] + L[last]["dur"] + .12) * sr)
y = np.concatenate([x[:cut], np.zeros(int(.05*sr)), g1[:-int(.05*sr)], x[cut:]])[:end]
d["tune"][1] = end / sr; y = np.concatenate([y, g2]); d["total"] = len(y) / sr; d["at"] = AT
o = wave.open(wav, "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((np.clip(y, -.95, .95) * 32767).astype(np.int16).tobytes()); json.dump(d, open(js, "w"))
print(d["total"], d["tune"], [(round(l["start"], 1), round(l["dur"], 1)) for l in L])
