# narrate.py script.txt out.wav : the Oddbrain narrator (the American the owner chose), copied from data/voices/american.wav.
# Qwen3-TTS Base, Apache 2.0, runs here on the processor, about 8 s of work per second of speech. Needs: pip install qwen-tts
import glob,sys,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); torch.manual_seed(7)
a,sr=sf.read('data/voices/american.wav'); ref=a[:int(12.9*sr)]
words=open('data/voices/ring-script.txt').read().split(' So what is')[0]
d=glob.glob('/root/.cache/huggingface/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-Base/snapshots/*')[0]
m=Qwen3TTSModel.from_pretrained(d,device_map='cpu',dtype=torch.float32)
p=m.create_voice_clone_prompt(ref_audio=(ref,sr),ref_text=words)
w,r=m.generate_voice_clone(text=open(sys.argv[1]).read().strip(),language='English',voice_clone_prompt=p); sf.write(sys.argv[2],w[0],r)
