/* ============================================================================
   CONFIGURACIÓN RÁPIDA  ·  Landing de afiliado Mercado Libre (Hogar y Cocina)
   ----------------------------------------------------------------------------
   👉 PARA LANZAR: solo cambia los valores de este archivo. No toques el HTML.

   Los datos de esta versión (nombres, precios, descuentos, cuotas y fotos) se
   tomaron del escaparate de afiliado https://meli.la/1py1bdL
   el 2 de diciembre de 2026.

   ⚠️  LOS PRECIOS DE MERCADO LIBRE CAMBIAN. Revísalos antes de publicar y cada
   cierto tiempo: si la página muestra un precio que ya no existe, pierdes la
   venta y la confianza. Las fotos se actualizan con:

       python3 tools/traer-fotos-ml.py hero=<url de la foto> ...
   ========================================================================== */

/* ── 1. TU LINK DE AFILIADO ───────────────────────────────────────────────── */
const AFFILIATE_URL = "https://meli.la/1py1bdL";

/* Parámetros opcionales de seguimiento que se añaden a todos los enlaces.
   Déjalo en "" si no quieres rastreo. Ej: "utm_source=landing&utm_medium=cta" */
const AFFILIATE_TRACKING = "";

const PRODUCT_CONFIG = {
  /* ── Marca de la página (tu "selección curada") ─────────────────────────── */
  brand: {
    name: "Casa & Sazón",
    tagline: "Selección curada",
    /* Dominio donde publicarás (se usa en Open Graph y en el botón compartir) */
    siteUrl: "https://tu-dominio.vercel.app",
    whatsapp: "", // opcional: "573001112233" para el botón de WhatsApp directo
  },

  /* ── 2. PRODUCTO ESTRELLA ───────────────────────────────────────────────── */
  product: {
    category: "Hogar y Cocina · Ollas y baterías de cocina",
    name: "Juego de ollas Universal 11 piezas antiadherente color Negro",
    headline: "Tu cocina completa\nen 11 piezas.",
    /* El subtítulo admite <strong> para resaltar */
    subheadline:
      "El juego de ollas más vendido de Universal en Mercado Libre: " +
      "<strong>11 piezas antiadherentes</strong> con 39% de descuento, " +
      "envío gratis y 4,7 estrellas con más de 5 mil unidades vendidas.",
    shortDescription:
      "11 piezas antiadherentes en color negro, de Universal. Cubre de una sola compra " +
      "lo que normalmente se arma pieza por pieza, y llega con envío gratis a todo el país.",

    /* Precios tal como aparecen en la publicación (revísalos antes de publicar) */
    price: 185989,
    listPrice: 304900,
    discount: 39, // el % que muestra la publicación
    currency: "COP",
    currencySymbol: "$",
    locale: "es-CO",
    installments: { count: 3, amount: 61996, interestFree: true },

    /* Reputación real de la publicación. reviewsCount en null = no se muestra
       el número de opiniones (la publicación informa unidades vendidas). */
    rating: 4.7,
    reviewsCount: null,
    soldCount: "+5 mil vendidos",

    /* Sellos de confianza */
    badges: ["Más vendido", "Envío gratis", "Compra Protegida", "3 cuotas sin interés", "10% OFF con cupón"],

    /* Imagen principal (1:1) */
    image: "assets/img/hero-product.jpg",
    imageAlt: "Juego de ollas Universal 11 piezas antiadherente color Negro",

    /* Datos de la ficha: solo lo que aparece en la publicación */
    specs: [
      { label: "Piezas", value: "11" },
      { label: "Marca", value: "Universal" },
      { label: "Acabado", value: "Antiadherente" },
      { label: "Color", value: "Negro" },
      { label: "Envío", value: "Gratis" },
      { label: "Cuotas", value: "3 sin interés" },
    ],
  },

  /* ── Beneficios del día a día ───────────────────────────────────────────── */
  benefits: [
    { icon: "grid",    title: "Una compra en vez de 11",       text: "Ollas, sartenes y tapas en un solo pedido. Dejas de completar la cocina pieza por pieza, que siempre sale más caro y nunca combina." },
    { icon: "drop",    title: "Antiadherente en todas las piezas",   text: "El huevo, el arroz y el pescado se despegan solos. Cocinas con una cucharadita de aceite en vez de media taza." },
    { icon: "sparkle", title: "Se lava en segundos",                 text: "Sin costras pegadas al fondo. Una esponja suave, agua tibia y listo: es lo que más se nota cuando cocinas todos los días." },
    { icon: "bolt",    title: "39% menos que su precio de lista",     text: "Pasó de $304,900 a $185,989 en la publicación que enlazamos. El descuento lo pone Mercado Libre, no nosotros." },
    { icon: "clock",   title: "3 cuotas sin interés",                text: "$61,996 al mes con tarjeta de crédito, sin recargo. También puedes pagar con PSE, Efecty o débito." },
    { icon: "shield",  title: "Envío gratis y Compra Protegida",     text: "Llega sin costo de envío y con la garantía de Mercado Libre: si no llega o llega distinto a la descripción, te devuelven el dinero." },
  ],

  /* ── 3. GALERÍA CON SCROLL ──────────────────────────────────────────────── */
  /* En esta versión la galería muestra la selección completa de baterías de
     cocina. Si prefieres mostrar tu producto desde varios ángulos, trae las
     fotos de la publicación con tools/traer-fotos-ml.py y cambia los textos. */
  gallery: [
    { title: "Imusa Talent · 10 piezas",
      caption: "Juego de 10 piezas de Imusa Home & Cook. 57% de descuento, 6 cuotas de $34.983 sin interés, envío gratis.",
      image: "assets/img/gallery-01.jpg" },
    { title: "Imusa Titanium · 9 piezas",
      caption: "Juego de 9 piezas de Imusa Home & Cook. 31% de descuento, 6 cuotas de $54.983 sin interés, envío gratis.",
      image: "assets/img/gallery-02.jpg" },
    { title: "Schaffhausen · 13 piezas",
      caption: "Juego de 13 piezas. 46% de descuento, 6 cuotas de $66.267 sin interés, envío gratis.",
      image: "assets/img/gallery-03.jpg" },
    { title: "Jeetee cerámica · 17 piezas",
      caption: "Juego de 17 piezas de JEETEE. 46% de descuento, 6 cuotas de $44.736 sin interés, envío gratis.",
      image: "assets/img/gallery-04.jpg" },
    { title: "Jeetee granito · 23 piezas",
      caption: "Juego de 23 piezas de JEETEE. 46% de descuento, 6 cuotas de $79.477 sin interés, envío gratis.",
      image: "assets/img/gallery-05.jpg" },
    { title: "Imusa Colors · 11 piezas",
      caption: "Juego completo de Imusa Home & Cook. 26% de descuento, 3 cuotas de $93.300 sin interés, envío gratis.",
      image: "assets/img/gallery-06.jpg" },
  ],

  /* ── SLIDESHOW DE DESTACADOS ────────────────────────────────────────────── */
  /* Carrusel a pantalla completa con autoplay, barra de progreso por
     diapositiva, flechas y arrastre.
     Si `items` está vacío usa los productos del catálogo que tengan su propio
     enlace de afiliado (el campo `url`), que son los que más conviene destacar.
     Pon `enabled: false` para quitar la sección. */
  slideshow: {
    enabled: true,
    autoplay: true,
    autoplayMs: 5200,   // milisegundos por diapositiva
    items: [],          // vacío = los del catálogo con enlace propio
  },

  /* ── MANIFIESTO (texto que se ilumina al hacer scroll) ──────────────────── */
  /* Las palabras de `acentos` salen en color cuando se encienden.
     Déjalo en texto: "" y la sección desaparece. */
  manifiesto: {
    texto:
      "No vendemos ollas. Revisamos cientos de publicaciones de Mercado Libre, " +
      "descartamos las que no tienen tienda oficial ni ventas que las respalden, " +
      "y te dejamos el enlace de la que sí. Compras en Mercado Libre, al mismo " +
      "precio, con la misma garantía. Nuestro trabajo es que no pierdas la tarde eligiendo.",
    acentos: ["tienda", "oficial", "mismo", "precio", "misma", "garantía"],
  },

  /* ── AMBIENTE (opcional) ────────────────────────────────────────────────── */
  /* Imágenes de ambiente de cocina para dar acabado visual a la página.
     NO son fotos del producto. Deja el array vacío y la sección desaparece.
     Con 1 imagen sale una banda a todo lo ancho; con 2 o 3, una composición. */
  ambience: {
    eyebrow: "Así se ve en casa",
    title: "Una cocina que funciona mejor con menos aparatos.",
    text: "No es tener más cosas: es tener las que usas de verdad. Eso es lo que filtramos.",
    images: [
      // { image: "assets/img/amb-01.jpg", caption: "Cocina de mañana" },
    ],
  },

  /* ── Por qué comprar a través de esta selección ─────────────────────────── */
  whyUs: [
    { step: "01", title: "Solo marcas con tienda oficial", text: "Universal, Imusa, Tramontina y Jeetee venden desde su propia tienda dentro de Mercado Libre. No hay revendedores sin historial ni publicaciones genéricas sin marca." },
    { step: "02", title: "Lo más vendido de la categoría",  text: "Cada publicación que enlazamos lleva la etiqueta «Más vendido» de Mercado Libre o acumula miles de unidades vendidas. No son productos nuevos sin rodaje." },
    { step: "03", title: "Compra protegida por Mercado Libre", text: "Compras dentro de Mercado Libre, con su garantía: si el producto no llega o llega distinto a la descripción, te devuelven el dinero. Nosotros no tocamos tu pago ni tus datos." },
    { step: "04", title: "Con descuento y envío gratis",    text: "Comparamos el mismo tipo de juego entre marcas y enlazamos el que combina mejor precio, envío gratis y cuotas sin interés el día que armamos la selección." },
  ],

  /* Comparativa: nuestra selección vs. buscar a ciegas */
  comparison: [
    { feature: "Quién vende",                 us: "Tienda oficial de la marca", them: "Revendedores sin historial" },
    { feature: "Rodaje del producto",         us: "Etiqueta «Más vendido» o miles de unidades", them: "Publicaciones nuevas sin ventas" },
    { feature: "Precio",                      us: "Con el descuento vigente del día", them: "El primero que aparece en la lista" },
    { feature: "Envío",                       us: "Envío gratis a todo el país", them: "Costo de envío aparte" },
    { feature: "Garantía y devolución",       us: "Compra Protegida de Mercado Libre", them: "Depende del vendedor" },
    { feature: "Costo para ti",               us: "$0 — el mismo precio de la publicación", them: "Igual, pero sin la curaduría" },
  ],

  /* ── 3b. CATÁLOGO: el resto de la selección ─────────────────────────────── */
  /* Cada tarjeta puede llevar su propio link de afiliado en `url`. Si lo dejas
     vacío, usa el AFFILIATE_URL general (tu escaparate). */
  catalog: [
    { name: "Escurridor de platos expandible en acero inoxidable",
      niche: "Virtual Muebles",
      description: "Se expande sobre el lavaplatos para secar platos, vasos y cubiertos sin ocupar mesón. 65% de descuento y 3 cuotas de $36.633 sin interés. 5 estrellas con más de 50 unidades vendidas.",
      price: 109900, listPrice: 319900, discount: 65,
      rating: 5.0, reviews: null, image: "assets/img/cat-13.jpg",
      tags: ["Más vendido", "3 cuotas sin interés"], url: "https://meli.la/1ooAQqq" },
    { name: "Organizador de frascos herméticos para cocina · 7 piezas",
      niche: "Organización",
      description: "Siete recipientes herméticos para harina, arroz, café y granos, apilables y del mismo juego. 3 cuotas de $17.873 sin interés y envío gratis. 4,5 estrellas con más de 5 mil unidades vendidas.",
      price: 53618, listPrice: null,
      rating: 4.5, reviews: null, image: "assets/img/cat-14.jpg",
      tags: ["Más vendido", "Envío gratis", "3 cuotas sin interés"], url: "https://meli.la/1DmCrVa" },
    { name: "Secaplatos Kilate de acero inoxidable · 66 cm, 2 niveles",
      niche: "Escurridores",
      description: "Dos niveles y 66 cm de ancho: cabe la loza de un almuerzo completo sin amontonarla. 3 cuotas de $19.306 sin interés y envío gratis. 4,6 estrellas con más de 10 mil unidades vendidas.",
      price: 57919, listPrice: null,
      rating: 4.6, reviews: null, image: "assets/img/cat-15.jpg",
      tags: ["Más vendido", "Envío gratis", "3 cuotas sin interés"], url: "https://meli.la/2oygMG1" },
    { name: "Asador portátil 2 en 1 · mini parrilla cilíndrica de acero",
      niche: "Parrilla y asados",
      description: "Parrilla y asador cilíndrico en un mismo cuerpo de acero, del tamaño que cabe en un balcón. 47% de descuento, 6 cuotas de $19.983 sin interés y envío gratis. 4,8 estrellas.",
      price: 119899, listPrice: 229900, discount: 47,
      rating: 4.8, reviews: null, image: "assets/img/cat-16.jpg",
      tags: ["Más vendido", "Envío gratis", "6 cuotas sin interés"], url: "https://meli.la/2jD9hD9" },
    { name: "Juego de ollas Universal 11 piezas Ambar",
      niche: "Universal",
      description: "Juego de 11 piezas de Universal. 32% de descuento, 3 cuotas de $81.877 sin interés, envío gratis.",
      price: 245630, listPrice: 350900, discount: 30,
      rating: null, reviews: null, image: "assets/img/cat-01.jpg",
      tags: ["Más vendido", "Envío gratis", "3 cuotas sin interés", "32% OFF con cupón"], url: "" },
    { name: "Batería de cocina 7 piezas Tramontina Linz Antiadhe Starflon Negro",
      niche: "Tienda oficial",
      description: "Juego de 7 piezas. 3 cuotas de $99.633 sin interés, envío gratis.",
      price: 298900, listPrice: null,
      rating: null, reviews: null, image: "assets/img/cat-02.jpg",
      tags: ["Envío gratis", "3 cuotas sin interés"], url: "" },
    { name: "Batería de cocina Imusa antiadherente Talent 9 piezas color Gris",
      niche: "Imusa Home & Cook",
      description: "Juego de 9 piezas de Imusa Home & Cook. 50% de descuento, 3 cuotas de $69.967 sin interés, envío gratis.",
      price: 209900, listPrice: 419900, discount: 50,
      rating: null, reviews: null, image: "assets/img/cat-03.jpg",
      tags: ["Más vendido", "Envío gratis", "3 cuotas sin interés", "10% OFF con cupón"], url: "" },
    { name: "Juego de ollas Universal 8 piezas L39343 color Negro",
      niche: "Tienda oficial",
      description: "Juego de 8 piezas. 3 cuotas de $56.667 sin interés, envío gratis.",
      price: 170000, listPrice: null,
      rating: null, reviews: null, image: "assets/img/cat-04.jpg",
      tags: ["Envío gratis", "3 cuotas sin interés"], url: "" },
    { name: "Juego de utensilios cerámica antiadherente 23 Rosado",
      niche: "Tienda oficial",
      description: "Juego de 23 piezas. 6 cuotas de $163.165 sin interés, envío gratis.",
      price: 978990, listPrice: null,
      rating: null, reviews: null, image: "assets/img/cat-05.jpg",
      tags: ["Envío gratis", "6 cuotas sin interés"], url: "" },
    { name: "Batería de cocina Jeetee cerámica antiadherente con utensilios 25 piezas Negro",
      niche: "JEETEE",
      description: "Juego de 25 piezas de JEETEE. 46% de descuento, 6 cuotas de $54.451 sin interés, envío gratis.",
      price: 326705, listPrice: 605021, discount: 46,
      rating: null, reviews: null, image: "assets/img/cat-06.jpg",
      tags: ["Más vendido", "Envío gratis", "6 cuotas sin interés"], url: "" },
    { name: "Juego de ollas Universal 12 piezas antiadherente 6 Ultra color Negro",
      niche: "Tienda oficial",
      description: "Juego de 12 piezas. 13% de descuento, 3 cuotas de $106.633 sin interés, envío gratis.",
      price: 319900, listPrice: 369900, discount: 13,
      rating: null, reviews: null, image: "assets/img/cat-07.jpg",
      tags: ["Envío gratis", "3 cuotas sin interés"], url: "" },
    { name: "Juego de utensilios antiadherentes De Acero",
      niche: "Tienda oficial",
      description: "Juego completo. 6 cuotas de $229.665 sin interés, envío gratis.",
      price: 1377990, listPrice: null,
      rating: null, reviews: null, image: "assets/img/cat-08.jpg",
      tags: ["Envío gratis", "6 cuotas sin interés"], url: "" },
    { name: "Batería de cocina cerámica antiadherente Jeetee 25 piezas color Blanco",
      niche: "JEETEE",
      description: "Juego de 25 piezas de JEETEE. 44% de descuento, 6 cuotas de $54.794 sin interés, envío gratis.",
      price: 328762, listPrice: 587136, discount: 44,
      rating: null, reviews: null, image: "assets/img/cat-09.jpg",
      tags: ["Más vendido", "Envío gratis", "6 cuotas sin interés"], url: "" },
    { name: "Batería de cocina 17 piezas antiadherente cerámica Mango Desmontable Apta Para inducción",
      niche: "JEETEE",
      description: "Juego de 17 piezas de JEETEE. 43% de descuento, 6 cuotas de $45.311 sin interés, envío gratis.",
      price: 271865, listPrice: 478710, discount: 43,
      rating: null, reviews: null, image: "assets/img/cat-10.jpg",
      tags: ["Más vendido", "Envío gratis", "6 cuotas sin interés", "15% OFF con cupón"], url: "" },
    { name: "Batería de cocina antiadherente Granito Jeetee 16 piezas Gris Ollas Y Sartenes",
      niche: "JEETEE",
      description: "Juego de 16 piezas de JEETEE. 53% de descuento, 6 cuotas de $49.105 sin interés, envío gratis.",
      price: 294631, listPrice: 639152, discount: 53,
      rating: null, reviews: null, image: "assets/img/cat-11.jpg",
      tags: ["Envío gratis", "6 cuotas sin interés", "15% OFF con cupón"], url: "" },
    { name: "Set de utensilios 12 piezas en silicona Elegantes color Gris",
      niche: "Tienda oficial",
      description: "Juego de 12 piezas. Envío gratis.",
      price: 29990, listPrice: null,
      rating: null, reviews: null, image: "assets/img/cat-12.jpg",
      tags: ["Más vendido", "Envío gratis"], url: "" },
  ],

  /* ── Reseñas ────────────────────────────────────────────────────────────── */
  /* items vacío = no se muestra la cuadrícula de testimonios, solo el resumen
     de calificación. Si pegas reseñas, que sean REALES de la publicación. */
  reviews: {
    useSchema: false,
    items: [],
  },

  /* ── Preguntas frecuentes ───────────────────────────────────────────────── */
  faq: [
    { q: "¿Le cuesta más caro comprar por este enlace?", a: "No. Pagas exactamente el mismo precio que aparece en Mercado Libre. El enlace es de afiliado: Mercado Libre nos paga una comisión por la recomendación y a ti no te cobra nada extra." },
    { q: "¿A quién le compro, a ustedes o a Mercado Libre?", a: "Le compras directamente a la tienda oficial de la marca dentro de Mercado Libre, con Compra Protegida, factura y garantía. Nosotros solo seleccionamos la publicación: no manejamos tu pago, tu dirección ni tus datos." },
    { q: "¿El precio que veo aquí es el de hoy?", a: "Los precios de esta página se tomaron el día que armamos la selección y Mercado Libre los cambia con frecuencia. El precio que manda es el de la publicación: ábrela antes de comprar y verifica el valor y el descuento vigentes." },
    { q: "¿Cuánto tarda el envío?", a: "Las publicaciones de la selección tienen envío gratis. El tiempo depende de tu ciudad: 24 a 48 horas en las ciudades principales y de 2 a 7 días en el resto del país. Puedes verificar tu ciudad en el mapa de cobertura." },
    { q: "¿Y si el producto llega con fallas?", a: "Tienes 30 días para devolverlo gratis y la garantía del fabricante. La devolución se hace desde la app de Mercado Libre, sin pasar por nosotros." },
    { q: "¿Sirven para estufa de inducción?", a: "Depende del juego: no todas las baterías antiadherentes son compatibles con inducción. La ficha técnica de cada publicación lo dice en «Compatible con inducción». Revísalo ahí antes de comprar si tu estufa es de inducción." },
  ],

  /* ── Aviso legal de afiliación (obligatorio y honesto) ──────────────────── */
  disclosure:
    "Esta página contiene enlaces de afiliado de Mercado Libre. Si compras a través de ellos, " +
    "recibimos una comisión de Mercado Libre sin ningún costo adicional para ti. Los precios, " +
    "descuentos, calificaciones y tiempos de entrega los define Mercado Libre y pueden cambiar " +
    "en cualquier momento: el valor que manda es el de la publicación. Las fotos de los productos " +
    "pertenecen a sus respectivas marcas y provienen de las publicaciones enlazadas. " +
    "No somos Mercado Libre ni fabricantes de estos productos.",
};

