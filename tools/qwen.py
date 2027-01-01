# qwen.py VoiceDesign out.wav script.txt : a made-up narrator from a description (Qwen3-TTS, Apache 2.0, runs here on the processor). Needs: pip install qwen-tts
import sys,time,torch,numpy as np,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); kind,out=sys.argv[1],sys.argv[2]
P=open(sys.argv[3]).read().split("\n\n")  # paragraphs, blank line between
import glob
d=glob.glob(f'/root/.cache/huggingface/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-{kind}/snapshots/*')[0]
m=Qwen3TTSModel.from_pretrained(d,device_map='cpu',dtype=torch.float32); T=time.time(); torch.manual_seed(7)
txt='\n\n'.join(P)
if kind=='VoiceDesign': w,sr=m.generate_voice_design(text=txt,language='English',instruct='A warm British man in his late thirties telling a story to a friend. Calm, natural and fluent, relaxed conversational pace, a hint of dry humour, clear standard southern English accent. Never theatrical, never like an advert.')
else: w,sr=m.generate_custom_voice(text=txt,language='English',speaker='Ryan',instruct='Calm, natural, fluent storytelling to a friend, relaxed pace, a hint of dry humour.')
sf.write(out,w[0],sr); print(kind,len(w[0])/sr,'s made in',round(time.time()-T))
