"""Sound mix for "Por Esos Ojos": voice + authorised music (audio_tiktok.mp3) with word-synced ducking.
Writes public/por-esos-ojos/mezcla.wav (final master, -14 LUFS / -1 dBTP) and prints a voice-vs-music check.
Needs ffmpeg + numpy. Usage: python3 tools/por-esos-ojos/mix.py
"""
import json, re, subprocess, tempfile, wave
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2] / "public" / "por-esos-ojos"
SR = 48000
DUR = 44.65
tmp = Path(tempfile.mkdtemp())

def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *a], check=True)

def read(p):
    with wave.open(str(p)) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
        return x.reshape(-1, w.getnchannels())

# 1) voice: clarity and presence, gentle compression, no pitch/speed change
ff("-i", str(ROOT / "narracion-original.wav"), "-af",
   "highpass=f=85,equalizer=f=250:t=q:w=1.2:g=-2,equalizer=f=3200:t=q:w=1.0:g=2.5,equalizer=f=7500:t=q:w=2:g=-1.5,"
   "acompressor=threshold=-21dB:ratio=2.5:attack=8:release=120:makeup=3,alimiter=limit=0.9:level=false",
   "-ar", str(SR), "-ac", "1", str(tmp / "voz.wav"))
# 2) music: level-matched, carve 1.5-4 kHz for the voice, keep the lows
ff("-i", str(ROOT / "musica-tiktok.mp3"), "-t", str(DUR), "-af",
   "volume=-4.4dB,equalizer=f=2600:t=h:w=2400:g=-4,alimiter=limit=0.9:level=false",
   "-ar", str(SR), "-ac", "2", str(tmp / "musica.wav"))
voice = read(tmp / "voz.wav")[:, 0]
music = read(tmp / "musica.wav")
n = int(DUR * SR)
voice = np.pad(voice, (0, max(0, n - len(voice))))[:n]
music = np.pad(music, ((0, max(0, n - len(music))), (0, 0)))[:n]

# 3) ducking envelope from word timings (speech = words merged across gaps < 0.35 s)
words = json.load(open(ROOT / "narracion.words.json"))
spans = []
for w in words:
    s, e = w["start"] - 0.12, w["end"] + 0.15
    if spans and s - spans[-1][1] < 0.35:
        spans[-1][1] = e
    else:
        spans.append([s, e])
t = np.arange(n) / SR
speech = np.zeros(n)
for s, e in spans:
    speech[(t >= s) & (t <= e)] = 1
# smooth the switch (about 0.3 s ramps, no audible jumps)
k = int(0.3 * SR)
speech = np.convolve(speech, np.ones(k) / k, mode="same")
G_TALK, G_PAUSE = 0.15, 0.31
G_TALK_END = 0.19  # final reflection: a bit more presence (from 37 s)
talk = np.where(t >= 37.0, G_TALK_END, G_TALK)
gain = talk * speech + G_PAUSE * (1 - speech)
last = words[-1]["end"]
gain = np.where(t > last + 0.1, np.minimum(0.35, G_PAUSE + (t - last - 0.1) * 0.5), gain)  # closing: music rises
gain *= np.minimum(1, t / 0.8)  # fade in over the first 0.8 s
gain *= np.clip((DUR - t) / 0.35, 0, 1)  # soft fade out at the very end
mix = music * gain[:, None] * 2.2 + voice[:, None] * 0.89  # 2.2: music normalised level vs voice
pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
with wave.open(str(tmp / "pre.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

# 4) master: two-pass loudnorm to -14 LUFS, -1 dBTP
out = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(tmp / "pre.wav"), "-af", "loudnorm=I=-14:TP=-1:LRA=9:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(re.search(r"\{[^{}]*\}\s*$", out, re.S).group(0))
ff("-i", str(tmp / "pre.wav"), "-af",
   f"loudnorm=I=-14:TP=-1:LRA=9:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true",
   "-ar", str(SR), str(ROOT / "mezcla.wav"))

# 5) intelligibility check: voice vs ducked music during speech, full band and phone band (300-3400 Hz)
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x))
m_d = (music * gain[:, None] * 2.2).mean(1) / 0.89
sp = speech > 0.9
for name, (lo, hi) in {"banda completa": (20, 20000), "altavoz de celular": (300, 3400)}.items():
    v = band(voice, lo, hi)[sp]; mm = band(m_d, lo, hi)[sp]
    print(f"voz sobre musica ({name}): {20*np.log10(np.sqrt(np.mean(v**2))/np.sqrt(np.mean(mm**2))):.1f} dB")
