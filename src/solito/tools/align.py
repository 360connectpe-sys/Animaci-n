"""Start/end of every scripted word on the narration. Prints anything heard that differs from the script."""
import re,difflib,unicodedata,json,subprocess,numpy as np
from faster_whisper import WhisperModel
R='/home/user/Animaci-n/'
L=[l.split() for l in open(R+'src/solito/data/guion.txt',encoding='utf8').read().strip().split('\n')]
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',R+'public/solito/audio/voz.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'<f4').copy()
n=lambda w:re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
g,_=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=2).transcribe(a,language='es',word_timestamps=True,beam_size=3)
W=[(w.start,w.end,n(w.word)) for x in g for w in x.words]
F=[(i,j,n(w)) for i,l in enumerate(L) for j,w in enumerate(l)]
sm=difflib.SequenceMatcher(None,[f[2] for f in F],[w[2] for w in W],autojunk=False)
T=[None]*len(F)
for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op=='equal':
        for k in range(i2-i1): T[i1+k]=[W[j1+k][0],W[j1+k][1]]
    else: print(op,[f[2] for f in F[i1:i2]],[w for w in W[j1:j2]])
for i,x in enumerate(T):
    if x is None:
        p=T[i-1][1] if i else 0; q=next((y[0] for y in T[i+1:] if y),95); T[i]=[p,(p+q)/2]
out=[[] for _ in L]
for f,x in zip(F,T): out[f[0]].append([round(float(x[0]),2),round(float(x[1]),2)])
json.dump(out,open(R+'src/solito/data/words.json','w'))
for i,l in enumerate(L): print(i,' '.join(f'{w}@{o[0]}' for w,o in zip(l,out[i])),'|',out[i][-1][1])
