"""Genera el video de 1955 Burger (index.html + compositions/*.html) desde el guion.

Uso (desde la carpeta 1955-video):
    python3 src/make.py                       # tiempos estimados (sin voz todavía)
    python3 src/make.py assets/transcript.json  # tiempos reales de la voz de ElevenLabs

Todas las escenas, subtítulos y efectos se ubican según el momento en que se dice
cada palabra, así que al cambiar la voz todo se vuelve a sincronizar solo.
"""
import json, re, sys, pathlib, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
LINES = [l.strip() for l in (ROOT / "src/guion.txt").read_text(encoding="utf-8").splitlines() if l.strip()]
VOICE = "assets/voz.mp3"
HAS_VOICE = (ROOT / VOICE).exists()

# ---------------------------------------------------------------- palabras y tiempos
def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", w)

def tokens(line):
    """Palabras para mostrar. 'mil novecientos cincuenta y cinco' se muestra como 1955."""
    raw = line.split()
    out, i = [], 0
    while i < len(raw):
        chunk = [norm(x) for x in raw[i:i + 5]]
        if chunk[:5] == ["mil", "novecientos", "cincuenta", "y", "cinco"]:
            tail = re.sub(r"[A-Za-zÁÉÍÓÚáéíóúñÑ]", "", raw[i + 4])
            out.append({"text": "1955" + tail, "spoken": raw[i:i + 5]})
            i += 5
        else:
            out.append({"text": raw[i], "spoken": [raw[i]]})
            i += 1
    return out

def estimate():
    t, words = 0.3, []
    for li, line in enumerate(LINES):
        toks = tokens(line)
        dur = len(line) / 15.5 + line.count("…") * .35 + line.count(":") * .2 + line.count(". ") * .3
        weights = []
        for tk in toks:
            w = sum(len(s) + 1 for s in tk["spoken"])
            weights.append(w)
            if tk["text"].endswith(("…", ":", ".", "?")):
                weights.append(-6)  # pausa después
            else:
                weights.append(0)
        total = sum(abs(x) for x in weights)
        acc = 0
        for k, tk in enumerate(toks):
            s = t + acc / total * dur
            acc += weights[2 * k]
            e = t + acc / total * dur
            acc += abs(weights[2 * k + 1])
            words.append({"line": li, "text": tk["text"], "start": round(s, 3), "end": round(e, 3)})
        t += dur + .35
    return words

def from_transcript(path):
    """Usa los tiempos de `hyperframes transcribe` y los asigna a las palabras del guion en orden."""
    tr = [w for w in json.loads(pathlib.Path(path).read_text())]
    tr = [w for w in tr if norm(w.get("text", ""))]
    words, j = [], 0
    for li, line in enumerate(LINES):
        for tk in tokens(line):
            n = len(tk["spoken"])
            # la transcripción puede traer "1955" como una sola palabra
            if j < len(tr) and norm(tr[j]["text"]) == "1955":
                n = 1
            seg = tr[j:j + n] if j < len(tr) else [tr[-1]]
            j += n
            words.append({"line": li, "text": tk["text"], "start": seg[0]["start"], "end": seg[-1]["end"]})
    return words

WORDS = from_transcript(sys.argv[1]) if len(sys.argv) > 1 else estimate()

def T(line, word, nth=1):
    """Momento (en segundos del video) en que se dice `word` en la frase número `line` (desde 1)."""
    hits = [w for w in WORDS if w["line"] == line - 1 and norm(w["text"]) == norm(word)]
    return hits[nth - 1]["start"]

def LS(line):
    return [w for w in WORDS if w["line"] == line - 1][0]["start"]

def LE(line):
    return [w for w in WORDS if w["line"] == line - 1][-1]["end"]

END = round(LE(len(LINES)) + 2.6, 2)

# ---------------------------------------------------------------- escenas y cortes
# cada escena empieza justo antes de su frase
CUTS = [0]
for n in range(2, len(LINES) + 1):
    CUTS.append(round(LS(n) - .12, 3))
NAMES = ["hook", "nombre", "viaje", "lema", "identidad", "demo", "disenos", "features", "whatsapp", "amor", "ustedes", "cta"]
assert len(NAMES) == len(LINES)
SCENES = []
for i, nm in enumerate(NAMES):
    s = CUTS[i]
    e = CUTS[i + 1] if i + 1 < len(CUTS) else END
    SCENES.append((nm, s, round(e - s, 3)))
START = {nm: s for nm, s, d in SCENES}
DUR = {nm: d for nm, s, d in SCENES}

def L(nm, t):
    """Pasa un tiempo del video a tiempo local de la escena."""
    return round(t - START[nm], 3)

# ---------------------------------------------------------------- estilo común
CRUMPLE = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='520' height='520'%3E%3Cfilter id='c'%3E"
           "%3CfeTurbulence type='fractalNoise' baseFrequency='.008' numOctaves='5' seed='11'/%3E%3CfeDiffuseLighting lighting-color='%23fff' surfaceScale='3'%3E"
           "%3CfeDistantLight azimuth='60' elevation='42'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)'/%3E%3C/svg%3E\")")
WEAR = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='w'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='3' seed='4'/%3E"
        "%3CfeColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23w)'/%3E%3C/svg%3E\")")
BASE_CSS = f"""
@font-face{{font-family:'League Spartan';font-weight:500;src:url('assets/fonts/league-spartan-500.woff2') format('woff2')}}
@font-face{{font-family:'League Spartan';font-weight:700;src:url('assets/fonts/league-spartan-700.woff2') format('woff2')}}
@font-face{{font-family:'League Spartan';font-weight:900;src:url('assets/fonts/league-spartan-900.woff2') format('woff2')}}
@font-face{{font-family:'Bebas Neue';font-weight:400;src:url('assets/fonts/bebas-neue-400.woff2') format('woff2')}}
@font-face{{font-family:'Gochi Hand';font-weight:400;src:url('assets/fonts/gochi-hand-400.woff2') format('woff2')}}
#root{{position:absolute;inset:0;overflow:hidden;font-family:'League Spartan',sans-serif;color:#121212}}
#root *{{box-sizing:border-box}}
.bg{{position:absolute;inset:0}}
.bg-cream{{background:#F4EBDD}}
.bg-cream::before{{content:"";position:absolute;inset:0;background:{CRUMPLE};background-size:520px;opacity:.22;mix-blend-mode:multiply}}
.bg-red{{background:#D3121C}}
.bg-red::before{{content:"";position:absolute;inset:0;background:{CRUMPLE};background-size:520px;opacity:.2;mix-blend-mode:multiply}}
.bg-night{{background:#141312}}
.bg-night::before{{content:"";position:absolute;inset:0;background:{CRUMPLE};background-size:520px;opacity:.17;mix-blend-mode:screen}}
.bg-night::after{{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,transparent 25%,rgba(0,0,0,.65) 100%)}}
.ls{{font-family:'League Spartan',sans-serif;font-weight:900;letter-spacing:-.045em;text-transform:uppercase;line-height:.9}}
.bebas{{font-family:'Bebas Neue',sans-serif;font-weight:400;text-transform:uppercase;line-height:.88}}
.gochi{{font-family:'Gochi Hand',cursive;font-weight:400}}
.worn{{-webkit-mask-image:{WEAR};mask-image:{WEAR};-webkit-mask-size:240px;mask-size:240px}}
.checker{{position:absolute;left:0;right:0;height:96px;background:conic-gradient(#D3121C 25%,#F4EBDD 0 50%,#D3121C 0 75%,#F4EBDD 0) 0 0/96px 96px;-webkit-mask-image:{WEAR};mask-image:{WEAR};-webkit-mask-size:300px;mask-size:300px}}
.neon{{color:#FFF3DA;text-shadow:0 0 8px rgba(255,240,210,.9),0 0 30px rgba(255,214,160,.5),0 0 80px rgba(255,190,120,.3)}}
.neon-red{{color:#FF3B3B;text-shadow:0 0 6px #ff2a2a,0 0 24px rgba(255,30,30,.7)}}
.post{{position:absolute;border-radius:22px;overflow:hidden;box-shadow:0 40px 60px -30px rgba(0,0,0,.6)}}
.post img{{width:100%;height:100%;object-fit:cover;display:block}}
.chip{{position:absolute;font-family:'Bebas Neue',sans-serif;font-size:58px;line-height:1;padding:14px 26px 8px;border-radius:999px;background:#D3121C;color:#FAF1E2;white-space:nowrap;box-shadow:0 18px 30px -16px rgba(0,0,0,.6)}}
.chip.ink{{background:#121212;color:#F4EBDD}}
.tablet{{position:absolute;background:#121212;border-radius:44px;padding:20px;box-shadow:0 50px 80px -40px rgba(0,0,0,.8)}}
.tablet .scr{{position:relative;width:100%;height:100%;border-radius:26px;overflow:hidden;background:#141312}}
.tablet video{{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}}
.hand-arrow path{{fill:none;stroke:currentColor;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}}
"""

