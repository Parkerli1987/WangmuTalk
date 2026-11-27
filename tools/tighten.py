"""压缩配音停顿：超过 max_gap 的静音压到 keep 秒（前后各留一半），可选整体加速。
用法: python3 tighten.py in.mp3 out.wav [keep=0.18] [tempo=1.05]
"""
import sys, subprocess, re
import numpy as np
import soundfile as sf

src, out = sys.argv[1:3]
keep = float(sys.argv[3]) if len(sys.argv) > 3 else 0.18
tempo = float(sys.argv[4]) if len(sys.argv) > 4 else 1.05
tmp = '/tmp/_tight_in.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '1', '-ar', '44100', tmp], check=True)
log = subprocess.run(['ffmpeg', '-i', tmp, '-af', 'silencedetect=noise=-40dB:d=0.2', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
a, sr = sf.read(tmp, dtype='float32')
pieces, cur = [], 0
for s, e in zip(st, en):
    if e - s <= keep:
        continue
    cut_a = s + keep / 2
    cut_b = e - keep / 2
    pieces.append(a[int(cur * sr):int(cut_a * sr)])
    cur = cut_b
pieces.append(a[int(cur * sr):])
y = np.concatenate(pieces)
sf.write('/tmp/_tight_mid.wav', y, sr)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_tight_mid.wav', '-af', f'atempo={tempo}', '-ar', '44100', out], check=True)
d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout)
print(f'原长 {len(a)/sr:.1f}s → 去停顿 {len(y)/sr:.1f}s → 加速后 {d:.1f}s')
