#!/usr/bin/env bash
# Corta los clips del recorrido en cuadros para el scroll (240 en total).
# Uso: ./frames.sh src/v1.mp4:90 src/v2.mp4:90 src/v3t.mp4:60   (archivo:cuadros)
set -euo pipefail
cd "$(dirname "$0")"
OUT=site/frames
rm -rf "$OUT" && mkdir -p "$OUT"
n=0
for arg in "$@"; do
  v=${arg%:*}; c=${arg##*:}
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$v")
  tmp=$(mktemp -d)
  # c cuadros repartidos en todo el clip, 1600px de ancho
  ffmpeg -v error -i "$v" -vf "fps=$c/$d,scale=1600:-2" -frames:v "$c" -c:v libwebp -quality 74 "$tmp/%03d.webp"
  for f in "$tmp"/*.webp; do n=$((n+1)); mv "$f" "$OUT/f$(printf %03d $n).webp"; done
  rm -rf "$tmp"
done
echo "$n cuadros en $OUT ($(du -sh $OUT | cut -f1))"
[ "$n" -eq 240 ] || { echo "se esperaban 240 cuadros" >&2; exit 1; }