def scene_file(nm, css, html, js, extra_root_attrs=""):
    return f"""<template>
  <style>{BASE_CSS}{css}</style>
  <div id="root" data-composition-id="{nm}" data-width="1080" data-height="1920"{extra_root_attrs}>
{html}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{js}
    window.__timelines["{nm}"] = tl;
  </script>
</template>
"""

def arrow_svg(id_, d, w, h, style, color="#D3121C"):
    return (f'<svg id="{id_}" class="hand-arrow" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'style="position:absolute;color:{color};overflow:visible;{style}"><path d="{d}" pathLength="1" '
            f'stroke-dasharray="1" stroke-dashoffset="1"/></svg>')

POSTS = ["p06", "p18", "p16", "p05", "p20", "p08", "p17", "p15", "p32", "p26", "p28", "p30", "p07", "p14", "p10", "p24", "p02", "p21"]

# ================================================================ ESCENAS
S = {}

# ---- 1. HOOK: el feed de su Instagram corriendo
def s_hook():
    nm = "hook"; d = DUR[nm]
    cols = [POSTS[0:6], POSTS[6:12], POSTS[12:18]]
    html = ['    <div class="bg bg-cream"></div>', '    <div id="hook-wall" style="position:absolute;left:-90px;top:-260px;width:1260px;height:2500px;display:flex;gap:20px">']
    for ci, col in enumerate(cols):
        html.append(f'      <div id="hook-col{ci}" style="display:flex;flex-direction:column;gap:20px;width:406px">')
        for p in col + col[:2]:
            html.append(f'        <div style="position:relative;width:406px;height:507px;border-radius:18px;overflow:hidden;box-shadow:0 20px 30px -18px rgba(0,0,0,.5)"><img src="assets/posts/{p}.jpg" style="width:100%;height:100%;object-fit:cover;display:block"></div>')
        html.append('      </div>')
    html.append('    </div>')
    html.append('    <div id="hook-shade" style="position:absolute;inset:0;background:linear-gradient(rgba(18,18,18,.0) 35%,rgba(18,18,18,.55) 100%)"></div>')
    html.append('''    <div id="hook-card" style="position:absolute;left:110px;top:300px;width:860px;padding:34px 36px 32px;border-radius:40px;background:#FBF7F1;box-shadow:0 50px 90px -30px rgba(0,0,0,.7)">
      <div style="display:flex;align-items:center;gap:28px">
        <div style="flex:none;width:150px;height:150px;border-radius:50%;background:#121212;display:grid;place-items:center;box-shadow:0 0 0 6px #FBF7F1,0 0 0 11px #D3121C"><span class="ls neon" style="font-size:54px">1955</span></div>
        <div><div style="font:700 50px/1 'League Spartan';letter-spacing:-.02em">1955.burger</div>
          <div style="font:500 32px/1.2 'League Spartan';color:#6b6460;margin-top:10px">Santa Cruz de la Sierra</div></div>
      </div>
      <div style="display:flex;gap:16px;margin-top:28px">
        <div style="flex:1;text-align:center;background:#D3121C;color:#FAF1E2;font:700 36px/1 'League Spartan';padding:22px 0 18px;border-radius:18px">Seguir</div>
        <div style="flex:1;text-align:center;background:#E9E6E2;font:700 36px/1 'League Spartan';padding:22px 0 18px;border-radius:18px">Mensaje</div>
      </div>
    </div>''')
    html.append('''    <svg id="hook-heart" viewBox="0 0 24 24" width="230" height="230" style="position:absolute;left:700px;top:690px;color:#E0202A;filter:drop-shadow(0 20px 20px rgba(0,0,0,.35))"><path fill="currentColor" d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.3 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.6 0 5.9 3.5 4.4 7.2C19.5 16.4 12 21 12 21z"/></svg>''')
    html.append('    <div id="hook-note" class="gochi" style="position:absolute;left:120px;top:760px;font-size:76px;color:#121212;background:#F4B12C;padding:10px 30px 4px;border-radius:14px;transform-origin:left center">¡qué lindo IG!</div>')
    tIG = L(nm, T(1, "Instagram"))
    js = f"""
    tl.fromTo("#hook-col0",{{y:0}},{{y:-1050,duration:{d},ease:"none"}},0);
    tl.fromTo("#hook-col1",{{y:-1050}},{{y:-150,duration:{d},ease:"none"}},0);
    tl.fromTo("#hook-col2",{{y:-200}},{{y:-1250,duration:{d},ease:"none"}},0);
    tl.fromTo("#hook-wall",{{rotation:-7,scale:1.08}},{{rotation:-7,scale:1.08,duration:.01}},0);
    tl.fromTo("#hook-card",{{y:120,scale:.7,opacity:0}},{{y:0,scale:1,opacity:1,duration:.55,ease:"back.out(1.5)"}},.9);
    tl.fromTo("#hook-heart",{{scale:0,rotation:-25}},{{scale:1,rotation:8,duration:.5,ease:"back.out(2.2)"}},{tIG});
    tl.fromTo("#hook-note",{{scale:0,rotation:-10,opacity:0}},{{scale:1,rotation:-4,opacity:1,duration:.45,ease:"back.out(1.8)"}},{tIG + .25});
    tl.to("#hook-card,#hook-heart,#hook-note",{{scale:.4,opacity:0,filter:"blur(10px)",duration:.3,ease:"power3.in"}},{d - .38});
    tl.to("#hook-wall",{{scale:2.4,filter:"blur(14px)",opacity:0,duration:.38,ease:"power3.in"}},{d - .38});
"""
    sfx = [(START[nm] + .9 + .15, "pop"), (START[nm] + tIG + .05, "pop"), (START[nm] + d - .4, "whoosh")]
    return scene_file(nm, "", "\n".join(html), js), sfx

