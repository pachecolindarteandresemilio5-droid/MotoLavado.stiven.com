#!/usr/bin/env python3
"""
Convierte las fotos de assets/img a WebP y actualiza las rutas de config.js.

    python3 tools/optimizar-fotos.py           # convierte y deja los .jpg
    python3 tools/optimizar-fotos.py --limpiar # además borra los .jpg que ya migraron

WebP pesa entre un 30% y un 45% menos que el mismo JPEG a calidad equivalente,
y lo entiende cualquier navegador de los últimos años. Como las fotos de
Mercado Libre vienen en WebP de origen, convertirlas de vuelta no añade
pérdida apreciable.

También limita el lado mayor: una ficha del catálogo se ve a unos 430 px, así
que guardar 900 px cubre de sobra las pantallas de doble densidad.
"""
import json
import os
import sys

from PIL import Image

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(RAIZ, "assets", "img")

# archivo -> (lado máximo, calidad)
REGLAS = {
    "hero-product": (1200, 82),
    "og-image": (1200, 82),
    "gallery-": (1100, 80),
    "cat-": (900, 80),
    "amb-": (1400, 80),
}


def regla(nombre):
    for prefijo, valores in REGLAS.items():
        if nombre.startswith(prefijo):
            return valores
    return (1000, 80)


def main():
    limpiar = "--limpiar" in sys.argv[1:]
    antes = despues = 0
    convertidas = []

    for archivo in sorted(os.listdir(IMG)):
        if not archivo.lower().endswith((".jpg", ".jpeg", ".png")):
            continue
        base = os.path.splitext(archivo)[0]
        origen = os.path.join(IMG, archivo)
        destino = os.path.join(IMG, base + ".webp")
        lado, calidad = regla(base)

        img = Image.open(origen).convert("RGB")
        if max(img.size) > lado:
            escala = lado / max(img.size)
            img = img.resize((round(img.width * escala), round(img.height * escala)), Image.LANCZOS)
        img.save(destino, "WEBP", quality=calidad, method=6)

        peso_antes = os.path.getsize(origen)
        peso_despues = os.path.getsize(destino)
        antes += peso_antes
        despues += peso_despues
        convertidas.append((archivo, base + ".webp"))
        print(f"· {archivo:<22} {peso_antes // 1024:>4} KB → {peso_despues // 1024:>4} KB"
              f"  ({100 - peso_despues * 100 // peso_antes}% menos)")

    # rutas de config.js
    cfg = os.path.join(RAIZ, "config.js")
    s = open(cfg, encoding="utf-8").read()
    for viejo, nuevo in convertidas:
        s = s.replace("assets/img/" + viejo, "assets/img/" + nuevo)
    open(cfg, "w", encoding="utf-8").write(s)

    # rutas del HTML
    html = os.path.join(RAIZ, "index.html")
    h = open(html, encoding="utf-8").read()
    for viejo, nuevo in convertidas:
        h = h.replace("assets/img/" + viejo, "assets/img/" + nuevo)
    open(html, "w", encoding="utf-8").write(h)

    # mapa de fotos de origen, que usa el generador del HTML único
    mapa = os.path.join(RAIZ, "tools", "fotos-origen.json")
    if os.path.exists(mapa):
        d = json.load(open(mapa, encoding="utf-8"))
        d = {os.path.splitext(k)[0] + ".webp": v for k, v in d.items()}
        json.dump(d, open(mapa, "w", encoding="utf-8"), indent=1, ensure_ascii=False)

    if limpiar:
        for viejo, _ in convertidas:
            os.remove(os.path.join(IMG, viejo))
        print(f"\n{len(convertidas)} archivos .jpg eliminados")

    print(f"\n{len(convertidas)} fotos: {antes // 1024} KB → {despues // 1024} KB "
          f"({100 - despues * 100 // max(antes, 1)}% menos en total)")
    print("config.js, index.html y tools/fotos-origen.json apuntan a los .webp")


if __name__ == "__main__":
    main()
