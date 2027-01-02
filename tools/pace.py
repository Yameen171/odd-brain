# lines up the American take with the 031 lines, leaves longer silences at the turns, writes wav + timings + eerie cues moved to match
import json,re,difflib,numpy as np,soundfile as sf,librosa
from faster_whisper import WhisperModel
S='/tmp/claude-0/s/237804757908/scratchpad/'; R='/home/user/odd-brain/'
old=json.load(open(R+'src/deep/v031.json')); L=[l['text'] for l in old['lines']]
y,sr=sf.read(S+'am031.wav'); y=y if y.ndim==1 else y.mean(1)
W=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4)
def words(y,sr): return [x for s in W.transcribe(librosa.resample(y.astype(np.float32),orig_sr=sr,target_sr=16000),word_timestamps=True,beam_size=5)[0] for x in s.words]
n=lambda s:re.sub(r'[^a-z0-9]','',s.lower()); A=[n(x) for l in L for x in l.split()]
def fit(w):
    B=[n(x.word) for x in w]; T=[None]*len(A); E=[None]*len(A)
    for g in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
        for k in range(g.size): T[g.a+k]=w[g.b+k].start; E[g.a+k]=w[g.b+k].end
    print('unmatched',[(i,A[i]) for i in range(len(A)) if T[i] is None]); print('heard',' '.join(x.word.strip() for x in w))
    for i in range(len(T)):
        if T[i] is None: T[i]=E[i-1] if i else 0; E[i]=T[i]+.25
    return T,E
T,E=fit(words(y,sr))
want=[.55,.55,.7,.6,.5,.6,.7,.55,.5,.65,.8,.5]  # silence wanted after each line
out=[];p=0;i=0
for j,l in enumerate(L[:-1]):
    i+=len(l.split()); a,b=int((E[i-1]-.05)*sr),int((T[i]+.05)*sr)
    f=int(.01*sr); q=[np.sqrt(np.mean(y[k:k+f]**2)) for k in range(a,max(b,a+2*f),f)]; c=a+f*int(np.argmin(q))+f//2; quiet=f/sr*sum(v<.006 for v in q)
    print(j,'gap %.2f quiet %.2f'%(T[i]-E[i-1],quiet)); out+=[y[p:c],np.zeros(int(max(0,want[j]-quiet)*sr))]; p=c
out.append(y[p:]); z=np.concatenate(out); k=np.where(np.abs(z)>.01)[0]; z=z[max(0,k[0]-int(.03*sr)):k[-1]+int(.2*sr)]
z=z*10**(-20.5/20)/np.sqrt(np.mean(z[np.abs(z)>.02]**2)); z=np.tanh(z*1.0); sf.write(S+'am031v.wav',z,sr)
T,E=fit(words(z,sr)); T[0]=0.0; o=[];i=0
for l in L:
    k=len(l.split()); o.append(dict(text=l,start=round(T[i],3),dur=round(E[i+k-1]-T[i],3),words=[round(x,3) for x in T[i:i+k]])); i+=k
new=dict(total=round(len(z)/sr,3),lines=o); json.dump(new,open(S+'v031am.json','w'),indent=1)
a=[x for l in old['lines'] for x in l['words']]+[old['total']]; b=[x for l in o for x in l['words']]+[new['total']]
c=json.load(open(R+'second/031-borden/night.json'))
for q in c['cues']: q['t']=round(float(np.interp(q['t'],a,b)),2)
json.dump(c,open(S+'night-am.json','w')); print('total',new['total'],[(x['start'],x['text'][:16]) for x in o])
