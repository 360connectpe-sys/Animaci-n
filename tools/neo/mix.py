"""Mix for Neo Roneo: narration (unchanged WAV, level only) + music with word-synced ducking.
Output: public/neo/mezcla.wav at -14 LUFS / -1.5 dBTP. Needs ffmpeg + numpy.
Usage: python3 tools/neo/mix.py [salida.wav] [ganancia_musica_dB] [TP]
  (sin argumentos = mezcla V1; V2: public/neo2/mezcla.wav 3 -2)
"""
import json, re, subprocess, sys, tempfile, wave
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2] / "public" / "neo"
SR, DUR = 48000, 61.27
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "mezcla.wav"
MUSIC_DB = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
TP = sys.argv[3] if len(sys.argv) > 3 else "-1.5"
tmp = Path(tempfile.mkdtemp())
ff = lambda *a: subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *a], check=True)

def read(p):
    with wave.open(str(p)) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
        return x.reshape(-1, w.getnchannels())

ff("-i", str(ROOT / "narracion-original.wav"), "-ar", str(SR), "-ac", "1", str(tmp / "voz.wav"))
# music: carve 1.5-4 kHz for the voice, limit peaks (the file peaks above 0 dBFS)
ff("-i", str(ROOT / "musica.mp3"), "-af", "volume=-3dB,equalizer=f=2600:t=h:w=2400:g=-4,alimiter=limit=0.9:level=false",
   "-ar", str(SR), "-ac", "2", str(tmp / "musica.wav"))
voice = read(tmp / "voz.wav")[:, 0]
music = read(tmp / "musica.wav")
n = int(DUR * SR)
voice = np.pad(voice, (0, max(0, n - len(voice))))[:n]
music = np.pad(music, ((0, max(0, n - len(music))), (0, 0)))[:n]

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
k = int(0.3 * SR)
speech = np.convolve(speech, np.ones(k) / k, mode="same")
G_TALK, G_PAUSE = 0.6 * 10 ** (MUSIC_DB / 20), 0.85 * 10 ** (MUSIC_DB / 20)
gain = G_TALK * speech + G_PAUSE * (1 - speech)
gain *= np.minimum(1, t / 0.8)                 # entry
music_end = 59.6                               # the song file ends here: fade before it stops
gain *= np.clip((music_end - t) / 1.2, 0, 1)
VOICE_GAIN = 10 ** (9 / 20)                    # level only (+9 dB): the WAV is very quiet at -24.8 LUFS
mix = music * gain[:, None] + voice[:, None] * VOICE_GAIN
pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
with wave.open(str(tmp / "pre.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
out = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(tmp / "pre.wav"), "-af", f"loudnorm=I=-14:TP={TP}:LRA=9:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(re.search(r"\{[^{}]*\}\s*$", out, re.S).group(0))
ff("-i", str(tmp / "pre.wav"), "-af", f"loudnorm=I=-14:TP={TP}:LRA=9:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true",
   "-ar", str(SR), str(OUT))

def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x))
md = (music * gain[:, None]).mean(1)
sp = speech > 0.9
for name, (lo, hi) in {"banda completa": (20, 20000), "altavoz de celular": (300, 3400)}.items():
    v = band(voice * VOICE_GAIN, lo, hi)[sp]; mm = band(md, lo, hi)[sp]
    print(f"voz sobre musica ({name}): {20*np.log10(np.sqrt(np.mean(v**2))/np.sqrt(np.mean(mm**2))):.1f} dB")