# ---- 2. NOMBRE: letrero de neón
def s_nombre():
    nm = "nombre"; d = DUR[nm]
    html = '''    <div class="bg bg-night"></div>
    <div id="nombre-circle" style="position:absolute;left:90px;top:250px;width:900px;height:900px;border-radius:50%;background:#0b0a0a;box-shadow:inset 0 0 90px rgba(0,0,0,.95),0 40px 90px -40px #000;overflow:hidden">
      <div style="position:absolute;inset:0;background:''' + CRUMPLE + ''';background-size:420px;opacity:.22;mix-blend-mode:screen"></div>
    </div>
    <div id="nombre-l" style="position:absolute;left:90px;top:610px;width:150px;height:24px;border-top:6px solid #FF3B3B;border-bottom:6px solid #FF3B3B;transform-origin:right center"></div>
    <div id="nombre-r" style="position:absolute;right:90px;top:610px;width:150px;height:24px;border-top:6px solid #FF3B3B;border-bottom:6px solid #FF3B3B;transform-origin:left center"></div>
    <div id="nombre-1955" class="ls neon" style="position:absolute;left:0;right:0;top:500px;text-align:center;font-size:250px">1955</div>
    <div id="nombre-volv" class="bebas neon-red" style="position:absolute;left:0;right:0;top:780px;text-align:center;font-size:104px">Volvimos al origen</div>
    <div id="nombre-burger" class="gochi" style="position:absolute;left:0;right:0;top:340px;text-align:center;font-size:72px;color:#F4EBDD">burgers &amp; shakes</div>'''
    js = """
    tl.fromTo("#nombre-circle",{scale:.6,opacity:0},{scale:1,opacity:1,duration:.5,ease:"expo.out"},0);
    tl.fromTo("#nombre-1955",{opacity:0},{opacity:1,duration:.04},.12);
    tl.to("#nombre-1955",{opacity:.25,duration:.04},.2);
    tl.to("#nombre-1955",{opacity:1,duration:.04},.28);
    tl.to("#nombre-1955",{opacity:.4,duration:.03},.42);
    tl.to("#nombre-1955",{opacity:1,duration:.03},.47);
    tl.fromTo("#nombre-l,#nombre-r",{scaleX:0},{scaleX:1,duration:.4,ease:"expo.out"},.35);
    tl.fromTo("#nombre-volv",{opacity:0},{opacity:1,duration:.04},.7);
    tl.to("#nombre-volv",{opacity:.3,duration:.04},.8);
    tl.to("#nombre-volv",{opacity:1,duration:.04},.9);
    tl.fromTo("#nombre-burger",{opacity:0,y:20},{opacity:1,y:0,duration:.4,ease:"power4.out"},1.1);
"""
    return scene_file(nm, "", html, js), [(START[nm] + .12, "impact-bass-1")]

# ---- 3. VIAJE: EE.UU. -> Santa Cruz
def s_viaje():
    nm = "viaje"; d = DUR[nm]
    tAca = L(nm, T(3, "acá."))
    route = "M190 520 C 330 380 520 470 560 620 S 760 900 880 1000"
    stamps = [("ARLINGTON", "VIRGINIA", -10, 120, 640), ("ESTAMOS EN", "TEXAS", 8, 420, 760), ("CAROLINA", "DEL NORTE", -6, 700, 560)]
    st_html = []
    for i, (a, b, r, x, y) in enumerate(stamps):
        st_html.append(f'''    <svg id="viaje-st{i}" viewBox="0 0 120 120" width="250" height="250" style="position:absolute;left:{x}px;top:{y}px;color:#B3202A;opacity:0" class="worn">
      <defs><path id="viaje-ar{i}" d="M20 60 a40 40 0 1 1 80 0"/></defs>
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="3.5"/><circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/>
      <text font-family="Bebas Neue" font-size="13" fill="currentColor" letter-spacing="2"><textPath href="#viaje-ar{i}" startOffset="50%" text-anchor="middle">{a}</textPath></text>
      <text x="60" y="{70 if len(b) > 6 else 72}" text-anchor="middle" font-family="Bebas Neue" font-size="{19 if len(b) > 6 else 26}" fill="currentColor">{b}</text>
      <path d="M38 84h44" stroke="currentColor" stroke-width="2"/><text x="60" y="98" text-anchor="middle" font-family="Bebas Neue" font-size="11" fill="currentColor" letter-spacing="2">1955 · ORIGEN</text></svg>''')
    html = f'''    <div class="bg bg-cream"></div>
    <div id="viaje-title" class="ls" style="position:absolute;left:90px;right:90px;top:240px;text-align:center;font-size:96px;color:#D3121C">Hasta Estados Unidos</div>
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">
      <path id="viaje-route" d="{route}" fill="none" stroke="#121212" stroke-width="8" stroke-linecap="round" stroke-dasharray="22 24"/>
      <path id="viaje-mask" d="{route}" fill="none" stroke="#F4EBDD" stroke-width="20" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"/>
    </svg>
    <div class="bebas" style="position:absolute;left:130px;top:560px;font-size:64px">EE.UU.</div>
    <svg viewBox="0 0 40 52" width="74" height="96" style="position:absolute;left:152px;top:430px"><path d="M20 50 C14 38 4 30 4 18 a16 16 0 0 1 32 0 C36 30 26 38 20 50Z" fill="#121212"/><circle cx="20" cy="18" r="6" fill="#F4EBDD"/></svg>
    <div id="viaje-sc" class="bebas" style="position:absolute;left:700px;top:1050px;font-size:64px;color:#D3121C">Santa Cruz</div>
    <svg id="viaje-pin" viewBox="0 0 40 52" width="90" height="117" style="position:absolute;left:835px;top:900px"><path d="M20 50 C14 38 4 30 4 18 a16 16 0 0 1 32 0 C36 30 26 38 20 50Z" fill="#D3121C"/><circle cx="20" cy="18" r="6" fill="#F4EBDD"/></svg>
{chr(10).join(st_html)}
    <svg id="viaje-plane" viewBox="0 0 24 24" width="96" height="96" style="position:absolute;left:-48px;top:-48px;color:#D3121C"><path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>
    <div id="viaje-pol" style="position:absolute;left:300px;top:480px;width:480px;padding:16px 16px 0;background:#FAF1E2;border-radius:8px;box-shadow:0 40px 60px -26px rgba(0,0,0,.6)">
      <div style="position:absolute;top:-22px;left:50%;width:160px;height:48px;margin-left:-80px;background:rgba(245,233,210,.85);transform:rotate(-4deg);box-shadow:0 2px 6px rgba(0,0,0,.2)"></div>
      <img src="assets/trip2.webp" style="width:100%;aspect-ratio:400/445;object-fit:cover;display:block;border-radius:4px">
      <div class="gochi" style="font-size:52px;text-align:center;padding:12px 0 16px">…y lo trajeron hasta acá</div>
    </div>'''
    js = f"""
    tl.fromTo("#viaje-title",{{opacity:0,filter:"blur(10px)"}},{{opacity:1,filter:"blur(0px)",duration:.2,ease:"power4.out"}},.05);
    tl.fromTo("#viaje-mask",{{attr:{{"stroke-dashoffset":0}}}},{{attr:{{"stroke-dashoffset":-1}},duration:2.6,ease:"power1.inOut"}},.3);
    const rp=document.querySelector("#viaje-route"),RL=rp.getTotalLength(),pl={{p:0}};
    const placePlane=()=>{{const a=rp.getPointAtLength(pl.p*RL),b=rp.getPointAtLength(Math.min(RL,pl.p*RL+2));
      const ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+90;
      gsap.set("#viaje-plane",{{x:a.x,y:a.y,rotation:ang}})}};
    tl.fromTo(pl,{{p:0}},{{p:1,duration:2.6,ease:"power1.inOut",onUpdate:placePlane}},.3);
    tl.fromTo("#viaje-plane",{{opacity:0}},{{opacity:1,duration:.15}},.3);
    tl.to("#viaje-plane",{{opacity:0,duration:.15}},2.85);
    tl.fromTo("#viaje-pin",{{scale:0,transformOrigin:"50% 100%"}},{{scale:1,duration:.45,ease:"back.out(2.5)"}},2.85);
    tl.fromTo("#viaje-sc",{{opacity:0,y:20}},{{opacity:1,y:0,duration:.3,ease:"power4.out"}},2.9);
"""
    sfx = [(START[nm] + .3, "whoosh-short"), (START[nm] + 2.9, "pop")]
    for i, (a, b, r, x, y) in enumerate(stamps):
        ts = .9 + i * .55
        js += f'    tl.fromTo("#viaje-st{i}",{{scale:2.2,rotation:{r - 20},opacity:0}},{{scale:1,rotation:{r},opacity:.9,duration:.28,ease:"power4.in"}},{ts});\n'
        sfx.append((START[nm] + ts + .28, "click"))
    tpol = max(3.0, tAca - 1.0)
    js += f'    tl.fromTo("#viaje-pol",{{y:-1200,rotation:-14}},{{y:0,rotation:4,duration:.6,ease:"back.out(1.2)"}},{tpol});\n'
    js += f'    tl.to("#viaje-pol",{{y:900,rotation:18,duration:.3,ease:"power3.in"}},{d - .3});\n'
    sfx.append((START[nm] + tpol, "whoosh-cinematic"))
    return scene_file(nm, "", html, js), sfx

