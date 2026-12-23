import re,subprocess,difflib,unicodedata,json,numpy as np
from faster_whisper import WhisperModel
R='/home/user/Animaci-n/'
srt=open(R+'public/ciento/data/letra.srt',encoding='utf-8-sig').read()
ts=lambda s:(lambda h,m,x:int(h)*3600+int(m)*60+float(x.replace(',','.')))(*s.split(':'))
cues=[]
for blk in re.split(r'\r?\n\s*\r?\n',srt.strip()):
    L=blk.splitlines(); a,z=L[1].split(' --> '); cues.append((ts(a),ts(z),' '.join(L[2:]).split()))
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',R+'public/ciento/audio/song.wav','-af','highpass=f=120,lowpass=f=7000','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'<f4').copy()
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4)
n=lambda w:re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
W=[]
for s,e in ((0,13),(12,25),(24,37.5)):
    g,_=m.transcribe(a[int(s*16000):int(e*16000)],language='es',word_timestamps=True,beam_size=5,condition_on_previous_text=False)
    for x in g:
        for w in x.words:
            if not W or w.start+s>W[-1][0]+.05: W.append((w.start+s,w.end+s,n(w.word)))
flat=[(ci,wi,n(w)) for ci,c in enumerate(cues) for wi,w in enumerate(c[2])]
sm=difflib.SequenceMatcher(None,[f[2] for f in flat],[w[2] for w in W],autojunk=False)
T={}
for b in sm.get_matching_blocks():
    for k in range(b.size):
        c=cues[flat[b.a+k][0]]; w=W[b.b+k]
        if c[0]-.45<=w[0]<=c[1]+.3: T[flat[b.a+k][:2]]=w[0]
out=[]
for ci,(s,e,ws) in enumerate(cues):
    t=[T.get((ci,i)) for i in range(len(ws))]; ok=sum(x is not None for x in t)
    if t[0] is None: t[0]=s
    kn=[i for i,x in enumerate(t) if x is not None]+[len(ws)]; tt=t+[e]
    for p,q in zip(kn,kn[1:]):
        for i in range(p+1,q): tt[i]=tt[p]+(tt[q]-tt[p])*(i-p)/(q-p)
    out.append([round(x,2) for x in tt[:len(ws)]]); print(ci,s,e,f'{ok}/{len(ws)}',out[-1])
json.dump(out,open(R+'src/ciento/data/words.json','w'))
