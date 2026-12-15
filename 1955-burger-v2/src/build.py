"""Arma index.html a partir de src/template.html y las fotos de assets/.

Uso (desde la carpeta del proyecto):
    python3 src/build.py

Las fotos se incrustan en base64 dentro del HTML para que la página funcione
como un solo archivo (sin depender de otros servidores).
"""
import base64
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
tpl = (ROOT / "src" / "template.html").read_text(encoding="utf-8")

# las imágenes del HTML usan data-img="clave"; las del menú usan photo:'clave'
tpl = re.sub(r'src="\{\{(\w+)\}\}"', r'data-img="\1"', tpl)
needed = set(re.findall(r'data-img="(\w+)"', tpl)) | set(re.findall(r"photo:'(\w+)'", tpl))


def data_uri(key):
    path = ROOT / "assets" / f"{key}.webp"
    return "data:image/webp;base64," + base64.b64encode(path.read_bytes()).decode()


img_js = "const IMG={" + ",".join(f'{k}:"{data_uri(k)}"' for k in sorted(needed)) + "};\n"
img_js += 'document.querySelectorAll("img[data-img]").forEach(i=>i.src=IMG[i.dataset.img]);'
out = re.sub(r"const IMG=\{.*?\};", lambda m: img_js, tpl, count=1, flags=re.S)
assert "{{" not in out, "quedó algún marcador {{...}} sin reemplazar"

(ROOT / "index.html").write_text(out, encoding="utf-8")
print(f"index.html listo ({len(out)//1024} KB, {len(needed)} fotos)")