/* ── 4. MAPA DE COBERTURA DE ENVÍOS ───────────────────────────────────────── */
const SHIPPING_CONFIG = {
  country: "Colombia",
  /* Centro y zoom inicial del mapa */
  center: [4.63, -74.1],
  zoom: 5.4,
  /* type: "full" (24-48 h) · "express" (2-3 días) · "standard" (3-5 días) */
  cities: [
    { name: "Bogotá",        region: "Cundinamarca",   coords: [4.711, -74.072],  type: "full",     eta: "24 horas" },
    { name: "Medellín",      region: "Antioquia",      coords: [6.244, -75.581],  type: "full",     eta: "24 horas" },
    { name: "Cali",          region: "Valle del Cauca",coords: [3.452, -76.532],  type: "full",     eta: "24 – 48 horas" },
    { name: "Barranquilla",  region: "Atlántico",      coords: [10.968, -74.781], type: "full",     eta: "48 horas" },
    { name: "Cartagena",     region: "Bolívar",        coords: [10.391, -75.479], type: "full",     eta: "48 horas" },
    { name: "Bucaramanga",   region: "Santander",      coords: [7.119, -73.122],  type: "full",     eta: "48 horas" },
    { name: "Pereira",       region: "Risaralda",      coords: [4.813, -75.696],  type: "express",  eta: "2 días" },
    { name: "Manizales",     region: "Caldas",         coords: [5.070, -75.520],  type: "express",  eta: "2 días" },
    { name: "Armenia",       region: "Quindío",        coords: [4.533, -75.681],  type: "express",  eta: "2 días" },
    { name: "Ibagué",        region: "Tolima",         coords: [4.439, -75.232],  type: "express",  eta: "2 días" },
    { name: "Cúcuta",        region: "N. de Santander",coords: [7.894, -72.504],  type: "express",  eta: "2 – 3 días" },
    { name: "Santa Marta",   region: "Magdalena",      coords: [11.241, -74.199], type: "express",  eta: "2 – 3 días" },
    { name: "Villavicencio", region: "Meta",           coords: [4.142, -73.626],  type: "express",  eta: "2 – 3 días" },
    { name: "Neiva",         region: "Huila",          coords: [2.936, -75.281],  type: "express",  eta: "3 días" },
    { name: "Montería",      region: "Córdoba",        coords: [8.748, -75.881],  type: "standard", eta: "3 – 4 días" },
    { name: "Valledupar",    region: "Cesar",          coords: [10.460, -73.253], type: "standard", eta: "3 – 4 días" },
    { name: "Popayán",       region: "Cauca",          coords: [2.444, -76.614],  type: "standard", eta: "3 – 4 días" },
    { name: "Pasto",         region: "Nariño",         coords: [1.214, -77.278],  type: "standard", eta: "4 días" },
    { name: "Sincelejo",     region: "Sucre",          coords: [9.304, -75.397],  type: "standard", eta: "3 – 4 días" },
    { name: "Tunja",         region: "Boyacá",         coords: [5.535, -73.368],  type: "standard", eta: "3 días" },
    { name: "Riohacha",      region: "La Guajira",     coords: [11.544, -72.907], type: "standard", eta: "4 – 5 días" },
    { name: "Florencia",     region: "Caquetá",        coords: [1.614, -75.606],  type: "standard", eta: "4 – 5 días" },
    { name: "Yopal",         region: "Casanare",       coords: [5.338, -72.395],  type: "standard", eta: "4 días" },
    { name: "Quibdó",        region: "Chocó",          coords: [5.694, -76.658],  type: "standard", eta: "5 días" },
    { name: "Leticia",       region: "Amazonas",       coords: [-4.215, -69.941], type: "standard", eta: "5 – 7 días" },
    { name: "San Andrés",    region: "San Andrés",     coords: [12.583, -81.701], type: "standard", eta: "5 – 7 días" },
  ],
  legend: [
    { type: "full",     label: "Envío Full · 24 – 48 h", hint: "Sale de las bodegas de Mercado Libre" },
    { type: "express",  label: "Envío rápido · 2 – 3 días", hint: "Cobertura de transportadora aliada" },
    { type: "standard", label: "Cobertura nacional · 3 – 7 días", hint: "Incluye zonas apartadas e insulares" },
  ],
};

/* No edites debajo de esta línea ------------------------------------------- */
window.AFFILIATE_URL = AFFILIATE_URL;
window.AFFILIATE_TRACKING = AFFILIATE_TRACKING;
window.PRODUCT_CONFIG = PRODUCT_CONFIG;
window.SHIPPING_CONFIG = SHIPPING_CONFIG;
