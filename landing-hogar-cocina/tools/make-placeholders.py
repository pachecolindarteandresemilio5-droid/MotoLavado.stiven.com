#!/usr/bin/env python3
"""
Genera los placeholders de estudio (producto sobre fondo limpio) de la landing.

    python3 tools/make-placeholders.py

Son imágenes de relleno hechas a medida para que la página se vea terminada
antes de pegar las fotos reales de Mercado Libre.

Por seguridad NO sobrescribe archivos que ya existan: si ya pusiste una foto
real en una ranura, la respeta y la salta. Para regenerarlo todo desde cero:

    python3 tools/make-placeholders.py --force
"""
import math, os, random
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "img")
os.makedirs(OUT, exist_ok=True)
random.seed(7)

INK = (31, 29, 26)
PALETTES = {
    "cream":  ((247, 244, 238), (229, 222, 210)),
    "sand":   ((243, 237, 227), (223, 212, 196)),
    "stone":  ((240, 240, 238), (216, 216, 212)),
    "clay":   ((245, 236, 230), (226, 207, 196)),
    "olive":  ((240, 240, 232), (214, 216, 201)),
    "blue":   ((238, 242, 245), (209, 219, 227)),
}


# ─────────────────────────── fondo de estudio ────────────────────────────────
def backdrop(w, h, palette="cream"):
    top, bottom = PALETTES[palette]
    img = Image.new("RGB", (w, h), top)
    d = ImageDraw.Draw(img)
    for y in range(h):                                   # degradado vertical
        t = y / max(h - 1, 1)
        e = t ** 1.25
        d.line([(0, y), (w, y)], fill=tuple(int(top[i] + (bottom[i] - top[i]) * e) for i in range(3)))

    glow = Image.new("L", (w, h), 0)                      # luz cenital suave
    ImageDraw.Draw(glow).ellipse([-w * 0.25, -h * 0.55, w * 1.25, h * 0.62], fill=120)
    img = Image.composite(Image.new("RGB", (w, h), (255, 253, 249)), img,
                          glow.filter(ImageFilter.GaussianBlur(w * 0.16)))

    floor = Image.new("L", (w, h), 0)                     # barrido del piso
    ImageDraw.Draw(floor).rectangle([0, int(h * 0.78), w, h], fill=70)
    img = Image.composite(Image.new("RGB", (w, h), (max(bottom[0] - 16, 0),
                                                    max(bottom[1] - 16, 0),
                                                    max(bottom[2] - 14, 0))), img,
                          floor.filter(ImageFilter.GaussianBlur(w * 0.09)))

    vg = Image.new("L", (w, h), 0)                        # viñeta
    ImageDraw.Draw(vg).ellipse([-w * 0.18, -h * 0.18, w * 1.18, h * 1.18], fill=255)
    vg = vg.filter(ImageFilter.GaussianBlur(w * 0.11)).point(lambda p: 255 - p)
    img = Image.composite(Image.new("RGB", (w, h), (196, 188, 176)), img, vg.point(lambda p: int(p * 0.33)))

    px = img.load()                                       # grano fino
    for _ in range(int(w * h * 0.05)):
        x, y = random.randrange(w), random.randrange(h)
        n = random.randint(-6, 6)
        r, g, b = px[x, y]
        px[x, y] = (max(0, min(255, r + n)), max(0, min(255, g + n)), max(0, min(255, b + n)))
    return img


def ground_shadow(img, cx, cy, rx, ry, strength=0.42):
    w, h = img.size
    m = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m).ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=int(255 * strength))
    m = m.filter(ImageFilter.GaussianBlur(w * 0.045))
    return Image.composite(Image.new("RGB", (w, h), (120, 110, 98)), img, m)


# ───────────────────────────── glifos de producto ────────────────────────────
def layer(w, h):
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def _stroke(sc):
    return max(3, int(sc * 0.028))


