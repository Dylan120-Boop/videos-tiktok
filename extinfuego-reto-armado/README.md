# Extinfuego: ¿quién arma más rápido un extintor?

Video vertical 1080×1920 a 30 fps, 55,6 s. Archivo final: `reto-armado.mp4`.

David y don Alberto compiten para ver quién arma primero un extintor. Gana don Alberto; David termina más de 20 segundos después. De premio pide "aumento y churrasco" y el video cierra con la "solicitud de premio: en revisión" y la pregunta "¿Se ganó el churrasco? Comenta SÍ o REVANCHA".

Cómo está armado:

- Gancho con el título y tres destellos de la carrera, placas de "Jugador 1" y "Jugador 2", pantalla de VS y cuenta 3-2-1-¡YA! estilo juego de pelea (diseño y voz propios).
- La carrera va a velocidad real, con cortes al pulso de la música y un marcador con dos barras de avance.
- La aclaratoria de la presentadora ("este reto es una dinámica interna…") va como voz en off sobre la carrera, sin los titubeos. Mientras habla de seguridad aparece "No desarmes tu extintor en casa".
- Memes: "Los nervios de la competencia" con cuadro congelado y lupa, "Don Alberto esperando a David:", cámara rápida x5 con un solo "FAHHH" bajito, y caja registradora y parrilla en el remate.
- Música y efectos generados con ElevenLabs; el "fa" es el sonido que pasó Dylan.

## Texto para TikTok

> Puse a competir a David y a don Alberto: ¿quién arma más rápido un extintor? 🧯⏱️ El ganador pidió su premio y no fue poco 😅 ¿Se lo damos? Comenta SÍ o REVANCHA.
> ⚠️ Es una dinámica interna entre compañeros. No desarmes tu extintor en casa.
> 📲 +591 67752337
> #Extinfuego #Extintores #SantaCruz #Bolivia #SeguridadContraIncendios #Reto #Churrasco

## Rehacer

El crudo (`5037bc78-1231.mp4`, 100,75 s, 25 MB) no está en git.

1. `python3 cortar.py <crudo> tmp`: corta según `plan.py`, arma `tmp/base.mkv` (solo video) y escribe `tmp/tiempos.json` y `tiempos.js`.
2. `node capa.js cuadros tmp/png`: dibuja los gráficos (`capa.html`) con fondo transparente. Para ver muestras: `node capa.js tira hoja.jpg tmp/base.mkv 1 12 42`. Para rehacer solo un tramo: `node capa.js cuadros tmp/png 1380 1416`.
3. `python3 mezcla.py <crudo> tmp/tiempos.json tmp/mix.wav` y `ffmpeg -i tmp/mix.wav -af "loudnorm=I=-13:TP=-2:LRA=11,aresample=44100,alimiter=limit=0.75:level=false" tmp/mix-n.wav`.
4. `ffmpeg -i tmp/base.mkv -framerate 30 -i tmp/png/%05d.png -i tmp/mix-n.wav -filter_complex "[0:v][1:v]overlay=format=auto,format=yuv420p[v]" -map "[v]" -map 2:a -c:v libx264 -crf 21 -maxrate 4.5M -bufsize 9M -preset medium -c:a aac -b:a 160k -t 55.6 -movflags +faststart reto-armado.mp4`

Todos los tiempos salen de `plan.py`: los gráficos y la mezcla leen las marcas de ahí, así que al cambiar un corte se mueven solos. La música va a 120 pulsos por minuto y desde el ¡YA! los tramos duran múltiplos de 0,5 s; conviene mantenerlo para que los cortes sigan cayendo en el pulso.

## Para confirmar

- Los nombres "David" y "don Alberto" están escritos como se oyen.
- Los pasos del marcador (tubo sifón, válvula, seguro y precinto, manguera) y su orden los puse por lo que se ve. Las barras son ilustrativas, no una medición.
- No hay cronómetro ni tiempos oficiales porque la cámara se cortó varias veces durante la carrera. Lo único que sostiene el crudo es que David termina por lo menos 20 segundos después de don Alberto.
- Quedó afuera la charla de los segundos 82 a 95 ("está sin presión… vino el cliente de afuera a probar"): no tiene que ver con el reto y un extintor "sin presión" se puede malinterpretar.
- "Los nervios de la competencia" es por el momento en que David saca la válvula y voltea el cilindro. Conviene que David esté de acuerdo con el chiste.
- La marca suena poco clara cuando la presentadora dice "dentro de Extinfuego"; el subtítulo lo aclara.
