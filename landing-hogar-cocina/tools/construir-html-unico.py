#!/usr/bin/env python3
"""
Arma un único archivo HTML autocontenido con toda la landing dentro.

    python3 tools/construir-html-unico.py            → landing-completa.html
    python3 tools/construir-html-unico.py --fotos    → landing-completa-con-fotos.html

Mete el CSS, el JavaScript y la configuración dentro del propio HTML, y apunta
las fotos a las URLs originales de Mercado Libre (su CDN es público). El
resultado es un solo archivo: lo subes a cualquier hosting, lo abres con doble
clic o lo pegas donde te pidan el HTML, y funciona sin la carpeta assets.

Qué sigue viniendo de internet (no se puede meter dentro del archivo):
las tipografías de Google, Lenis, GSAP y Leaflet, todos desde sus CDN.

Con --fotos las imágenes también se meten dentro del archivo (en base64), así
que no depende del CDN de Mercado Libre ni de ningún servidor de imágenes.
Pesa bastante más, pero es inmune a bloqueadores de anuncios, a redes con
restricciones y a que Mercado Libre cambie las URLs. Úsalo si las fotos no se
ven en la versión ligera.

Si prefieres que las fotos se sirvan desde tu propio dominio, usa la carpeta
completa del proyecto en vez de este archivo.
"""
import base64
import json
import mimetypes
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(RAIZ, 'landing-completa.html')
SALIDA_FOTOS = os.path.join(RAIZ, 'landing-completa-con-fotos.html')
ORIGEN = os.path.join(RAIZ, 'tools', 'fotos-origen.json')


def comprimir(ruta, lado=900, calidad=76):
    """Reduce la foto antes de incrustarla: en base64 cada byte cuesta un 33%
    más, así que una foto sin recomprimir infla el archivo sin necesidad."""
    try:
        from PIL import Image
        import io as _io
        img = Image.open(ruta).convert('RGB')
        if max(img.size) > lado:
            escala = lado / max(img.size)
            img = img.resize((round(img.width * escala), round(img.height * escala)), Image.LANCZOS)
        buf = _io.BytesIO()
        img.save(buf, 'JPEG', quality=calidad, optimize=True, progressive=True)
        reducido = buf.getvalue()
        original = open(ruta, 'rb').read()
        return reducido if len(reducido) < len(original) else original
    except ImportError:
        return open(ruta, 'rb').read()


def leer(*partes):
    with open(os.path.join(RAIZ, *partes), encoding='utf-8') as f:
        return f.read()


def main():
    html = leer('index.html')
    css = leer('assets', 'css', 'styles.css')
    config = leer('config.js')
    app = leer('assets', 'js', 'app.js')

    # 1. CSS propio dentro del <head> (el de Leaflet sigue viniendo del CDN)
    html = html.replace(
        '<link rel="stylesheet" href="assets/css/styles.css">',
        '<style>\n' + css + '\n</style>')

    # 2. config.js y app.js dentro del <body>
    html = html.replace('<script src="config.js"></script>',
                        '<script>\n' + config + '\n</script>')
    html = html.replace('<script src="assets/js/app.js" defer></script>',
                        '<script defer>\n' + app + '\n</script>')

    # 3a. Con --fotos, las imágenes van dentro del archivo en base64
    incrustar = '--fotos' in sys.argv[1:]
    if incrustar:
        cambiadas = 0
        for archivo in sorted(os.listdir(os.path.join(RAIZ, 'assets', 'img'))):
            patron = f'assets/img/{archivo}'
            if patron not in html:
                continue
            ruta = os.path.join(RAIZ, 'assets', 'img', archivo)
            tipo = mimetypes.guess_type(ruta)[0] or 'image/jpeg'
            crudo = comprimir(ruta)
            datos = base64.b64encode(crudo).decode('ascii')
            if crudo[:3] == b'\xff\xd8\xff':
                tipo = 'image/jpeg'
            html = html.replace(patron, f'data:{tipo};base64,{datos}')
            cambiadas += 1
        destino = SALIDA_FOTOS
        with open(destino, 'w', encoding='utf-8') as f:
            f.write(html)
        mb = os.path.getsize(destino) / (1024 * 1024)
        print(f'✓ landing-completa-con-fotos.html  ({mb:.1f} MB)')
        print(f'  {cambiadas} fotos incrustadas dentro del archivo: no depende de ningún servidor de imágenes')
        print('\n  Pesa más, pero se ve aunque el CDN de Mercado Libre esté bloqueado.')
        return 0

    # 3b. Por defecto: de assets/img/… a la URL original de Mercado Libre
    cambiadas = faltantes = 0
    if os.path.exists(ORIGEN):
        fotos = json.load(open(ORIGEN, encoding='utf-8'))
        # og:image necesita una URL absoluta para que WhatsApp y Facebook la
        # lean: si no hay una propia, se usa la foto del producto.
        for ext in ('.webp', '.jpg'):
            if 'og-image' + ext in fotos:
                break
            hero = fotos.get('hero-product' + ext)
            if hero:
                fotos['og-image' + ext] = hero
                break
        for archivo, url in fotos.items():
            patron = f'assets/img/{archivo}'
            if patron in html:
                html = html.replace(patron, url)
                cambiadas += 1
        # las que quedaron sin reemplazar (las de los comentarios no cuentan)
        sin_comentarios = re.sub(r'//.*', '', html)
        faltantes = len(set(re.findall(r'assets/img/([\w.-]+)', sin_comentarios)))
    else:
        print(f'⚠ No existe {ORIGEN}: las fotos seguirán apuntando a assets/img/')
        faltantes = len(set(re.findall(r'assets/img/([\w.-]+)', html)))

    html = html.replace('<!doctype html>',
                        '<!doctype html>\n<!-- Landing de afiliado Mercado Libre · archivo único autocontenido.\n'
                        '     Generado con tools/construir-html-unico.py — no lo edites a mano:\n'
                        '     cambia config.js y vuelve a generarlo. -->')

    with open(SALIDA, 'w', encoding='utf-8') as f:
        f.write(html)

    kb = os.path.getsize(SALIDA) // 1024
    print(f'✓ landing-completa.html  ({kb} KB)')
    print(f'  {cambiadas} fotos apuntando al CDN de Mercado Libre')
    if faltantes:
        print(f'  ⚠ {faltantes} imágenes siguen en assets/img/ (añádelas a tools/fotos-origen.json)')
    print('\nPruébalo con:  python3 -m http.server 8080   (y abre landing-completa.html)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
