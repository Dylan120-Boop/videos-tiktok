#!/bin/bash
# Junta cada carpeta de cuadros de a/seq en un mp4 casi sin pérdida y anota nombre, primer número y cantidad en a/seq/lista.txt.
set -e;cd "$(dirname "$0")/a/seq";: > lista.txt
for d in $(find . -name '*.jpg' -printf '%h\n' | sort -u | sed 's|^\./||');do
  n=$(ls $d/*.jpg | wc -l);f=$(ls $d/*.jpg | head -1);s=$((10#$(basename $f .jpg)))
  [ -f $d.json ] && q=10 || q=17   # tomas de la página: casi sin pérdida; metraje: un poco más liviano
  ffmpeg -nostdin -v error -y -framerate 30 -start_number $s -i $d/%03d.jpg -c:v libx264 -crf $q -preset slow -pix_fmt yuv444p $d.mp4
  echo "$d $s $n" >> lista.txt
done;du -ch $(cut -d' ' -f1 lista.txt | sed 's/$/.mp4/') | tail -1
