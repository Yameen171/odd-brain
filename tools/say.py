import os,json,sys,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D=os.path.expanduser('~/.cache/kokoro')
out,voice,*lines=sys.argv[1:]
k=Kokoro(D+'/kokoro-v1.0.onnx',D+'/voices-v1.0.bin')
parts=[];t=0;meta=[]
for l in lines:
    a,sr=k.create(l,voice=voice,speed=1.08,lang='en-us')
    meta.append(dict(text=l,start=t,dur=len(a)/sr)); g=np.zeros(int(sr*.12),dtype=a.dtype)
    parts+= [a,g]; t+=(len(a)+len(g))/sr
a=np.concatenate(parts); sf.write(out+'.wav',a,sr); json.dump(dict(total=t,lines=meta),open(out+'.json','w'),indent=1); print(t,meta,abs(a).max())
