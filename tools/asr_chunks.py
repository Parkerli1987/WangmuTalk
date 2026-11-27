"""按静音切块并逐块识别，打印每块起止时间和文字。
用法: python3 asr_chunks.py audio.wav model_dir
"""
import sys, subprocess, re
import numpy as np
import soundfile as sf
import sherpa_onnx

wav, mdir = sys.argv[1:3]
out = subprocess.run(['ffmpeg', '-i', wav, '-af', 'silencedetect=noise=-38dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True).stderr
starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]
ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
audio, sr = sf.read(wav, dtype='float32')
if audio.ndim > 1: audio = audio.mean(axis=1)
dur = len(audio) / sr
# 有声段 = 上一段静音结束 → 下一段静音开始
bounds = []
cur = 0.0
for s, e in zip(starts, ends):
    if s > cur + 0.05: bounds.append((cur, s))
    cur = e
if dur > cur + 0.05: bounds.append((cur, dur))
rec = sherpa_onnx.OfflineRecognizer.from_paraformer(paraformer=f'{mdir}/model.int8.onnx', tokens=f'{mdir}/tokens.txt', num_threads=4)
for a, b in bounds:
    st = rec.create_stream()
    st.accept_waveform(sr, audio[int(a * sr):int(b * sr)])
    rec.decode_stream(st)
    print(f'{a:6.2f} {b:6.2f}  {st.result.text}')
