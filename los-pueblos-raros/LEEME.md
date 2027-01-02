# Los Pueblos Raros: 3 historias y un baile

Todo corre con Node, ffmpeg y Chromium (Playwright). Se usa siempre desde esta carpeta, después de `npm install`.

| Carpeta | Qué es | Estado |
|---|---|---|
| `baile/` | La Visita bailando, 16 s | Terminado: `videos/la-visita-bailando.mp4` |
| `espejos2/` | El pueblo sin espejos, 90 s, calidad nueva | Terminado: `videos/el-pueblo-sin-espejos-calidad-nueva.mp4` |
| `espejos/` | El pueblo sin espejos, versión anterior (la voz y el audio están aquí) | Terminado: `videos/el-pueblo-sin-espejos.mp4` |
| `gallina/` | La gallina que fue dragón, 91,6 s | Terminado: `videos/la-gallina-que-fue-dragon.mp4` |
| `recuerdos/` | Pagar con recuerdos, 87,2 s | Terminado: `videos/pagar-con-recuerdos.mp4` |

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

Tela que se arrugue de verdad sigue sin alcanzarse: haría falta un programa 3D completo como Blender y un equipo potente.

## Calidad (desde el 2 de enero de 2027)

Se activa con `const CALIDAD=2;` al lado de `const ESTILO='claro';`. Código en `motor2/calidad.js`; ejemplo de todo en `muestra/escenas.js`. Sin esa línea, los episodios viejos salen como antes.

- **Movimiento, solo:** codos y rodillas que doblan, resortes en brazos, piernas, cuerpo y cabeza (nada salta de una pose a otra), gestos al hablar, pelo y bufanda que siguen al cuerpo. Se ajusta por personaje: `p.codo=[a,b]`, `p.rodilla=[a,b]`, `p.seco=1` (sin resortes), `p.quieto=1` (sin balanceo, para estatuas). Un vaivén muy rápido del brazo (más de 15 por segundo) sale más chico.
- **Imagen, sola:** luz que rebota, sombra de contacto, fondo fuera de foco, luz más de costado. En la escena: `s.borroso=0` quita el desenfoque (letreros del fondo que se leen), `s.contacto=0`, `s.luzFija=1`.
- **Cámaras:** `CAM.bajo, alto, aereo, lado, hombro, cosa, cara, sigue`. No más de dos tomas seguidas de frente. `lado` mira desde la derecha: girar a los dos personajes un poco hacia la cámara para que se vean las caras.
- **Lugares:** `PLAZA2()` (pasto, faroles, bancas, macetas, banderines y nubes que se mueven) y `CUARTO2(color,{cort,alf,piso,noche,vx})` (esquina, ventana, cortinas, cuadros, alfombra).
- **Revisar el movimiento:** además de dos fotos por toma, pedir 6 a 8 tiempos seguidos cada 0,1 s en las tomas con acción.
- Sirve también con el elenco de TikTok (`TK=1` y `// usa plaza y elenco y dante`): probado con Dante, Rulo, Vale, don Chucho, la abuela y el alcalde.
- Cada cuadro tarda más: calcular unos 50 minutos de grabación por episodio de 2 minutos (en la nube, 4 procesos).

## Al hacer un episodio nuevo

- Mira dos fotos de cada toma antes de grabar. Lo que más falla: objetos o caras cortados por el acercamiento automático (`S.at(-1).solo=1` lo quita), textos del decorado tapados por el subtítulo (va al 72 % de la altura) y luces cálidas que queman la piel.
- En la nube, con 4 núcleos y `SW=1`, un episodio de 90 s tarda unos 10 minutos con 4 procesos. No gasta créditos.

## Reglas de la serie

No publicar ni programar sin el sí de Dylan. Marcar los videos como hechos con IA y, en YouTube, como no dirigidos a niños.

## Estilo claro (desde los videos del martes 29 de diciembre de 2026)

Poner `const ESTILO='claro';` en `escenas.js`, después de `// usa plaza`. Cambia sin tocar los episodios viejos:
- `pueb()`: pasto, camino de piedra, árboles, lomas verdes y montes con nieve, con luz de día limpia. `camino:0` quita el camino. Para noche o atardecer usar `pueb({noche:1,...})` o `dia({a,b,sun})`.
- `sala({dia:1,wall:'#7cc4e8'})`: paredes pintadas de un color. Cambiar el color de cada casa.
- Menos resplandor, sin velo morado ni motas.

Buscar qué se ve ahora: `node motor/viral_buscar.cjs en-este-pueblo-roblox in-this-town-roblox-story ...` (mide), `node motor/viral_textos.cjs usuario/video/ID ...` (lee lo que dicen) y `node motor/viral_fotos.cjs usuario/video/ID ...` (16 fotos). Solo para estudiar: no guardar en el repositorio videos, fotos ni textos de otros.

