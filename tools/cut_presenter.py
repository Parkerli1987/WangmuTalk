"""从完整配音里切出数字人要用的音频段：每段补齐到整秒，且不少于 4 秒（海螺等模型的最短时长）。
用法: python3 cut_presenter.py voice.mp3 out_dir 名称:起点:终点 [名称:起点:终点 ...]
例:   python3 cut_presenter.py vo.mp3 cuts D1_开场:0:10.46 D3_金句:52.76:55.08
起止时间从 asr_chunks.py 的输出里读。
"""
import math, os, subprocess, sys

src, out = sys.argv[1:3]
os.makedirs(out, exist_ok=True)
for spec in sys.argv[3:]:
    name, s, e = spec.rsplit(':', 2)
    s, e = max(0.0, float(s) - 0.04), float(e) + 0.08
    tot = max(4, math.ceil(e - s - 1e-6))
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', f'{s}', '-to', f'{e}', '-i', src,
                    '-af', f'afade=t=in:d=0.02,afade=t=out:st={e - s - 0.04}:d=0.04,apad=whole_dur={tot}',
                    '-t', str(tot), '-ar', '44100', '-ac', '1', f'{out}/{name}.wav'], check=True)
    print(f'{name}: 原配音 {s:.2f}–{e:.2f}s → {tot} 秒')
