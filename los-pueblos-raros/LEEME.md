# Los Pueblos Raros: historias y un baile

Todo corre con Node, ffmpeg y Chromium (Playwright). Se usa siempre desde esta carpeta, después de `npm install`.

| Carpeta | Qué es | Estado |
|---|---|---|
| `baile/` | La Visita bailando, 16 s | Terminado: `videos/la-visita-bailando.mp4` |
| `espejos2/` | El pueblo sin espejos, 90 s, calidad nueva | Terminado: `videos/el-pueblo-sin-espejos-calidad-nueva.mp4` |
| `espejos/` | El pueblo sin espejos, versión anterior (la voz y el audio están aquí) | Terminado: `videos/el-pueblo-sin-espejos.mp4` |
| `gallina/` | La gallina que fue dragón, 91,6 s | Terminado: `videos/la-gallina-que-fue-dragon.mp4` |
| `recuerdos/` | Pagar con recuerdos, 87,2 s | Terminado: `videos/pagar-con-recuerdos.mp4` |
| `turnos/` | El pueblo que duerme por turnos, 99,6 s | Terminado: `videos/el-pueblo-que-duerme-por-turnos.mp4` |
| `gravedad/` | La gravedad se paga, 92,8 s | Terminado: `videos/la-gravedad-se-paga.mp4` |
| `anuncio-pixel/` | Anuncio de muestra de Pixel Studio, 28,8 s (no es de la serie) | Terminado: `videos/anuncio-pixel-studio.mp4` |
| `anuncio-gimnasio/` | Anuncio de muestra para gimnasios, 29,6 s, negocio inventado (no es de la serie) | Terminado: `videos/anuncio-gimnasio.mp4` |
| `anuncio-barberia/` | Anuncio de muestra para barberías, 30,8 s, negocio inventado (no es de la serie) | Terminado: `videos/anuncio-barberia.mp4` |
| `anuncio-unas/` | Anuncio de muestra para salones de uñas, 33,2 s, negocio inventado (no es de la serie) | Terminado: `videos/anuncio-unas.mp4` |

## Dos motores

- `motor/`: calidad anterior. Lo usan `espejos/` y `baile/`.
- `motor2/`: calidad nueva. Lo usan `gallina/`, `recuerdos/` y `espejos2/` (este se une con `espejos/audio.flac`).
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
- `grabar.cjs` no repite las partes completas `seg_XXXXX.mp4`. Si cambias una toma, quita solo la parte que la contiene y vuelve a correrlo.
- `espejos/main.js` ya está compilado: no lo recompiles si vas a aprovechar las partes grabadas.
- Si la memoria gráfica falla, `render.cjs` se detiene con "CONTEXTO PERDIDO" y `grabar.cjs` repite la parte. Después conviene pasar `blackdetect` al video.

## Episodio nuevo, de principio a fin

1. Guion en `guiones/`, de unas 240 palabras: regla rara al inicio, pistas, giro al final, sin pregunta de cierre. Incluir título, texto y etiquetas.
2. Voz y tiempos con ElevenLabs (voz Jaider, `eleven_v4`, una sola toma; después la transcripción con tiempos). Guardar `voz.mp3`, `w.json` como `[[palabra,inicio,fin],...]` y `dur.json` con unos 2 segundos más que la voz. Quitar de `w.json` las marcas entre corchetes, como `[whispers]`. En la cara, `st.o1` cierra un solo ojo (guiño, de 0 a 1).
3. `escenas.js`: una toma cada 1 a 3 segundos, cortada en el inicio de una palabra. `turnos/` y `gravedad/` son los mejores ejemplos. El subtítulo cae al 72 % de la altura: la cara va por encima. En vertical, el ancho visible es de solo 0,43 × distancia (con lente de 42).
4. `bash motor/revisa.sh carpeta 1.2,3.4,...` compila y arma una hoja con esas fotos en `/tmp/H_carpeta.jpg`. Mirarlas todas antes de grabar.
5. `audio.mjs`, `motor/mezcla.sh` y pasar `audio.wav` a `audio.flac`.
6. `SW=1 node motor/grabar.cjs carpeta 4` (unos 10 minutos). Esperar a que diga COMPLETO.
7. `bash motor/entrega.sh carpeta videos/nombre.mp4` une, mide cuadros, volumen y negros, y deja una hoja de 40 fotos en `carpeta/final.jpg`.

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

## Al hacer un episodio nuevo

- Mira dos fotos de cada toma antes de grabar. Lo que más falla: objetos o caras cortados por el acercamiento automático (`S.at(-1).solo=1` lo quita), textos del decorado tapados por el subtítulo (va al 72 % de la altura) y luces cálidas que queman la piel.
- En la nube, con 4 núcleos y `SW=1`, un episodio de 90 s tarda unos 10 minutos con 4 procesos. No gasta créditos.

## Reglas de la serie

No publicar ni programar sin el sí de Dylan. Marcar los videos como hechos con IA y, en YouTube, como no dirigidos a niños.
