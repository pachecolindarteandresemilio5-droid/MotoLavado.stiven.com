#!/usr/bin/env python3
"""
Trae las fotos reales de Mercado Libre a la landing, ya con el formato correcto.

USO
    python3 tools/traer-fotos-ml.py hero=<url> gallery-01=<url> cat-espresso=<url> ...

    # también acepta archivos locales que hayas descargado
    python3 tools/traer-fotos-ml.py hero=~/Descargas/freidora.jpg

CÓMO SACAR LA URL DE UNA FOTO DE MERCADO LIBRE
    1. Abre la publicación.
    2. Clic derecho sobre la foto grande -> "Copiar dirección de la imagen".
    3. Pégala aquí. El script ya se encarga de pedir la versión grande
       (cambia el sufijo -O/-V/-I/-S por -F, que es la de mayor resolución).

QUÉ HACE
    Descarga, ajusta al formato de cada ranura sin deformar la foto (rellena
    con el color del propio fondo en vez de recortar el producto), optimiza el
    JPEG y lo guarda con el nombre que `config.js` ya espera. No hay que tocar
    código después.

RANURAS DISPONIBLES
    hero                      1200x1200   foto principal del producto
    gallery-01 .. gallery-06  1100x1375   galería con scroll
    cat-<nombre>               900x900    tarjetas del catálogo
    amb-01 .. amb-03          1600x1200   ambiente (la 01 manda, las otras
                                          salen verticales 1200x1600)
    og                        1200x630    imagen para compartir

    Los nombres de `cat-` son los de config.js: cat-espresso, cat-blender,
    cat-multicooker, cat-kettle, cat-mixer, cat-robot, cat-arepera, cat-pans,
    cat-organizer, cat-scale, cat-grinder, cat-water.

REQUISITO
    pip install pillow
"""
import io
import os
import re
import sys
import urllib.request

from PIL import Image

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESTINO = os.path.join(RAIZ, "assets", "img")
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
                    "(KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36"}

# ranura -> (archivo, ancho, alto)
FORMATOS = {
    "hero": ("hero-product.jpg", 1200, 1200),
    "og":   ("og-image.jpg", 1200, 630),
}
for i in range(1, 7):
    FORMATOS[f"gallery-0{i}"] = (f"gallery-0{i}.jpg", 1100, 1375)
FORMATOS["amb-01"] = ("amb-01.jpg", 1600, 1200)
FORMATOS["amb-02"] = ("amb-02.jpg", 1200, 1600)
FORMATOS["amb-03"] = ("amb-03.jpg", 1200, 1600)


def formato_de(ranura):
    if ranura in FORMATOS:
        return FORMATOS[ranura]
    if ranura.startswith("cat-") and len(ranura) > 4:
        return (f"{ranura}.jpg", 900, 900)
    return None


def url_grande(url):
    """Pide la variante de mayor resolución de una imagen de Mercado Libre."""
    if "mlstatic.com" not in url:
        return url
    return re.sub(r"-[A-Z]{1,2}(\.(?:webp|jpg|jpeg|png))(\?.*)?$", r"-F\1", url)


def abrir(origen):
    if re.match(r"^https?://", origen):
        pedido = urllib.request.Request(url_grande(origen), headers=UA)
        with urllib.request.urlopen(pedido, timeout=60) as r:
            datos = r.read()
        return Image.open(io.BytesIO(datos))
    ruta = os.path.expanduser(origen)
    if not os.path.exists(ruta):
        raise FileNotFoundError(ruta)
    return Image.open(ruta)


def color_de_fondo(img):
    """Color medio de las cuatro esquinas: así el relleno no se nota."""
    w, h = img.size
    m = max(2, min(w, h) // 40)
    puntos = [img.crop(b).resize((1, 1)).getpixel((0, 0)) for b in (
        (0, 0, m, m), (w - m, 0, w, m), (0, h - m, m, h), (w - m, h - m, w, h))]
    return tuple(sum(c[i] for c in puntos) // len(puntos) for i in range(3))


def encajar(img, ancho, alto):
    """Ajusta sin deformar ni recortar: rellena hasta el formato pedido."""
    img = img.convert("RGB")
    fondo = color_de_fondo(img)
    escala = min(ancho / img.width, alto / img.height)
    nuevo = (max(1, round(img.width * escala)), max(1, round(img.height * escala)))
    img = img.resize(nuevo, Image.LANCZOS)
    lienzo = Image.new("RGB", (ancho, alto), fondo)
    lienzo.paste(img, ((ancho - nuevo[0]) // 2, (alto - nuevo[1]) // 2))
    return lienzo


def main(argumentos):
    if not argumentos or argumentos[0] in ("-h", "--help"):
        print(__doc__)
        return 0

    pares = []
    for arg in argumentos:
        if "=" not in arg:
            print(f"✗ «{arg}» no tiene el formato ranura=origen")
            return 2
        ranura, origen = arg.split("=", 1)
        ranura = ranura.strip().lower()
        if not formato_de(ranura):
            print(f"✗ ranura desconocida: «{ranura}» (usa --help para ver la lista)")
            return 2
        pares.append((ranura, origen.strip()))

    os.makedirs(DESTINO, exist_ok=True)
    fallos = 0
    for ranura, origen in pares:
        archivo, ancho, alto = formato_de(ranura)
        try:
            img = abrir(origen)
            medida = f"{img.width}x{img.height}"
            salida = os.path.join(DESTINO, archivo)
            encajar(img, ancho, alto).save(
                salida, "JPEG", quality=86, optimize=True, progressive=True)
            kb = os.path.getsize(salida) // 1024
            print(f"✓ {ranura:<12} {medida:>11} → assets/img/{archivo}  ({ancho}x{alto}, {kb} KB)")
        except Exception as e:
            fallos += 1
            print(f"✗ {ranura:<12} {type(e).__name__}: {e}")

    hechas = len(pares) - fallos
    print(f"\n{hechas} de {len(pares)} imágenes listas.")
    if hechas:
        print("No hay que editar config.js: ya apunta a esos nombres.")
    if any(r.startswith("amb-") for r, _ in pares):
        print("Para el ambiente, descomenta las líneas de `ambience.images` en config.js.")
    return 1 if fallos else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
