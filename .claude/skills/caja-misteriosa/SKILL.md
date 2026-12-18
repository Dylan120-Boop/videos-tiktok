---
name: caja-misteriosa
description: Hace un tiro de la "caja misteriosa" (tragamonedas de marcas de Santa Cruz sin página web) y renderiza el video vertical de 10 s que frena en la marca ganadora. Úsala con "caja misteriosa", "hacé un tiro", "otro tiro", "video de la tragamonedas", "¿qué marca sale hoy?". Antes de cada video SIEMPRE pregunta al usuario cómo lo quiere.
---

# Caja misteriosa

El proyecto vive en `caja-misteriosa/` de este repo (videos-tiktok). Es un proyecto HyperFrames:
- `scripts/build.py` genera `compositions/slot.html` (tragamonedas, 10 s, 1080×1920).
- `scripts/tiro.py` maneja el sorteo sobre `sorteo/estado.json` (marcas disponibles + historial).
- `assets/strips/` tiene la tira recortada de cada marca (t*.png = TikTok, i*.png = Instagram).
- `renders/` guarda los videos: `caja_misteriosa.mp4` (el original, tiro 1 Reynaga) y `tiroNN_<marca>.mp4`.

Antes de tocar el video, cargá la skill `hyperframes` y seguí su contrato.

## Paso 1: preguntar SIEMPRE antes de hacer el video

El usuario pidió que le preguntes cada vez. Corré primero `python3 scripts/tiro.py estado` (desde `caja-misteriosa/`) para saber cuántas quedan, y después usá AskUserQuestion con estas preguntas (en español, voseo):

1. **¿Cómo elegimos la marca?** — "Tiro al azar (Recomendado)" / "Yo elijo la marca".
   Si elige, preguntale cuál y buscala con `tiro.py buscar "texto"`.
2. **¿Querés sacar alguna marca de la caja antes del tiro?** — "No, así está bien" / "Sí, quiero sacar alguna" (si dice sí, pedile cuáles y usá `tiro.py quitar ARCHIVO`).
3. **¿Cambiamos algún texto del video?** — "Dejar los de siempre" / "Cambiar textos". Textos actuales: arriba "SANTA CRUZ · BOLIVIA", "N MARCAS SIN PÁGINA WEB"; cartel "¿A QUIÉN LE TOCA?"; final "¡LE TOCÓ A <MARCA>!" y "1 de N marcas sin página web".

No hagas el sorteo ni el render hasta tener las respuestas.

## Paso 2: tiro y video

Desde `caja-misteriosa/`:
1. Ganadora: `python3 scripts/tiro.py sortear` (azar con `secrets`; nunca la elijas vos) o la que eligió el usuario. Mirá su tira (`assets/strips/<archivo>`) para confirmar que es la correcta.
2. `python3 -I scripts/build.py <archivo> "<Nombre>"`. El nombre aparece en mayúsculas en el cartel final.
3. `npx hyperframes check --json` (0 errores; las 72 advertencias `duplicate_media_discovery_risk` son normales) y `npx hyperframes snapshot --at 1,3.5,8 --no-end` para mirar el final antes de renderizar.
4. `npx hyperframes render -q delivery -o renders/tiroNN_<marca>.mp4` (NN = número de tiro, 2 dígitos).
5. Registrá: `python3 scripts/tiro.py registrar <archivo> renders/tiroNN_<marca>.mp4 <AAAA-MM-DD>`. Esto la elimina para que no se repita.
6. Mandá el video al usuario y decile qué marca salió y cuántas quedan.
7. Commit y push en este repo, en la rama de desarrollo de la sesión (video + `sorteo/estado.json`), para que el sorteo no se pierda.

## Reglas

- Nunca repetir una marca: solo se sortea de `disponibles` en `estado.json`.
- Ya eliminadas a pedido del usuario (no volver a agregar): Not Fake, Sacred, Savage, Dunno, ByOne, Trapitos Locos.
- Las marcas salieron de los seguidos del usuario en TikTok/Instagram; nadie verificó que no tengan página web. Recordale revisar la ganadora antes de publicar.
- Si se acaban las marcas, avisá y preguntá si quiere cargar nuevas (desde una grabación de pantalla, recortando las filas como se hizo con las primeras).
