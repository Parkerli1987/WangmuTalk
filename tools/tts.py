"""按句合成临时配音：输出 voice.wav 和 timing.json（每句起止秒）。
用法: python3 tts.py script.json model_dir vocoder.onnx out_dir [speed]
"""
import json, sys, os
import numpy as np
import sherpa_onnx
import soundfile as sf

script, mdir, voc, out = sys.argv[1:5]
speed = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
cfg = sherpa_onnx.OfflineTtsConfig(
    model=sherpa_onnx.OfflineTtsModelConfig(
        matcha=sherpa_onnx.OfflineTtsMatchaModelConfig(
            acoustic_model=f"{mdir}/model-steps-3.onnx", vocoder=voc,
            lexicon=f"{mdir}/lexicon.txt", tokens=f"{mdir}/tokens.txt", dict_dir=f"{mdir}/dict"),
        num_threads=4),
    rule_fsts=f"{mdir}/phone.fst,{mdir}/date.fst,{mdir}/number.fst",
)
tts = sherpa_onnx.OfflineTts(cfg)
lines = json.load(open(script))
os.makedirs(out, exist_ok=True)
GAP = 0.28
LEAD = 0.4
chunks, t, timing, sr = [], LEAD, [], None
for ln in lines:
    a = tts.generate(ln["text"], sid=0, speed=speed)
    sr = a.sample_rate
    s = np.array(a.samples, dtype=np.float32)
    # 修剪首尾静音
    idx = np.where(np.abs(s) > 0.01)[0]
    if len(idx): s = s[max(0, idx[0] - int(0.03 * sr)): idx[-1] + int(0.06 * sr)]
    d = len(s) / sr
    timing.append({**ln, "start": round(t, 3), "end": round(t + d, 3)})
    chunks += [s, np.zeros(int(GAP * sr), dtype=np.float32)]
    t += d + GAP
audio = np.concatenate([np.zeros(int(LEAD * sr), dtype=np.float32)] + chunks + [np.zeros(int(0.8 * sr), dtype=np.float32)])
sf.write(f"{out}/voice.wav", audio, sr)
json.dump({"duration": round(len(audio) / sr, 3), "lines": timing}, open(f"{out}/timing.json", "w"), ensure_ascii=False, indent=1)
print("total", round(len(audio) / sr, 2))
for x in timing: print(x["id"], x["start"], x["end"])
