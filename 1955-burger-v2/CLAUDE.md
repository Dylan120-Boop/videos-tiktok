# 1955 Burger · página demo (Pixel Studio Bolivia)

Página web demo que Dylan (Pixel Studio Bolivia) prepara para **ofrecérsela a 1955 Burger**, una hamburguesería de Santa Cruz de la Sierra (Instagram: @1955.burger). Todavía **no es cliente**: es una propuesta. Por eso arriba hay una barra que dice "Demo de Pixel Studio Bolivia · precios y descripciones referenciales". No la quites hasta que el negocio apruebe.

## Archivos

- `index.html`: la página final, un solo archivo con fuentes y fotos incrustadas. Es lo que se publica (por ejemplo en Netlify).
- `src/template.html`: la fuente que se edita. Las fotos van como `data-img="clave"` / `photo:'clave'` y se cargan en `const IMG`.
- `src/build.py`: arma `index.html` desde la plantilla y `assets/`. Ejecutarlo después de cada cambio: `python3 src/build.py`.
- `assets/*.webp`: fotos de **sus propios posts de Instagram**, recortadas de capturas de pantalla (solo se sacó la interfaz de Instagram).
  - v2 sumó: `illu` (la ilustración roja de "Muchísima gente lo estaba pidiendo", con fondo transparente), `house` (local lleno de "Cada vez éramos más"), `suc2` / `suc3` (fachadas del post "Ya somos 3 sucursales"), `trip1-3` (fotos del viaje) y `sorteo` (ganadores del primer sorteo). Se sacó `facade`.
- `referencias/`: las capturas de su Instagram. Son la guía visual principal.

## Lo que pidió Dylan (respetar)

- **Que sea una extensión de su Instagram:** su tipografía, sus colores, su humor y su forma de jugar con el texto. Se guía sobre todo por sus publicaciones.
- **Ambiente:** hogareño, con toques gastados, arrugados y antiguos, pero lindo a la vista. Diner americano de los años 50 con humor de memes.
- **Fondo dominante:** negro con textura de papel arrugado, con secciones crema tipo papel de diner.
- **Portada:** foto grande de burgers (su post "En realidad… lo difícil no es elegir la sucursal. Es elegir la burger.") con flechas dibujadas a mano y el botón a la carta.
- **No cortar las fotos.** Mantener papas, sodas y todo lo que aparece en sus posts. No volver a quitarles el fondo.
- **Sin franjas o cintas tipo marquee:** se parecen a la página de otro prospecto (Sacred). No volver a ponerlas.
- **Sin la sección "El de MKT no descansa"** (memes y polaroids). Su marketing se usa como **referencia de tono y copy**, no como sección.
- **Rueda del antojo, llenómetro y armá la tuya:** escondidos en **una sola sección** ("¿Todavía no sabés cuál?", con pestañas), nunca en la portada. La rueda es la pestaña principal.
- **Pensada primero para celular:** la gente llega desde Instagram. Animación media.
- **Texto en voseo cruceño** ("elegís", "bancate", "tenés"), con las frases de sus captions.

## Identidad (sacada de sus posts)

- **Colores:**
  - Rojo `#D3121C` / `#B3202A`.
  - Crema `#F5E9D2` / papel `#F1E4CA`.
  - Negro `#121212`.
  - Mostaza `#F4B12C` como acento.
  - Rojo neón para el letrero.
- **Tipografía (incrustada en base64 en la plantilla):**
  - League Spartan 500-900, gruesa y redonda: el "1955" y los títulos tipo "LO QUE NOS DICEN".
  - Bebas Neue, angosta en mayúsculas: "VOLVIMOS AL ORIGEN" y el efecto sello gastado.
  - Gochi Hand, a mano: notas, flechas e ingredientes, como "DOBLE SMASH" en sus posts.
- **Motivos:**
  - Borde a cuadros rojo y crema gastado.
  - "1955" entre dos rayitas dobles.
  - Rayitas "\ | /" sobre los títulos.
  - Subrayado rojo curvo.
  - Flechas a mano señalando ingredientes.
  - Pasaporte y sellos del viaje a EE.UU.
  - Carteles de flecha de las sucursales.
- **Su historia:**
  - Viajaron a Arlington (Virginia), Texas y Carolina del Norte buscando el sabor original.
  - "Volvimos al origen no es solo un slogan, es una promesa."
  - Ganaron la Burger Cup ("Santa Cruz nos eligió como la mejor hamburguesa").
  - En un año pasaron a 3 sucursales: Equipetrol, Zona Norte y Urubó.

## Secciones (en orden)

La v2 arma la página como si fuera su feed: se alternan posts crema (con "1955" entre rayas dobles y borde a cuadros), posts rojos y fotos de noche sobre papel negro arrugado.

1. Portada: letrero de neón "1955 / Volvimos al origen" (como su post del círculo de papel arrugado) + el post "En realidad…" armado como tarjeta crema con la foto, las flechas a mano y el precio.
2. Carta (papel crema): "Muchísima gente lo estaba pidiendo…" con su ilustración roja. Cada tarjeta muestra el post completo (sin recortar, fondo del mismo color). En compu es grilla; en celular, carrusel.
3. Anatomía de una 55 (post rojo como el del Alpha 55, etiquetas a mano con flechas). La burger se abre al bajar.
4. Lo que nos dicen (igual que sus posts: 1955 entre rayas, "\ | /", subrayado, burbujas con corazón; iniciales en vez de fotos).
5. Volvimos al origen: "Viajamos lejos para encontrar el sabor original", 3 polaroids del viaje y el pasaporte con sellos.
6. Promos y logros: Classic Fest, Burger Cup (en marco de tablet como su post) y primer sorteo.
7. ¿Todavía no sabés cuál? (rueda, llenómetro, armá la tuya)
8. Sucursales: fotos de los locales + carteles de flecha que eligen la sucursal del pedido.
9. Pie de página con el letrero de neón.

El carrito manda el pedido armado por WhatsApp, con sucursal, delivery o recoger, nombre, dirección y nota.

## Pendientes

- **Números de WhatsApp de cada sucursal:** `const WHATSAPP` al inicio del script. Vacíos, WhatsApp deja elegir el contacto.
- **Precios reales:** hoy son inventados desde 60 Bs. Solo el Classic Fest es real: 179 Bs (antes 214).
- **Ingredientes:** los de Oklahoma 55, Alpha 55 y Garden Supreme salen de sus posts. Los de Gringa, Gaucha, Prime Classic, Prime Doble y Bacon Jam Delux son de referencia.
- **Fotos:** conseguir los archivos originales para que se vean nítidas en computadora. Hoy salen de capturas de pantalla de 1170 px.
- **Publicación:** hacerla solo cuando Dylan lo decida. Es la marca de un negocio real.

## Cómo se revisó

v2: Playwright en 390×844, 390×700 y 1280×800. Sin errores de JS, sin desborde horizontal, todas las fotos cargan, y se probó carrito → WhatsApp, rueda, armá la tuya y carteles.

v1:

Con Playwright, en 390×844 (celular) y 1280×800 (computadora): ancho sin desbordes, rueda, carrito, pestañas y fotos completas en las tarjetas.
