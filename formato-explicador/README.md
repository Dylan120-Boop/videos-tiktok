# Formato «explicador animado» (desde el Día 37)

Video 1080x1920 a 30 fps hecho con gráficos animados (sin grabaciones de pantalla).
Pensado para dueños de negocios nuevos: problema (cuaderno) → caso real (pantallas del sistema) → para qué negocios → CTA.

1. Voz: ElevenLabs `eleven_v4`, voz Nico (`nZDJE2daaH0meWHbWbxh`), frases separadas por `[pause]`.
   La respuesta trae `words` con tiempos por palabra: cópialos a `words.js` (sin las etiquetas) y marca en `HI` las palabras que van en amarillo.
2. Ajusta en `video.html` los tiempos de escena (`SC`) y de cada animación a los de la voz.
3. Render: `node render.js preview 1 5 10` (capturas) y `node render.js video` (crea silent.mp4).
4. Efectos: `python3 ../../pixel-demos/fabrica/sfx_eventos.py eventos.json sfx.wav`.
5. Mezcla: `ffmpeg -i silent.mp4 -i voz.mp3 -i sfx.wav -filter_complex "[1:a]aresample=44100,apad[v];[2:a]volume=0.4[s];[v][s]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t 43 salida.mp4`

## Pendiente para mañana (pedido de Dylan)
Rehacer este video más realista. Que empiece con un cuaderno girando (cuaderno de ventas real, en 3D o filmado),
y de ahí pasar al sistema.
