import subprocess,sys,numpy as np
# flags runs of frames whose picture (above the captions) is almost bare
for f in sys.argv[1:]:
    W,H=54,96; p=subprocess.run(['ffmpeg','-v','error','-threads','1','-skip_frame','default','-i',f,'-vf',f'fps=15,scale={W}:{H}','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
    a=np.frombuffer(p,np.uint8).reshape(-1,H,W)[:,4:70].astype(int)
    e=(np.abs(np.diff(a,axis=2))>10).mean((1,2)); b=[round(i/15,1) for i in np.where(e<.012)[0]]
    print(f.split('/')[1],round(float(np.median(e)),3),b[:25],flush=True)
