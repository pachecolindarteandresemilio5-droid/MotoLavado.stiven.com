#!/usr/bin/env python3
"""
Arma un único archivo HTML autocontenido con toda la landing dentro.

    python3 tools/construir-html-unico.py          → landing-completa.html

Mete el CSS, el JavaScript y la configuración dentro del propio HTML, y apunta
las fotos a las URLs originales de Mercado Libre (su CDN es público). El
resultado es un solo archivo: lo subes a cualquier hosting, lo abres con doble
clic o lo pegas donde te pidan el HTML, y funciona sin la carpeta assets.

Qué sigue viniendo de internet (no se puede meter dentro del archivo):
las tipografías de Google, Lenis, GSAP y Leaflet, todos desde sus CDN.

Si prefieres que las fotos se sirvan desde tu propio dominio, usa la carpeta
completa del proyecto en vez de este archivo.
"""
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(RAIZ, 'landing-completa.html')
ORIGEN = os.path.join(RAIZ, 'tools', 'fotos-origen.json')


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

    # 3. Fotos: de assets/img/… a la URL original de Mercado Libre
    cambiadas = faltantes = 0
    if os.path.exists(ORIGEN):
        fotos = json.load(open(ORIGEN, encoding='utf-8'))
        # og:image necesita una URL absoluta para que WhatsApp y Facebook la
        # lean: si no hay una propia, se usa la foto del producto.
        fotos.setdefault('og-image.jpg', fotos.get('hero-product.jpg', ''))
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
