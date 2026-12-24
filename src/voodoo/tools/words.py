"""Lyric lines come from the supplied brief (quoted lines); writes public/voodoo/data/letra.txt and src/voodoo/data/words.json.
Usage: python3 words.py brief.txt . Times: verse words measured on the WAV; chorus = bar start + offsets measured on it (120.0 bpm, bar 2 s)."""
import re,json,sys,os
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))
if len(sys.argv)>1:
    q=re.findall(r'^0:\S+ \| “(.+?)”',open(sys.argv[1],encoding='utf-8').read(),re.M)
    open(R+'/public/voodoo/data/letra.txt','w').write('\n'.join(q)+'\n')
L=[l.split() for l in open(R+'/public/voodoo/data/letra.txt').read().strip().split('\n')]
cue=[0,1,2,3,4,5,6,5,6,5]
A=[.02,.53,.78,.93,1.1,1.22,1.72,1.84,1.96,2.09,2.5,2.69]; B=[.1,.52,.78,.93,1.1,1.2,1.74,1.92,2.1,2.3,2.46,2.62]
T=[[.92,1.15,1.48,2.02,2.40],[3.38,3.5,3.74,4.02,5.34,5.48,5.76,6.02,6.34],[7.04,7.74,8.06,8.48,9.1,9.24,9.6,9.94,10.14],[11.06,11.76,12.0,13.28,13.7,14.0],[15.08,15.48,16.24,16.5,16.78,17.08,17.7,18.02]]
T+=[[round(b+o,2) for o in (A if i%2==0 else B)] for i,b in enumerate([18.39,22.39,26.39,30.39,34.4])]
for c,t in zip(cue,T): assert len([w for w in L[c] if w!='/'])==len(t),(c,L[c],len(t))
json.dump({'line':cue,'t':T},open(R+'/src/voodoo/data/words.json','w')); print(len(L),[len(t) for t in T])
