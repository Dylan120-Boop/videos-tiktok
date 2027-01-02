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

## Segunda serie: "El muñeco" (muneco1/)
- `terror/muneco.js`: `trapo(persona,{cara})` la vuelve muñeco de trapo (`trapo(k)`, `rie(k)`), `barrio()` calle con leña y silla, `casa()` sala, pasillo y cuarto (`manta(k,t)`), `reloj()`.
- En `gente.js`, `basta:1` pone borde a chompas y chaquetas (sin eso parecen traje de baño).
- En `motor.js`: `grande(u,'10')` número de cuenta regresiva; `listo({estilo:'tela'})` portada con letras de tela cosida.
- `muneco1/coro.py`: la gente cuenta, hecho con copias de la misma voz en otro tono. Después `bash muneco1/mezcla.sh .9 .75`.
- Final: tus manos son de trapo y el muñeco tiene tu cara. A, le quitas tu chaqueta; B, te escondes hasta las doce.

## El muñeco, parte 2 (muneco2/)
Base más completa de la serie: `base2` (limpia todo antes de cada toma), muñeco de la calle (DT), muñeco de la abuela (AD), chaqueta vacía `sola()`, paja que vuela `vuela()`. En gente.js la boca tiene `hueco()`: el interior y los dientes siguen la curva; `sonrisa(boca,k)` guarda `sk` y lo llama. Audio: `campana`, `rasga`, `forcejeo`. Grabar siempre en segundo plano (nohup): cada tramo de 150 cuadros tarda unos 2 minutos.

## Calidad nueva (2-ene-2027), desde la parte que sigue a muneco2
- malla.js: ropa, pantalón y manos de una sola superficie con huesos (`torso`, `pantalon`, `manoPiel`). `H(...,{piezas:1})` usa el cuerpo viejo por piezas. Para esconder la ropa: `p.ropa.forEach(q=>q.visible=false)`; ya no basta con esconder `pi[i].s`. `p.zf(x,y)` da el frente de la ropa para pegar cosas encima.
- gente.js: pelo por mechones finos, `piel3()` para piel, bufanda que cae sobre el abrigo.
- lente.js: AO, desenfoque por distancia (enfoca lo que mira `cam`; `m.ap` abre o cierra, 0 = todo nítido) y color AgX. Las luces salen menos quemadas: los brillos `glow` grandes se notan más, achicarlos.
- Comparar con `terror/prueba2.cjs` (banco de pruebas) antes de grabar. muneco1/2 y cobrador1/2 se publicaron con la versión anterior del código (commit 9e67415).
