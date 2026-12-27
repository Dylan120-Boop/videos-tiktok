# Canales nuevos: Casi Caigo y Vitrina Animada

Pilotos y fotos de perfil. Usan el mismo motor que `../los-pueblos-raros` (los enlaces `motor`, `motor2` y `package.json` apuntan ahí).

- `captura/`: piloto de Casi Caigo (83 s).
- `burbuja/`: piloto de Vitrina Animada (35 s). El negocio es inventado y el video lo dice.
- `perfiles/`: fotos de perfil, 1080×1080.
- `videos/`: videos terminados.
- `guiones/`: lo que dice cada voz y los textos para publicar.

Antes de grabar, `npm install` en `../los-pueblos-raros` y, aquí, `ln -s ../los-pueblos-raros/node_modules node_modules`. Después, desde esta carpeta:

    bash motor/revisa.sh captura 1.2,3.4                    # fotos de prueba en /tmp/H_captura.jpg
    node captura/audio.mjs                                  # mezcla de sonido
    SW=1 node motor/grabar.cjs captura 4                    # graba por partes
    bash motor/entrega.sh captura videos/casi-caigo-piloto.mp4
