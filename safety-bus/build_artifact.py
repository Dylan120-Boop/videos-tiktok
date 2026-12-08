"""Genera dist/index.html: copia autocontenida (fotos incrustadas) para publicar como artefacto.
Uso: python3 -I build_artifact.py"""
import base64, io, re, pathlib
from PIL import Image
root = pathlib.Path(__file__).resolve().parent
html = (root / "index.html").read_text(encoding="utf-8")
names = sorted(set(re.findall(r'src="img/([a-z0-9\-]+)\.jpg"', html)))
data = {}
for n in names:
    im = Image.open(root / "img" / f"{n}.jpg").convert("RGB")
    im.thumbnail((1600, 1600), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, "JPEG", quality=82, optimize=True, progressive=True)
    data[n] = "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()
html = re.sub(r'src="img/([a-z0-9\-]+)\.jpg"', r'data-img="\1"', html)
html = html.replace('<meta property="og:image" content="img/hiace-lateral-2.jpg">\n', '')
js = "const IMG=" + "{" + ",".join(f'"{k}":"{v}"' for k, v in data.items()) + "};\n" \
     "document.querySelectorAll('[data-img]').forEach(i=>{i.src=IMG[i.dataset.img];});\n"
html = html.replace("/* ===== CONFIGURACIÓN: edita aquí ===== */", js + "/* ===== CONFIGURACIÓN: edita aquí ===== */", 1)
out = root / "dist"; out.mkdir(exist_ok=True)
(out / "index.html").write_text(html, encoding="utf-8")
print(len(names), "imágenes,", round(len(html) / 1e6, 2), "MB")
