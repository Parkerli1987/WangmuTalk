"""按关键词从 Pexels 搜横屏视频，下载最接近 1920 宽的版本。
用法: python3 pexels_fetch.py out_dir name "query" [n]
需要环境变量 PEXELS_API_KEY
"""
import json, os, sys, urllib.request, urllib.parse

out, name, q = sys.argv[1:4]
n = int(sys.argv[4]) if len(sys.argv) > 4 else 3
key = os.environ['PEXELS_API_KEY']
url = 'https://api.pexels.com/videos/search?' + urllib.parse.urlencode({'query': q, 'orientation': 'landscape', 'per_page': 15, 'size': 'medium'})
req = urllib.request.Request(url, headers={'Authorization': key, 'User-Agent': 'edu-skill'})
data = json.load(urllib.request.urlopen(req))
os.makedirs(out, exist_ok=True)
got = 0
for v in data.get('videos', []):
    if v['duration'] < 5:
        continue
    files = [f for f in v['video_files'] if f.get('width') and f['width'] >= 1280 and f.get('file_type') == 'video/mp4']
    if not files:
        continue
    f = min(files, key=lambda f: abs(f['width'] - 1920))
    path = f'{out}/{name}_{got + 1}.mp4'
    r = urllib.request.Request(f['link'], headers={'User-Agent': 'Mozilla/5.0'})
    open(path, 'wb').write(urllib.request.urlopen(r).read())
    print(path, v['id'], v['duration'], f['width'], v['url'])
    got += 1
    if got >= n:
        break