# ---- 4. LEMA
def s_lema():
    nm = "lema"; d = DUR[nm]
    tV = L(nm, T(4, "Volvimos"))
    w1 = "".join(f'<span class="lt" style="display:inline-block">{c}</span>' for c in "VOLVIMOS")
    w2 = "".join(f'<span class="lt" style="display:inline-block">{c if c != " " else "&nbsp;"}</span>' for c in "AL ORIGEN")
    html = f'''    <div class="bg bg-red"></div>
    <div id="lema-ctop" class="checker" style="top:150px"></div>
    <div id="lema-cbot" class="checker" style="top:1100px"></div>
    <div id="lema-pre" class="gochi" style="position:absolute;left:0;right:0;top:340px;text-align:center;font-size:72px;color:#FAF1E2">su lema es…</div>
    <div id="lema-words" class="bebas worn" style="position:absolute;left:0;right:0;top:470px;text-align:center;color:#FAF1E2">
      <div style="font-size:250px">{w1}</div><div style="font-size:250px;color:#121212">{w2}</div>
    </div>'''
    js = f"""
    tl.fromTo("#lema-ctop",{{xPercent:-100}},{{xPercent:0,duration:.5,ease:"expo.out"}},0);
    tl.fromTo("#lema-cbot",{{xPercent:100}},{{xPercent:0,duration:.5,ease:"expo.out"}},0);
    tl.fromTo("#lema-pre",{{opacity:0,rotation:-4}},{{opacity:1,rotation:-3,duration:.25}},.05);
    tl.fromTo("#lema-words .lt",{{scale:1.9,opacity:0,filter:"blur(8px)"}},{{scale:1,opacity:1,filter:"blur(0px)",duration:.22,ease:"power4.in",stagger:.035}},{max(.25, tV - .05)});
"""
    return scene_file(nm, "", html, js), [(START[nm] + tV + .2, "impact-bass-1")]

