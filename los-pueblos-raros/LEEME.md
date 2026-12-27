# Los Pueblos Raros: 3 historias y un baile

Todo corre con Node, ffmpeg y Chromium (Playwright). Se usa siempre desde esta carpeta, después de `npm install`.

| Carpeta | Qué es | Estado |
|---|---|---|
| `baile/` | La Visita bailando, 16 s | Terminado: `videos/la-visita-bailando.mp4` |
| `espejos/` | El pueblo sin espejos, 90 s | Sonido y escenas listos. Grabadas 7 de 18 partes |
| `gallina/` | La gallina que fue dragón, 91,6 s | Sonido y escenas listos con el motor nuevo. Solo se vieron unas pocas tomas |
| `recuerdos/` | Pagar con recuerdos, 87,2 s | Sonido y escenas listos con el motor nuevo. Ninguna toma vista todavía |

## Dos motores

- `motor/`: calidad anterior. Lo usan `espejos/` y `baile/`.
- `motor2/`: calidad nueva. Lo usan `gallina/` y `recuerdos/`.
- Las herramientas (`build.sh`, `render.cjs`, `grabar.cjs`, `mezcla.sh`, `unir.sh`, `hoja.sh`, `son.mjs`) están en `motor/` y sirven para los dos.

## Pasos para un video

```
M=motor2 bash motor/build.sh gallina          # M=motor para espejos y baile
node motor/render.cjs gallina sheet 0 1       # dos fotos por toma en gallina/sh
bash motor/hoja.sh gallina 14x7 215           # las junta en gallina/hoja.jpg
node motor/grabar.cjs gallina 3               # graba por partes de 150 cuadros, con 3 procesos
bash motor/unir.sh gallina gallina/audio.flac videos/la-gallina-que-fue-dragon.mp4
```

- Fotos sueltas: `node motor/render.cjs gallina sheet 0 1 5.2,18.6`.
- Sin tarjeta gráfica, poner `SW=1` delante de `render.cjs` y `grabar.cjs`.
- `grabar.cjs` no repite las partes completas `seg_XXXXX.mp4`. A espejos le faltan las que empiezan en 600, 750, 900, 1050, 1200, 1350, 1500, 1650, 2250, 2400 y 2550.
- `espejos/main.js` ya está compilado: no lo recompiles si vas a aprovechar las partes grabadas.
- Si la memoria gráfica falla, `render.cjs` se detiene con "CONTEXTO PERDIDO" y `grabar.cjs` repite la parte. Después conviene pasar `blackdetect` al video.

## Sonido

- `voz.mp3`: ElevenLabs, voz Jaider. `w.json` son los tiempos de cada palabra.
- `mus.flac` y `fx.flac`: música y efectos propios. `node gallina/audio.mjs` los rehace en `.wav`.
- `audio.flac`: mezcla final de `motor/mezcla.sh`. `unir.sh` la deja en -14 LUFS.

## Qué tienen los videos de referencia y qué cambia `motor2`

Las referencias solo sirven como nivel de calidad; no se copian personajes, historias ni música.

| En las referencias | En `motor2` |
|---|---|
| Ojos grandes con brillo, párpados y cejas gruesas | `cara()` en `lib.js`: se dibuja en cada cuadro; boca que se mueve, lágrima y sudor (`p.st.lagrima`, `p.st.sudor`) |
| Pelo y barba esculpidos por mechones | `loft()` y `pelo()` |
| Ropa con cuello, botones, cinturón, dedos y cordones | `P()` |
| Luz cálida contra sombras moradas y contorno luminoso | `light()`, `sala()` y el añadido en `cabeza.js` |
| Casas de troncos, tablas con veta, cielos pintados y montañas | `sala()`, `lote()`, `paisaje()` y `sky()` |
| Resplandor y polvo en el aire | `brillo()` y `motas()` en `cola.js` |
| Una palabra grande con rebote | subtítulos de `cola.js`: una o dos palabras |
| Cortes rápidos, de unos 1,4 a 2,4 segundos de promedio | acercamiento automático en las tomas de más de 2,1 s; `s.solo` lo evita |

Lo que este motor no alcanza: telas y pelo que se mueven solos, luz que rebota de verdad y desenfoque de cámara. Para eso haría falta un programa 3D completo como Blender y un equipo potente.

## Por revisar

- Gallina: la pared salió muy anaranjada y los troncos manchados. Se corrigió, pero no se volvió a mirar.
- Mateo: comprobar que la barba no tape la boca.
- Los sombreros sobre el pelo nuevo (paja, cartero, casco) pueden atravesarse.
- Falta medir negros, volumen final y número de cuadros de los tres episodios.

## Reglas de la serie

No publicar ni programar sin el sí de Dylan. Marcar los videos como hechos con IA y, en YouTube, como no dirigidos a niños.
