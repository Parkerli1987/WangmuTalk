#!/usr/bin/env bash
# 分段渲染 Remotion 合成，再无损拼接、配上音轨。长片（2 分钟以上、画面里同时播多段实拍）一次渲染容易内存溢出。
# 用法: render_chunks.sh <remotion目录> <合成ID> <总帧数> <输出mp4> [配音文件] [每段帧数=600]
# 本地有 Chrome 时可不设；云端环境可用 CHROME=/path/to/chrome-headless-shell 指定浏览器。
set -euo pipefail
PROJ=$1; COMP=$2; TOTAL=$3; OUT=$4; VOICE=${5:-}; STEP=${6:-600}
BROWSER_ARG=()
[ -n "${CHROME:-}" ] && BROWSER_ARG=(--browser-executable="$CHROME")
OUT=$(realpath -m "$OUT")
TMP=$(mktemp -d)
cd "$PROJ"
i=0; s=0
while [ $s -lt $TOTAL ]; do
  e=$(( s + STEP - 1 )); [ $e -ge $TOTAL ] && e=$(( TOTAL - 1 ))
  f=$(printf "%s/part_%03d.mp4" "$TMP" $i)
  npx remotion render src/index.ts "$COMP" "$f" --frames=$s-$e "${BROWSER_ARG[@]}" --crf=20 --concurrency=1 \
    --offthreadvideo-cache-size-in-bytes=268435456 --muted > "$TMP/log_$i.txt" 2>&1 || { echo "第 $i 段失败"; tail -5 "$TMP/log_$i.txt"; exit 1; }
  echo "file '$f'" >> "$TMP/list.txt"
  echo "第 $i 段完成：帧 $s–$e"
  i=$(( i + 1 )); s=$(( e + 1 ))
done
ffmpeg -nostdin -v error -y -f concat -safe 0 -i "$TMP/list.txt" -c copy "$TMP/video.mp4"
if [ -n "$VOICE" ]; then
  ffmpeg -nostdin -v error -y -i "$TMP/video.mp4" -i "$VOICE" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$OUT"
else
  mv "$TMP/video.mp4" "$OUT"
fi
echo "完成：$OUT"