# ---- 5. IDENTIDAD: rojo, cuadritos, flechitas, humor
def s_identidad():
    nm = "identidad"; d = DUR[nm]
    tR = L(nm, T(5, "rojo,")); tC = L(nm, T(5, "cuadritos")); tF = L(nm, T(5, "flechitas")); tH = L(nm, T(5, "humor"))
    tRisa = L(nm, T(5, "risa")); tHam = L(nm, T(5, "hambre"))
    html = f'''    <div class="bg bg-cream"></div>
    <div id="ide-flood" style="position:absolute;inset:0;background:#D3121C;clip-path:circle(0% at 50% 40%)"></div>
    <svg id="ide-burst" viewBox="0 0 56 30" width="170" height="92" style="position:absolute;left:455px;top:250px;color:#D3121C"><path d="M10 10 L18 24 M28 2 L28 22 M46 10 L38 24" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>
    <div id="ide-t1" class="ls" style="position:absolute;left:40px;right:40px;top:370px;text-align:center;font-size:150px">Se nota<br>en todo</div>
    <div id="ide-chk" class="checker" style="top:880px;height:192px;background-size:96px 96px"></div>
    <div id="ide-lab-rojo" class="chip ink" style="left:120px;top:770px;transform:rotate(-4deg)">EL ROJO</div>
    <div id="ide-lab-chk" class="chip" style="left:520px;top:745px;transform:rotate(3deg)">CUADRITOS DE DINER</div>
    <div id="ide-ok" class="post" style="left:240px;top:240px;width:600px;height:750px"><img src="assets/posts/p18.jpg"></div>
    {arrow_svg("ide-a1", "M20 20 C 60 120 40 220 150 260 M120 230 L150 262 L105 275", 180, 290, "left:40px;top:430px", "#121212")}
    {arrow_svg("ide-a2", "M160 20 C 120 120 150 220 30 260 M60 230 L30 262 L75 275", 180, 290, "left:860px;top:520px", "#121212")}
    <div id="ide-lab-fl" class="gochi" style="position:absolute;left:30px;top:300px;font-size:74px;color:#D3121C;transform:rotate(-8deg)">¡a mano!</div>
    <div id="ide-m1" class="post" style="left:40px;top:230px;width:470px;height:588px"><img src="assets/posts/p16.jpg"></div>
    <div id="ide-m2" class="post" style="left:560px;top:300px;width:470px;height:588px"><img src="assets/posts/p08.jpg"></div>
    <div id="ide-m3" class="post" style="left:300px;top:560px;width:470px;height:588px"><img src="assets/posts/p15.jpg"></div>
    <div id="ide-risa" class="chip" style="left:130px;top:240px;transform:rotate(-6deg);font-size:72px">😂 RISA</div>
    <div id="ide-ham" class="chip ink" style="left:590px;top:240px;transform:rotate(5deg);font-size:72px">🍔 HAMBRE</div>'''
    js = f"""
    tl.fromTo("#ide-burst",{{scale:0}},{{scale:1,duration:.4,ease:"back.out(2)"}},.05);
    tl.fromTo("#ide-t1",{{opacity:0,filter:"blur(10px)"}},{{opacity:1,filter:"blur(0px)",duration:.18,ease:"power4.out"}},.1);
    tl.fromTo("#ide-flood",{{clipPath:"circle(0% at 50% 40%)"}},{{clipPath:"circle(120% at 50% 40%)",duration:.45,ease:"power2.inOut"}},{tR - .1});
    tl.to("#ide-t1",{{color:"#FAF1E2",duration:.3}},{tR - .05});
    tl.to("#ide-burst",{{color:"#FAF1E2",duration:.3}},{tR - .05});
    tl.fromTo("#ide-lab-rojo",{{scale:0,rotation:-20}},{{scale:1,rotation:-4,duration:.4,ease:"back.out(2)"}},{tR + .1});
    tl.fromTo("#ide-chk",{{yPercent:120,opacity:0}},{{yPercent:0,opacity:1,duration:.45,ease:"expo.out"}},{tC - .1});
    tl.fromTo("#ide-lab-chk",{{scale:0,rotation:20}},{{scale:1,rotation:3,duration:.4,ease:"back.out(2)"}},{tC + .1});
    tl.to("#ide-t1,#ide-burst,#ide-lab-rojo,#ide-lab-chk",{{opacity:0,filter:"blur(8px)",duration:.2}},{tF - .3});
    tl.fromTo("#ide-ok",{{y:1300,rotation:10}},{{y:0,rotation:-2,duration:.55,ease:"back.out(1.1)"}},{tF - .3});
    tl.fromTo("#ide-a1 path",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:.45,ease:"power2.out"}},{tF + .25});
    tl.fromTo("#ide-a2 path",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:.45,ease:"power2.out"}},{tF + .45});
    tl.fromTo("#ide-lab-fl",{{scale:0}},{{scale:1,duration:.35,ease:"back.out(2)"}},{tF + .4});
    tl.to("#ide-ok,#ide-a1,#ide-a2,#ide-lab-fl",{{y:-1400,duration:.35,ease:"power3.in"}},{tH - .35});
    tl.fromTo("#ide-m1",{{scale:0,rotation:-30}},{{scale:1,rotation:-8,duration:.45,ease:"back.out(1.7)"}},{tH - .05});
    tl.fromTo("#ide-m2",{{scale:0,rotation:30}},{{scale:1,rotation:7,duration:.45,ease:"back.out(1.7)"}},{tH + .2});
    tl.fromTo("#ide-m3",{{scale:0,rotation:-20}},{{scale:1,rotation:-3,duration:.45,ease:"back.out(1.7)"}},{tH + .45});
    tl.fromTo("#ide-risa",{{scale:0}},{{scale:1,duration:.35,ease:"back.out(2.2)"}},{tRisa});
    tl.fromTo("#ide-ham",{{scale:0}},{{scale:1,duration:.35,ease:"back.out(2.2)"}},{tHam});
"""
    s = START[nm]
    sfx = [(s + tR - .1, "whoosh-short"), (s + tC - .1, "whoosh"), (s + tF - .3, "whoosh-cinematic"),
           (s + tH, "pop"), (s + tH + .25, "pop"), (s + tH + .5, "pop"), (s + tHam + .05, "click")]
    return scene_file(nm, "", html, js), sfx

# ---- 6. DEMO: la grilla se vuelve la página
def s_demo():
    nm = "demo"; d = DUR[nm]
    tP = L(nm, T(6, "precioso.")); tD = L(nm, T(6, "demo."))
    grid = POSTS[:9]
    cells = []
    for i, p in enumerate(grid):
        r, c = divmod(i, 3)
        cells.append(f'      <div class="cell" style="position:absolute;left:{c * 316}px;top:{r * 395}px;width:308px;height:385px;border-radius:12px;overflow:hidden"><img src="assets/posts/{p}.jpg" style="width:100%;height:100%;object-fit:cover;display:block"></div>')
    html = f'''    <div class="bg bg-cream"></div>
    <div id="demo-grid" style="position:absolute;left:66px;top:190px;width:940px;height:1177px">
{chr(10).join(cells)}
    </div>
    <div id="demo-prec" class="gochi" style="position:absolute;left:0;right:0;top:560px;text-align:center;font-size:120px;color:#FAF1E2;text-shadow:0 6px 0 #D3121C,0 10px 30px rgba(0,0,0,.5)">precioso ✨</div>
    <div id="demo-tab" class="tablet" style="left:40px;top:380px;width:1000px;height:645px"><div class="scr">
      <video id="demo-vid" class="clip" src="assets/web.mp4" data-start="{round(tD - .35, 3)}" data-duration="{round(d - tD + .35, 3)}" data-media-start="0" muted playsinline></video>
    </div></div>
    <div id="demo-stamp" class="bebas worn" style="position:absolute;left:560px;top:250px;font-size:120px;color:#D3121C;border:10px solid #D3121C;padding:14px 26px 2px;border-radius:14px;background:rgba(244,235,221,.92)">Página demo</div>'''
    js = f"""
    tl.fromTo("#demo-grid .cell",{{scale:0,opacity:0}},{{scale:1,opacity:1,duration:.35,ease:"back.out(1.6)",stagger:.05}},0);
    tl.fromTo("#demo-prec",{{scale:0,rotation:-10}},{{scale:1,rotation:-4,duration:.4,ease:"back.out(2)"}},{tP});
    tl.to("#demo-prec",{{opacity:0,scale:.6,duration:.18,ease:"power3.in"}},{tD - .5});
    tl.to("#demo-grid",{{scale:.25,opacity:0,filter:"blur(12px)",duration:.4,ease:"power3.in"}},{tD - .45});
    tl.fromTo("#demo-tab",{{scale:.2,opacity:0}},{{scale:1,opacity:1,duration:.55,ease:"expo.out"}},{tD - .35});
    tl.fromTo("#demo-stamp",{{scale:2.4,rotation:-22,opacity:0}},{{scale:1,rotation:-8,opacity:1,duration:.26,ease:"power4.in"}},{tD + .05});
"""
    s = START[nm]
    return scene_file(nm, "", html, js), [(s + .05, "pop"), (s + tP, "sparkle"), (s + tD - .4, "whoosh"), (s + tD + .31, "impact-bass-1")]

