"""Audio analysis for the lyric-experience format: python3 analyze.py song.wav out.json end_seconds
Writes per-frame (60 fps) bass / mid / high / level / beat pulse, 28 spectrum bars and the beat times. Needs numpy + ffmpeg."""
import json, subprocess, sys
import numpy as np
src, out, end = sys.argv[1], sys.argv[2], float(sys.argv[3])
SR, FPS, N = 48000, 60, 4096
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, '<f4')
n = int(end * FPS); hop = SR // FPS; win = np.hanning(N); pad = np.concatenate([np.zeros(N // 2), a, np.zeros(N)])
F = np.array([np.abs(np.fft.rfft(pad[i * hop:i * hop + N] * win)) for i in range(n)]); fr = np.fft.rfftfreq(N, 1 / SR)
def band(lo, hi):
    x = np.log1p(F[:, (fr >= lo) & (fr < hi)].mean(1)); x = (x - np.percentile(x, 3)) / (np.percentile(x, 99) - np.percentile(x, 3)); return np.clip(x, 0, 1)
def decay(x, k):
    y = x.copy()
    for i in range(1, n): y[i] = max(x[i], y[i - 1] * k)
    return y
b, m, h = decay(band(30, 140), .9), decay(band(300, 2000), .9), decay(band(4000, 12000), .86)
lev = np.array([np.sqrt((a[max(0, i * hop - 1200):i * hop + 1200] ** 2).mean()) for i in range(n)]); lev = np.clip(lev / np.percentile(lev, 98), 0, 1)
raw = np.log1p(F[:, (fr > 30) & (fr < 160)] * 4).sum(1) + .5 * np.log1p(F[:, (fr > 1500) & (fr < 6000)]).sum(1) / 10
on = np.maximum(0, np.diff(raw, prepend=raw[0])); on /= np.percentile(on, 99)
best = (0, 0, 0)
lo, hi = (float(x) for x in sys.argv[4:6]) if len(sys.argv) > 5 else (80, 125)
for bpm in np.arange(lo, hi, .1):
    T = 60 / bpm * FPS
    for ph in np.arange(0, T, 1):
        idx = np.round(np.arange(ph, n - 2, T)).astype(int); s = np.maximum(np.maximum(on[idx], on[np.maximum(idx - 1, 0)]), on[idx + 1]).mean()
        if s > best[0]: best = (s, bpm, ph)
s, bpm, ph = best; beats = np.arange(ph, n, 60 / bpm * FPS) / FPS
pulse = np.zeros(n)
for i in range(n):
    if 0 < i < n - 1 and on[i] > .45 and on[i] >= on[i - 1] and on[i] >= on[i + 1]: pulse[i] = min(1, on[i])
pulse = decay(pulse, .88)
edges = np.geomspace(60, 9000, 29); bars = np.stack([decay(band(edges[i], max(edges[i + 1], edges[i] + 14)), .88) for i in range(28)], 1)
q = lambda x: np.round(x * 99).astype(int).tolist()
json.dump(dict(fps=FPS, end=end, bpm=round(float(bpm), 1), beats=[round(float(x), 3) for x in beats], bass=q(b), mid=q(m), high=q(h), level=q(lev), pulse=q(pulse), bars=q(bars)), open(out, 'w'), separators=(',', ':'))
print('bpm', bpm, 'score', round(s, 2), 'phase', ph / FPS); print('beats', [round(float(x), 2) for x in beats])
print('peaks', [round(i / FPS, 2) for i in range(1, n - 1) if on[i] > .6 and on[i] >= on[i - 1] and on[i] > on[i + 1]])
