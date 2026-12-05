"""Procedural, royalty-free sound effects for "Por Esos Ojos" (numpy only). Writes MP3s to public/por-esos-ojos/sfx/."""
import subprocess, wave
from pathlib import Path
import numpy as np

SR = 48000
OUT = Path(__file__).resolve().parents[2] / "public" / "por-esos-ojos" / "sfx"
rng = np.random.default_rng(4)

def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x))

def save(name, x):
    x = 0.89 * x / (np.max(np.abs(x)) or 1)
    pcm = (np.stack([x, x], 1) * 32767).astype(np.int16)
    wav = OUT / f"{name}.wav"
    with wave.open(str(wav), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-b:a", "160k", str(OUT / f"{name}.mp3")], check=True)
    wav.unlink()

def fade(x, a=0.5, b=0.5):
    n = len(x); t = np.arange(n) / SR
    return x * np.minimum(1, t / a) * np.minimum(1, (n / SR - t) / b)

n = int(46 * SR)
city = band(rng.normal(size=n), 60, 700) * 0.6 + band(rng.normal(size=n), 700, 3000) * 0.08
t = np.arange(n) / SR
city *= 0.8 + 0.2 * np.sin(2 * np.pi * 0.07 * t)
save("ciudad", fade(city, 1, 1))

wind = band(rng.normal(size=n), 150, 1200) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t) * np.sin(2 * np.pi * 0.05 * t + 1))
save("viento", fade(wind, 1.5, 1.5))

def coin():
    L = int(0.5 * SR); tt = np.arange(L) / SR
    s = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, d in [(3150, 9), (4720, 12), (6230, 16)])
    return s * 0.5
save("moneda", coin())

L = int(0.25 * SR); tt = np.arange(L) / SR
save("paso", np.sin(2 * np.pi * 80 * tt) * np.exp(-tt * 30) * 0.8 + band(rng.normal(size=L), 1500, 6000) * np.exp(-tt * 40) * 0.3)
L = int(0.7 * SR); tt = np.arange(L) / SR
save("puerta", band(rng.normal(size=L), 80, 600) * np.exp(-tt * 6) + np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 12))
L = int(0.6 * SR); tt = np.arange(L) / SR
save("ropa", band(rng.normal(size=L), 900, 5000) * np.sin(np.pi * tt / 0.6) ** 2 * 0.6)
L = int(1.4 * SR); tt = np.arange(L) / SR
save("transicion", band(rng.normal(size=L), 200, 4000) * np.sin(np.pi * tt / 1.4) ** 3 + np.sin(2 * np.pi * 45 * tt) * np.exp(-((tt - 1.0) * 6) ** 2) * 0.6)
L = int(2.0 * SR); tt = np.arange(L) / SR
save("brillo", sum(np.sin(2 * np.pi * f * tt) for f in (1046, 1318, 1568, 2093)) * np.exp(-tt * 1.6) * np.minimum(1, tt / 0.05) * 0.3)
print("ok")