# ---- 7. DISEÑOS: su post -> su web
def s_disenos():
    nm = "disenos"; d = DUR[nm]
    tSw = L(nm, T(7, "diseños,"))
    def pair(k, post, mstart, t0, t1):
        return f'''    <div id="dis-p{k}" class="post" style="left:60px;top:200px;width:470px;height:588px"><img src="assets/posts/{post}.jpg"></div>
    <div id="dis-t{k}" class="tablet" style="left:300px;top:640px;width:740px;height:483px"><div class="scr">
      <video id="dis-v{k}" class="clip" src="assets/web.mp4" data-start="{t0}" data-duration="{round(t1 - t0, 3)}" data-media-start="{mstart}" muted playsinline></video>
    </div></div>'''
    html = f'''    <div class="bg bg-cream"></div>
    <div id="dis-l1" class="chip ink" style="left:580px;top:250px;transform:rotate(4deg)">SU INSTAGRAM</div>
    <div id="dis-l2" class="chip" style="left:60px;top:1000px;transform:rotate(-3deg)">SU PÁGINA</div>
    {arrow_svg("dis-ar", "M30 20 C 140 30 230 90 240 230 M200 200 L240 232 L262 188", 280, 260, "left:600px;top:370px", "#D3121C")}
    <div id="dis-note" class="gochi" style="position:absolute;left:600px;top:470px;width:420px;font-size:64px;color:#121212;transform:rotate(-4deg)">mismo estilo</div>
{pair(1, "p21", 24.6, 0, round(tSw, 3))}
{pair(2, "p20", 3.4, round(tSw, 3), d)}'''
    js = f"""
    tl.fromTo("#dis-p1",{{x:-700,rotation:-14}},{{x:0,rotation:-4,duration:.5,ease:"expo.out"}},0);
    tl.fromTo("#dis-t1",{{x:900,rotation:12}},{{x:0,rotation:3,duration:.5,ease:"expo.out"}},.12);
    tl.fromTo("#dis-l1",{{scale:0}},{{scale:1,duration:.35,ease:"back.out(2)"}},.35);
    tl.fromTo("#dis-l2",{{scale:0}},{{scale:1,duration:.35,ease:"back.out(2)"}},.5);
    tl.fromTo("#dis-ar path",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:.5,ease:"power2.out"}},.7);
    tl.fromTo("#dis-note",{{opacity:0}},{{opacity:1,duration:.2}},1.1);
    tl.to("#dis-p1",{{x:-700,rotation:-14,duration:.3,ease:"power3.in"}},{tSw - .3});
    tl.to("#dis-t1",{{x:900,rotation:12,duration:.3,ease:"power3.in"}},{tSw - .3});
    tl.fromTo("#dis-p2",{{x:-700,rotation:-14}},{{x:0,rotation:-4,duration:.5,ease:"expo.out"}},{tSw});
    tl.fromTo("#dis-t2",{{x:900,rotation:12}},{{x:0,rotation:3,duration:.5,ease:"expo.out"}},{tSw + .1});
"""
    s = START[nm]
    return scene_file(nm, "", html, js), [(s + .02, "whoosh-short"), (s + tSw - .3, "whoosh")]

# ---- 8. FEATURES: la página funcionando
def s_features():
    nm = "features"; d = DUR[nm]
    keys = [("carta,", 6.2, "LA CARTA"), ("capa", 18.6, "CAPA POR CAPA"), ("reseñas…", 24.2, "SUS RESEÑAS"), ("ruleta", 47.0, "LA RULETA")]
    times = [0] + [L(nm, T(8, k[0])) - .1 for k in keys[1:]] + [d]
    vids, chips, js = [], [], []
    sfx = []
    for i, (k, ms, label) in enumerate(keys):
        t0, t1 = round(times[i], 3), round(times[i + 1], 3)
        vids.append(f'      <video id="fea-v{i}" class="clip" src="assets/web.mp4" data-start="{t0}" data-duration="{round(t1 - t0, 3)}" data-media-start="{ms}" muted playsinline></video>')
        rot = [-4, 3, -3, 4][i]
        chips.append(f'    <div id="fea-c{i}" class="chip{" ink" if i % 2 else ""}" style="left:{[90, 420, 140, 470][i]}px;top:{[250, 260, 250, 255][i]}px;font-size:86px;transform:rotate({rot}deg)">{label}</div>')
        js.append(f'    tl.fromTo("#fea-c{i}",{{scale:0,rotation:{rot * 5}}},{{scale:1,rotation:{rot},duration:.4,ease:"back.out(2)"}},{t0 + .05});')
        if i < 3:
            js.append(f'    tl.to("#fea-c{i}",{{scale:0,opacity:0,duration:.15,ease:"power3.in"}},{t1 - .15});')
        if i:
            js.append(f'    tl.fromTo("#fea-zoom",{{scale:1.06}},{{scale:1,duration:.4,ease:"expo.out"}},{t0});')
            sfx.append((START[nm] + t0, ["whoosh-short", "click", "whoosh-short"][i - 1]))
    html = f'''    <div class="bg bg-night"></div>
    <div id="fea-zoom" style="position:absolute;inset:0">
    <div id="fea-tab" class="tablet" style="left:30px;top:420px;width:1020px;height:657px"><div class="scr">
{chr(10).join(vids)}
    </div></div></div>
{chr(10).join(chips)}'''
    js.insert(0, '    tl.fromTo("#fea-tab",{y:300,opacity:0},{y:0,opacity:1,duration:.45,ease:"expo.out"},0);')
    return scene_file(nm, "", html, "\n".join(js)), sfx

# ---- 9. WHATSAPP
def s_whatsapp():
    nm = "whatsapp"; d = DUR[nm]
    tW = L(nm, T(9, "WhatsApp."))
    html = f'''    <div class="bg bg-cream"></div>
    <div id="wa-tab" class="tablet" style="left:40px;top:230px;width:760px;height:490px"><div class="scr">
      <video id="wa-v" class="clip" src="assets/web.mp4" data-start="0" data-duration="{d}" data-media-start="55.2" muted playsinline></video>
    </div></div>
    <div id="wa-chat" style="position:absolute;left:250px;top:600px;width:790px;border-radius:36px;overflow:hidden;background:#ECE5DD;box-shadow:0 50px 80px -30px rgba(0,0,0,.6)">
      <div style="background:#1E9E4E;color:#fff;padding:24px 30px;display:flex;align-items:center;gap:20px">
        <div style="width:80px;height:80px;border-radius:50%;background:#121212;display:grid;place-items:center"><span class="ls neon" style="font-size:30px">1955</span></div>
        <div style="font:700 40px/1.1 'League Spartan'">1955 Burger<div style="font:500 28px 'League Spartan';opacity:.85">Equipetrol</div></div>
      </div>
      <div id="wa-msg" style="margin:26px 26px 30px 120px;background:#DCF8C6;border-radius:26px 6px 26px 26px;padding:24px 28px;font:500 36px/1.35 'League Spartan';color:#121212">
        🍔 <b>Pedido 1955 Burger</b><br>• 1x Oklahoma 55<br>• 1x Papas crinkle<br><b>Entrega:</b> delivery
      </div>
    </div>'''
    js = f"""
    tl.fromTo("#wa-tab",{{y:-200,opacity:0}},{{y:0,opacity:1,duration:.45,ease:"expo.out"}},0);
    tl.fromTo("#wa-chat",{{y:900,rotation:6}},{{y:0,rotation:-2,duration:.55,ease:"back.out(1.2)"}},{max(.4, tW - .7)});
    tl.fromTo("#wa-msg",{{scale:0,transformOrigin:"100% 0%"}},{{scale:1,duration:.35,ease:"back.out(1.8)"}},{max(.6, tW - 1.6)});
"""
    s = START[nm]
    return scene_file(nm, "", html, js), [(s + max(.4, tW - .7), "whoosh"), (s + max(.6, tW - 1.6) + .05, "notification")]

