"""Banda sonora original de TODO EN 2D EP01: música y efectos sintetizados, sin muestras externas.
Uso: python src/en2d/soundtrack/mix.py <carpeta_salida>   Genera musica.wav, efectos.wav, mezcla.wav (48 kHz)."""
import sys, os, numpy as np, scipy.io.wavfile as W
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
import pyloudnorm as pyln
OUT=sys.argv[1]; SR=48000; rng=np.random.default_rng(2005)
# La cabecera del WAV original declara mal la tasa de bytes: se decodifica con FFmpeg, sin alterar muestras.
import subprocess
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',os.path.join(os.path.dirname(__file__),'../../../public/en2d/audio/voz.wav'),'-f','s16le','-'],capture_output=True,check=True).stdout,np.int16); assert len(v)==9142560
v=v.astype(np.float64)/32768; voice=resample_poly(v,2,1); N=len(voice); DUR=N/SR
mus=np.zeros((N+SR*4,2)); fx=np.zeros((N+SR*4,2))
def filt(x,lo=None,hi=None,o=2):
    if lo: x=sosfilt(butter(o,lo,'hp',fs=SR,output='sos'),x)
    if hi: x=sosfilt(butter(o,hi,'lp',fs=SR,output='sos'),x)
    return x
def add(b,t,x,g=1,pan=0):
    i=int(t*SR)
    if i<0 or i>=len(b): return
    x=x[:len(b)-i]; b[i:i+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4)*1.2; b[i:i+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)*1.2
T=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def env(d,a,r):
    t=T(d); return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(d-t))/r)
C={}
def memo(f):
    def g(*a):
        k=(f.__name__,)+a
        if k not in C: C[k]=f(*a)
        return C[k]
    return g
@memo
def pluck(m,d=.7):
    t=T(d); f=hz(m); return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*7)+.2*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*12))*np.exp(-t*5.5)*np.minimum(1,t/.004)
@memo
def bell(m,d=1.6):
    t=T(d); f=hz(m); return (np.sin(2*np.pi*f*t+1.4*np.sin(2*np.pi*f*3.5*t)*np.exp(-t*6)))*np.exp(-t*2.8)*np.minimum(1,t/.003)
@memo
def bass(m,d=.5):
    t=T(d); f=hz(m); return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)))*env(d,.008,.12)*np.exp(-t*1.6)
@memo
def pad(m,d):
    t=T(d); f=hz(m); x=sum(np.sin(2*np.pi*f*k*(1+c)*t+k)/k**1.7 for k in (1,2,3,4) for c in (-.0025,.0025)); return x*env(d,min(.7,d/3),min(.9,d/3))*.3
