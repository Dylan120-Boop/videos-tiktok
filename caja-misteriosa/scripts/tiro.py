"""Sorteo de la caja misteriosa.

  python3 scripts/tiro.py estado                 -> cuántas quedan + historial
  python3 scripts/tiro.py sortear                -> elige una marca al azar (no la elimina)
  python3 scripts/tiro.py buscar "texto"         -> busca marcas disponibles por nombre
  python3 scripts/tiro.py quitar ARCHIVO         -> saca una marca sin sortearla
  python3 scripts/tiro.py registrar ARCHIVO VIDEO FECHA -> elimina la ganadora y la anota en el historial
"""
import json, os, secrets, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = f"{ROOT}/sorteo/estado.json"
e = json.load(open(P))
cmd = sys.argv[1] if len(sys.argv) > 1 else "estado"

def save():
    json.dump(e, open(P, "w"), ensure_ascii=False, indent=2)

if cmd == "estado":
    print(f"Quedan {len(e['disponibles'])} marcas")
    for h in e["historial"]:
        print(f"  tiro {h['tiro']}: {h['nombre']} ({h['fecha']})")
elif cmd == "sortear":
    print(json.dumps(secrets.choice(e["disponibles"]), ensure_ascii=False))
elif cmd == "buscar":
    q = sys.argv[2].lower()
    for d in e["disponibles"]:
        if q in d["nombre"].lower():
            print(json.dumps(d, ensure_ascii=False))
elif cmd == "quitar":
    f = sys.argv[2]
    e["disponibles"] = [d for d in e["disponibles"] if d["archivo"] != f]
    e.setdefault("quitadas", []).append(f)
    save(); print(f"Quedan {len(e['disponibles'])}")
elif cmd == "registrar":
    f, video, fecha = sys.argv[2], sys.argv[3], sys.argv[4]
    d = next(d for d in e["disponibles"] if d["archivo"] == f)
    e["disponibles"].remove(d)
    e["historial"].append({"tiro": len(e["historial"]) + 1, "fecha": fecha,
                           "nombre": d["nombre"], "archivo": f, "video": video})
    save(); print(f"Registrado tiro {len(e['historial'])}: {d['nombre']}. Quedan {len(e['disponibles'])}")
