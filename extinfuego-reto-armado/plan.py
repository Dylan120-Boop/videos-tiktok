# Plan de edición del reto "¿Quién arma más rápido un extintor?". Lo usan cortar.py y mezcla.py,
# y cortar.py lo pasa a tiempos.js para capa.html. Los tiempos son segundos del video crudo (720x1280, 30 fps).
# La música va a 120 pulsos por minuto: desde el ¡YA! los tramos duran múltiplos de 0,5 s para que los cortes caigan en el pulso.
FPS=30
RAPIDO=5       # velocidad del tramo en cámara rápida (David con el seguro y el precinto)
TEMPO=1.06     # la aclaratoria va 6 % más rápida
AB=(370,640)   # encuadre de la toma abierta: punto del crudo que queda al centro
# VIDEO: marca, entra, sale, zoom inicial, zoom final, foco (None = centro), tipo ('' normal, 'fijo' cuadro congelado: sale = duración, 'rapido')
V=[
 ('gancho',  0.10,   2.60,    1.00,1.05,None,''),
 ('g1',     49.60,  50.10,    1.00,1.00,None,''),          # tres destellos de la carrera sobre "arma más rápido el extintor"
 ('g2',     70.90,  71.40,    1.00,1.00,None,''),
 ('g3',     36.30,  37.1333,  1.30,1.30,AB,''),
 ('son',     4.50,   6.20,    1.00,1.04,None,''),
 ('david',   6.8333, 7.70,    1.20,1.26,(290,560),''),
 ('alberto', 8.2667, 9.2333,  1.20,1.26,(405,570),''),
 ('vs',     33.00,   1.10,    1.30,1.30,AB,'fijo'),         # lo tapa la placa de VS
 ('van',    31.6667,32.5333,  1.30,1.30,AB,''),
 ('cuenta', 34.2333,35.7333,  1.30,1.30,AB,''),             # 3, 2, 1 cada medio segundo
 ('r1',     35.7333,38.2333,  1.30,1.30,AB,''),             # ¡YA!
 ('r2',     46.8333,49.40,    1.00,1.00,None,''),           # don Alberto: tubo sifón en la válvula
 ('r3',     49.5667,52.50,    1.00,1.00,None,''),           # David mete la válvula; la cámara pasa a don Alberto (a los 0,77 s)
 ('r5',     52.50,  54.00,    1.00,1.00,None,''),           # la cámara vuelve: David saca la válvula y voltea el cilindro
 ('r5f',    54.00,   1.50,    1.00,1.06,None,'fijo'),       # cuadro congelado para el chiste
 ('r6',     54.4333,56.4333,  1.00,1.00,None,''),           # don Alberto enrosca
 ('r7',     57.3667,59.8667,  1.00,1.00,None,''),           # don Alberto: seguro
 ('r8',     60.00,  62.50,    1.00,1.00,None,''),           # David enrosca
 ('r9',     65.00,  68.00,    1.00,1.00,None,''),           # don Alberto: manguera
 ('r10',    70.1333,72.6333,  1.00,1.08,(470,560),''),      # don Alberto: llave
 ('listo',  72.6333,74.6333,  1.00,1.00,None,''),           # el extintor de don Alberto ya armado, David atrás
 ('espera', 75.20,  78.20,    1.00,1.12,(560,420),''),      # David pone la manguera, don Alberto espera
 ('rapido', 78.4333,93.4333,  1.00,1.00,None,'rapido'),     # seguro y precinto en cámara rápida
 ('david2', 93.4333,95.4333,  1.00,1.00,None,''),
 ('ganador',95.4667,96.98,    1.00,1.00,None,''),
 ('premio', 96.98,  98.74,    1.00,1.00,None,''),
 ('churrasco',98.74,99.86,    1.50,1.58,(385,640),''),
 ('risa',   99.86, 100.7333,  1.00,1.00,None,''),
 ('fin',   100.6667, 5.50,    1.00,1.05,(240,640),'fijo'),  # notificación + placa final
]
# VOZ: nombre, entra, sale, marca de video donde arranca, desfase, tempo, tipo de toma ('cerca' del micrófono o 'lejos'), ajuste en dB
VOZ=[('gancho',0.10,4.4333,'gancho',0,1,'cerca',0),('son',4.50,6.20,'son',0,1,'cerca',0),('david',6.8333,7.70,'david',0,1,'cerca',0),('alberto',8.2667,9.2333,'alberto',0,1,'cerca',0),
     ('van',31.6667,32.5667,'van',0,1,'lejos',-1),
     ('final',95.4667,98.72,'ganador',0,1,'cerca',0),('premio',98.72,99.86,'ganador',3.2533,1,'cerca',0),('risa',99.86,100.7333,'ganador',4.3933,1,'cerca',-4)]
# La aclaratoria va en off sobre la carrera, sin los titubeos: arranca 1,45 s después del ¡YA! y se calla durante el chiste del cilindro.
_vo=[('a',10.58,12.86,.20),('b',13.08,15.28,.14),('c',16.52,18.12,.02),('d',18.41,19.10,None),('e',19.64,22.80,.25),('f',23.18,26.02,.23),('g',27.24,31.14,0)]
_t=1.45;SIGUE=11.1    # SIGUE: segundos después del ¡YA! en que retoma la voz (r6 arranca a los 11,0)
for n,a,b,pausa in _vo:
    if n=='e':_t=max(_t,SIGUE)
    VOZ.append((n,a,b,'r1',round(_t,3),TEMPO,'lejos',0));_t+=(b-a)/TEMPO+(pausa or 0)
