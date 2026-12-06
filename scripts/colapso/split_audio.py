#!/usr/bin/env python3
"""Colapso — cut the raw dialogue (her 4 lines, then his 5) into 9 clean clips, reorder them into the
interleaved dialogue, build the master voice track and write src/colapso/data/clips.ts.

Usage: python3 scripts/colapso/split_audio.py
Cut points come from `ffmpeg silencedetect -n -40dB d=0.35` on dialogo_crudo.wav (+0.12 s lead-in,
+0.18 s tail so breaths/sighs are kept). Word times come from scripts/colapso/dialogo_words.json
(automatic transcription of the raw file) and are aligned to the script text below.
"""
import difflib, json, os, re, subprocess, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A = os.path.join(ROOT, 'public/colapso/audio')
RAW = os.path.join(A, 'dialogo_crudo.wav')
SR = 48000

# id, speaker, raw start, raw end, gap BEFORE this line in the final dialogue, text
LINES = [
    ('E1', 'ella', 0.00, 2.50, 1.20, 'Dijiste que iba a pasar en cinco minutos.'),
    ('H1', 'el', 15.50, 19.66, 0.50, 'Eso parecía, pero creo que hoy no va a parar.'),
    ('E2', 'ella', 3.42, 6.08, 0.60, 'Oye, ¿estás bien? Te quedaste mirando la nada.'),
    ('H2', 'el', 20.70, 32.06, 0.55, 'Sí, solo pensaba. A veces siento que afuera todo es un caos, como un colapso, pero cuando estoy contigo ni el frío me importa.'),
    ('E3', 'ella', 6.75, 10.30, 0.70, 'Ojalá nunca cambiara esto, ¿no?'),
    ('H3', 'el', 32.85, 40.12, 0.60, 'Ya fue. Si seguimos esperando nos agarra la madrugada. Toma, ponte mi polo para que no te mojes.'),
    ('E4', 'ella', 11.10, 13.42, 0.35, 'No, oye, te vas a enfermar tú.'),
    ('H4', 'el', 40.94, 43.73, 0.35, 'No pasa nada. Anda, corre, yo te cubro.'),
    ('H5', 'el', 44.70, 56.82, 2.00, 'Al final, la lluvia sí pasó. Ese polo nunca volvió. Y lo único que se quedó en colapso fui yo, extrañando a alguien que ya aprendió a vivir sin mí.'),
]
TAIL = 3.0

def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    return re.sub(r'[^a-zñ]', '', ''.join(c for c in w if unicodedata.category(c) != 'Mn'))

def run(*a):
    subprocess.run(a, check=True)

# Decode the raw file once (its WAV header gives a wrong byte rate, which makes ffmpeg's input seeking
# land at twice the requested time), then cut sample-exactly from the decoded copy.
DEC = os.path.join(A, 'clips', '_raw48k.wav')
run('ffmpeg', '-y', '-v', 'error', '-i', RAW, '-ar', str(SR), '-ac', '1', DEC)

words = json.load(open(os.path.join(ROOT, 'scripts/colapso/dialogo_words.json')))
os.makedirs(os.path.join(A, 'clips'), exist_ok=True)
t = 0.0
out = []
inputs = []
for i, (cid, spk, s, e, gap, text) in enumerate(LINES):
    t += gap
    clip = os.path.join(A, 'clips', f'{i + 1:02d}_{cid}.wav')
    d = e - s
    run('ffmpeg', '-y', '-v', 'error', '-i', DEC, '-af', f'atrim=start={s}:duration={d},asetpts=PTS-STARTPTS,'
        f'afade=t=in:d=0.02,afade=t=out:st={d - 0.04:.3f}:d=0.04,aresample={SR}', '-ac', '1', clip)
    # align script tokens to transcribed words in [s, e]
    tok = text.split()
    ww = [w for w in words if w[0] >= s - 0.05 and w[0] < e]
    sm = difflib.SequenceMatcher(None, [norm(x) for x in tok], [norm(w[2]) for w in ww], autojunk=False)
    st = [None] * len(tok); en = [None] * len(tok)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            st[blk.a + k] = ww[blk.b + k][0] - s; en[blk.a + k] = ww[blk.b + k][1] - s
    def fill(arr, lo, hi):
        res = []
        for k, v in enumerate(arr):
            if v is not None: res.append(v); continue
            p = k - 1
            while p >= 0 and arr[p] is None: p -= 1
            n = k + 1
            while n < len(arr) and arr[n] is None: n += 1
            pv = arr[p] if p >= 0 else lo; nv = arr[n] if n < len(arr) else hi
            res.append(pv + (nv - pv) * (k - p) / (n - p))
        return res
    S_ = fill(st, 0.1, d - 0.3); E_ = fill(en, 0.4, d - 0.15)
    out.append({'id': cid, 'speaker': spk, 'from': round(t, 3), 'to': round(t + d, 3), 'rawFrom': s, 'rawTo': e, 'text': text,
                'words': [[round(t + a, 3), round(t + max(b, a + 0.12), 3), w] for a, b, w in zip(S_, E_, tok)]})
    inputs.append((clip, t))
    t += d
total = t + TAIL
# master voice track: clips placed at their offsets (sample-exact, numpy), then loudness-normalised
import numpy as np
buf = np.zeros(int(round(total * SR)) + SR, dtype=np.float32)
for c, off in inputs:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', c, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32)
    o = int(round(off * SR))
    buf[o:o + len(x)] += x
buf = buf[:int(round(total * SR))]
tmp = os.path.join(A, 'clips', '_master.f32')
buf.tofile(tmp)
master = os.path.join(A, 'dialogo.wav')
run('ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', tmp, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:linear=true', '-ar', str(SR), '-ac', '2', master)
os.remove(tmp)
os.remove(DEC)

with open(os.path.join(ROOT, 'src/colapso/data/clips.ts'), 'w') as f:
    f.write('/** Generated by scripts/colapso/split_audio.py — do not edit by hand. Times in seconds. */\n')
    f.write('export type Clip = {id: string; speaker: \'ella\' | \'el\'; from: number; to: number; rawFrom: number; rawTo: number; text: string; words: [number, number, string][]};\n')
    f.write(f'export const TOTAL = {round(total, 3)};\n')
    f.write('export const CLIPS: Clip[] = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')

print(f"{'#':<3}{'línea':<6}{'quién':<6}{'crudo':>15}{'final':>17}{'dur':>7}  texto")
for k, c in enumerate(out):
    print(f"{k + 1:<3}{c['id']:<6}{c['speaker']:<6}{c['rawFrom']:7.2f}-{c['rawTo']:<7.2f}{c['from']:8.2f}-{c['to']:<8.2f}{c['to'] - c['from']:6.2f}  {c['text'][:60]}")
print(f'total {total:.2f} s')

# Rain ambience (generated, no external audio): filtered brown + pink noise, 46 s.
# ffmpeg -f lavfi -i "anoisesrc=color=brown:amplitude=0.6:seed=7:d=46" -f lavfi -i "anoisesrc=color=pink:amplitude=0.25:seed=3:d=46" \
#   -filter_complex "[0]highpass=f=120,lowpass=f=1800[a];[1]highpass=f=2500,lowpass=f=9000,volume=0.5[b];[a][b]amix=inputs=2:normalize=0,aformat=channel_layouts=stereo,aecho=0.6:0.5:31:0.25,loudnorm=I=-20:TP=-3" \
#   -ar 48000 -ac 2 public/colapso/audio/lluvia.wav
