# Día 43 hasta que Papingo Maminga me responda: Extinfuego

Video vertical 1080×1920 a 30 fps, 83 s, con la voz de Dylan. Archivo final: `dia43-extinfuego.mp4`.

Sigue la serie: el día 42 terminó con "Mañana, día 43". Estaba haciendo la página del Chico Fresa, se me empezó a quemar la casa, el extintor era de Extinfuego y, como no tenían página, les hice una. El video no dice que trabajo con ellos ni cierra con su WhatsApp, para que no parezca publicidad pagada.

La página está en el repo `pixel-demos`, carpeta `extinfuego/`. Una vez en `main` queda en https://dylan120-boop.github.io/pixel-demos/extinfuego/

## Texto para TikTok

> Día 43 hasta que @Papingo Maminga me responda 🔥 Estaba haciendo la página del Chico Fresa… y se me empezó a quemar la casa 😅 Agarré el extintor, vi la marca y los busqué: más de 20 años y sin página web. Así que les hice una: apagás el fuego con el dedo, elegís qué querés proteger, revisás el manómetro y armás tu cotización por WhatsApp. Eso sí: no toqués el botón rojo. Chico Fresa, mañana sin falta 🍓 ¿Tu negocio tampoco tiene página? 📲 7611 3430
> #papingomaminga #santacruzbolivia #paginaweb #diseñoweb #extintores #extinfuego #dia43

## Escenas

1. "Día 43 hasta que Papingo Maminga me responda", sobre brasas.
2. Escribo la página del Chico Fresa. Empieza a salir humo y suena la alarma.
3. "¡Se me estaba quemando la casa!", con fuego real.
4. El extintor. El polvo tapa todo y, cuando se va, aparece la marca.
5. Los busco: más de 20 años, Santa Cruz, La Paz y Cochabamba. Su página: "Página no encontrada".
6. "Perdón, Chico Fresa": una nota que dice "mañana sin falta" y paso al código de Extinfuego.
7. Estudio la marca con un muro de fotos. No venden solo extintores: tienen tres líneas.
8. Extintores para casa, auto y empresa.
9. Hidrantes: mangueras, válvulas y gabinetes, y la red contra incendios del túnel Incahuasi (1.200 m).
10. Servicios: recarga (el manómetro), mantenimiento y capacitación con fuego real.
11. El rojo de sus extintores, el azul de sus uniformes y el logo: una mano dentro del fuego que dice "alto".
12. Sus videos, en un muro que entra al teléfono.
13. La página en el celular: apagar el fuego con el dedo, elegir qué proteger, mover el manómetro, la cotización que llega a WhatsApp y el botón "No tocar".
14. ¿En qué les ayuda? El cliente ya sabe qué extintor necesita y el pedido les llega armado.
15. Cierre: "Papingo Maminga… sigo esperando. Mañana, día 44: el Chico Fresa". El sticker del Chico Fresa se prende fuego y lo apaga el polvo.

## Rehacer

Desde `video/`:

1. `bash desempaca.sh`: saca los cuadros de `a/seq/*.mp4` a carpetas (`a/seq/hero/000.jpg`…). En git van los mp4 para no subir miles de jpg.
2. `node capturar.js <ruta a pixel-demos/extinfuego> [toma…]`: vuelve a grabar la página en el teléfono. Este video usa las tomas `hero tabs manometro cotiza notocar`. Solo hace falta si cambia la página; después `bash empaca.sh`.
3. `node render.js tira hoja.jpg 1 5 9` para ver muestras y `node render.js video mudo.mp4` para el video entero.
4. `python3 mezcla.py mix.wav`, después
   `ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 44100 mix-n.wav` y
   `ffmpeg -i mudo.mp4 -i mix-n.wav -map 0:v -map 1:a -c:v libx264 -crf 23 -maxrate 3.6M -bufsize 7M -preset slow -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart ../dia43-extinfuego.mp4` (unos 30 MB, para que baje rápido al celular).

La voz sale de `guion-elevenlabs.txt` (voz clonada de Dylan, ElevenLabs, `eleven_v4`, con tiempos por palabra). `voz.mp3` y `palabras.json` ya vienen ajustados: `ajusta-voz.py` acorta las pausas largas a 0,3 s y acelera la voz 5 %. Los subtítulos salen de `palabras.json`. Música de ElevenLabs. Efectos de Pixabay; el fuego, la descarga y la alarma se sintetizan en `mezcla.py`. Metraje: prácticas de Extinfuego, su video del túnel y sus videos de TikTok.

## Para confirmar antes de publicar

- "Más de 20 años" (la página dice "Desde 2005").
- El túnel Incahuasi como trabajo suyo y los 1.200 m, igual que en su video.
- Que el nombre "Chico Fresa" esté bien escrito.
- El crédito "Página hecha por Pixel Studio Bolivia" que se ve al pie de la página, en el zoom al botón "No tocar".