def g_airfryer(d, x, y, s, sc):
    """Cuerpo + canasta extraíble + panel digital."""
    lw = _stroke(sc)
    d.rounded_rectangle([x, y, x + s, y + s * 1.18], radius=s * 0.17, outline=INK, width=lw)
    d.rounded_rectangle([x + s * 0.12, y + s * 0.12, x + s * 0.88, y + s * 0.4],
                        radius=s * 0.06, outline=INK, width=lw)            # panel
    for i in range(4):                                                      # botones
        d.ellipse([x + s * (0.2 + i * 0.18), y + s * 0.2, x + s * (0.26 + i * 0.18), y + s * 0.26], fill=INK)
    d.rounded_rectangle([x + s * 0.06, y + s * 0.52, x + s * 0.94, y + s * 1.12],
                        radius=s * 0.11, outline=INK, width=lw)            # canasta
    d.rounded_rectangle([x + s * 0.34, y + s * 0.6, x + s * 0.66, y + s * 0.68],
                        radius=s * 0.04, fill=INK)                          # manija
    d.line([x + s * 0.16, y + s * 1.18, x + s * 0.16, y + s * 1.26], fill=INK, width=lw)
    d.line([x + s * 0.84, y + s * 1.18, x + s * 0.84, y + s * 1.26], fill=INK, width=lw)


