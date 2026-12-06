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
    tagline: "Ofertas de cocina",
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
      "<strong>11 piezas antiadherentes</strong> de Universal. Está en $185.989 " +
      "con envío gratis y es el juego de ollas más vendido de la categoría.",
    shortDescription:
      "Ollas con tapa, cacerolas y sartenes en antiadherente negro. Alcanza para " +
      "montar la cocina sin ir comprando pieza por pieza.",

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
  /* ── Beneficios ─────────────────────────────────────────────────────────── */
  benefits: [
    { icon: "grid", title: "Las 11 piezas de una vez",
      text: "Vienen las ollas con sus tapas, las cacerolas y los sartenes. Armar la cocina pieza por pieza termina costando más y nunca queda del mismo juego." },
    { icon: "drop", title: "No se pega",
      text: "Huevo, arroz, carne. Con media cucharadita de aceite basta, y después el lavado es de una pasada." },
    { icon: "bolt", title: "$185.989 con envío gratis",
      text: "El precio de lista es $304.900. El descuento lo pone Mercado Libre y puede cambiar cualquier día, así que confírmalo en la publicación." },
    { icon: "shield", title: "Compra Protegida",
      text: "Si no llega, o llega distinto a la descripción, Mercado Libre devuelve la plata. La garantía la maneja ellos, no yo." },
  ],

  /* ── 3. GALERÍA CON SCROLL ──────────────────────────────────────────────── */
  /* En esta versión la galería muestra la selección completa de baterías de
     cocina. Si prefieres mostrar tu producto desde varios ángulos, trae las
     fotos de la publicación con tools/traer-fotos-ml.py y cambia los textos. */
  gallery: [
    { title: "Imusa Talent · 10 piezas",
      caption: "Diez piezas de Imusa en tono champaña, con tapas de vidrio.",
      image: "assets/img/gallery-01.jpg" },
    { title: "Imusa Titanium · 9 piezas",
      caption: "Nueve piezas con recubrimiento de titanio, el más resistente de la lista.",
      image: "assets/img/gallery-02.jpg" },
    { title: "Schaffhausen · 13 piezas",
      caption: "Trece piezas en acero quirúrgico, aptas para inducción según la publicación.",
      image: "assets/img/gallery-03.jpg" },
    { title: "Jeetee cerámica · 17 piezas",
      caption: "Diecisiete piezas en cerámica negra, con cuchillos incluidos.",
      image: "assets/img/gallery-04.jpg" },
    { title: "Jeetee granito · 23 piezas",
      caption: "Veintitrés piezas en granito gris con mangos en cobre.",
      image: "assets/img/gallery-05.jpg" },
    { title: "Imusa Colors · 11 piezas",
      caption: "Once piezas en rojo, de la línea Colors de Imusa.",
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
      "Esta página es una lista de ofertas de cocina que reviso en Mercado Libre. " +
      "Pego el enlace de las que valen la pena y gano una comisión si compras. " +
      "A ti te cuesta lo mismo.",
    acentos: ["comisión", "mismo"],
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
    { step: "01", title: "Tienda oficial de la marca", text: "Universal, Imusa, Tramontina y Jeetee venden directo desde su propia tienda dentro de Mercado Libre. No son revendedores sin historial." },
    { step: "02", title: "Con ventas que las respaldan", text: "Casi todas llevan la etiqueta de más vendido o acumulan miles de unidades. No son publicaciones recién abiertas." },
    { step: "03", title: "El pago lo maneja Mercado Libre", text: "Compras, pagas y devuelves dentro de Mercado Libre, con su garantía. Yo no toco tu plata ni tus datos: solo pongo el enlace." },
  ],

  /* ── 3b. CATÁLOGO: el resto de la selección ─────────────────────────────── */
  /* Cada tarjeta puede llevar su propio link de afiliado en `url`. Si lo dejas
     vacío, usa el AFFILIATE_URL general (tu escaparate). */
  catalog: [
    { name: "Escurridor de platos expandible en acero inoxidable",
      niche: "Virtual Muebles",
      description: "Se estira sobre el lavaplatos y se guarda cuando no lo usas. Lleva bandeja de goteo, portacubiertos y soporte para copas.",
      price: 109900, listPrice: 319900, discount: 65,
      rating: 5.0, reviews: null, image: "assets/img/cat-13.jpg",
      tags: ["Más vendido", "3 cuotas sin interés"], url: "https://meli.la/1ooAQqq" },
    { name: "Organizador de frascos herméticos para cocina · 7 piezas",
      niche: "Organización",
      description: "Siete frascos con cierre hermético para harina, arroz, café y granos. Se apilan y se ven iguales en la alacena.",
      price: 53618, listPrice: null,
      rating: 4.5, reviews: null, image: "assets/img/cat-14.jpg",
      tags: ["Más vendido", "Envío gratis", "3 cuotas sin interés"], url: "https://meli.la/1DmCrVa" },
    { name: "Secaplatos Kilate de acero inoxidable · 66 cm, 2 niveles",
      niche: "Escurridores",
      description: "Dos niveles y 66 cm de ancho. Le cabe la loza de un almuerzo completo y escurre sobre el mismo lavaplatos.",
      price: 57919, listPrice: null,
      rating: 4.6, reviews: null, image: "assets/img/cat-15.jpg",
      tags: ["Más vendido", "Envío gratis", "3 cuotas sin interés"], url: "https://meli.la/2oygMG1" },
    { name: "Asador portátil 2 en 1 · mini parrilla cilíndrica de acero",
      niche: "Parrilla y asados",
      description: "Parrilla y asador cilíndrico en el mismo cuerpo de acero. Del tamaño que cabe en un balcón o en un patio chico.",
      price: 119899, listPrice: 229900, discount: 47,
      rating: 4.8, reviews: null, image: "assets/img/cat-16.jpg",
      tags: ["Más vendido", "Envío gratis", "6 cuotas sin interés"], url: "https://meli.la/2jD9hD9" },
    { name: "Juego de ollas Universal 11 piezas Ambar",
      niche: "Universal",
      description: "El mismo juego de 11 piezas del principio, en acabado ámbar en vez de negro.",
      price: 245630, listPrice: 350900, discount: 30,
      rating: null, reviews: null, image: "assets/img/cat-01.jpg",
      tags: ["Más vendido", "Envío gratis", "3 cuotas sin interés", "32% OFF con cupón"], url: "" },
    { name: "Batería de cocina 7 piezas Tramontina Linz Antiadhe Starflon Negro",
      niche: "Tienda oficial",
      description: "Siete piezas de Tramontina con recubrimiento Starflon. La foto de la publicación es la de la caja.",
      price: 298900, listPrice: null,
      rating: null, reviews: null, image: "assets/img/cat-02.jpg",
      tags: ["Envío gratis", "3 cuotas sin interés"], url: "" },
    { name: "Batería de cocina Imusa antiadherente Talent 9 piezas color Gris",
      niche: "Imusa Home & Cook",
      description: "Nueve piezas de Imusa en gris, con tapas de vidrio templado para ver sin destapar.",
      price: 209900, listPrice: 419900, discount: 50,
      rating: null, reviews: null, image: "assets/img/cat-03.jpg",
      tags: ["Más vendido", "Envío gratis", "3 cuotas sin interés", "10% OFF con cupón"], url: "" },
    { name: "Juego de ollas Universal 8 piezas L39343 color Negro",
      niche: "Tienda oficial",
      description: "La versión corta del juego de Universal: ocho piezas, sin las cacerolas pequeñas.",
      price: 170000, listPrice: null,
      rating: null, reviews: null, image: "assets/img/cat-04.jpg",
      tags: ["Envío gratis", "3 cuotas sin interés"], url: "" },
    { name: "Juego de utensilios cerámica antiadherente 23 Rosado",
      niche: "Tienda oficial",
      description: "Veintitrés piezas en cerámica rosada, con utensilios incluidos. Es el juego más grande de la lista.",
      price: 978990, listPrice: null,
      rating: null, reviews: null, image: "assets/img/cat-05.jpg",
      tags: ["Envío gratis", "6 cuotas sin interés"], url: "" },
    { name: "Batería de cocina Jeetee cerámica antiadherente con utensilios 25 piezas Negro",
      niche: "JEETEE",
      description: "Batería de Jeetee en cerámica con los utensilios del mismo juego, 25 piezas en total.",
      price: 326705, listPrice: 605021, discount: 46,
      rating: null, reviews: null, image: "assets/img/cat-06.jpg",
      tags: ["Más vendido", "Envío gratis", "6 cuotas sin interés"], url: "" },
    { name: "Juego de ollas Universal 12 piezas antiadherente 6 Ultra color Negro",
      niche: "Tienda oficial",
      description: "Doce piezas de Universal con fondo reforzado, pensado para estufa de gas.",
      price: 319900, listPrice: 369900, discount: 13,
      rating: null, reviews: null, image: "assets/img/cat-07.jpg",
      tags: ["Envío gratis", "3 cuotas sin interés"], url: "" },
    { name: "Juego de utensilios antiadherentes De Acero",
      niche: "Tienda oficial",
      description: "Utensilios de acero inoxidable, no de silicona. Pesan más y aguantan temperaturas altas.",
      price: 1377990, listPrice: null,
      rating: null, reviews: null, image: "assets/img/cat-08.jpg",
      tags: ["Envío gratis", "6 cuotas sin interés"], url: "" },
    { name: "Batería de cocina cerámica antiadherente Jeetee 25 piezas color Blanco",
      niche: "JEETEE",
      description: "Veinticinco piezas de Jeetee en blanco. El acabado claro se mancha más, pero el juego es el mismo que el negro.",
      price: 328762, listPrice: 587136, discount: 44,
      rating: null, reviews: null, image: "assets/img/cat-09.jpg",
      tags: ["Más vendido", "Envío gratis", "6 cuotas sin interés"], url: "" },
    { name: "Batería de cocina 17 piezas antiadherente cerámica Mango Desmontable Apta Para inducción",
      niche: "JEETEE",
      description: "Diecisiete piezas con mango desmontable: se apilan unas dentro de otras y ocupan la mitad del espacio.",
      price: 271865, listPrice: 478710, discount: 43,
      rating: null, reviews: null, image: "assets/img/cat-10.jpg",
      tags: ["Más vendido", "Envío gratis", "6 cuotas sin interés", "15% OFF con cupón"], url: "" },
    { name: "Batería de cocina antiadherente Granito Jeetee 16 piezas Gris Ollas Y Sartenes",
      niche: "JEETEE",
      description: "Dieciséis piezas en acabado granito gris, de Jeetee.",
      price: 294631, listPrice: 639152, discount: 53,
      rating: null, reviews: null, image: "assets/img/cat-11.jpg",
      tags: ["Envío gratis", "6 cuotas sin interés", "15% OFF con cupón"], url: "" },
    { name: "Set de utensilios 12 piezas en silicona Elegantes color Gris",
      niche: "Tienda oficial",
      description: "Doce utensilios de silicona con mango de madera. No rayan el antiadherente de las ollas de arriba.",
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
    { q: "¿Me cuesta más caro comprar por aquí?", a: "No. Pagas el mismo precio que ves en la publicación. Mercado Libre me paga una comisión por la recomendación y a ti no te cobra nada extra." },
    { q: "¿Los precios de esta página están al día?", a: "Los tomé el 2 de diciembre y Mercado Libre los cambia seguido. Abre la publicación y confirma el valor antes de pagar." },
    { q: "¿Cuánto se demora el envío?", a: "Entre 24 y 48 horas en las ciudades principales, y de 2 a 7 días en el resto del país. Busca tu ciudad en el mapa de más abajo." },
    { q: "¿Y si llega con fallas?", a: "Tienes 30 días para devolverlo gratis desde la app de Mercado Libre, más la garantía del fabricante. No pasa por mí." },
    { q: "¿Sirven para estufa de inducción?", a: "No todas. La ficha técnica de cada publicación lo dice en «Compatible con inducción». Revísalo ahí si tu estufa es de inducción." },
  ],

  /* ── Aviso legal de afiliación (obligatorio y honesto) ──────────────────── */
  disclosure:
    "Los enlaces de esta página son de afiliado de Mercado Libre. Si compras por ellos " +
    "recibo una comisión y a ti no te cuesta nada extra. Los precios, descuentos y tiempos " +
    "de entrega los pone Mercado Libre y cambian seguido, así que el valor que manda es el " +
    "de la publicación. Las fotos son de las publicaciones enlazadas y pertenecen a cada marca. " +
    "No soy Mercado Libre ni fabricante de estos productos.",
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
