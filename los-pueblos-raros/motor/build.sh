# uso: bash motor/build.sh carpeta   (junta cabeza + escenas + cola en carpeta/main.js)
# versión de TikTok: TK=1 bash motor/build.sh lluvia  -> tiktok/lluvia/main.js, con el elenco nuevo y el estilo claro
PZ=; head -1 "$1/escenas.js" | grep -q "usa plaza" && PZ=motor2/plaza.js; head -1 "$1/escenas.js" | grep -q "usa plaza y elenco" && PZ="$PZ motor2/elenco.js"
MM=${M:-motor2}; EL=; SAL=$1; ESC=$1/escenas.js; TMP=$MM/_$1.js
# episodio nuevo solo de TikTok: primera línea "// usa plaza y elenco y dante"
if head -1 "$1/escenas.js" | grep -q "y dante"; then EL=$SAL/_elenco.js; { echo "const EPISODIO='$1';"; cat motor2/elenco-tiktok.js; } > $EL; fi
if [ -n "$TK" ]; then
  SAL=tiktok/$1; TMP=$MM/_tk_$1.js; mkdir -p $SAL; ESC=$SAL/_escenas.js; node motor/tiktok.mjs $1 > $ESC || exit 1
  EL=$SAL/_elenco.js; { echo "const EPISODIO='$1';"; [ "$1" = gravedad ] || grep -q "ESTILO" $ESC || echo "const ESTILO='claro';"; cat motor2/elenco-tiktok.js; } > $EL
fi
cat $MM/cabeza.js $MM/cocina.js $MM/comun.js $PZ $EL motor2/calidad.js "$ESC" $MM/cola.js > $TMP && node_modules/.bin/esbuild $TMP --bundle --outfile="$SAL/main.js" --log-level=warning && rm -f $TMP $SAL/_escenas.js $SAL/_elenco.js