def g_basket(d, x, y, s, sc):
    """Detalle: canasta con separador."""
    lw = _stroke(sc)
    d.rounded_rectangle([x, y, x + s * 1.1, y + s * 0.78], radius=s * 0.12, outline=INK, width=lw)
    d.line([x + s * 0.55, y + s * 0.06, x + s * 0.55, y + s * 0.72], fill=INK, width=lw)
    for i in range(5):
        d.line([x + s * (0.12 + i * 0.09), y + s * 0.62, x + s * (0.12 + i * 0.09), y + s * 0.72],
               fill=INK, width=max(2, lw // 2))
    d.rounded_rectangle([x + s * 0.38, y - s * 0.1, x + s * 0.72, y], radius=s * 0.04, fill=INK)


def g_espresso(d, x, y, s, sc):
    lw = _stroke(sc)
    d.rounded_rectangle([x, y, x + s * 0.82, y + s * 1.1], radius=s * 0.1, outline=INK, width=lw)
    d.rounded_rectangle([x + s * 0.12, y + s * 0.1, x + s * 0.7, y + s * 0.34],
                        radius=s * 0.05, outline=INK, width=lw)
    d.rounded_rectangle([x + s * 0.2, y + s * 0.5, x + s * 0.62, y + s * 0.58], radius=s * 0.03, fill=INK)
    d.line([x + s * 0.41, y + s * 0.58, x + s * 0.41, y + s * 0.74], fill=INK, width=lw)
    d.arc([x + s * 0.24, y + s * 0.74, x + s * 0.58, y + s * 1.0], 0, 180, fill=INK, width=lw)   # taza
    d.arc([x + s * 0.54, y + s * 0.78, x + s * 0.72, y + s * 0.94], 270, 90, fill=INK, width=lw) # asa
    d.line([x + s * 0.86, y + s * 0.3, x + s * 1.02, y + s * 0.3], fill=INK, width=lw)           # vaporizador
    d.line([x + s * 1.02, y + s * 0.3, x + s * 1.02, y + s * 0.72], fill=INK, width=lw)


def g_blender(d, x, y, s, sc):
    lw = _stroke(sc)
    d.line([x + s * 0.1, y, x + s * 0.22, y + s * 0.7], fill=INK, width=lw)
    d.line([x + s * 0.8, y, x + s * 0.68, y + s * 0.7], fill=INK, width=lw)
    d.line([x + s * 0.1, y, x + s * 0.8, y], fill=INK, width=lw)
    d.rounded_rectangle([x + s * 0.06, y - s * 0.1, x + s * 0.84, y], radius=s * 0.03, fill=INK)
    d.arc([x + s * 0.76, y + s * 0.12, x + s * 0.98, y + s * 0.44], 270, 90, fill=INK, width=lw)
    d.line([x + s * 0.22, y + s * 0.7, x + s * 0.68, y + s * 0.7], fill=INK, width=lw)
    d.rounded_rectangle([x + s * 0.12, y + s * 0.7, x + s * 0.78, y + s * 1.04],
                        radius=s * 0.08, outline=INK, width=lw)
    d.ellipse([x + s * 0.38, y + s * 0.8, x + s * 0.52, y + s * 0.94], fill=INK)


def g_pot(d, x, y, s, sc):
    lw = _stroke(sc)
    d.rounded_rectangle([x, y + s * 0.2, x + s, y + s], radius=s * 0.13, outline=INK, width=lw)
    d.rounded_rectangle([x - s * 0.04, y + s * 0.08, x + s * 1.04, y + s * 0.22],
                        radius=s * 0.05, outline=INK, width=lw)
    d.ellipse([x + s * 0.44, y - s * 0.02, x + s * 0.56, y + s * 0.1], fill=INK)
    d.rounded_rectangle([x + s * 0.18, y + s * 0.42, x + s * 0.82, y + s * 0.6],
                        radius=s * 0.04, outline=INK, width=lw)
    for i in range(3):
        d.ellipse([x + s * (0.28 + i * 0.18), y + s * 0.72, x + s * (0.34 + i * 0.18), y + s * 0.78], fill=INK)


def g_kettle(d, x, y, s, sc):
    lw = _stroke(sc)
    d.rounded_rectangle([x + s * 0.12, y + s * 0.18, x + s * 0.78, y + s * 0.92],
                        radius=s * 0.12, outline=INK, width=lw)
    d.arc([x + s * 0.6, y - s * 0.22, x + s * 1.16, y + s * 0.52], 110, 300, fill=INK, width=lw)  # cuello
    d.arc([x + s * 0.0, y + s * 0.2, x + s * 0.3, y + s * 0.66], 90, 270, fill=INK, width=lw)     # asa
    d.rounded_rectangle([x + s * 0.3, y + s * 0.08, x + s * 0.6, y + s * 0.18],
                        radius=s * 0.03, fill=INK)
    d.rounded_rectangle([x + s * 0.04, y + s * 0.92, x + s * 0.86, y + s * 1.04],
                        radius=s * 0.05, outline=INK, width=lw)


def g_mixer(d, x, y, s, sc):
    lw = _stroke(sc)
    d.rounded_rectangle([x, y + s * 0.74, x + s * 0.62, y + s * 0.98], radius=s * 0.07, outline=INK, width=lw)
    d.line([x + s * 0.1, y + s * 0.74, x + s * 0.16, y + s * 0.3], fill=INK, width=lw)
    d.rounded_rectangle([x + s * 0.1, y + s * 0.12, x + s * 0.92, y + s * 0.34],
                        radius=s * 0.1, outline=INK, width=lw)                                   # cabezal
    d.line([x + s * 0.62, y + s * 0.34, x + s * 0.62, y + s * 0.52], fill=INK, width=lw)
    d.arc([x + s * 0.46, y + s * 0.44, x + s * 0.78, y + s * 0.74], 0, 180, fill=INK, width=lw)   # batidor
    d.arc([x + s * 0.4, y + s * 0.52, x + s * 1.04, y + s * 1.0], 0, 180, fill=INK, width=lw)     # bowl
    d.line([x + s * 0.4, y + s * 0.62, x + s * 1.04, y + s * 0.62], fill=INK, width=lw)


def g_robot(d, x, y, s, sc):
    lw = _stroke(sc)
    d.ellipse([x, y, x + s, y + s], outline=INK, width=lw)
    d.ellipse([x + s * 0.3, y + s * 0.3, x + s * 0.7, y + s * 0.7], outline=INK, width=lw)
    d.ellipse([x + s * 0.44, y + s * 0.06, x + s * 0.56, y + s * 0.18], fill=INK)                 # lidar
    d.arc([x + s * 0.06, y + s * 0.06, x + s * 0.94, y + s * 0.94], 200, 340, fill=INK, width=lw)


def g_pan(d, x, y, s, sc):
    lw = _stroke(sc)
    d.ellipse([x, y + s * 0.1, x + s * 0.86, y + s * 0.96], outline=INK, width=lw)
    d.ellipse([x + s * 0.12, y + s * 0.22, x + s * 0.74, y + s * 0.84], outline=INK, width=max(2, lw // 2))
    d.line([x + s * 0.84, y + s * 0.44, x + s * 1.26, y + s * 0.3], fill=INK, width=int(lw * 1.6))
    d.ellipse([x + s * 1.2, y + s * 0.24, x + s * 1.3, y + s * 0.34], fill=INK)


def g_griddle(d, x, y, s, sc):
    lw = _stroke(sc)
    d.rounded_rectangle([x, y + s * 0.3, x + s, y + s * 0.52], radius=s * 0.07, outline=INK, width=lw)
    d.rounded_rectangle([x, y + s * 0.56, x + s, y + s * 0.78], radius=s * 0.07, outline=INK, width=lw)
    d.arc([x + s * 0.92, y + s * 0.34, x + s * 1.12, y + s * 0.74], 270, 90, fill=INK, width=lw)
    for i in range(3):
        d.ellipse([x + s * (0.16 + i * 0.3), y + s * 0.6, x + s * (0.32 + i * 0.3), y + s * 0.74],
                  outline=INK, width=max(2, lw // 2))
    d.rounded_rectangle([x + s * 0.3, y + s * 0.12, x + s * 0.7, y + s * 0.24], radius=s * 0.04, fill=INK)


def g_shelf(d, x, y, s, sc):
    lw = _stroke(sc)
    d.rounded_rectangle([x, y, x + s, y + s * 1.05], radius=s * 0.06, outline=INK, width=lw)
    for r in (0.35, 0.7):
        d.line([x, y + s * r, x + s, y + s * r], fill=INK, width=lw)
    for i in range(3):
        d.rounded_rectangle([x + s * (0.1 + i * 0.28), y + s * 0.12, x + s * (0.28 + i * 0.28), y + s * 0.35],
                            radius=s * 0.04, outline=INK, width=max(2, lw // 2))
    for i in range(2):
        d.ellipse([x + s * (0.14 + i * 0.42), y + s * 0.46, x + s * (0.38 + i * 0.42), y + s * 0.7],
                  outline=INK, width=max(2, lw // 2))
    d.rounded_rectangle([x + s * 0.4, y + s * 0.82, x + s * 0.6, y + s * 0.92], radius=s * 0.03, fill=INK)


def g_scale(d, x, y, s, sc):
    lw = _stroke(sc)
    d.rounded_rectangle([x, y + s * 0.3, x + s, y + s * 0.58], radius=s * 0.06, outline=INK, width=lw)
    d.rounded_rectangle([x + s * 0.3, y + s * 0.64, x + s * 0.7, y + s * 0.78],
                        radius=s * 0.03, outline=INK, width=lw)
    d.line([x + s * 0.36, y + s * 0.71, x + s * 0.64, y + s * 0.71], fill=INK, width=max(2, lw // 2))
    d.ellipse([x + s * 0.3, y + s * 0.06, x + s * 0.7, y + s * 0.3], outline=INK, width=lw)


def g_grinder(d, x, y, s, sc):
    lw = _stroke(sc)
    d.line([x + s * 0.18, y, x + s * 0.3, y + s * 0.34], fill=INK, width=lw)
    d.line([x + s * 0.72, y, x + s * 0.6, y + s * 0.34], fill=INK, width=lw)
    d.line([x + s * 0.18, y, x + s * 0.72, y], fill=INK, width=lw)
    d.rounded_rectangle([x + s * 0.2, y + s * 0.34, x + s * 0.7, y + s * 0.98],
                        radius=s * 0.08, outline=INK, width=lw)
    d.ellipse([x + s * 0.36, y + s * 0.46, x + s * 0.54, y + s * 0.64], outline=INK, width=lw)
    d.rounded_rectangle([x + s * 0.32, y + s * 0.78, x + s * 0.58, y + s * 0.98], radius=s * 0.03, fill=INK)


def g_water(d, x, y, s, sc):
    lw = _stroke(sc)
    d.rounded_rectangle([x, y + s * 0.2, x + s * 0.8, y + s * 1.05], radius=s * 0.1, outline=INK, width=lw)
    d.polygon([(x + s * 0.4, y), (x + s * 0.56, y + s * 0.2), (x + s * 0.24, y + s * 0.2)], outline=INK, width=lw)
    d.line([x + s * 0.12, y + s * 0.44, x + s * 0.68, y + s * 0.44], fill=INK, width=max(2, lw // 2))
    d.rounded_rectangle([x + s * 0.22, y + s * 0.56, x + s * 0.58, y + s * 0.64], radius=s * 0.03, fill=INK)
    for i in range(3):
        d.ellipse([x + s * (0.36 + i * 0.0), y + s * (0.72 + i * 0.1), x + s * 0.44, y + s * (0.8 + i * 0.1)],
                  outline=INK, width=max(2, lw // 2))


GLYPHS = {
    "airfryer": g_airfryer, "basket": g_basket, "espresso": g_espresso, "blender": g_blender,
    "pot": g_pot, "kettle": g_kettle, "mixer": g_mixer, "robot": g_robot, "pan": g_pan,
    "griddle": g_griddle, "shelf": g_shelf, "scale": g_scale, "grinder": g_grinder, "water": g_water,
}


# ─────────────────────────────── composición ─────────────────────────────────
def make(path, glyph, w=1200, h=1200, palette="cream", scale=0.52, shift=(0.0, 0.0), quality=84):
    img = backdrop(w, h, palette)
    s = min(w, h) * scale
    cx, cy = w * (0.5 + shift[0]), h * (0.5 + shift[1])
    img = ground_shadow(img, cx, cy + s * 0.62, s * 0.72, s * 0.12)
    gl, d = layer(w, h)
    GLYPHS[glyph](d, cx - s / 2, cy - s * 0.55, s, min(w, h))
    soft = gl.filter(ImageFilter.GaussianBlur(min(w, h) * 0.012))
    img.paste(Image.new("RGB", (w, h), (150, 142, 130)), (0, int(min(w, h) * 0.012)),
              soft.split()[3].point(lambda p: int(p * 0.22)))
    img.paste(Image.new("RGB", (w, h), INK), (0, 0), gl.split()[3].point(lambda p: int(p * 0.92)))
    img.save(os.path.join(OUT, path), quality=quality, optimize=True, progressive=True)
    print("·", path, f"{w}×{h}")


JOBS = [
    ("hero-product.jpg",   "airfryer", 1200, 1200, "cream", 0.54, (0, -0.02)),
    ("gallery-01.jpg",     "airfryer", 1100, 1375, "sand",  0.56, (0, 0.0)),
    ("gallery-02.jpg",     "basket",   1100, 1375, "stone", 0.62, (0, 0.0)),
    ("gallery-03.jpg",     "airfryer", 1100, 1375, "olive", 0.42, (0.06, 0.04)),
    ("gallery-04.jpg",     "pan",      1100, 1375, "clay",  0.52, (-0.06, 0.0)),
    ("gallery-05.jpg",     "pot",      1100, 1375, "cream", 0.5,  (0, 0.0)),
    ("gallery-06.jpg",     "airfryer", 1100, 1375, "blue",  0.5,  (0, 0.02)),
    ("cat-espresso.jpg",   "espresso", 900, 900, "sand",  0.56, (0, 0)),
    ("cat-blender.jpg",    "blender",  900, 900, "stone", 0.56, (0, 0)),
    ("cat-multicooker.jpg","pot",      900, 900, "clay",  0.54, (0, 0)),
    ("cat-kettle.jpg",     "kettle",   900, 900, "cream", 0.54, (0, 0)),
    ("cat-mixer.jpg",      "mixer",    900, 900, "olive", 0.56, (0, 0)),
    ("cat-robot.jpg",      "robot",    900, 900, "stone", 0.52, (0, 0)),
    ("cat-arepera.jpg",    "griddle",  900, 900, "sand",  0.58, (0, 0)),
    ("cat-pans.jpg",       "pan",      900, 900, "clay",  0.5,  (-0.06, 0)),
    ("cat-organizer.jpg",  "shelf",    900, 900, "cream", 0.54, (0, 0)),
    ("cat-scale.jpg",      "scale",    900, 900, "blue",  0.56, (0, 0)),
    ("cat-grinder.jpg",    "grinder",  900, 900, "olive", 0.54, (0, 0)),
    ("cat-water.jpg",      "water",    900, 900, "blue",  0.54, (0, 0)),
    ("og-image.jpg",       "airfryer", 1200, 630,  "cream", 0.72, (0, -0.02)),
]

if __name__ == "__main__":
    import sys

    force = "--force" in sys.argv[1:]
    hechas = saltadas = 0
    for name, glyph, w, h, pal, sc, sh in JOBS:
        if not force and os.path.exists(os.path.join(OUT, name)):
            print(f"· {name} ya existe, se mantiene")
            saltadas += 1
            continue
        make(name, glyph, w, h, pal, sc, sh)
        hechas += 1

    print(f"\n{hechas} imágenes generadas en assets/img/")
    if saltadas:
        print(f"{saltadas} se mantuvieron tal cual. Usa --force para rehacerlas todas "
              f"(ojo: eso borra las fotos reales que ya hayas puesto).")
