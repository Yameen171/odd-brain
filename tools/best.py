#!/usr/bin/env python3
"""tools/best.py numbers.txt   ranks one day's TikToks. Each line: id views likes comments shares saves avg_seconds length finished
Average of four ranks: views, reactions per view (shares and comments count double), share of the video watched, share finished."""
import sys
R=[(l.split()[0],*map(float,l.split()[1:])) for l in open(sys.argv[1]) if l.strip()]
def rank(f): v={r[0]:f(r) for r in R}; return {k:sum(x>v[k] for x in v.values())+1 for k in v}
S=[rank(lambda r:r[1]),rank(lambda r:(r[2]+2*r[3]+2*r[4]+r[5])/r[1]),rank(lambda r:r[6]/r[7]),rank(lambda r:r[8])]
for r in sorted(R,key=lambda r:(sum(s[r[0]] for s in S),-r[1])): print(r[0],round(sum(s[r[0]] for s in S)/4,2),[s[r[0]] for s in S])
