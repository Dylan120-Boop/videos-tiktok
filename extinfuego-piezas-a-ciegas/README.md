# Extinfuego: adivinan las piezas del extintor a ciegas

Video vertical 1080×1920 a 30 fps, 55 s. Archivo final: `piezas-a-ciegas.mp4`.

Dos técnicos con los ojos vendados reciben la misma pieza y tienen que decir qué es. Son 7 piezas: vástago de la válvula, manómetro, O-ring, manguera, tubo sifón, válvula de CO₂ y la llave del gabinete de hidrantes. Gana don Alberto, y el premio resulta ser una bolsa vacía: "Me siento engañado".

Versión con memes: cuenta 3-2-1-¡YA! estilo juego de pelea (diseño y voz propios), "FAHHH" 2 veces cuando se tardan (sonido que pasó Dylan), 💀, "cargando respuesta…", "¡Objeción!", 💸 y violín triste en el remate. Los demás sonidos se generaron con ElevenLabs.

## Texto para TikTok

> Puse a competir a mis trabajadores: tenían que adivinar las piezas del extintor con los ojos vendados 🙈🧯 El premio… mejor mírenlo hasta el final 😅 ¿Tú cuántas adivinabas? Comenta del 1 al 7.
> 📲 +591 67752337
> #Extinfuego #Extintores #SantaCruz #Bolivia #SeguridadContraIncendios #Reto #ACiegas

## Rehacer

Los 6 clips crudos (`*-1230.mov`) no están en git porque pesan 83 MB.

1. `python3 cortar.py <carpeta de los .mov> tmp`: corta los silencios y arma `tmp/base.mkv`. La lista de cortes está arriba del archivo.
2. `node capa.js cuadros tmp/png`: dibuja los gráficos (`capa.html`) con fondo transparente. Para ver muestras: `node capa.js tira hoja.jpg tmp/base.mkv 1 12 42`.
3. `python3 mezcla.py tmp/base.mkv tmp/mix.wav` y `ffmpeg -i tmp/mix.wav -af "loudnorm=I=-14:TP=-2:LRA=11,aresample=44100,alimiter=limit=0.75:level=false" -ar 44100 tmp/mix-n.wav`.
4. `ffmpeg -i tmp/base.mkv -framerate 30 -i tmp/png/%05d.png -i tmp/mix-n.wav -filter_complex "[0:v][1:v]overlay=format=auto,format=yuv420p[v]" -map "[v]" -map 2:a -c:v libx264 -crf 21 -maxrate 4.5M -bufsize 9M -preset medium -c:a aac -b:a 160k -t 55.33 -movflags +faststart piezas-a-ciegas.mp4`

Si cambian los cortes en `cortar.py`, hay que mover los tiempos de `capa.html` (`PZ`, `SUB`) y de `mezcla.py`. `INS` (en los dos) son las esperas agregadas para la cuenta y el primer FAHHH; los tiempos escritos son los de antes de agregarlas.

## Para confirmar

- Los nombres de las piezas, sobre todo "llave del gabinete de hidrantes" (en el video dicen "llave de la caja de los hidrantes").
- En "Me siento engañado" la cámara original apuntaba al piso; puse la toma de su cara mirando la bolsa con ese audio.
