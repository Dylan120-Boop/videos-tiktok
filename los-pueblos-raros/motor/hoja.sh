# uso: bash motor/hoja.sh carpeta columnasxfilas  -> carpeta/hoja.jpg
ls $1/sh/*.jpg | sed "s#.*#file '&'\nduration 1#" > hoja.txt; ffmpeg -v error -y -f concat -safe 0 -i hoja.txt -vf "scale=${3:-300}:-1,tile=$2" -fps_mode passthrough -frames:v 1 -update 1 $1/hoja.jpg; rm hoja.txt
