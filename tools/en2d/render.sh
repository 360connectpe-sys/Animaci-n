#!/usr/bin/env bash
# Render por segmentos contiguos y reanudable. Uso: render.sh <bundle> <carpeta_segmentos> [cuadros_por_segmento]
set -euo pipefail
B=$1; O=$2; N=${3:-1200}; TOTAL=22857; mkdir -p "$O"
for ((a=0; a<TOTAL; a+=N)); do
  b=$((a+N-1)); ((b>=TOTAL)) && b=$((TOTAL-1))
  f=$(printf '%s/seg_%05d_%05d.mp4' "$O" $a $b)
  [ -s "$f" ] && continue
  npx remotion render "$B" EP01 "${f%.mp4}.tmp.mp4" --frames=$a-$b --concurrency "${CONC:-4}" --image-format jpeg --jpeg-quality 95 \
    --color-space bt709 --pixel-format yuv420p --crf 11 --x264-preset veryfast --muted --log error
  n=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "${f%.mp4}.tmp.mp4")
  [ "$n" = $((b-a+1)) ] || { echo "FALLO $f: $n cuadros"; exit 1; }
  mv "${f%.mp4}.tmp.mp4" "$f"; echo "$(date +%T) $f $n"
done
echo COMPLETO
