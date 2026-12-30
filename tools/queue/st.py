import json,sys
for n in sys.argv[1:]:
    v=json.load(open(f'/home/user/odd-brain/src/v{n}.json')); print(n,round(v['total'],1),' '.join(f"{i}:{l['start']:.1f}" for i,l in enumerate(v['lines'])))
