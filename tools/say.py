# say.py out voice "line" "line" pause:0.6 "line" ...
# Lines between pauses are spoken in ONE take, so the voice flows from sentence to sentence.
# Use pause: only for a real story beat. Writes out.wav and out.json with the exact time of every word.
import os,json,sys,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D=os.path.expanduser('~/.cache/kokoro'); SR=24000; SPEED=float(os.environ.get('SPEED','1.04')); GAP=.3; LIMIT=400  # GAP: longest silence kept inside a take, seconds
def load(): return Kokoro(D+'/timed/model.onnx',D+'/voices-v1.0.bin')
def ph(k,s): return ''.join(c for c in ' '.join(k.tokenizer.phonemize(s,'en-us').split()) if c in k.tokenizer.vocab)
def match(words,groups):  # which spoken group each word starts in: espeak joins some words ("of the") and splits others ("1925")
    n,m=len(words),len(groups); C={(0,0):(0,None)}
    for i in range(n+1):
        for j in range(m+1):
            for a,b in [(1,1),(2,1),(3,1)]+[(1,x) for x in range(2,9)]:
                p=C.get((i-a,j-b))
                if p:
                    c=p[0]+abs(sum(words[i-a:i])-sum(groups[j-b:j]))+(a+b-2)*.6
                    if (i,j) not in C or c<C[i,j][0]: C[i,j]=(c,(a,b))
    if (n,m) not in C: return None
    out=[];i,j=n,m
    while i or j:
        a,b=C[i,j][1]; w=words[i-a:i]
        out+=[(j-b,sum(w[:q])/max(1,sum(w))) for q in range(a)][::-1]; i-=a;j-=b
    return out[::-1]
def take(k,lines,voice):
    P=[ph(k,l) for l in lines]; text=' '.join(P); ids=[k.tokenizer.vocab[c] for c in text]
    if len(ids)>505: raise SystemExit('A line is too long for one take: split it into two sentences')
    st=k.get_voice_style(voice)[min(len(ids),510)-1].reshape(1,256).astype(np.float32)
    a,d=k.sess.run(None,dict(input_ids=np.array([[0,*ids,0]],dtype=np.int64),style=st,speed=np.array([SPEED],dtype=np.float32)))
    a=a.ravel().astype(np.float32); d=d.ravel(); e=np.concatenate([[0],np.cumsum(d)]); e=e*len(a)/e[-1]; e=e[1:]  # e[i]: sample where phoneme i starts
    # shorten long silences, and move every time to match
    h=240; loud=np.array([np.abs(a[i:i+h]).max() for i in range(0,len(a),h)])>.012; keep=np.ones(len(a),bool); i=0
    while i<len(loud):
        if loud[i]: i+=1; continue
        j=i
        while j<len(loud) and not loud[j]: j+=1
        mx=.03 if i==0 or j==len(loud) else GAP; cut=(j-i)*h-int(mx*SR)
        if cut>0:
            s=i*h+(0 if i==0 else int(mx*SR/2)); keep[s:s+cut]=False
        i=j
    new=np.cumsum(keep); a=a[keep]; at=lambda i: float(new[min(len(new)-1,int(e[min(i,len(e)-1)]))])/SR
    f=int(.004*SR); a[:f]*=np.linspace(0,1,f); a[-f:]*=np.linspace(1,0,f)
    out=[];pos=0
    for l,p in zip(lines,P):
        groups=[];q=pos
        for g in p.split(' '): groups.append((q,q+len(g))); q+=len(g)+1
        W=l.split(' '); m=match([max(1,len(ph(k,w))) for w in W],[y-x for x,y in groups]) or [(min(len(groups)-1,int(i*len(groups)/len(W))),0) for i in range(len(W))]
        ws=[at(groups[g][0])+fr*(at(groups[g][1])-at(groups[g][0])) for g,fr in m]; end=pos+len(p)
        while end>pos and p[end-pos-1] in '.,?!;:" ”…': end-=1
        out.append((l,ws,at(end))); pos+=len(p)+1
    return a,out
if __name__=='__main__':
    out,voice,*items=sys.argv[1:]; k=load(); parts=[];t=0;meta=[];buf=[]
    def flush():
        global t,buf
        while buf:
            n=1
            while n<len(buf) and sum(len(ph(k,x))+1 for x in buf[:n+1])<LIMIT: n+=1
            if n<len(buf) and len(buf)-n<3: n=max(1,len(buf)//2 if len(buf)//2<=n else n)  # avoid a short leftover take
            a,L=take(k,buf[:n],voice); buf=buf[n:]
            for l,ws,end in L: meta.append(dict(text=l,start=round(t+ws[0],4),dur=round(end-ws[0],4),words=[round(t+w,3) for w in ws]))
            parts.append(a); t+=len(a)/SR
            if buf: g=np.zeros(int(.2*SR),np.float32); parts.append(g); t+=len(g)/SR
    for l in items:
        if l.startswith('pause:'): flush(); g=np.zeros(int(SR*float(l[6:])),np.float32); parts.append(g); t+=len(g)/SR
        else: buf.append(l)
    flush(); a=np.concatenate(parts); sf.write(out+'.wav',a,SR)
    os.system(f'ffmpeg -v error -y -i {out}.wav -af acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=7 -ar 48000 {out}.n.wav && mv {out}.n.wav {out}.wav')
    json.dump(dict(total=t,lines=meta),open(out+'.json','w'),indent=1); print(round(t,2),[(m['text'],m['start'],m['dur']) for m in meta])
