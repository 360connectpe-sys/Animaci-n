"""Builds the two sound tracks of «Me Jalo» from the untouched voice WAV, the song bed and synthesised ambience.
usage: python3 src/mejalo/audio/mix.py <outdir>   (writes con.wav and sin.wav, 48 kHz stereo; needs numpy + ffmpeg)"""
import re, subprocess, sys, json
import numpy as np
SR, DUR = 48000, 69.5
N = int(SR * DUR); T = np.arange(N) / SR
A = 'public/mejalo/audio/'
def load(f):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', A + f, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, '<f4').reshape(-1, 2)
def fit(a):
    a = np.tile(a, (N // len(a) + 1, 1)) if len(a) < N else a
    return a[:N]
words = json.loads(re.search(r'=\s+(\[\[.*\]\]);', open('src/mejalo/data/vozWords.ts').read(), re.S).group(1))
db = lambda a: 20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)
# --- music envelope: ducks under words, breathes in pauses of the narration
G = dict(under=.05, pause=.1, card=.125, tail=.22)  # about 10 dB under the voice; tail opens after the last word
speak = np.zeros(N)
for a, b, _ in words: speak[max(0, int((a - .12) * SR)):int((b + .22) * SR)] = 1
def smooth(x, sec):
    k = max(1, int(sec * SR / 3))
    for _ in range(3):
        c = np.cumsum(np.concatenate([np.full(k, x[0]), x, np.full(k, x[-1])])); x = (c[k:] - c[:-k])[k // 2:k // 2 + N] / k
    return x
def band(a, b, e=.5): return np.clip((T - a + e) / (2 * e), 0, 1) * np.clip((b + e - T) / (2 * e), 0, 1)
env = G['pause'] + (G['under'] - G['pause']) * smooth(speak, .5)
env += (G['card'] - env) * band(10.9, 13.5, .5) * .8
env += (G['tail'] - env) * np.clip((T - 65.3) / 1.0, 0, 1)
env *= np.clip(T / .6, .25, 1) * np.clip((DUR - T) / 1.6, 0, 1) ** .8
rng = np.random.default_rng(7)
def noise(lo, hi):
    f = np.fft.rfft(rng.standard_normal(N)); fr = np.fft.rfftfreq(N, 1 / SR)
    f *= 1 / (1 + (fr / hi) ** 4) * (1 - 1 / (1 + (fr / max(lo, 1)) ** 4)); x = np.fft.irfft(f, N); return x / np.sqrt((x ** 2).mean())
st = lambda m: np.stack([m, m], 1)
fx = np.zeros((N, 2))
city, cafe, wind = fit(load('amb_city.wav')), fit(load('amb_cafe.wav')), fit(load('amb_wind.wav'))
rms = lambda a: a / np.sqrt((a ** 2).mean())
fx += rms(city) * st(.010 * (band(0, 13.3) + band(28.2, 35.2) + band(60.2, 62) + band(64, 69.5)))
fx += rms(cafe) * st(.009 * (band(19.6, 28) + .8 * band(35.3, 42.2) + .5 * band(58.6, 60)))
fx += rms(wind) * st(.008 * (band(13.8, 19.4) + band(42.6, 52.2) + .8 * band(60, 69.5)))
sea = noise(120, 1400) * (.55 + .45 * np.sin(2 * np.pi * T / 2.6)); fx += st(sea * .012 * band(56.8, 58.4, .3))
train = noise(40, 260) * (.7 + .3 * (np.sin(2 * np.pi * T * 3.6) > .8)); fx += st(train * .012 * band(52.5, 54.9, .3))
def step(at, g=.03):
    i = int(at * SR); n = int(.09 * SR)
    if i + n < N: fx[i:i + n] += st(np.sin(2 * np.pi * 95 * np.arange(n) / SR) * np.exp(-np.arange(n) / SR * 55) * g + rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 110) * g * .35)
for a, b, d in [(.3, 3.9, 125 / 170), (8.2, 9.3, 125 / 300), (13.7, 15, 125 / 165), (29.4, 33.6, 125 / 210), (42.6, 43.9, 125 / 170), (44.9, 48.4, .55), (55, 56.6, 125 / 150)]:
    for s in np.arange(a, b, d): step(s)
def whoosh(at, d=.7, g=.02):
    c = np.exp(-((T - at) / (d / 2.6)) ** 2); global fx; fx += st(W * c * g)
W = noise(300, 2600)
for a in (8.0, 10.6, 23.6, 27.2, 51.2, 54.95, 56.75, 58.5): whoosh(a)
v = np.zeros((N, 2)); vo = load('voz.wav'); v[:len(vo)] = vo
fx *= .7
m = fit(load('cancion.wav')) * st(env)
print('voice dB', round(db(np.concatenate([vo[int(a * SR):int(b * SR)] for a, b, _ in words])), 1), 'music under dB', round(db(m[speak > 0]), 1), 'music pause dB', round(db(m[speak == 0]), 1), 'fx dB', round(db(fx), 1))
out = sys.argv[1]
for name, mix in (('con', v + m + fx), ('sin', v + fx)):
    raw = mix.astype('<f4').tobytes()
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', f'{out}/{name}.wav'], input=raw, check=True)
