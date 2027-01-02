# uso: bash motor/build.sh carpeta   (junta cabeza + escenas + cola en carpeta/main.js)
PZ=; head -1 "$1/escenas.js" | grep -q "usa plaza" && PZ=motor2/plaza.js; head -1 "$1/escenas.js" | grep -q "usa plaza y elenco" && PZ="$PZ motor2/elenco.js"
cat ${M:-motor2}/cabeza.js ${M:-motor2}/cocina.js ${M:-motor2}/comun.js $PZ motor2/calidad.js "$1/escenas.js" ${M:-motor2}/cola.js > ${M:-motor2}/_$1.js && node_modules/.bin/esbuild ${M:-motor2}/_$1.js --bundle --outfile="$1/main.js" --log-level=warning && rm ${M:-motor2}/_$1.js
