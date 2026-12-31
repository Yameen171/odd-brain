#!/usr/bin/env python3
"""Run before drawing anything new: lists videos that look like repeats (same source page, or too many of the same rare words)."""
import collections, glob, json, math, re
from itertools import combinations
src = {f[7:10]: {u.rstrip("/").lower() for u in re.findall(r"https?://(?:www\.)?([^\s)]+)", open(f).read())} for f in glob.glob("videos/[0-9]*/post.md")}
words = {f[5:8]: set(re.findall(r"[a-z']{5,}", " ".join(l["text"] for l in json.load(open(f))["lines"]).lower())) for f in glob.glob("src/v[0-9][0-9][0-9].json")}
often = collections.Counter(w for s in words.values() for w in s)
for a, b in combinations(sorted(set(src) | set(words)), 2):
    same = src.get(a, set()) & src.get(b, set())
    A, B = words.get(a, set()), words.get(b, set())
    score = sum(math.log(len(words) / often[w]) for w in A & B) / math.sqrt(len(A) * len(B) or 1)
    if same or score > 0.72:
        print(a, b, f"{score:.2f}", sorted(same), sorted(A & B, key=often.get)[:6])