# ---- 10. AMOR: una marca diferente
def s_amor():
    nm = "amor"; d = DUR[nm]
    tEU = L(nm, T(10, "Estados")); tDif = L(nm, T(10, "diferente"))
    html = f'''    <div class="bg bg-red"></div>
    <div id="amor-p1" class="post" style="left:-30px;top:230px;width:330px;height:412px"><img src="assets/posts/p16.jpg"></div>
    <div id="amor-p2" class="post" style="left:780px;top:210px;width:330px;height:412px"><img src="assets/posts/p08.jpg"></div>
    <div id="amor-p3" class="post" style="left:-40px;top:780px;width:330px;height:412px"><img src="assets/posts/p17.jpg"></div>
    <div id="amor-p4" class="post" style="left:790px;top:760px;width:330px;height:412px"><img src="assets/posts/p15.jpg"></div>
    <svg viewBox="0 0 600 560" width="760" height="709" style="position:absolute;left:160px;top:330px;overflow:visible"><path id="amor-heart" d="M300 520 C 120 400 20 300 40 170 C 60 60 200 20 300 140 C 400 20 540 60 560 170 C 580 300 480 400 300 520 Z" fill="none" stroke="#FAF1E2" stroke-width="14" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>
    <div id="amor-1955" class="ls" style="position:absolute;left:0;right:0;top:520px;text-align:center;font-size:210px;color:#FAF1E2">1955</div>
    <div id="amor-route" class="bebas" style="position:absolute;left:0;right:0;top:730px;text-align:center;font-size:76px;color:#121212">EE.UU. ✈ Santa Cruz</div>
    <div id="amor-dif" class="bebas worn" style="position:absolute;left:150px;top:860px;font-size:136px;color:#121212;background:#F4EBDD;padding:16px 34px 0;border-radius:12px">Tan diferente</div>'''
    js = f"""
    tl.fromTo("#amor-p1",{{scale:0,rotation:-30}},{{scale:1,rotation:-10,duration:.45,ease:"back.out(1.7)"}},.05);
    tl.fromTo("#amor-p2",{{scale:0,rotation:30}},{{scale:1,rotation:9,duration:.45,ease:"back.out(1.7)"}},.15);
    tl.fromTo("#amor-p3",{{scale:0,rotation:-30}},{{scale:1,rotation:7,duration:.45,ease:"back.out(1.7)"}},.25);
    tl.fromTo("#amor-p4",{{scale:0,rotation:30}},{{scale:1,rotation:-8,duration:.45,ease:"back.out(1.7)"}},.35);
    tl.fromTo("#amor-heart",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:1.1,ease:"power2.inOut"}},.2);
    tl.fromTo("#amor-1955",{{scale:.5,opacity:0}},{{scale:1,opacity:1,duration:.5,ease:"expo.out"}},.35);
    tl.fromTo("#amor-route",{{clipPath:"inset(0 100% 0 0)"}},{{clipPath:"inset(0 0% 0 0)",duration:.7,ease:"power2.inOut"}},{tEU});
    tl.fromTo("#amor-dif",{{scale:2.2,rotation:-16,opacity:0}},{{scale:1,rotation:-5,opacity:1,duration:.26,ease:"power4.in"}},{tDif - .05});
"""
    s = START[nm]
    return scene_file(nm, "", html, js), [(s + .05, "pop"), (s + tEU, "whoosh-short"), (s + tDif - .6, "riser"), (s + tDif + .21, "impact-bass-1")]

# ---- 11. PARA USTEDES
def s_ustedes():
    nm = "ustedes"; d = DUR[nm]
    tU = L(nm, T(11, "ustedes.")); tO = L(nm, T(11, "Ojalá"))
    html = f'''    <div class="bg bg-night"></div>
    <div id="ust-circle" style="position:absolute;left:190px;top:200px;width:700px;height:700px;border-radius:50%;background:#0b0a0a;box-shadow:inset 0 0 80px rgba(0,0,0,.95),0 40px 80px -40px #000;overflow:hidden">
      <div style="position:absolute;inset:0;background:{CRUMPLE};background-size:420px;opacity:.22;mix-blend-mode:screen"></div>
    </div>
    <div id="ust-1955" class="ls neon" style="position:absolute;left:0;right:0;top:400px;text-align:center;font-size:200px">1955</div>
    <div id="ust-volv" class="bebas neon-red" style="position:absolute;left:0;right:0;top:620px;text-align:center;font-size:80px">Volvimos al origen</div>
    <div id="ust-para" class="ls" style="position:absolute;left:40px;right:40px;top:940px;text-align:center;font-size:96px;color:#F4EBDD">Es para <span style="color:#FF3B3B">ustedes</span> ❤️</div>
    <div id="ust-ojala" class="gochi" style="position:absolute;left:0;right:0;top:1050px;text-align:center;font-size:70px;color:#F4B12C">ojalá la vean 🙏</div>'''
    js = f"""
    tl.fromTo("#ust-circle",{{scale:.6,opacity:0}},{{scale:1,opacity:1,duration:.5,ease:"expo.out"}},0);
    tl.fromTo("#ust-1955",{{opacity:0}},{{opacity:1,duration:.04}},.15);
    tl.to("#ust-1955",{{opacity:.3,duration:.04}},.24);
    tl.to("#ust-1955",{{opacity:1,duration:.04}},.32);
    tl.fromTo("#ust-volv",{{opacity:0}},{{opacity:1,duration:.04}},.55);
    tl.to("#ust-volv",{{opacity:.3,duration:.04}},.65);
    tl.to("#ust-volv",{{opacity:1,duration:.04}},.75);
    tl.fromTo("#ust-para",{{opacity:0,filter:"blur(10px)",scale:.9}},{{opacity:1,filter:"blur(0px)",scale:1,duration:.3,ease:"power4.out"}},{tU - .35});
    tl.fromTo("#ust-ojala",{{opacity:0,y:30}},{{opacity:1,y:0,duration:.35,ease:"power4.out"}},{tO});
"""
    s = START[nm]
    return scene_file(nm, "", html, js), [(s + .15, "impact-bass-1"), (s + tU - .3, "pop")]