Protagonista fijo en Instagram y YouTube: `P(s,nico({x,z}))` (piel clara, pelo negro, chompa turquesa y bufanda roja; sin poncho ni gorro, por pedido de Dylan). Sale en la primera toma y cuenta la historia en primera persona. Los números de la regla van en un letrero sobre su cabeza (y≈2.7, ancho ≤1.65). `node motor/viral_cuenta.cjs usuario` lista los videos de una cuenta con hora y vistas.

## Cambiar la voz de un episodio ya hecho

Los videos salen con la voz clonada de Dylan en ElevenLabs. Para poner otra voz a un episodio, con el audio nuevo transcrito a `palabras.json` (`[["En",0.0,0.16],...]`):

1. `node motor/mivoz.mjs llama audio.m4a palabras.json` crea `llama-voz/`. Avisa qué palabras no coinciden.
2. `MAPA=llama-voz/mapa.json node llama-voz/audio.mjs` y después mezcla, `audio.flac`, `build.sh`, `grabar.cjs` y `entrega.sh` como siempre, con la carpeta `llama-voz`.

Las tomas, la música y los sonidos se mueven a las palabras de la voz nueva; los subtítulos muestran lo que dice esa voz. Si es una grabación con frases repetidas, cortar el error antes de transcribir.

## Versión de TikTok: Dante y su grupo

TikTok tiene otro elenco (`motor2/elenco-tiktok.js`). Dante es el protagonista: piel clara, pelo negro en puntas y buzo rojo con un rayo. Se usan las mismas escenas de cada episodio, con otra gente, el estilo claro y la voz clonada de Dylan. Los episodios originales no cambian. Para hacer uno:

1. Escribir el guion en `guiones/tiktok/NN-nombre.txt`, con "Yo soy Dante" y los nombres del elenco. Generar la voz y pedir los tiempos de palabras. Guardar `tiktok/EPISODIO/voz.mp3` y `tiktok/EPISODIO/palabras.json` (`[[palabra, inicio, fin], ...]`, sin las marcas entre corchetes).
2. `node motor/alinea.mjs EPISODIO tiktok/EPISODIO/palabras.json guiones/tiktok/NN-nombre.txt`. Mueve tomas, sonidos y subtítulos a la voz nueva y avisa si algo no coincide.
3. `TK=1 bash motor/build.sh EPISODIO`, `TK=1 node EPISODIO/audio.mjs` y `bash motor/mezcla.sh tiktok/EPISODIO`.
4. Revisar fotos: `SW=1 node motor/render.cjs tiktok/EPISODIO sheet 0 1` y `bash motor/hoja.sh tiktok/EPISODIO 8x9 230`.
5. `SW=1 node motor/grabar.cjs tiktok/EPISODIO 4` y `bash motor/unir.sh tiktok/EPISODIO tiktok/EPISODIO/audio.wav videos/tiktok-nombre.mp4`.

Los nombres escritos en pantalla y otros cambios por episodio van en `motor/tiktok.mjs`. TikTok sale automático: el hilo de las cuentas lo programa con el enlace del repo.

**Atajo para los episodios que ya tienen la voz clonada de Dylan** (hipo, hoyo, devolver, mama, maleta, taper, uvas, abuelos, llegando; los nueve ya están hechos): no hace falta voz nueva. Agregar el episodio a `CASTING` con `NUEVOS` en `motor2/elenco-tiktok.js`, copiar `w.json`, `dur.json` y `voz.mp3` a `tiktok/EPISODIO/`, y usar la mezcla original (`ffmpeg -i EPISODIO/audio.flac tiktok/EPISODIO/audio.wav`). Seguir desde `TK=1 bash motor/build.sh EPISODIO`, sin los pasos de audio. Los nombres en pantalla ("NICO" pasa a "DANTE") y los dibujos se corrigen en `motor/tiktok.mjs`. Mirar todas las fotos antes de grabar: buscar mujeres cambiadas por hombres, dos personajes iguales y al abuelo vestido de Dante.

### Historia nueva solo de TikTok

Carpeta normal en la raíz (ejemplo: `perdon/`). La primera línea de `escenas.js` es `// usa plaza y elenco y dante`, que suma el elenco de Dante (`DANTE`, `FIJOS`) a los decorados y ayudas de `elenco.js`. Se arma igual que un episodio nuevo: `bash motor/ver.sh perdon`, `node perdon/audio.mjs`, `bash motor/mezcla.sh perdon`, `SW=1 node motor/grabar.cjs perdon 4` (repetir si se corta: no pierde lo grabado) y `bash motor/unir.sh perdon perdon/audio.wav videos/tiktok-nombre.mp4`. Con dos personas lado a lado hay que alejar la cámara (ver `PL` en `perdon/escenas.js`). Ejemplos más completos: `avisame/` (teléfono, casa de noche, letreros) y `cinco/` (cama vista desde los pies, libro, páginas). Si la voz trae pausas largas, `python3 motor/corta.py voz_original.mp3 palabras.json carpeta` las acorta y escribe voz.mp3, w.json y dur.json.
