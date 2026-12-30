# mksfx.py videos/NNN-topic length "t sound db [key=value ...]" ... : writes sfx.json from short cue lines (see CLAUDE.md, sound effects)
import sys,json
d,L,*C=sys.argv[1:]; out=[]
for c in C:
    t,s,db,*kv=c.split(); q={"t":float(t),"suara":s,"db":float(db)}
    for x in kv: k,v=x.split('='); q[{'n':'ulang','gap':'jarak','dir':'arah','key':'nada','rnd':'acak_nada','up':'naik'}.get(k,k)]=float(v) if '.' in v else int(v)
    out.append(q)
json.dump({"durasi":float(L),"master":17,"cue":out},open(d+'/sfx.json','w'))
