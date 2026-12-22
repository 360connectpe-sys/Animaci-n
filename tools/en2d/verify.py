"""Verificación del máster. Uso: verify.py <video.mp4> <preview.mp4> <voz_mezcla.wav> <voz_original.wav>"""
import sys,subprocess as sp,json,hashlib,re,numpy as np
from concurrent.futures import ThreadPoolExecutor
V,P,VM,VO=sys.argv[1:]
run=lambda *c:sp.run(c,capture_output=True,text=True)
def au(f,ss=None,t=None):
    c=['ffmpeg','-v','error']+(['-ss',str(ss)] if ss else [])+['-i',f]+(['-t',str(t)] if t else [])+['-vn','-ac','1','-ar','48000','-f','f32le','-']
    return np.frombuffer(sp.run(c,capture_output=True,check=True).stdout,np.float32).astype(float)
ok=True
def ck(n,c,d):
    global ok; ok&=bool(c); print(('OK   ' if c else 'FALLO'),n,'|',d)
j=json.loads(run('ffprobe','-v','error','-count_packets','-show_streams','-show_format','-of','json',V).stdout); v=[s for s in j['streams'] if s['codec_type']=='video'][0]; a=[s for s in j['streams'] if s['codec_type']=='audio'][0]
ck('imagen',(v['width'],v['height'],v['r_frame_rate'],v['pix_fmt'],v['codec_name'],v.get('color_space'))==(1920,1080,'60/1','yuv420p','h264','bt709'),f"{v['width']}x{v['height']} {v['r_frame_rate']} {v['pix_fmt']} {v['codec_name']} {v.get('color_space')}")
ck('cuadros',int(v['nb_read_packets'])==22857,v['nb_read_packets'])
ck('duración',abs(float(v['duration'])-380.94)<1/60 and abs(float(a['duration'])-380.94)<.03,f"video {v['duration']} s, audio {a['duration']} s, voz 380.940 s")
ck('tasa de video',18e6<=int(v['bit_rate'])<=25e6,f"{int(v['bit_rate'])/1e6:.1f} Mbps, {int(j['format']['size'])/1e6:.0f} MB")
ck('audio',(a['codec_name'],a['sample_rate'],a['channels'])==('aac','48000',2),f"{a['codec_name']} {a['sample_rate']} Hz {a['channels']} canales")
def loud():
    e=run('ffmpeg','-nostats','-i',V,'-vn','-af','ebur128=peak=true','-f','null','-').stderr; e=e[e.rindex('Summary'):]
    return float(re.search(r'I:\s+(-?[\d.]+)',e)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',e)[1])
def fb(): return re.findall(r'(black_start:\S+ black_end:\S+|freeze_start: \S+|freeze_duration: \S+)',run('ffmpeg','-i',P,'-an','-vf','blackdetect=d=0.03:pix_th=0.06,freezedetect=n=0.0002:d=1','-f','null','-').stderr)
with ThreadPoolExecutor(2) as x: L,B=x.submit(loud),x.submit(fb); (i,p),b=L.result(),B.result()
ck('sonoridad',abs(i+14)<=.6 and p<=-1,f'{i} LUFS, pico real {p} dBTP')
ck('negros y congelados',not b,b or 'ninguno')
from scipy.signal import correlate
for n,t in(('inicio',1),('centro',188),('final',366)):
    x,y=au(V,t,8),au(VM,t,8); m=min(len(x),len(y)); c=correlate(x[:m],y[:m],'full',method='fft'); k=int(np.argmax(np.abs(c))-(m-1)); ck('sincronía '+n,abs(k)/48000<1/60,f'desfase {k/48:.2f} ms')
print('voz original sha256',hashlib.sha256(open(VO,'rb').read()).hexdigest()[:16]); print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(not ok)
