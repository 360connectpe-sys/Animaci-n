# Music bed. Bar grid 154.84 bpm (4 beats = 1.550 s). Song: intro instrumental 0-9.1 s.
cd /home/user/Animaci-n/public/solito/audio
B=6.2001 # 4 bars
V="volume=8.6dB,acompressor=threshold=-20dB:ratio=2.2:attack=12:release=160:makeup=1.6,alimiter=limit=0.77:level=false"
ffmpeg -y -v error -i voz.wav -af "aresample=48000,$V,apad=whole_dur=97.5" -t 97.5 -ac 2 voz_sola.wav
# pieces: loop, loop, whole song 1x (split at 57.8 by the advice), loops to the end
ffmpeg -y -v error -i fondo.wav -filter_complex "
[0:a]aresample=48000,asplit=8[a][b][c][d][e][f][g][h];
[h]atrim=0:7.75,asetpts=PTS-STARTPTS,afade=t=in:d=0.8,afade=t=out:st=7.4:d=0.35,adelay=58600:all=1[p7];
[a]atrim=0:$B,asetpts=PTS-STARTPTS,afade=t=in:d=0.25,afade=t=out:st=6.17:d=0.03,adelay=0:all=1[p0];
[b]atrim=0:$B,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=6.17:d=0.03,adelay=6200:all=1[p1];
[c]atrim=0:46.4,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=44.4:d=2,adelay=12400:all=1[p2];
[d]atrim=46.4:61.25,asetpts=PTS-STARTPTS,afade=t=in:d=0.35,afade=t=out:st=14.1:d=0.75,adelay=66350:all=1[p3];
[e]atrim=0:$B,asetpts=PTS-STARTPTS,afade=t=in:d=0.6,afade=t=out:st=6.17:d=0.03,adelay=81200:all=1[p4];
[f]atrim=0:$B,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=6.17:d=0.03,adelay=87400:all=1[p5];
[g]atrim=0:$B,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,adelay=93600:all=1[p6];
[p0][p1][p2][p3][p4][p5][p6][p7]amix=inputs=8:normalize=0:duration=longest,atrim=0:97.5,apad=whole_dur=97.5[m]" -map "[m]" -t 97.5 bed.wav
python3 - <<'PY'
import json,wave,numpy as np
def rd(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
v,m=rd('voz_sola.wav'),rd('bed.wav');n=min(len(v),len(m));v,m=v[:n],m[:n];t=np.arange(n)/48000
W=json.load(open('/home/user/Animaci-n/src/solito/data/words.json'))
on=np.zeros(n,bool);iv=[]
for l in W:
    for a,b in l:
        if iv and a-iv[-1][1]<.75: iv[-1][1]=b
        else: iv.append([a,b])
for a,b in iv: on[int(max(0,a-.12)*48000):int((b+.12)*48000)]=1
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
act=(np.abs(m).max(1)>.01)
base=rms(v[on])-rms(m[on&act])          # makes the bed as loud as the voice
g=np.where(on,base-12.5,base-8.5)       # 12.5 dB under the phrases, 4 dB back in the pauses
g=np.where((t>58.6)&(t<66.35),base-15.5,g) # the advice: softer, never silent
g=np.where((t>84.2)&(t<87.5),base-18,g) # the promise
g=np.where(t>95.55,base-6.5,g)            # tail
k=np.ones(int(.28*480))/int(.28*480); gs=g[::100]; pad=len(k)//2
gs=np.convolve(np.pad(gs,pad,'edge'),k,'same')[pad:-pad]
G=10**(np.interp(np.arange(n),np.arange(len(gs))*100,gs)/20)*np.clip((97.45-t)/.9,0,1)
bed=m*G[:,None]; x=v+bed
pk=np.abs(x).max(1); lim=.84; q=240; b=np.array([pk[i:i+q].max() for i in range(0,n,q)]); r=np.minimum(1,lim/np.maximum(b,1e-6)); r=np.array([r[max(0,i-3):i+4].min() for i in range(len(r))]); r=np.convolve(np.pad(r,2,'edge'),np.ones(5)/5,'valid'); x=x*np.interp(np.arange(n),np.arange(len(r))*q+q/2,r)[:,None]; print('limiter max cut dB',round(-20*np.log10(r.min()),1))
w=wave.open('mezcla.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(48000);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
print('voice-minus-bed in phrases dB',round(rms(v[on&act])-rms(bed[on&act]),1),'pauses above phrases',round(rms(bed[~on&act&(t<95)&~((t>84)&(t<88))])-rms(bed[on&act]),1),'bed segs by line:')
for i,l in enumerate(W):
    q=(t>l[0][0])&(t<l[-1][1]);print(i,round(rms(v[q])-rms(bed[q]),1),end=' | ')
PY
for f in mezcla voz_sola; do echo; echo $f; ffmpeg -nostats -i $f.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):"; done
