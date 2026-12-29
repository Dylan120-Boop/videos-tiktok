# Historias de terror por partes
Mismo formato que las cuentas de historias con votación; guion, personajes, monstruos e imágenes son propios.

Archivos: `gente.js` (personas; ojos, boca o nariz en 0 las borran), `monstruo.js` (cobrador), `bus.js` (escenario, letrero, timbre, boleto), `motor.js` (cámara, subtítulos, tarjetas A/B, portada).

Una parte, de principio a fin (desde `los-pueblos-raros/`, después de `npm i`):
1. Voz en `carpeta/voz2.wav`, tiempos `[palabra,inicio,fin]` en `w.json` y duración en `dur.json`.
2. Tomas en `carpeta/pelicula.js`: `S(en('frase'),(u,t,d)=>...)`, una cada 2 o 3 s.
3. `bash terror/fotos.sh carpeta`: hojas h1 a h4 para revisar. Nada claro debajo del subtítulo.
4. `node carpeta/audio.mjs && bash cobrador1/mezcla.sh 1 .8`: música, efectos y susurros.
5. `node terror/grabar.cjs carpeta 4`: graba (unos 13 minutos por 92 s). Repite solo los tramos que falten.
6. `bash motor/unir.sh carpeta carpeta/audio.wav salida.mp4`.
7. `node terror/render.cjs carpeta portada salida.jpg "PARTE 2" "EL COBRADOR"`.
