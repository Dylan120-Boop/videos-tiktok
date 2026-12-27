# uso: bash motor/unir.sh carpeta audio.wav salida.mp4
ls $1/seg*.mp4 | sed "s#$1/#file '#;s#\$#'#" > $1/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $1/l.txt -i $2 -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $3
