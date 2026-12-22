#!/usr/bin/env bash
# Une segmentos y monta UNA vez la mezcla. Uso: master.sh <carpeta_segmentos> <mezcla.wav> <salida>
set -euo pipefail
O=$1; A=$2; OUT=$3; mkdir -p "$OUT"
ls "$O"/seg_*.mp4 | grep -v tmp | sort | sed "s/.*/file '&'/" > "$O/lista.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$O/lista.txt" -i "$A" -map 0:v -map 1:a -frames:v 22857 \
  -c:v libx264 -preset fast -tune animation -profile:v high -b:v 20M -minrate 18M -maxrate 25M -bufsize 40M -x264-params "nal-hrd=vbr:keyint=120" \
  -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv \
  -c:a aac -b:a 320k -ar 48000 -ac 2 -movflags +faststart "$OUT/TODO_EN_2D_EP01.mp4"