# ---- 12. CTA
def s_cta():
    nm = "cta"; d = DUR[nm]
    tE = L(nm, T(12, "Escribinos."))
    html = f'''    <div class="bg bg-cream"></div>
    <svg id="cta-burst" viewBox="0 0 56 30" width="170" height="92" style="position:absolute;left:455px;top:250px;color:#D3121C"><path d="M10 10 L18 24 M28 2 L28 22 M46 10 L38 24" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>
    <div id="cta-q" class="ls" style="position:absolute;left:110px;right:110px;top:370px;text-align:center;font-size:104px;color:#D3121C">¿Querés una así para tu negocio?</div>
    <svg viewBox="0 0 360 16" width="700" height="32" preserveAspectRatio="none" style="position:absolute;left:190px;top:745px;color:#D3121C"><path id="cta-sw" d="M4 12 C90 2 270 2 356 10" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>
    <div id="cta-esc" class="gochi" style="position:absolute;left:0;right:0;top:820px;text-align:center;font-size:96px;color:#121212">escribinos 👇</div>
    <div id="cta-brand" class="chip ink" style="left:50%;top:1010px;font-size:66px;transform:translateX(-50%)">PIXEL STUDIO BOLIVIA</div>'''
    js = f"""
    tl.fromTo("#cta-burst",{{scale:0}},{{scale:1,duration:.4,ease:"back.out(2)"}},.05);
    tl.fromTo("#cta-q",{{opacity:0,filter:"blur(10px)"}},{{opacity:1,filter:"blur(0px)",duration:.2,ease:"power4.out"}},.1);
    tl.fromTo("#cta-sw",{{strokeDashoffset:1}},{{strokeDashoffset:0,duration:.5,ease:"power2.out"}},.5);
    tl.fromTo("#cta-esc",{{scale:0,rotation:-10}},{{scale:1,rotation:-3,duration:.45,ease:"back.out(2)"}},{max(.6, tE - .1)});
    tl.fromTo("#cta-brand",{{y:80,opacity:0}},{{y:0,opacity:1,duration:.5,ease:"expo.out"}},{max(.9, tE + .3)});
"""
    s = START[nm]
    return scene_file(nm, "", html, js), [(s + max(.6, tE - .1) + .1, "pop")]

BUILDERS = [s_hook, s_nombre, s_viaje, s_lema, s_identidad, s_demo, s_disenos, s_features, s_whatsapp, s_amor, s_ustedes, s_cta]

# ================================================================ SUBTÍTULOS
KEY = {"instagram", "1955", "1955.", "1955:", "unidos", "original", "origen.", "rojo,", "cuadritos", "flechitas", "humor", "precioso.", "demo.",
       "colores,", "frases", "disenos,", "carta,", "capa", "resenas", "ruleta", "whatsapp.", "diferente", "ustedes.", "negocio?", "escribinos."}
def captions():
    groups, cur = [], []
    for w in WORDS:
        cur.append(w)
        if len(cur) >= 4 or w["text"].endswith((".", ",", ":", "…", "?")):
            groups.append(cur); cur = []
    if cur:
        groups.append(cur)
    html, js = [], []
    for gi, g in enumerate(groups):
        s = max(.1, g[0]["start"] - .05)
        e = g[-1]["end"] + .15
        if gi + 1 < len(groups):
            e = min(e, groups[gi + 1][0]["start"] - .05)
        spans = []
        for wi, w in enumerate(g):
            k = norm(w["text"]) in {norm(x) for x in KEY}
            spans.append(f'<span id="cap-{gi}-{wi}" class="w{" k" if k else ""}">{w["text"]}</span>')
        html.append(f'    <div id="cap-{gi}" class="grp clip" data-start="{s:.3f}" data-duration="{e - s:.3f}" data-track-index="9"><div class="pill">{" ".join(spans)}</div></div>')
        js.append(f'    tl.fromTo("#cap-{gi} .pill",{{scale:.86,opacity:0}},{{scale:1,opacity:1,duration:.16,ease:"back.out(2)"}},{s:.3f});')
        for wi, w in enumerate(g):
            js.append(f'    tl.fromTo("#cap-{gi}-{wi}",{{opacity:.35}},{{opacity:1,duration:.08}},{max(s, w["start"]):.3f});')
    css = """
#root{pointer-events:none}
.grp{position:absolute;left:90px;right:150px;top:1150px;display:flex;justify-content:center}
.pill{max-width:860px;text-align:center;background:#F4EBDD;border:5px solid #121212;border-radius:28px;padding:20px 30px 10px;box-shadow:0 16px 0 #121212;
  font:900 60px/1.05 'League Spartan',sans-serif;letter-spacing:-.03em;text-transform:uppercase;color:#121212}
.w.k{color:#D3121C}
"""
    return scene_file("captions", css, "\n".join(html), "\n".join(js))

# ================================================================ MARCO (borde a cuadros abajo)
def frame():
    css = "#root{pointer-events:none}"
    html = f'''    <div id="frame-chk" class="checker" style="top:1824px"></div>'''
    js = '    tl.fromTo("#frame-chk",{opacity:1},{opacity:1,duration:%s});' % END
    return scene_file("frame", css, html, js)

# ================================================================ ARMADO
def main():
    (ROOT / "compositions").mkdir(exist_ok=True)
    hosts, sfx_all = [], []
    for (nm, s, d), b in zip(SCENES, BUILDERS):
        content, sfx = b()
        (ROOT / f"compositions/{nm}.html").write_text(content, encoding="utf-8")
        hosts.append(f'      <div id="{nm}" data-composition-id="{nm}" data-composition-src="compositions/{nm}.html" data-start="{s}" data-duration="{d}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:1"></div>')
        sfx_all += sfx
    (ROOT / "compositions/captions.html").write_text(captions(), encoding="utf-8")
    (ROOT / "compositions/frame.html").write_text(frame(), encoding="utf-8")
    audio = []
    takes = {}
    for i, (t, name) in enumerate(sorted(sfx_all)):
        t = max(0, round(t - .02, 3))
        dur = {"whoosh": .6, "whoosh-short": .5, "whoosh-cinematic": 1.6, "pop": .5, "impact-bass-1": 2.1, "riser": 3, "notification": 2.4, "click": .37, "sparkle": 1.5, "key-press": .4}.get(name, 1)
        vol = {"impact-bass-1": .55, "riser": .45, "notification": .5, "sparkle": .5}.get(name, .6)
        audio.append(f'      <audio id="sfx{i}" class="clip" src="assets/sfx/{name}.mp3" data-start="{t}" data-duration="{dur}" data-track-index="{20 + i % 3}" data-volume="{vol}"></audio>')
    if HAS_VOICE:
        audio.insert(0, f'      <audio id="voz" class="clip" src="{VOICE}" data-start="0" data-track-index="10" data-volume="1"></audio>')
    index = f"""<!doctype html>
<html lang="es" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #141312; }}
      #root {{ position: relative; width: 100%; height: 100%; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{END}" data-width="1080" data-height="1920">
{chr(10).join(hosts)}
      <div id="frame" data-composition-id="frame" data-composition-src="compositions/frame.html" data-start="0" data-duration="{END}" data-track-index="2" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:5"></div>
      <div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="{END}" data-track-index="3" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:10"></div>
{chr(10).join(audio)}
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""
    (ROOT / "index.html").write_text(index, encoding="utf-8")
    (ROOT / "src/tiempos.json").write_text(json.dumps({"fin": END, "escenas": SCENES, "palabras": WORDS}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"listo: {END}s, {len(SCENES)} escenas, {len(audio)} audios, voz={'sí' if HAS_VOICE else 'no'}")
    for nm, s, d in SCENES:
        print(f"  {nm:10s} {s:6.2f} +{d:5.2f}")

main()
