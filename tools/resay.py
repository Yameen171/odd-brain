# Say one sentence again with the right sounds, inside a finished recording. Same voice, delivery and words; every other word stays
# exactly where it is, so drawings and captions still fit.
#   ~/.cache/kokoro/venv/bin/python tools/resay.py public/v143.wav src/v143.json "It's gigil" ["wrong=right" ...]
# The third part is any piece of the sentence that is found only once. Corrections in FIX (tools/say.py) are used by themselves;
# add wrong=right pairs for anything else (see the sounds with say.py --sounds). Run it once per sentence, then listen.
# Then put the new voice into a finished video: tools/reswap.sh (no new render).
import sys,os,re,json,shutil,tempfile,numpy as np,soundfile as sf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import say
wav,js,bit=sys.argv[1:4]; pairs=[p.split('=',1) for p in sys.argv[4:]]
J=json.load(open(js)); L=J['lines']; o,sr=sf.read(wav,always_2d=True)
cut=lambda s: re.split(r'(?<=[a-z0-9][.?!])\s+(?=[A-Z])',s)
S=[(i,x) for i,m in enumerate(L) for x in cut(m['text'])]                                   # every sentence, with its line
hit=[n for n,(i,x) in enumerate(S) if bit in x]
if len(hit)!=1: raise SystemExit(f'"{bit}" is in {len(hit)} sentences, give a longer or exact piece')
n=hit[0]; li,x=S[n]; off=sum(len(y.split()) for i,y in S[:n] if i==li); cnt=len(x.split())
def times(lines):   # when each sentence starts, and the last word of each
    q=[]
    for m in lines:
        k=0
        for y in cut(m['text']): q.append((m['words'][k],m['start']+m['dur'])); k+=len(y.split())
    return [a for a,_ in q]
k=say.load(); old=say.ph(k,x); base=say.ph
def ph(kk,s):
    p=base(kk,s)
    if s==x:
        for a,b in pairs:
            if a not in p: raise SystemExit(f'the sound {a} is not in: {p}')
            p=p.replace(a,b)
    return p
say.ph=ph; print('sounds:',ph(k,x)); quick=1.0; pace=say.pace
say.pace=lambda s,last: (pace(s,last)[0]*(quick if s==x else 1),pace(s,last)[1])
T=tempfile.mkdtemp(); pause=set()
def again():
    items=[]
    for i,m in enumerate(L): items+=[m['text']]+(['pause:0.3'] if i in pause else [])
    out=sys.stdout; sys.stdout=open(os.devnull,'w'); say.record(k,T+'/n','am_michael',items); sys.stdout=out
    w,s2=sf.read(T+'/n.wav',always_2d=True); assert s2==sr
    if w.shape[1]!=o.shape[1]: w=np.repeat(w[:,:1],o.shape[1],1)
    return json.load(open(T+'/n.json'))['lines'],w
N,w=again()         # the last sentence before a pause is said slower: find where the pauses were from the lengths
pause={i for i,(a,b) in enumerate(zip(L,N)) if i<len(L)-1 and i!=li and a['dur']-b['dur']>.03}
if li<len(L)-1 and L[li+1]['start']-(L[li]['start']+L[li]['dur'])>.5: pause.add(li)
if pause: N,w=again()
def edges(a,st):    # first and last loud moment of the sentence: walk out from its start and back from the next one, into the silence
    h=sr//200; v=np.abs(a).max(1); v=np.array([v[i:i+h].max() for i in range(0,len(v)-h+1,h)])>.004
    def onset(t):
        i=int(t*sr)//h
        while i>0 and v[max(0,i-8):i].any(): i-=1
        while i<len(v)-1 and not v[i]: i+=1
        return i
    b=onset(st[n]); e=onset(st[n+1]) if n+1<len(st) else len(v); nx=e
    e-=1
    while e>b and not v[e-1]: e-=1
    return b*h,e*h,nx*h
b,e,nx=edges(o,times(L)); f=int(.005*sr); pad=int(.02*sr); keep=min(.2,(nx-e)/sr) if nx<len(o) else 0
for go in range(4):
    c,d,_=edges(w,times(N)); room=(nx-b-(d-c))/sr
    if room>=keep-.01: break
    quick*=(d-c)/sr/((nx-b)/sr-keep)*1.005; N,w=again()   # too long for its place: say it a touch quicker
g=float(np.sqrt((o**2).mean())/np.sqrt((w**2).mean())); shutil.rmtree(T)
print(f'was {(e-b)/sr:.2f}s, now {(d-c)/sr:.2f}s, pause after it now {room:.2f}s, loudness x{g:.3f}, pace x{quick:.3f}')
if quick>1.12 or room<keep-.02: raise SystemExit('the new sentence is too long for its place: nothing changed')
seg=w[max(0,c-pad):d+pad].copy()*g; seg[:f]*=np.linspace(0,1,f)[:,None]; seg[-f:]*=np.linspace(1,0,f)[:,None]
o[max(0,b-pad):min(len(o),max(e,b+d-c)+pad)]=0; at=b-min(pad,c); seg=seg[:len(o)-at]; o[at:at+len(seg)]=seg
new=[round(q+(b-c)/sr,3) for q in N[li]['words'][off:off+cnt]]; L[li]['words'][off:off+cnt]=new
if off==0: L[li]['dur']=round(L[li]['dur']+L[li]['start']-new[0],4); L[li]['start']=new[0]
if off+cnt==len(L[li]['words']): L[li]['dur']=round(N[li]['start']+N[li]['dur']+(b-c)/sr-L[li]['start'],4)
sf.write(wav,o,sr,subtype=sf.info(wav).subtype); json.dump(J,open(js,'w'),indent=1); print('done:',x)
