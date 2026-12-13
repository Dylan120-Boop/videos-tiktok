# Día 35 · Reynaga (voz de Dylan)

Leé cada frase con una pausa corta entre una y otra (~70 s en total). Las frases 2, 3 y 4 van sobre la tragamonedas: la 4 («Hoy le tocó a Reynaga») tiene que caer justo cuando sale «¡Le tocó a Reynaga!». Los subtítulos siguen este orden.

1. Día 35 hasta que Papingo Maminga me responda.
2. Ya junté más de 70 marcas de Santa Cruz que ni siquiera tienen página web.
3. Y la tragamonedas decide a quién le toca.
4. Hoy le tocó a Reynaga… así que fui a su tienda.
5. Justo ese día acompañaba a un amigo que se graduaba, y aproveché para pasar.
6. Reynaga. Nunca antes la había visto.
7. La busqué en internet: ni rastro de página web.
8. Pero tenían grupos de WhatsApp, códigos QR, de todo.
9. Y adentro, una variedad enorme: polos, shorts, bolsos, lentes, joyería y un montón de marcas.
10. Así que decidí sacarle una foto panorámica para hacer la intro.
11. Bajás y recorrés toda la tienda, pared por pared.
12. Armás tu look con las flechas y el total se calcula solo.
13. Y lo pedís directo por WhatsApp, con el mensaje ya escrito.
14. La verdad, el proceso me encantó.
15. Reynaga, espero que les guste y que les interese.
16. ¿Tu negocio tampoco tiene página? Escribime al 7611 3430.

## Guion todo junto

Día 35 hasta que Papingo Maminga me responda. Ya junté más de 70 marcas de Santa Cruz que ni siquiera tienen página web. Y la tragamonedas decide a quién le toca. Hoy le tocó a Reynaga… así que fui a su tienda. Justo ese día acompañaba a un amigo que se graduaba, y aproveché para pasar. Reynaga. Nunca antes la había visto. La busqué en internet: ni rastro de página web. Pero tenían grupos de WhatsApp, códigos QR, de todo. Y adentro, una variedad enorme: polos, shorts, bolsos, lentes, joyería y un montón de marcas. Así que decidí sacarle una foto panorámica para hacer la intro. Bajás y recorrés toda la tienda, pared por pared. Armás tu look con las flechas y el total se calcula solo. Y lo pedís directo por WhatsApp, con el mensaje ya escrito. La verdad, el proceso me encantó. Reynaga, espero que les guste y que les interese. ¿Tu negocio tampoco tiene página? Escribime al 7611 3430.

## Texto para TikTok
Día 35 hasta que @Papingo Maminga me responda 🎓 La tragamonedas de 73 marcas sin página web eligió a Reynaga, así que fui a su tienda: polos, shorts, bolsos, lentes y joyería… pero sin página web. Así que les saqué una foto panorámica y les hice una 📸 ¿Les gustará? 👀 ¿Tu negocio tampoco tiene página? 📲 7611 3430 #santacruzbolivia #paginaweb #ropahombre #diseñoweb #dia35

## Cómo se arma
- `video.html` dibuja cada fotograma (`render(t)`); `seg.json` tiene el inicio y fin de cada frase.
- `node render.js <carpeta> 4` (con `python3 -m http.server 8765` corriendo en esta carpeta) genera los fotogramas; `python3 sfx.py <carpeta>/dur.txt` genera los efectos.
- La tragamonedas sale de `tragamonedas.mp4`: `mkdir clip && ffmpeg -i tragamonedas.mp4 -q:v 3 clip/%04d.jpg`.
- Los fotogramas de fondo de la graduación salen de `demo/assets/tienda.mp4`: `mkdir tienda && ffmpeg -i demo/assets/tienda.mp4 -vf fps=30,scale=1080:-2 -q:v 4 tienda/%04d.jpg`.
- Cuando llegue la voz: se miden los tiempos reales de cada frase, se actualiza `seg.json`, se vuelve a renderizar y se mezcla la voz.
