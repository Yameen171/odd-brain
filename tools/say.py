import os,json,sys,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D=os.path.expanduser('~/.cache/kokoro')
out,voice,*lines=sys.argv[1:]
k=Kokoro(D+'/kokoro-v1.0.onnx',D+'/voices-v1.0.bin')
parts=[];t=0;meta=[]
for l in lines:
    if l.startswith('pause:'): g=np.zeros(int(24000*float(l[6:])),dtype=np.float32); parts.append(g); t+=len(g)/24000; continue  # 'pause:2.5' adds silence
    a,sr=k.create(l,voice=voice,speed=1.08,lang='en-us')
    meta.append(dict(text=l,start=t,dur=len(a)/sr)); g=np.zeros(int(sr*.12),dtype=a.dtype)
    parts+= [a,g]; t+=(len(a)+len(g))/sr
a=np.concatenate(parts); sf.write(out+'.wav',a,sr); os.system(f'ffmpeg -v error -y -i {out}.wav -af acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=7 -ar 48000 {out}.n.wav && mv {out}.n.wav {out}.wav'); json.dump(dict(total=t,lines=meta),open(out+'.json','w'),indent=1); print(t,meta,abs(a).max())
