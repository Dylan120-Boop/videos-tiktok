# Extinfuego: cómo le hicimos su página web

Video vertical 1080×1920 a 30 fps, 71 s, con la voz de Dylan. Archivo final: `extinfuego-pagina-web.mp4`.

La página está en el repo `pixel-demos`, carpeta `extinfuego/`. Una vez en `main` queda en https://dylan120-boop.github.io/pixel-demos/extinfuego/

## Texto para TikTok

**Cuenta de Extinfuego (@extinfuegobolivia):**

> Nuestro diseñador estaba haciendo nuestra página web… y casi se le quema la casa 😅🔥 Por suerte conocía a alguien que vende extintores.
> Ya tenemos página: apaga el fuego con el dedo, elige qué quieres proteger y arma tu cotización por WhatsApp. Eso sí: no toques el botón rojo. Link en el perfil.
> 📲 +591 67752337
> #Extinfuego #SantaCruz #LaPaz #Cochabamba #Bolivia #SeguridadContraIncendios #Extintores #PaginaWeb

**Cuenta de Pixel Studio Bolivia:**

> Estaba haciendo la página de Extinfuego y casi se me quema la casa 😅🔥 Menos mal que mi cliente vende extintores.
> Así quedó: el fuego se apaga con el dedo, el manómetro se mueve de verdad y la cotización llega directo a su WhatsApp. ¿Tu negocio ya tiene la suya? Escribime.
> #PixelStudioBolivia #DiseñoWeb #PaginaWeb #SantaCruzBolivia #Bolivia #Extinfuego

Antes de publicar: poner el link de la página en la bio de @extinfuegobolivia (el cierre dice "Link en el perfil").

## Escenas

1. El editor: estoy escribiendo el código de la página y empieza a salir humo.
2. "¡Se me quema la casa!", con fuego real de una práctica de Extinfuego.
3. "Menos mal que mi cliente vende extintores": la descarga de polvo tapa la pantalla.
4. Del polvo sale el logo: más de 20 años, Santa Cruz, La Paz y Cochabamba.
5. Túnel Incahuasi: la red contra incendios de 1.200 m.
6. Busco su página: "Página no encontrada".
7. Estudio de marca: fotos, el rojo de los extintores, el azul de los uniformes y el logo, la mano dentro del fuego que dice "alto".
8. Los 19 videos que grabamos juntos, en un muro que entra al teléfono.
9. La página real en el celular: apagar el fuego, elegir qué proteger, productos, manómetro, certificado SIPPCI, cotización que llega a WhatsApp y el botón "No tocar".
10. El polvo apaga todo de nuevo: la página en computadora y en celular.
11. Cierre: WhatsApp 6775 2337, @extinfuegobolivia y link en el perfil.

## Rehacer

Desde `video/`:

1. `bash desempaca.sh`: saca los cuadros de `a/seq/*.mp4` a carpetas (`a/seq/hero/000.jpg`…). En git van los mp4 para no subir miles de jpg.
2. `node capturar.js <ruta a pixel-demos/extinfuego> [toma…]`: vuelve a grabar la página en el teléfono (tomas `hero tabs productos manometro sippci cotiza notocar contacto escritorio`). Solo hace falta si cambia la página; después `bash empaca.sh`.
3. `node render.js tira hoja.jpg 1 5 9` para ver muestras y `node render.js video mudo.mp4` para el video entero.
4. `python3 mezcla.py mix.wav`, después
   `ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 44100 mix-n.wav` y
   `ffmpeg -i mudo.mp4 -i mix-n.wav -map 0:v -map 1:a -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ../extinfuego-pagina-web.mp4`.

La voz sale de `guion-elevenlabs.txt` (voz clonada de Dylan, ElevenLabs); `palabras.json` tiene el tiempo de cada palabra y de ahí salen los subtítulos. Música de ElevenLabs. Efectos de Pixabay; el fuego, la descarga y la alarma se sintetizan en `mezcla.py`. Metraje: prácticas de Extinfuego, el video del túnel y los 19 videos que les hicimos.

## Para confirmar con Extinfuego

- "Más de 20 años" (la página dice "Desde 2005").
- El crédito "Página web: Pixel Studio Bolivia" en el cierre.
- Que estén de acuerdo con mostrar el túnel Incahuasi como trabajo suyo, igual que en su video.
