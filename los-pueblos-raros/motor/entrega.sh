# uso: bash motor/entrega.sh carpeta salida.mp4   (une, mide y hace una hoja de 40 fotos en carpeta/final.jpg)
bash motor/unir.sh $1 $1/audio.flac $2
ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets,width,height:format=duration,size -of csv=p=0 $2
ffmpeg -nostats -hide_banner -i $2 -af ebur128=peak=true:framelog=quiet -vn -f null - 2>&1 | grep -E "I:|Peak:"
ffmpeg -hide_banner -nostats -i $2 -vf scale=108:-1,blackdetect=d=0.3:pix_th=0.06 -an -f null - 2>&1 | grep black_start
D=$(tr -dc 0-9. < $1/dur.json); ffmpeg -v error -y -i $2 -vf "fps=40/$D,scale=200:-1,tile=10x4" -frames:v 1 $1/final.jpg
