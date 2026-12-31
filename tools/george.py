# george.py out "line" pause:0.6 "line" ...   The narrator the owner picked on 31 December (Pocket TTS preset "george", slowed to 0.88: "perfect for now").
# Same output as say.py: out.wav and out.json with the time of every word. Words are heard back with whisper; a take with a wrong word is made again.
# Run with an environment that has pocket-tts and faster-whisper (e/ in the scratchpad was built with: pip install pocket-tts faster-whisper).
import sys,re,json,os,subprocess,difflib,numpy as np,soundfile as sf
from pocket_tts import TTSModel
SR=48000; TEMPO=float(os.environ.get('TEMPO','0.88')); GAP=.34
norm=lambda w: re.sub(r"[^a-z0-9']",'',w.lower().replace('’',"'"))
def shape(a,sr):  # slow it down at the same pitch, warm and level it
    sf.write('/tmp/g_in.wav',a,sr)
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/g_in.wav','-af',f'aresample={SR},atempo={TEMPO}','-ar',str(SR),'-ac','1','/tmp/g_out.wav'],check=True)
    a,_=sf.read('/tmp/g_out.wav',dtype='float32'); loud=np.where(np.abs(a)>.012)[0]; return a[max(0,loud[0]-int(.03*SR)):loud[-1]+int(.09*SR)]
def times(W,a,line):  # start of each script word, matched to what whisper heard
    b=np.interp(np.arange(0,len(a),3),np.arange(len(a)),a).astype(np.float32)
    seg,_=W.transcribe(b,language='en',word_timestamps=True,beam_size=5,initial_prompt=line); H=[w for s in seg for w in s.words]
    A=[norm(w) for w in line.split()]; B=[norm(w.word) for w in H]; at=[None]*len(A); ok=0
    for i,j,n in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
        for k in range(n): at[i+k]=H[j+k].start; ok+=1
    known=[(-1,0.)]+[(i,t) for i,t in enumerate(at) if t is not None]+[(len(A),len(a)/SR)]
    return [float(np.interp(i,[k for k,_ in known],[t for _,t in known])) for i in range(len(A))],ok/len(A),' '.join(w.word.strip() for w in H)
if __name__=='__main__':
    from faster_whisper import WhisperModel
    m=TTSModel.load_model(); v=m.get_state_for_audio_prompt('george'); W=WhisperModel('small.en',compute_type='int8',cpu_threads=4)
    out,parts,t,meta=sys.argv[1],[],0.,[]
    for l in sys.argv[2:]:
        if l.startswith('pause:'): g=np.zeros(int(SR*float(l[6:])),np.float32); parts.append(g); t+=len(g)/SR; continue
        best=None
        for _ in range(4):
            a=shape(m.generate_audio(v,l).numpy(),m.sample_rate); ws,ok,heard=times(W,a,l)
            if best is None or ok>best[2]: best=(a,ws,ok,heard)
            if ok==1: break
        a,ws,ok,heard=best; meta.append(dict(text=l,start=round(t+ws[0],3),dur=round(len(a)/SR-.09-ws[0],3),words=[round(t+w,3) for w in ws]))
        print(f'{ok:.0%}',round(t,2),l,'' if ok==1 else '| heard: '+heard,flush=True); parts+=[a,np.zeros(int(GAP*SR),np.float32)]; t+=len(a)/SR+GAP
    sf.write(out+'.raw.wav',np.concatenate(parts),SR)
    subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.raw.wav','-af','highpass=f=60,equalizer=f=200:t=q:w=1:g=1.5,loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000',out+'.wav'],check=True); os.remove(out+'.raw.wav')
    json.dump(dict(total=round(t,3),lines=meta),open(out+'.json','w'),indent=1); print('total',round(t,2))
