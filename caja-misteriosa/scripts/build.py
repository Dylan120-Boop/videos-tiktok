# Genera compositions/slot.html a partir de las tiras en assets/strips
import os, random, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys
# Uso: python3 scripts/build.py [archivo_ganador "Nombre ganador"]
# Sin argumentos: video original (Reynaga). Con argumentos: tiro sobre sorteo/estado.json
if len(sys.argv) > 2:
    estado = json.load(open(f"{ROOT}/sorteo/estado.json"))
    WINNER_FILE, WINNER_NAME = sys.argv[1], sys.argv[2]
    strips = [d["archivo"] for d in estado["disponibles"]]
else:
    WINNER_FILE, WINNER_NAME = "reynaga.png", "Reynaga"
    strips = sorted(f for f in os.listdir(f"{ROOT}/assets/strips") if f[0] in "ti")
rng = random.Random(7)
others = [f for f in strips if f != WINNER_FILE]
rng.shuffle(others)
TOTAL = len(others) + 1  # + ganador

def card(src, cls, extra=""):
    dark = os.path.basename(src).startswith("i")
    return (f'<div class="card {cls} {"dark" if dark else "light"}" {extra}>'
            f'<img src="assets/strips/{src}" alt="" /><i class="fade"></i></div>')

# --- lluvia de tiras (todas las marcas, Reynaga incluida) ---
rain_order = others[:]
rain_order.insert(len(rain_order) // 2, WINNER_FILE)
rain = []
rain_js = []
for k, s in enumerate(rain_order):
    x = rng.uniform(-150, 150)
    r = rng.uniform(-14, 14)
    rain.append(card(s, "drop", f'id="drop{k}"'))
    rain_js.append([round(x, 1), round(r, 1)])

# --- carrete ---
reel_list = others[:] + rng.sample(others, len(others)) + rng.sample(others, len(others))
WIN = len(reel_list) - 3
reel_list.insert(WIN, WINNER_FILE)
reel = [card(s, "rc", f'id="rc{k}"') for k, s in enumerate(reel_list)]

# --- confeti ---
colors = ["#ffc93c", "#ff3d68", "#3df2ff", "#ffffff", "#7cff6b"]
conf = []
conf_js = []
for k in range(70):
    c = colors[k % len(colors)]
    w = rng.choice([14, 18, 22]); h = rng.choice([24, 30, 36])
    conf.append(f'<b class="conf" id="cf{k}" style="width:{w}px;height:{h}px;background:{c}"></b>')
    conf_js.append([round(rng.uniform(-520, 520)), round(rng.uniform(-900, -300)), round(rng.uniform(-720, 720)), round(rng.uniform(0, 0.35), 2)])

bulbs = "".join(f'<b class="bulb" id="bulb{k}"></b>' for k in range(14))

html = f"""<template>
  <style>
    #root {{ position:absolute; inset:0; overflow:hidden; font-family:'Montserrat',sans-serif;
      background: radial-gradient(1200px 900px at 50% 45%, #3a1460 0%, #1a0830 45%, #0b0414 100%); }}
    .rays {{ position:absolute; left:50%; top:1020px; width:2600px; height:2600px; margin:-1300px 0 0 -1300px; opacity:.18;
      background: repeating-conic-gradient(from 0deg, #ffc93c 0deg 6deg, transparent 6deg 18deg); border-radius:50%; }}
    /* Encabezado */
    #hdr {{ position:absolute; left:0; right:0; top:180px; text-align:center; z-index:30; }}
    #kicker {{ font-family:'Montserrat'; font-weight:800; font-size:34px; letter-spacing:.28em; color:#ffc93c; }}
    #count {{ font-family:'Archivo Black'; font-size:190px; line-height:1; color:#fff; margin-top:6px;
      text-shadow:0 0 40px rgba(255,61,104,.8), 0 8px 0 #b0123a; }}
    #sub {{ font-family:'Archivo Black'; font-size:58px; line-height:1.05; color:#fff; text-transform:uppercase;
      text-shadow:0 0 6px #000, 0 0 14px #000, 0 6px 24px rgba(0,0,0,.9); }}
    #sub span {{ color:#ff3d68; }}
    /* Tarjetas */
    .card {{ position:absolute; width:760px; height:250px; border-radius:26px; overflow:hidden;
      box-shadow:0 14px 40px rgba(0,0,0,.45); }}
    .card.light {{ background:#fff; }} .card.dark {{ background:#0e1117; }}
    .card img {{ position:absolute; left:0; top:0; height:100%; width:auto; }}
    .card .fade {{ position:absolute; right:0; top:0; bottom:0; width:120px; }}
    .card.light .fade {{ background:linear-gradient(90deg, rgba(255,255,255,0), #fff 80%); }}
    .card.dark .fade {{ background:linear-gradient(90deg, rgba(14,17,23,0), #0e1117 80%); }}
    .drop {{ left:160px; top:-300px; z-index:5; opacity:0; }}
    /* Máquina */
    #machine {{ position:absolute; left:70px; top:640px; width:940px; height:1180px; z-index:10; }}
    #body {{ position:absolute; inset:0; border-radius:60px 60px 30px 30px;
      background:linear-gradient(180deg,#ff3d68 0%,#d11845 40%,#8e0b2c 100%);
      box-shadow:inset 0 0 0 14px #ffc93c, inset 0 0 0 22px #b8860b, 0 30px 80px rgba(0,0,0,.6); }}
    #slot {{ position:absolute; left:250px; top:-14px; width:440px; height:34px; border-radius:17px;
      background:#120414; box-shadow:0 0 0 8px #ffc93c; }}
    #marquee {{ position:absolute; left:60px; right:60px; top:50px; height:120px; border-radius:30px;
      background:#2a0a1c; box-shadow:inset 0 0 0 6px #ffc93c; display:flex; align-items:center; justify-content:center; }}
    #marquee-win {{ position:absolute; font-family:'Archivo Black'; font-size:64px; color:#fff; opacity:0; text-shadow:0 0 24px #ffc93c; }}
    #marquee-txt {{ font-family:'Archivo Black'; font-size:54px; color:#ffc93c; letter-spacing:.04em;
      text-shadow:0 0 18px rgba(255,201,60,.8); }}
    .bulb {{ position:absolute; width:22px; height:22px; border-radius:50%; background:#fff6c8;
      box-shadow:0 0 16px 6px rgba(255,220,120,.9); }}
    #window {{ position:absolute; left:60px; right:60px; top:200px; height:560px; border-radius:30px; overflow:hidden;
      background:linear-gradient(180deg,#0c0410,#24122e 50%,#0c0410); box-shadow:inset 0 0 0 8px #ffc93c; }}
    #reel {{ position:absolute; left:0; right:0; top:0; }}
    .rc {{ left:50px; }}
    #shade {{ position:absolute; inset:0; pointer-events:none; z-index:3;
      background:linear-gradient(180deg, rgba(8,2,12,.92) 0%, rgba(8,2,12,0) 30%, rgba(8,2,12,0) 70%, rgba(8,2,12,.92) 100%); }}
    #payline {{ position:absolute; left:20px; right:20px; top:345px; height:270px; border-radius:30px; z-index:4;
      box-shadow:0 0 0 6px #ffc93c, 0 0 40px rgba(255,201,60,.7); }}
    .arrow {{ position:absolute; top:454px; width:0; height:0; border-top:26px solid transparent; border-bottom:26px solid transparent; z-index:5; }}
    #arL {{ left:8px; border-left:40px solid #ffc93c; }} #arR {{ right:8px; border-right:40px solid #ffc93c; }}
    #tray {{ position:absolute; left:120px; right:120px; top:820px; height:120px; border-radius:20px;
      background:#2a0a1c; box-shadow:inset 0 0 0 6px #b8860b; }}
    #lever {{ position:absolute; left:1012px; top:860px; width:26px; height:300px; z-index:9; transform-origin:50% 100%; }}
    #stick {{ position:absolute; inset:0; border-radius:13px; background:linear-gradient(90deg,#999,#eee,#999); }}
    #ball {{ position:absolute; left:-37px; top:-80px; width:100px; height:100px; border-radius:50%;
      background:radial-gradient(circle at 35% 30%, #ff9ab0, #e0123f 55%, #7a0620); }}
    #leverbase {{ position:absolute; left:990px; top:1130px; width:70px; height:90px; border-radius:16px; background:#b8860b; z-index:8; }}
    #flash {{ position:absolute; inset:0; background:#fff; opacity:0; z-index:40; }}
    #win {{ position:absolute; left:0; right:0; top:200px; text-align:center; z-index:31; opacity:0; }}
    #win-k {{ font-family:'Archivo Black'; font-size:64px; color:#ffc93c; text-shadow:0 0 30px rgba(255,201,60,.8); }}
    #win-name {{ font-family:'Archivo Black'; font-size:150px; line-height:1; color:#fff; text-transform:uppercase;
      text-shadow:0 0 40px rgba(255,61,104,.9), 0 8px 0 #b0123a; }}
    #win-sub {{ font-family:'Montserrat'; font-weight:800; font-size:40px; color:#fff; margin-top:16px; }}
    .conf {{ position:absolute; left:540px; top:1020px; z-index:28; opacity:0; border-radius:4px; }}
  </style>
  <div id="root" data-composition-id="slot" data-width="1080" data-height="1920" data-layout-allow-overflow data-layout-allow-overlap>
    <div class="rays" id="rays"></div>
    {''.join(rain)}
    <div id="hdr" style="z-index:30">
      <div id="kicker" data-var-text="kicker">SANTA CRUZ · BOLIVIA</div>
      <div id="count">0</div>
      <div id="sub">marcas <span>sin</span> página web</div>
    </div>
    <div id="machine">
      <div id="body"></div>
      <div id="slot"></div>
      <div id="marquee"><div id="marquee-txt" data-var-text="marquee">¿A QUIÉN LE TOCA?</div><div id="marquee-win">¡GANADOR!</div>{bulbs}</div>
      <div id="window">
        <div id="reel">{''.join(reel)}</div>
        <div id="shade"></div>
      </div>
      <div id="payline"></div><i class="arrow" id="arL"></i><i class="arrow" id="arR"></i>
      <div id="tray"></div>
    </div>
    <div id="leverbase"></div>
    <div id="lever"><div id="stick"></div><div id="ball"></div></div>
    <div id="win">
      <div id="win-k">¡LE TOCÓ A</div>
      <div id="win-name" data-var-text="winner" style="font-size:{min(150, int(1250/(len(WINNER_NAME)+1)))}px">{WINNER_NAME.upper()}!</div>
      <div id="win-sub" data-var-text="winsub">1 de {TOTAL} marcas sin página web</div>
    </div>
    {''.join(conf)}
    <div id="flash"></div>
  </div>
  <script>
    const TOTAL = {TOTAL};
    const RAIN = {json.dumps(rain_js)};
    const CONF = {json.dumps(conf_js)};
    const PITCH = 280, WIN = {WIN}, NREEL = {len(reel_list)};
    const tl = gsap.timeline({{ paused: true }});

    // posiciones de las tarjetas del carrete
    for (let k = 0; k < NREEL; k++) gsap.set('#rc' + k, {{ y: 15 + k * PITCH }});
    // bombillas alrededor del cartel
    for (let k = 0; k < 14; k++) {{
      const top = k < 7;
      gsap.set('#bulb' + k, {{ x: 30 + (k % 7) * 120, y: top ? -11 : 109 }});
    }}
    tl.fromTo('.bulb', {{ opacity: 1 }}, {{ opacity: .25, duration: .25, stagger: {{ each: .07, repeat: 23, yoyo: true }}, ease: 'none' }}, 0);
    tl.fromTo('#rays', {{ rotation: 0 }}, {{ rotation: 40, duration: 10, ease: 'none' }}, 0);

    // reel en reposo: muestra la tarjeta 1 en la línea de pago
    const y0 = 140 - 1 * PITCH;
    tl.set('#reel', {{ y: y0 }}, 0);

    // --- 1) lluvia de marcas: van entrando por arriba y cargando ---
    const T0 = 0.2, STEP = 0.035, FALL = 0.5;
    RAIN.forEach(([x, r], k) => {{
      const t = T0 + k * STEP;
      tl.fromTo('#drop' + k, {{ x: x, y: 0, rotation: r, scale: .62, opacity: 1 }},
        {{ x: 0, y: 1040, rotation: 0, scale: .55, duration: FALL, ease: 'power2.in' }}, t);
      tl.set('#drop' + k, {{ opacity: 0 }}, t + FALL);
    }});
    const LOAD_END = T0 + (RAIN.length - 1) * STEP + FALL;
    const counter = {{ v: 0 }};
    tl.fromTo(counter, {{ v: 0 }}, {{ v: TOTAL, duration: LOAD_END - (T0 + FALL), ease: 'none',
      onUpdate: () => {{ document.querySelector('#count').textContent = Math.round(counter.v); }} }}, T0 + FALL);
    tl.fromTo('#machine', {{ y: 0 }}, {{ y: 6, duration: STEP / 2, yoyo: true, repeat: RAIN.length * 2 - 1, ease: 'sine.inOut' }}, T0 + FALL);
    tl.fromTo('#count', {{ scale: 1 }}, {{ scale: 1.15, duration: .18, yoyo: true, repeat: 1, ease: 'power2.out' }}, LOAD_END);

    // --- 2) palanca ---
    const PULL = LOAD_END + 0.25;
    tl.fromTo('#lever', {{ scaleY: 1 }}, {{ scaleY: -0.55, duration: .28, ease: 'power3.in' }}, PULL);
    tl.to('#lever', {{ scaleY: 1, duration: .45, ease: 'back.out(2)' }}, PULL + .3);
    tl.to('#marquee-txt', {{ scale: 1.12, duration: .2, yoyo: true, repeat: 3 }}, PULL);

    // --- 3) giro ---
    const SPIN = PULL + 0.25;
    const yWin = 140 - WIN * PITCH;
    const yFast = y0 - 6 * PITCH;
    tl.to('#reel', {{ y: yFast, duration: .45, ease: 'power2.in' }}, SPIN);
    tl.to('#reel', {{ y: yWin, duration: 3.2, ease: 'power4.out' }}, SPIN + .45);
    tl.fromTo('#reel', {{ filter: 'blur(0px)' }}, {{ filter: 'blur(7px)', duration: .45, ease: 'power2.in' }}, SPIN);
    tl.to('#reel', {{ filter: 'blur(0px)', duration: 2.0, ease: 'power2.out' }}, SPIN + 1.0);
    tl.to('#hdr', {{ opacity: .35, duration: .4 }}, SPIN);

    // --- 4) ganador: Reynaga ---
    const LAND = SPIN + .45 + 3.2;
    tl.fromTo('#flash', {{ opacity: 0 }}, {{ opacity: .85, duration: .06, yoyo: true, repeat: 1 }}, LAND - .05);
    tl.fromTo('#rc' + WIN, {{ scale: 1 }}, {{ scale: 1.06, duration: .3, yoyo: true, repeat: 5, ease: 'sine.inOut' }}, LAND);
    tl.fromTo('#payline', {{ boxShadow: '0 0 0 6px #ffc93c, 0 0 40px rgba(255,201,60,.7)' }},
      {{ boxShadow: '0 0 0 12px #ffffff, 0 0 90px rgba(255,201,60,1)', duration: .25, yoyo: true, repeat: 7 }}, LAND);
    tl.to('#hdr', {{ opacity: 0, duration: .2 }}, LAND);
    tl.fromTo('#win', {{ opacity: 0, scale: .6 }}, {{ opacity: 1, scale: 1, duration: .5, ease: 'back.out(2.2)' }}, LAND + .1);
    tl.to('#marquee-txt', {{ opacity: 0, duration: .1 }}, LAND);
    tl.fromTo('#marquee-win', {{ opacity: 0, scale: .7 }}, {{ opacity: 1, scale: 1, duration: .3, ease: 'back.out(3)' }}, LAND);
    CONF.forEach(([dx, dy, rot, d], k) => {{
      tl.fromTo('#cf' + k, {{ x: 0, y: 0, rotation: 0, opacity: 1 }},
        {{ x: dx, y: dy, rotation: rot, duration: .9, ease: 'power3.out', immediateRender: false }}, LAND + d);
      tl.to('#cf' + k, {{ y: dy + 900, rotation: rot * 2, duration: 2.2, ease: 'power1.in' }}, LAND + d + .9);
    }});
    window.__timelines['slot'] = tl;
  </script>
</template>
"""
os.makedirs(f"{ROOT}/compositions", exist_ok=True)
open(f"{ROOT}/compositions/slot.html", "w").write(html)
print("total", TOTAL, "reel", len(reel_list), "win", WIN)
