# Día 35 · Reynaga (voz de Dylan)

Leé cada frase con una pausa corta entre una y otra (~55 s en total). Los subtítulos del video siguen este orden.

1. Día 35 hasta que Papingo Maminga me responda.
2. Hoy acompañé a un amigo porque se graduaba… y en el camino vi esta tienda.
3. Reynaga. Nunca antes la había visto.
4. Me puse a investigar si tenía página web… y nada.
5. Pero tenían grupos de WhatsApp, códigos QR, de todo.
6. Y adentro, una variedad enorme: polos, shorts, bolsos, lentes, joyería y un montón de marcas.
7. Así que decidí sacarle una foto panorámica para hacer la intro.
8. Bajás y recorrés toda la tienda, pared por pared.
9. Armás tu look con las flechas y el total se calcula solo.
10. Y lo pedís directo por WhatsApp, con el mensaje ya escrito.
11. La verdad, el proceso me encantó.
12. Reynaga, espero que les guste y que les interese.
13. ¿Tu negocio tampoco tiene página? Escribime al 7611 3430.

## Guion todo junto

Día 35 hasta que Papingo Maminga me responda. Hoy acompañé a un amigo porque se graduaba… y en el camino vi esta tienda. Reynaga. Nunca antes la había visto. Me puse a investigar si tenía página web… y nada. Pero tenían grupos de WhatsApp, códigos QR, de todo. Y adentro, una variedad enorme: polos, shorts, bolsos, lentes, joyería y un montón de marcas. Así que decidí sacarle una foto panorámica para hacer la intro. Bajás y recorrés toda la tienda, pared por pared. Armás tu look con las flechas y el total se calcula solo. Y lo pedís directo por WhatsApp, con el mensaje ya escrito. La verdad, el proceso me encantó. Reynaga, espero que les guste y que les interese. ¿Tu negocio tampoco tiene página? Escribime al 7611 3430.

## Texto para TikTok
Día 35 hasta que @Papingo Maminga me responda 🎓 Acompañé a un amigo a su graduación y me encontré con Reynaga: polos, shorts, bolsos, lentes y joyería… pero sin página web. Así que les saqué una foto panorámica y les hice una 📸 ¿Les gustará? 👀 ¿Tu negocio tampoco tiene página? 📲 7611 3430 #santacruzbolivia #paginaweb #ropahombre #diseñoweb #dia35

## Cómo se arma
- `video.html` dibuja cada fotograma (`render(t)`); `seg.json` tiene el inicio y fin de cada frase.
- `node render.js <carpeta> 4` (con `python3 -m http.server 8765` corriendo en esta carpeta) genera los fotogramas; `python3 sfx.py <carpeta>/dur.txt` genera los efectos.
- Los fotogramas de fondo de la escena 2 salen de `demo/assets/tienda.mp4`: `mkdir tienda && ffmpeg -i demo/assets/tienda.mp4 -vf fps=30,scale=1080:-2 -q:v 4 tienda/%04d.jpg`.
- Cuando llegue la voz: se miden los tiempos reales de cada frase, se actualiza `seg.json`, se vuelve a renderizar y se mezcla la voz.