@memo
def shaker(d=.07): return filt(rng.normal(size=int(d*SR)),5500)*np.exp(-T(d)*55)
@memo
def kick(): t=T(.35); return np.sin(2*np.pi*(48*t+18*(1-np.exp(-t*28))))*np.exp(-t*10)
@memo
def rim(): t=T(.09); return (np.sin(2*np.pi*860*t)+.5*filt(rng.normal(size=len(t)),1500,6000))*np.exp(-t*60)
@memo
def tom(m): t=T(.6); f=hz(m); return np.sin(2*np.pi*(f*t+f*.05*(1-np.exp(-t*20))))*np.exp(-t*6)
# ---- progresiones por sección: (inicio, fin, bpm, estilo, acordes)
Am=[57,60,64];F=[53,57,60];Cc=[48,55,64];G=[55,59,62];Dm=[50,57,65];E=[52,56,59];Em=[52,59,64];Bb=[46,53,62];Ebm=[51,54,58]
SEC=[(0,12.9,92,'mist',[Am,F,Dm,E]),(12.9,16.05,92,'hush',[Dm]),(16.1,20.6,100,'gran',[F,G]),(20.7,38.2,104,'mist',[Am,Dm,F,E]),(38.2,41.4,120,'jug',[Cc,G]),
(41.5,58.3,100,'bra',[Cc,Am,Dm,G]),(58.4,64.1,100,'hush',[Dm,E]),(64.2,67.3,100,'bra',[Cc,G]),(67.3,92.5,88,'sub',[Am,Am,F,Dm]),(92.6,94.7,100,'bra',[Cc]),
(97.2,109,92,'mist',[Am,F,Dm,E]),(109,123.8,112,'jug',[Dm,G,Cc,Am]),(123.9,126.6,100,'bra',[Cc]),(129.2,139.3,92,'mist',[Am,Dm,F,E]),(139.4,146,104,'mist',[Am,E]),
(146.1,160.9,84,'bag',[Dm,Bb,Dm,Am]),(161,180.6,80,'sub',[Dm,Dm,Bb,Am]),(180.7,195.5,92,'mist',[Dm,Bb,F,Am]),(195.6,227.3,76,'bag',[Dm,Bb,Am,Dm]),(227.4,234.6,96,'mist',[Am,E]),
(234.8,250.5,80,'drama',[Dm,Bb,F,Am]),(250.6,270.3,92,'drama',[Dm,Bb,Am,Dm]),(270.4,277.6,104,'drama',[Dm,F,Bb,Am]),(278.0,286.1,96,'gran',[F,G,Am,F]),
(286.3,315.6,118,'jug',[Cc,Am,F,G]),(315.8,328.6,84,'drama',[Dm,Bb,F,Am]),(328.7,345.6,108,'mist',[Am,F,Dm,E]),(345.8,351.9,80,'bag',[F,Am]),(352,DUR+.2,104,'fin',[Am,F,Cc,G])]
MOT=[76,72,69,71,72,69,64,68]
for a,b,bpm,st,ch in SEC:
    q=60/bpm; bar=q*4; n=int(np.ceil((b-a)/bar)); seg=np.zeros((int((b-a+3)*SR),2))
    for i in range(n):
        c=ch[i%len(ch)]; t0=i*bar
        if t0>b-a: break
        L=min(bar+.4,b-a-t0+.5)
        pg={'jug':.10,'bra':.13,'hush':.2}.get(st,.2)
        for m in c: add(seg,t0,pad(m,round(L,3)),pg,(m%3-1)*.4)
        if st in('gran','drama'): add(seg,t0,pad(c[0]-12,round(L,3)),.36)
        for s in range(16):
            ts=t0+s*q/4
            if ts>=b-a-.02: break
            if st in('mist','fin') and s%2==0: add(seg,ts,pluck([x+12 for x in c][(s//2)%3]),.13+.04*(s%4==0),.35*(-1)**(s//2))
            if st in('mist','fin') and s in(0,6,10): add(seg,ts,bass(c[0]-12),.2)
            if st=='mist' and s in(4,12): add(seg,ts,rim(),.06)
            if st=='bra':
                if s in(0,3,6,10,12): add(seg,ts,pluck(c[(s*2)%3]+12,.4),.16,-.3)
                if s in(0,7,8,15): add(seg,ts,bass(c[0]-12),.22)
                add(seg,ts,shaker(),.06+.05*(s%4==2),.5)
                if s in(2,5,8,11,14): add(seg,ts,rim(),.05,-.5)
            if st=='sub':
                if s in(0,2): add(seg,ts,kick(),.24*(1 if s==0 else .6))
                if s==8: add(seg,ts,bass(c[0]-24,.9),.3)
                if s in(6,14): add(seg,ts,bell(c[2]+12),.03,.5)
            if st=='jug':
                if s in(0,4,6,10,12): add(seg,ts,pluck(c[(s//2)%3]+24,.3),.12,.3)
                if s in(0,8): add(seg,ts,bass(c[0]-12,.3),.26)
                if s in(4,12): add(seg,ts,pluck(c[1]+12,.2),.14,-.3); add(seg,ts,shaker(),.09)
                if s%4==2: add(seg,ts,shaker(),.06,.4)
            if st=='bag':
                if s in(0,6,10): add(seg,ts,tom(45 if s else 40),.2)
                if s in(3,8,13): add(seg,ts,rim(),.04,.4)
                if s in(2,5,9,12): add(seg,ts,pluck([74,75,78,74,72,70,69][(i*4+s)%7],.6),.09,.35)
            if st=='drama':
                if s in(0,3,6,8,11,14): add(seg,ts,tom(38 if s%8 else 33),.22)
                if s%2==0: add(seg,ts,pluck(c[(s//2)%3],.35),.12,-.2)
            if st=='gran':
                if s in(0,8): add(seg,ts,kick(),.42)
                if s%4==0: add(seg,ts,bell(c[(s//4)%3]+24),.08,.4*(-1)**(s//4))
        if st in('mist','fin','gran') and i%2==0:
            for j in range(4): add(seg,t0+j*q*(1 if st!='fin' else 2)/1,bell(MOT[(i*2+j)%8]),.055,-.15)
    ln=int((b-a)*SR); e=np.ones(len(seg)); k=int(.35*SR); e[ln:ln+k]=np.linspace(1,0,k); e[ln+k:]=0; r=int(.12*SR); e[:r]=np.linspace(0,1,r)
    i0=int(a*SR); m=min(len(seg),len(mus)-i0); mus[i0:i0+m]+=(seg*e[:,None])[:m]
# acorde final y sala
for m in(48,55,60,64,72): add(mus,DUR-1.55,pluck(m,1.5),.18); 
ir=rng.normal(size=(int(1.5*SR),2))*np.exp(-T(1.5)*4.2)[:,None]; ir/=np.sqrt((ir**2).sum(0))
rev=np.stack([fftconvolve(filt(mus[:,c],200,6000),ir[:,c])[:len(mus)] for c in(0,1)],1); mus=mus+rev*.28
# ---- efectos
def noise(d): return rng.normal(size=int(d*SR))
def whoosh(d=.5,hi=2600): t=T(d); return filt(noise(d),250,hi)*np.sin(np.pi*t/d)**2*.5
def thud(f=55,d=.5): t=T(d); return np.sin(2*np.pi*(f*t+14*(1-np.exp(-t*25))))*np.exp(-t*9)+.15*filt(noise(d),80,900)*np.exp(-t*30)
def metal(d=1.2,f=210): t=T(d); return sum(np.sin(2*np.pi*f*r*t+r)*np.exp(-t*(3+r))/(1+i) for i,r in enumerate((1,2.76,5.4,8.9)))*.5
def ratchet(d,n=9):
    x=np.zeros(int(d*SR))
    for i in range(n): p=int(i/n*d*SR*.97); c=metal(.09,520+30*(i%3))*np.exp(-T(.09)*45); x[p:p+len(c)]+=c[:len(x)-p]
    return x
def paper(d=.28): t=T(d); return filt(noise(d),1800,9000)*np.exp(-t*9)*(0.5+.5*np.sin(2*np.pi*23*t)**2)*.5
def step(): t=T(.12); return (np.sin(2*np.pi*95*t)*np.exp(-t*40)+.25*filt(noise(.12),500,3000)*np.exp(-t*60))
def pop(f=520): t=T(.13); return np.sin(2*np.pi*(f*t+500*t*t))*np.exp(-t*28)
def tick(f=1900): t=T(.04); return np.sin(2*np.pi*f*t)*np.exp(-t*130)
def ding(m=88): return bell(m,1.6)
def engine(d,f=42): t=T(d); return filt(sum(np.sin(2*np.pi*f*k*t+.5*np.sin(2*np.pi*7*t))/k for k in(1,2,3,5))+.4*noise(d),30,420)*env(d,.35,.5)*.45
def creak(d=1): t=T(d); return np.sin(2*np.pi*(210*t+18*np.sin(2*np.pi*1.4*t)))*np.sign(np.sin(2*np.pi*34*t))*env(d,.2,.3)*.16
def amb(d,lo,hi,g=.05): return filt(noise(d),lo,hi)*env(d,.5,.6)*g*4
def birds(d):
    x=np.zeros(int(d*SR))
    for i in range(int(d*1.6)): p=int(rng.random()*max(1,len(x)-SR*.2)); t=T(.11); c=np.sin(2*np.pi*(2600+rng.random()*900)*t+3*np.sin(2*np.pi*22*t))*np.sin(np.pi*t/.11); x[p:p+len(c)]+=c[:len(x)-p]*.4
    return x
def count(d):
    x=np.zeros(int(d*SR)); n=int(d*17)
    for i in range(n): p=int((i/n)**.8*len(x)); c=tick(1300+i*22); x[p:p+len(c)]+=c[:len(x)-p]
    return x
def riser(d): t=T(d); return filt(noise(d),300,5000)*(t/d)**3*.5+np.sin(2*np.pi*(110*t+110*t*t/d))*(t/d)**2*.15
LAST='';EV=[]
def rec(f):
    def g(*a):
        global LAST
        x=f(*a); LAST=f.__name__; return x
    return g
for _n in 'noise whoosh thud metal ratchet paper step pop tick ding engine creak amb birds count riser'.split(): globals()[_n]=rec(globals()[_n])
def F(t,x,g=.3,p=0): EV.append((round(float(t),3),LAST)); add(fx,t,x,g,p)
F(0,thud(48,.8),.5);F(.05,ratchet(1.55,13),.34);F(1.65,thud(60),.7);F(1.65,metal(1.5,150),.3);F(1.8,creak(1),.5)
for t,m in((2.62,76),(4.42,79),(5.95,83)): F(t,pop(),.3);F(t+.1,ding(m),.13);F(t+.15,paper(),.3)
F(7.5,paper(.35),.45);F(10.8,whoosh(.9),.25);F(14.6,riser(1.5),.55);F(16.1,thud(40,1.2),.9);F(16.15,ding(91),.2);F(16.4,count(2),.22)
F(20.7,thud(50),.35)
for i in range(3): F(20.9+i*.5,metal(.4,130),.3)
for t in np.arange(24.95,28,.6): F(t,filt(noise(.18),300,2600)*np.exp(-T(.18)*20),.22)
for i in range(3): F(28.15+i*.3,paper(),.4)
F(29.55,engine(4.9),.3);F(30.5,paper(),.35);F(34.6,whoosh(),.4)
for i in range(3): F(34.8+i*.35,pop(420+i*90),.3)
F(38.2,ding(84),.25);F(38.7,whoosh(.7),.4);F(39.45,thud(),.5);F(39.5,ding(88),.2)
for t in(41.4,146.0,234.7): F(t,whoosh(.6),.45);F(t+.1,thud(52),.55);F(t+.5,pop(),.25)
F(43,amb(3,300,2500),.35);F(43,birds(3),.05);F(45.96,whoosh(),.35);F(47.8,pop(380),.45)
F(50.2,amb(17.2,250,2200),.3);F(50.3,birds(8),.05);F(50.2,engine(1.9,70),.25);F(52.3,engine(1.8,58),.3);F(54.1,pop(),.25)
for t in np.arange(52.1,54.2,.52): F(t,step(),.18)
F(57.1,paper(),.2);F(59.6,metal(.6,95),.2);F(61,creak(1.6),.45);F(67.3,whoosh(1.6,900),.55);F(69,thud(38,1),.5)
F(68.8,amb(23.5,40,240),.6)
for t in np.arange(71.8,75.6,.98): F(t,filt(noise(.2),300,2400)*np.exp(-T(.2)*18),.22)
F(75.75,whoosh(),.35)
for i in range(7): F(76.1+i*.24,pop(300+i*45),.2,-.8+i*.26)
F(78.5,metal(1.6,110),.3);F(81.7,thud(),.4)
for i in range(5): F(86.1+i*.2,tick(900),.5)
F(87,amb(1.7,200,900),.8);F(92.56,amb(2.2,300,1500),.3);F(93,paper(),.3)
for t in np.arange(92.8,96.6,.55): F(t,step(),.22,.3)
for i in range(3): F(95.75+i*.1,tick(500),.7)
F(95.95,thud(42,.8),.35);F(97.2,metal(1.2,120),.25);F(100,riser(1.2),.2);F(101.2,count(2.2),.24);F(103.4,ding(84),.18);F(106.2,count(1.6),.2);F(107.8,ding(86),.16)
F(109.9,pop(300),.25);F(112.0,thud(45,.9),.8);F(112.1,metal(1.2,160),.3);F(113.2,count(.4),.2)
for t in(115.9,118.3): F(t,creak(1),.7)
F(123,pop(240),.3);F(123.85,amb(2.9,300,1500),.3)
for i in range(4): F(124+i*.5,step(),.3)
F(127,thud(36,1.1),.45);F(129.05,ding(93),.12);F(129.05,pop(900),.2)
for i in range(3): F(131.1+i*.3,whoosh(.4),.35);F(131.3+i*.3,paper(),.3)
F(133.75,whoosh(),.3);F(136.3,paper(),.25);F(137.3,creak(.6),.4);F(139.4,pop(),.2)
for i in range(4): F(142.4+i*.35,thud(58+i*6),.4)
F(143.95,engine(2,95),.25);F(150.4,whoosh(),.3);F(151,pop(380),.4);F(153,amb(8,180,1600),.35);F(153,birds(3),.05)
for t in np.arange(155.7,162.2,.49): F(t,step(),.26)
F(155.6,engine(2.6,60),.2);F(158.8,ratchet(1.4,16),.28);F(161,amb(6.7,90,500),.4);F(162.3,creak(1.4),.55);F(164.9,creak(1.9),.7);F(167.7,thud(40,1),.45);F(169.9,creak(1.7),.5)
for i in range(3): F(173.25+i*.45,paper(),.3);F(173.3+i*.45,tick(700),.5)
F(180.7,ding(80),.12);F(183,riser(.6),.2);F(183.2,count(1.8),.24);F(185,thud(46),.6);F(186.4,whoosh(),.35);F(186.7,paper(.4),.35)
for i in range(4): F(192.6+i*.35,thud(60+i*7),.45)
F(195.6,amb(3.4,60,400),.3);F(196.6,paper(.5),.45);F(199,whoosh(.5),.2)
for i in range(3): F(199.7+i*.25,tick(900),.5);F(207.9+i*.4,paper(),.3)
F(202.1,amb(5.5,60,300),.4)
for t in np.arange(202.3,207.5,.5): F(t,tick(1500),.18)
F(212.63,thud(48,.7),1);F(214.8,ding(79),.12);F(217.3,whoosh(),.3);F(221.4,riser(1.4),.3);F(222.9,thud(),.6);F(223.5,paper(),.3)
F(228.6,riser(1.8)[::-1],.4)
for i in range(14): F(228.7+i*.12,tick(1700-i*60),.45)
F(232.3,riser(1.2),.25);F(233.5,thud(),.5);F(238.9,amb(2.8,80,700),.4);F(241.7,amb(4.4,900,4000),.12);F(243,ding(81),.06);F(246.2,amb(4.2,150,1300),.3);F(247,paper(),.25);F(247.5,engine(2.6,55),.2)
for i in range(3): F(250.8+i*.7,pop(400+i*80),.25)
F(254.3,paper(.4),.4);F(257.15,whoosh(),.3);F(257.2,thud(),.35);F(257.9,thud(62),.35);F(260.6,paper(),.35);F(262.1,thud(70),.6);F(263.6,paper(),.3)
for t in np.arange(265.8,268.9,.42): F(t,step(),.3)
F(267.5,engine(6.2,40),.5);F(268.95,engine(1.6,52),.4);F(270.4,whoosh(),.3);F(271.9,paper(.4),.4)
for i in range(5): F(272.4+i*.16,thud(56+i*5),.35)
for i in range(3): F(274.1+i*.12,thud(70),.4)
F(276.4,riser(1.7),.6);F(278.1,count(2.4),.22);F(278.3,thud(36,1.4),1);F(280.6,ding(91),.22);F(280.65,ding(96),.14)
F(286.2,whoosh(.6),.4);F(286.7,ding(88),.15);F(289.5,pop(),.3);F(293,count(1.9),.24)
for i in range(6): F(293+i*.25,paper(),.2)
F(295.6,ratchet(.5,8),.2);F(296,pop(),.25);F(296.95,engine(1.8,110),.3);F(296.95,whoosh(1.2,4500),.35);F(298.7,amb(1.8,300,2400),.6);F(300.8,ding(95),.2);F(300.8,metal(.6,900),.1);F(301.5,tick(2600),.5)
for t in np.arange(303.1,306.6,.25): F(t,tick(1500 if int(t*4)%2 else 1100),.5)
F(304.4,pop(200),.3);F(305.5,pop(180),.3);F(306.78,thud(),.4);F(308.05,thud(44,1),.8);F(308.05,ding(91),.2);F(308.1,ding(95),.14)
for i in range(3): F(311.35+i*1.05,whoosh(.4),.25);F(311.9+i*1.05,paper(),.35)
F(315.7,thud(38,1.2),.5);F(321.8,whoosh(),.25);F(323.1,ding(90),.2);F(328.6,whoosh(),.35);F(329,count(.7),.18);F(329.6,count(.9),.18);F(330.3,count(1.4),.2);F(331.7,thud(),.5);F(333.8,count(1.8),.24);F(335.6,thud(46),.7);F(335.6,ding(91),.18)
F(337.6,pop(),.35);F(337.95,pop(620),.35);F(339,whoosh(.4),.2);F(341.2,pop(230),.4);F(342.47,thud(60),.5);F(342.6,thud(70),.5);F(345.7,amb(6,60,500),.3)
F(351.9,amb(29,120,900),.22);F(352.6,whoosh(.5),.2);F(354.6,creak(.5),.4);F(356.3,ding(93),.25)
for i in range(5): F(360.5+i*.2,pop(380+i*70),.3)
for i in range(3): F(364+i*.25,tick(1100),.5)
F(365.7,ratchet(3.5,60),.12);F(370.45,tick(700),1);F(370.5,ding(91),.2);F(375,whoosh(.6),.35);F(375.5,ding(84),.2);F(376.8,ding(88),.2)
import json; json.dump(EV,open(os.path.join(OUT,'eventos.json'),'w'))
mus=mus[:N];fx=fx[:N]
# voz centrada; compresión suave y ducking de la música
act=np.sqrt(np.convolve(voice**2,np.ones(2400)/2400,'same')); g=(act>.012).astype(float); k=int(.18*SR); kern=np.hanning(k*2);kern/=kern.sum(); g=np.clip(fftconvolve(g,kern,'same'),0,1)
meter=pyln.Meter(SR); vl=meter.integrated_loudness(voice); voice_n=voice*10**((-15.0-vl)/20)
ml=meter.integrated_loudness(mus); mus*=10**((-25.5-ml)/20); mus*=(1.55-.75*g)[:,None]
fl=meter.integrated_loudness(fx); fx*=10**((-27.5-fl)/20); fx*=(1.25-.3*g)[:,None]
fx=np.tanh(fx*2.2)/2.2
mix=voice_n[:,None]+mus+fx
def limit(x,c):
    up=np.abs(resample_poly(x,4,1,axis=0)).max(1).reshape(-1,4).max(1)
    need=np.minimum(1,c/np.maximum(up,1e-9)); w=int(.004*SR)
    from scipy.ndimage import minimum_filter1d,uniform_filter1d
    r=uniform_filter1d(minimum_filter1d(need,2*w+1),2*w+1); return x*r[:,None]
for _ in range(3): mix*=10**((-14-meter.integrated_loudness(mix))/20); mix=limit(mix,10**(-1.6/20))
tp=20*np.log10(np.abs(resample_poly(mix,4,1,axis=0)).max()); print('voz original %.1f LUFS | mezcla %.2f LUFS | pico %.2f dBTP | %.3f s'%(vl,meter.integrated_loudness(mix),tp,len(mix)/SR))
for n,x in(('musica',mus),('efectos',fx),('voz_mezcla',np.repeat(voice_n[:,None],2,1)),('mezcla',mix)): W.write(f'{OUT}/{n}.wav',SR,(np.clip(x,-1,1)*32767).astype(np.int16))
