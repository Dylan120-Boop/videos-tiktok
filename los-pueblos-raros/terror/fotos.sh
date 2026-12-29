# uso: bash terror/fotos.sh carpeta  -> compila y hace carpeta/h1.jpg, h2.jpg... con dos fotos por toma
set -e; node_modules/.bin/esbuild $1/pelicula.js --bundle --outfile=$1/main.js --log-level=warning; rm -rf $1/sh; for i in 0 1 2 3; do node terror/render.cjs $1 fotos $1/sh 4 $i & done; wait
rm -f $1/h*.jpg; ffmpeg -v error -y -framerate 1 -pattern_type glob -i "$1/sh/*.jpg" -vf scale=300:-1,tile=8x3:padding=4 $1/h%d.jpg; ls $1/h*.jpg
