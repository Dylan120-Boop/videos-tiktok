#!/bin/bash
# Saca los cuadros de a/seq/*.mp4 a sus carpetas (lo contrario de empaca.sh).
set -e;cd "$(dirname "$0")/a/seq"
while read d s n;do
  mkdir -p $d;ffmpeg -nostdin -v error -y -i $d.mp4 -start_number $s -q:v 2 $d/%03d.jpg
  [ $(ls $d/*.jpg | wc -l) -eq $n ] || { echo "faltan cuadros en $d";exit 1; }
done < lista.txt;echo listo
