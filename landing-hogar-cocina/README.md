# Landing de afiliado · Mercado Libre (Hogar y Cocina)

Landing page de alta conversión para promocionar un producto de **Hogar y Cocina** con tu
enlace de afiliado de Mercado Libre. Sitio estático: sin build, sin dependencias que instalar,
listo para subir a **Vercel** o **Netlify**.

---

## 1. Lanzar en 3 minutos

Abre `config.js` y cambia **solo** estas cosas:

```js
const AFFILIATE_URL = "https://mercadolibre.com/sec/TU_LINK_AQUI";   // ← tu link de afiliado
```

```js
product: {
  name: "Juego de ollas Universal 11 piezas antiadherente color Negro",
  price: 185989,                            // precio actual
  listPrice: 304900,                        // precio tachado
  rating: 4.7,                              // calificación real de la publicación
  reviewsCount: null,                       // null = muestra las unidades vendidas
  soldCount: "+5 mil vendidos",
  image: "assets/img/hero-product.jpg",      // foto principal
}
```

> **Los precios de Mercado Libre cambian.** Los de esta versión se tomaron del escaparate de
> afiliado el 2 de diciembre de 2026. Revísalos antes de publicar y cada cierto tiempo: una
> página que muestra un precio que ya no existe pierde la venta y la confianza.

Eso es todo. El HTML y el JavaScript leen el archivo de configuración: no hay que tocarlos.

### Para lanzar otro producto
Cambia `product`, reemplaza `gallery` (6 imágenes) y listo. El resto del copy
(beneficios, por qué nosotros, FAQ) también vive en `config.js`.

---

## 2. Las imágenes

Las imágenes que vienen son **placeholders de estudio hechos a medida** (producto sobre fondo
limpio), generadas con `tools/make-placeholders.py`. Están para que la página se vea terminada
desde el primer minuto. **Reemplázalas por las fotos reales de tu publicación de Mercado Libre.**

Dos formas de hacerlo:

**a) Pegando las URLs de Mercado Libre** (lo más rápido). En la publicación, clic derecho sobre
la foto → *Copiar dirección de la imagen*. Queda algo así:

```js
image: "https://http2.mlstatic.com/D_NQ_NP_2X_123456-MLA7890-F.webp",
```

Cambia `-O.webp` o `-V.webp` por **`-F.webp`** al final de la URL para obtener la versión grande.

**b) Descargándolas** a `assets/img/` y poniendo la ruta local (`assets/img/mi-foto.jpg`).
Es la opción recomendada: carga más rápido y no depende de los servidores de Mercado Libre.

Formato ideal: **cuadrado (1:1)** para el producto y las tarjetas, **vertical (4:5)** para la galería.

### La forma rápida: `traer-fotos-ml.py`

Hace la descarga, el ajuste de formato y la optimización de una vez, y guarda cada imagen con
el nombre que `config.js` ya espera (no hay que editar nada después):

```bash
python3 tools/traer-fotos-ml.py \
  hero=https://http2.mlstatic.com/D_NQ_NP_2X_...-F.webp \
  gallery-01=https://http2.mlstatic.com/... \
  cat-espresso=https://http2.mlstatic.com/...
```

- Acepta URLs de Mercado Libre y también archivos locales que hayas descargado.
- Pide sola la versión de mayor resolución de las fotos de ML (cambia el sufijo `-O`/`-V`/`-I`
  por `-F`).
- Ajusta al formato de cada ranura **sin deformar ni recortar el producto**: rellena hasta el
  formato pedido con el color del propio fondo de la foto.
- `python3 tools/traer-fotos-ml.py --help` lista todas las ranuras disponibles.

### Regenerar los placeholders

```bash
python3 tools/make-placeholders.py      # requiere Pillow: pip install pillow
```

No sobrescribe lo que ya exista: las ranuras donde ya pusiste una foto real se quedan como
están. `--force` rehace las 20 desde cero (y sí borra las fotos reales).

---

## 3. Desplegar

### Vercel
1. Sube el repositorio a GitHub.
2. En Vercel: **Add New → Project → Import** el repo.
3. **Root Directory**: `landing-hogar-cocina`  ← importante, es una subcarpeta del repo.
4. Framework Preset: **Other**. Build Command: vacío. Output Directory: vacío.
5. Deploy.

### Netlify
1. **Add new site → Import an existing project**.
2. **Base directory**: `landing-hogar-cocina`
3. Build command: vacío · **Publish directory**: `landing-hogar-cocina`
4. Deploy. (El `netlify.toml` ya trae las cabeceras de caché y seguridad.)

### Un solo archivo HTML (lo más simple)

```bash
python3 tools/construir-html-unico.py      # genera landing-completa.html
```

Mete el CSS, el JavaScript y la configuración dentro del propio HTML, y apunta las fotos al CDN
de Mercado Libre. Queda **un archivo de 121 KB que funciona solo**: súbelo a cualquier hosting,
pégalo donde te pidan el HTML o ábrelo con doble clic. No necesita la carpeta `assets`.

Siguen viniendo de internet las tipografías de Google, Lenis, GSAP y Leaflet, desde sus CDN:
eso no se puede meter dentro del archivo.

