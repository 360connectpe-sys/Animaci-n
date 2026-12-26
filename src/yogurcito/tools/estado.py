"""Builds the 18.50 s status mix from the supplied remix: 0-12.80 + 29.00-34.70, 5 ms crossfade at the join, nothing else touched."""
import wave, numpy as np
w = wave.open('public/yogurcito/audio/remix.wav'); r = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2).astype(float)
i, j, n = round(12.8 * r), round(29.0 * r), round(.005 * r)
k = np.linspace(0, 1, n)[:, None]
out = np.concatenate([a[:i - n], a[i - n:i] * (1 - k) + a[j - n:j] * k, a[j:round(34.7 * r)]])
o = wave.open('public/yogurcito/audio/estado.wav', 'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(r); o.writeframes(out.round().astype('<i2').tobytes()); print(len(out) / r)
