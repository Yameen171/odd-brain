# say.py out voice "line" "line" pause:0.6 "line" ...
# The delivery the owner picked on 30 December (sample 2, "looser and warmer"): every sentence is its own take with its own pace
# and its own breath after it, natural pauses inside it are kept, and the sound is warm and lightly levelled.
# Use pause: only for a real story beat. Writes out.wav and out.json with the exact time of every word.
import os,re,json,sys,zlib,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
D=os.path.expanduser('~/.cache/kokoro'); SR=24000; SPEED=float(os.environ.get('SPEED','1.04')); GAP=.6  # GAP: longest silence kept inside a take, seconds
def load(): return Kokoro(D+'/timed/model.onnx',D+'/voices-v1.0.bin')
# Words the voice gets wrong: (when these words are in the sentence, the sound it makes, the right sound). Transcribing never shows
# these, so read the sounds of every new name: python3 tools/say.py --sounds "sentence". Watch lead, read, lives, live, close, use, bow, tear.
FIX=[(r"\bPeruggia",'pəɹˈʌɡiə','pəɹˈuːdʒə'),(r"\bda Vinci",'vˈɪnsaɪ','vˈɪntʃi'),(r"\bNotre Dame",r'nˈ?ˌ?[ɑoɔ]ː?[ɾt]ɚ dˈeɪm','nˌoʊtɹə dˈɑːm'),(r"\bBéroud",'bˈeɪɹaʊd','bɛɹˈuː'),(r"\bPoggi",'pˈɑːɡi','pˈɑːdʒi'),
 (r"\bPavia",'pˈæviə','pəvˈiːə'),(r"\bCicero",'sˈaɪsɹoʊ','sˈɪsəɹoʊ'),(r"\bGiorgos",'dʒɪˈɔːɹɡoʊz','jˈɔːɹɡoʊs'),(r"\bSymi",'sˈɪmi','sˈiːmi'),(r"\bSwithun",'swɪðˈʌn','swˈɪðən'),(r"\bDeCarolis",'də kˈæɹɑːliz','dəkəɹˈoʊlɪs'),
 (r"(?i)\bpetrichor",'tɹɪtʃɚ','tɹɪkɔːɹ'),(r"(?i)\bwason",'wˈɑːsən','wˈeɪsən'),(r"(?i)\bgigil",'dʒˈɪdʒɪl','ɡˈiːɡɪl'),(r"\bKuleshov",r'kj?ˈ?uː?lɪʃəv|kjˈuːlɪʃəv','kˌuːlɛʃˈɔːf'),(r"\bBraess",'bɹˈiːs','bɹˈɛs'),(r"\bUnger",'ʌndʒˈɜː|ˈʌndʒɚ','ˈʌŋɡɚ'),(r"(?i)\beigengrau",'dʒɹaʊ','ɡɹaʊ'),
 (r"(?i)\b(of|the|used|more|this|and) lead('s)?\b(?! (to|us|them|him|her|you|singer|part|role))",'lˈiːd','lˈɛd'),
 (r"(?i)\b(scientists|they|people|he|she|it was|he'd|she'd|they'd|had|been|and) read\b(?! (this|that) again)",'ɹˈiːd','ɹˈɛd'),
 (r"(?i)\b(fear|he|she|it|who|that|butler|nobody|somebody|everybody|and) lives\b",'lˈaɪvz','lˈɪvz'),(r"(?i)\b(mostly|to|can't|you|we|they|people) live\b(?! on (air|tv))",'lˈaɪv','lˈɪv'),
 (r"(?i)\bclose (your|my|his|her|their|the|one|both|door|it)\b",'klˈoʊs','klˈoʊz'),
 (r"(?i)(\b(to|you|you'd|i|we|they|people|fingers|can|could|actually|would|and) use\b|^use )",'jˈuːs','jˈuːz')]
def ph(k,s):
    p=''.join(c for c in ' '.join(k.tokenizer.phonemize(s,'en-us').split()) if c in k.tokenizer.vocab)
    for when,wrong,right in FIX:
        if re.search(when,s): p=re.sub(wrong,right,p)
    return p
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
def pace(s,last):  # how fast to say a sentence, and how long to breathe after it
    n=len(s.split()); j=((zlib.crc32(s.encode())%100)/100-.5)  # a small steady wobble, the same on every run
    sp=1.11 if n<=2 else 1.05 if s.endswith('?') else .97 if last else 1.10 if n>=14 else 1.03
    return SPEED/1.04*(sp+j*.05), (.38 if s.endswith('?') else .32 if n<=3 else .25)+j*.1
def take(k,lines,voice,speed=SPEED):
    P=[ph(k,l) for l in lines]; text=' '.join(P); ids=[k.tokenizer.vocab[c] for c in text]
    if len(ids)>505: raise SystemExit('A line is too long for one take: split it into two sentences')
    st=k.get_voice_style(voice)[min(len(ids),510)-1].reshape(1,256).astype(np.float32)
    a,d=k.sess.run(None,dict(input_ids=np.array([[0,*ids,0]],dtype=np.int64),style=st,speed=np.array([speed],dtype=np.float32)))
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
def record(k,out,voice,items):
    parts=[];t=0;meta=[];buf=[]
    def flush():
        nonlocal t,buf
        T=[(l,x) for l in buf for x in re.split(r'(?<=[a-z0-9][.?!])\s+(?=[A-Z])',l)]; buf=[]
        for i,(l,x) in enumerate(T):
            last=i==len(T)-1; sp,br=pace(x,last); a,L=take(k,[x],voice,sp); _,ws,end=L[0]
            if i and T[i-1][0] is l: m=meta[-1]; m['words']+=[round(t+w,3) for w in ws]; m['dur']=round(t+end-m['start'],4)
            else: meta.append(dict(text=l,start=round(t+ws[0],4),dur=round(end-ws[0],4),words=[round(t+w,3) for w in ws]))
            parts.append(a); t+=len(a)/SR
            if not last:
                if re.match(r'(And|But|So|Because|Or|Then)\b',T[i+1][1]): br*=.7
                g=np.zeros(int(br*SR),np.float32); parts.append(g); t+=len(g)/SR
    for l in items:
        if l.startswith('pause:'): flush(); g=np.zeros(int(SR*float(l[6:])),np.float32); parts.append(g); t+=len(g)/SR
        else: buf.append(l)
    flush(); a=np.concatenate(parts); sf.write(out+'.wav',a,SR)
    os.system(f'ffmpeg -v error -y -i {out}.wav -af highpass=f=70,equalizer=f=220:t=q:w=1:g=2,equalizer=f=6500:t=q:w=1.2:g=-2,acompressor=threshold=-18dB:ratio=2:attack=12:release=140,loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 {out}.n.wav && mv {out}.n.wav {out}.wav')
    json.dump(dict(total=t,lines=meta),open(out+'.json','w'),indent=1); print(round(t,2),[(m['text'],m['start'],m['dur']) for m in meta])
if __name__=='__main__':
    if sys.argv[1]=='--sounds': k=load(); [print(x,'\n  ',ph(k,x)) for x in sys.argv[2:]]
    else: record(load(),sys.argv[1],sys.argv[2],sys.argv[3:])