Cada vez que cambies `config.js`, vuelve a generarlo.

**¿No se ven las fotos?** Genera la versión con las imágenes dentro del archivo:

```bash
python3 tools/construir-html-unico.py --fotos   # landing-completa-con-fotos.html (2,3 MB)
```

Esa versión no pide ninguna foto a internet, así que se ve aunque un bloqueador de anuncios,
una red con restricciones o un cambio de URL en Mercado Libre tumben el CDN. Pesa más: úsala
si la versión ligera te muestra huecos.

### Arrastrar y soltar (sin Git)
Comprime el contenido de esta carpeta y suéltalo en
[app.netlify.com/drop](https://app.netlify.com/drop). Funciona igual.

### Probar en local
```bash
python3 -m http.server 8080      # luego abre http://localhost:8080
```
(Ábrelo con un servidor, no con doble clic: `file://` bloquea algunas funciones.)

Después de publicar, actualiza el dominio real en `config.js` → `brand.siteUrl`, y en
`index.html` el `<link rel="canonical">`, `og:image`, `robots.txt` y `sitemap.xml`.

---

## 4. Qué trae la página

| Sección | Qué hace |
|---|---|
| **Hero** | Titular editorial, precio con descuento y cuotas, sellos de confianza, imagen con parallax |
| **Marquee** | Banda infinita con los sellos de Mercado Libre |
| **Beneficios** | 6 tarjetas con el beneficio del día a día |
| **Galería con scroll** | Escenario fijo (pinned): el fondo y el texto cambian con el scroll, con barra de miniaturas arrastrable y clicable. Inspirada en *CMS Scroll Gallery* |
| **Por qué comprarnos** | Tarjetas apiladas (sticky) con los 4 filtros de selección + tabla comparativa contra “buscar a ciegas” |
| **Catálogo** | 12 productos nicho de Hogar y Cocina, cada uno con su descripción corta, precio y su propio enlace de afiliado |
| **Mapa de cobertura** | Mapa interactivo (Leaflet) con 26 ciudades, buscador, tiempos de entrega y leyenda de Envío Full / rápido / nacional |
| **Reseñas** | Resumen de calificación + testimonios (**plantilla**: reemplázalos por reseñas reales) |
| **FAQ** | Acordeón con las 6 objeciones de compra más comunes |
| **CTA final + compartir** | Web Share API en móvil; WhatsApp, Facebook, X y copiar enlace en escritorio, con aviso “Enlace copiado” |
| **Footer** | Aviso de afiliación obligatorio |

Todos los botones de compra abren en pestaña nueva con `rel="nofollow sponsored noopener"`,
como piden Google y los programas de afiliados.

### Tecnología
HTML5 + CSS moderno (sin framework, sin build) · **Lenis** para el scroll suave ·
**GSAP/ScrollTrigger** para sincronizar el movimiento · **Leaflet** para el mapa ·
`IntersectionObserver` para las animaciones de entrada. Respeta
`prefers-reduced-motion`: sin animaciones, la galería se convierte en una cuadrícula normal.

---

## 5. Antes de publicar — importante

- [ ] Pegar el **enlace de afiliado real** en `AFFILIATE_URL`. Para que una tarjeta del catálogo
      lleve a su propia publicación, pon su enlace en el campo `url` de esa entrada; si lo dejas
      vacío usa el `AFFILIATE_URL` general. Las cuatro primeras tarjetas ya tienen el suyo.
- [ ] Reemplazar **precios, calificaciones y número de opiniones** con los datos reales de la publicación. Los que vienen son de ejemplo.
- [ ] Reemplazar los **testimonios** de `reviews.items` por reseñas reales de la publicación, o borrar la sección. No publiques reseñas inventadas: es engañoso y Mercado Libre puede sancionar la cuenta de afiliado.
- [ ] Verificar los **tiempos de entrega** del mapa con la cobertura real de tu publicación.
- [ ] Dejar visible el **aviso de afiliación** del footer (`disclosure`). Es una exigencia legal en la mayoría de países y de los propios programas de afiliados.
- [ ] Subir tus **fotos reales** del producto.

El aviso de afiliación, los sellos ("MercadoLíder Platinum", "Envío Full", "Compra Protegida")
y los tiempos de entrega solo son ciertos si la publicación que enlazas realmente los tiene:
compruébalo antes de publicar.

---

## Estructura

```
landing-hogar-cocina/
├── index.html                  # estructura de la página
├── config.js                   # ← TODO lo que tienes que editar
├── assets/
│   ├── css/styles.css          # sistema de diseño
│   ├── js/app.js               # render, galería, mapa, compartir
│   └── img/                    # imágenes (placeholders reemplazables)
├── tools/
│   ├── traer-fotos-ml.py       # descarga y formatea las fotos de Mercado Libre
│   ├── make-placeholders.py    # regenera los placeholders
│   └── prompts-imagenes.md     # prompts de ambiente para generar con IA
├── vercel.json · netlify.toml  # configuración de despliegue
└── robots.txt · sitemap.xml
```
