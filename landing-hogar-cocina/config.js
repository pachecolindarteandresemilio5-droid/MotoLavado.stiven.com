/* ============================================================================
   CONFIGURACIÓN RÁPIDA  ·  Landing de afiliado Mercado Libre (Hogar y Cocina)
   ----------------------------------------------------------------------------
   👉 PARA LANZAR: solo cambia los valores de este archivo. No toques el HTML.

   1. AFFILIATE_URL ....... pega tu link de afiliado de Mercado Libre.
   2. PRODUCT_CONFIG ...... título, precio, imágenes y copy del producto estrella.
   3. PRODUCT_CONFIG.catalog  otros productos de Hogar y Cocina (cada uno con su
                              propio link de afiliado y su descripción corta).
   4. SHIPPING_CONFIG ..... ciudades y tiempos de entrega del mapa de cobertura.

   ⚠️  DATOS DE EJEMPLO: precios, calificaciones, número de opiniones y
   testimonios son PLANTILLA. Reemplázalos con los datos reales que aparecen en
   tu publicación de Mercado Libre antes de publicar la página.
   ========================================================================== */

/* ── 1. TU LINK DE AFILIADO (10% de comisión) ─────────────────────────────── */
const AFFILIATE_URL = "https://mercadolibre.com/sec/TU_LINK_AQUI";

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
    category: "Hogar y Cocina · Electrodomésticos",
    name: "Freidora de Aire Digital 6.5 L",
    headline: "Comida crocante,\nsin una gota de aceite.",
    /* El subtítulo admite <strong> para resaltar */
    subheadline:
      "La freidora de aire que cocina <strong>un 40% más rápido</strong> que tu horno, " +
      "gasta menos luz y se limpia en 30 segundos. Elegida entre 180 modelos de Mercado Libre.",
    shortDescription:
      "6.5 litros, 1700 W, 8 programas táctiles y canasta antiadherente apta para lavavajillas. " +
      "Rinde para 5 personas y cabe en cualquier mesón.",

    /* Precios (tal como aparecen en tu publicación) */
    price: 389900,
    listPrice: 589900,
    currency: "COP",
    currencySymbol: "$",
    locale: "es-CO",
    installments: { count: 12, amount: 32491, interestFree: true },

    /* Reputación — usa los números REALES de la publicación */
    rating: 4.8,
    reviewsCount: 2341,
    soldCount: "+10 mil vendidos",

    /* Sellos de confianza de Mercado Libre */
    badges: ["MercadoLíder Platinum", "Envío Full gratis", "Compra Protegida", "12 meses de garantía"],

    /* Imagen principal (formato producto sobre fondo limpio, 1:1) */
    image: "assets/img/hero-product.jpg",
    imageAlt: "Freidora de aire digital de 6.5 litros sobre fondo limpio",

    /* Especificaciones mostradas en la ficha */
    specs: [
      { label: "Capacidad", value: "6.5 L" },
      { label: "Potencia", value: "1700 W" },
      { label: "Programas", value: "8 táctiles" },
      { label: "Temperatura", value: "80° – 200°" },
      { label: "Temporizador", value: "60 min" },
      { label: "Canasta", value: "Antiadherente" },
    ],
  },

  /* ── Beneficios del día a día ───────────────────────────────────────────── */
  benefits: [
    { icon: "clock",  title: "Cena lista en 12 minutos",      text: "Precalienta en 2 minutos y cocina mientras pones la mesa. Papas crocantes, pollo jugoso y verduras asadas sin vigilar la sartén." },
    { icon: "drop",   title: "Hasta 85% menos grasa",         text: "El aire caliente circula a 360°: queda crocante por fuera con una cucharadita de aceite, o directamente sin nada." },
    { icon: "bolt",   title: "Gasta menos luz que el horno",  text: "Calienta solo 6.5 litros en vez de todo el horno. Ideal para el día a día y para apartamentos pequeños." },
    { icon: "sparkle",title: "Se limpia en 30 segundos",      text: "Canasta y bandeja antiadherentes, desmontables y aptas para lavavajillas. Sin olor a fritura en la casa." },
    { icon: "grid",   title: "8 programas de un toque",       text: "Papas, pollo, carne, pescado, mariscos, camarones, pastelería y recalentar. Sin adivinar tiempos ni temperaturas." },
    { icon: "shield", title: "Segura con niños en casa",      text: "Apagado automático al retirar la canasta, exterior que no se calienta y base antideslizante." },
  ],

  /* ── 3. GALERÍA CON SCROLL (ángulos, detalles y usos) ───────────────────── */
  gallery: [
    { title: "Vista frontal",     caption: "Panel táctil digital con 8 programas y lectura de temperatura en tiempo real.", image: "assets/img/gallery-01.jpg" },
    { title: "Canasta extraíble", caption: "6.5 L antiadherentes, con separador: proteína abajo y verduras arriba.",        image: "assets/img/gallery-02.jpg" },
    { title: "En tu mesón",       caption: "28 × 32 cm de base: ocupa menos que una olla arrocera y cabe bajo la alacena.", image: "assets/img/gallery-03.jpg" },
    { title: "Resultados",        caption: "Papas crocantes por fuera y suaves por dentro con una cucharadita de aceite.",  image: "assets/img/gallery-04.jpg" },
    { title: "Uso diario",        caption: "Desayuno, almuerzo para llevar y recalentar pizza sin que quede chiclosa.",     image: "assets/img/gallery-05.jpg" },
    { title: "Para la familia",   caption: "Rinde porciones para 5 personas en una sola tanda. Sin turnos ni esperas.",     image: "assets/img/gallery-06.jpg" },
  ],

  /* ── AMBIENTE (opcional) ────────────────────────────────────────────────── */
  /* Imágenes de ambiente de cocina para dar acabado visual a la página.
     NO son fotos del producto: esas van en `product.image` y en `gallery`,
     y deberían salir de la publicación real de Mercado Libre.
     Deja el array vacío y la sección entera desaparece de la página.
     Con 1 imagen sale una banda a todo lo ancho; con 2 o 3, una composición. */
  ambience: {
    eyebrow: "Así se ve en casa",
    title: "Una cocina que funciona mejor con menos aparatos.",
    text: "No es tener más cosas: es tener las que usas de verdad. Eso es lo que filtramos.",
    images: [
      // { image: "assets/img/amb-01.jpg", caption: "Cocina de mañana" },
      // { image: "assets/img/amb-02.jpg", caption: "Mesón despejado" },
      // { image: "assets/img/amb-03.jpg", caption: "Cena de martes" },
    ],
  },

  /* ── Por qué comprar a través de esta selección ─────────────────────────── */
  whyUs: [
    { step: "01", title: "Solo vendedores MercadoLíder Platinum", text: "Filtramos por la máxima reputación de Mercado Libre: más de 500 ventas, 98% de entregas a tiempo y menos del 2% de reclamos. Si el vendedor no es Platinum, no entra a la selección." },
    { step: "02", title: "Verificamos las reseñas una por una",   text: "Leemos las opiniones reales de los últimos 90 días y descartamos publicaciones con quejas repetidas de fallas, medidas falsas o repuestos imposibles de conseguir." },
    { step: "03", title: "Compra protegida por Mercado Libre",    text: "Compras dentro de Mercado Libre, con su garantía: si el producto no llega o llega distinto a la descripción, te devuelven el dinero. Nosotros no tocamos tu pago ni tus datos." },
    { step: "04", title: "Mejor precio con Envío Full",           text: "Comparamos el mismo modelo entre vendedores y enlazamos el que combina mejor precio con envío Full, el que sale de las bodegas de Mercado Libre y llega en 24–48 horas." },
  ],

  /* Comparativa: nuestra selección vs. buscar a ciegas */
  comparison: [
    { feature: "Reputación del vendedor",      us: "MercadoLíder Platinum verificado", them: "Vendedores nuevos sin historial" },
    { feature: "Reseñas",                      us: "Leídas y filtradas (últimos 90 días)", them: "Promedio inflado por opiniones viejas" },
    { feature: "Precio",                       us: "El mejor entre vendedores del mismo modelo", them: "El primero que aparece en la lista" },
    { feature: "Envío",                        us: "Envío Full: 24 – 48 h", them: "Entre 5 y 12 días, a veces sin guía" },
    { feature: "Garantía y devolución",        us: "Compra Protegida de Mercado Libre", them: "Depende del vendedor" },
    { feature: "Costo para ti",                us: "$0 — el mismo precio de la publicación", them: "Igual, pero sin la curaduría" },
  ],

  /* ── 3b. CATÁLOGO: más productos nicho de Hogar y Cocina ────────────────── */
  /* Cada tarjeta tiene su propio link de afiliado (url). Si lo dejas vacío,
     usa el AFFILIATE_URL general. */
  catalog: [
    { name: "Cafetera Espresso 20 Bares con Vaporizador", niche: "Baristas en casa",
      description: "Bomba italiana de 20 bares y vaporizador de leche para capuchinos con crema densa. Saca espresso de cafetería sin cápsulas y con café colombiano de tu tienda de barrio.",
      price: 529900, listPrice: 749900, rating: 4.7, reviews: 1184, image: "assets/img/cat-espresso.jpg",
      tags: ["Full", "MercadoLíder Platinum"], url: "" },

    { name: "Licuadora de Alta Potencia 2000 W · Vaso de Vidrio", niche: "La que no se quema",
      description: "Motor de 2000 W con cuchillas de 6 puntas: pulveriza hielo, zanahoria cruda y semillas sin recalentarse. Vaso de vidrio templado que no retiene olores ni se mancha.",
      price: 319900, listPrice: 459900, rating: 4.8, reviews: 3267, image: "assets/img/cat-blender.jpg",
      tags: ["Full", "Cuotas sin interés"], url: "" },

    { name: "Olla Multifunción Eléctrica 8 en 1 · 6 L", niche: "Cocina desatendida",
      description: "Presión, arroz, sopa, vapor, saltear, yogur, postres y mantener caliente en un solo aparato. Programable hasta 24 horas: dejas los frijoles listos antes de salir a trabajar.",
      price: 449900, listPrice: 629900, rating: 4.9, reviews: 876, image: "assets/img/cat-multicooker.jpg",
      tags: ["Full", "Compra Protegida"], url: "" },

    { name: "Hervidor Cuello de Ganso con Control de Temperatura", niche: "Café de filtro",
      description: "Chorro fino y preciso para V60, Chemex y prensa francesa, con control de 40° a 100° y modo mantener caliente por 60 minutos. También sirve para té e infusiones delicadas.",
      price: 189900, listPrice: 269900, rating: 4.8, reviews: 642, image: "assets/img/cat-kettle.jpg",
      tags: ["Full", "MercadoLíder Platinum"], url: "" },

    { name: "Batidora de Pedestal 1200 W con Bowl de 5 L", niche: "Repostería en serio",
      description: "Amasa 1.5 kg de masa de pan sin caminar por el mesón: 6 velocidades, gancho, globo y pala incluidos. Bowl de acero de 5 L para tortas de cumpleaños completas.",
      price: 589900, listPrice: 899900, rating: 4.7, reviews: 1523, image: "assets/img/cat-mixer.jpg",
      tags: ["Full", "12 meses de garantía"], url: "" },

    { name: "Robot Aspiradora con Mapeo Láser y Trapeador", niche: "Casa sola y limpia",
      description: "Mapea la casa con láser, evita las patas de las sillas y trapea en la misma pasada. Se programa desde el celular y vuelve solo a la base a cargarse.",
      price: 849900, listPrice: 1299900, rating: 4.6, reviews: 958, image: "assets/img/cat-robot.jpg",
      tags: ["Full", "Cuotas sin interés"], url: "" },

    { name: "Arepera Eléctrica Antiadherente 1200 W", niche: "Clásico colombiano",
      description: "Hace 6 arepas parejas en 8 minutos sin voltearlas ni vigilarlas. Placas antiadherentes que se limpian con un paño y bisagra que se abre 180° para usarla como plancha.",
      price: 159900, listPrice: 229900, rating: 4.8, reviews: 2104, image: "assets/img/cat-arepera.jpg",
      tags: ["Full", "MercadoLíder Platinum"], url: "" },

    { name: "Set de Sartenes Antiadherentes de Granito · 3 Piezas", niche: "Adiós al teflón pelado",
      description: "Recubrimiento mineral de granito libre de PFOA: el huevo se desliza con media cucharadita de aceite. Base de inducción compatible con cualquier estufa, incluida la de gas.",
      price: 229900, listPrice: 359900, rating: 4.7, reviews: 1847, image: "assets/img/cat-pans.jpg",
      tags: ["Full", "Compra Protegida"], url: "" },

    { name: "Organizador Extraíble de Alacena con Especiero 360°", niche: "Mesones pequeños",
      description: "Rieles que sacan toda la alacena hacia afuera: dejas de vaciar el gabinete para alcanzar el frasco del fondo. El especiero gira 360° y guarda 16 frascos en 20 cm.",
      price: 119900, listPrice: 179900, rating: 4.6, reviews: 731, image: "assets/img/cat-organizer.jpg",
      tags: ["Full", "Envío gratis"], url: "" },

    { name: "Báscula de Cocina Digital 10 kg con App", niche: "Recetas exactas",
      description: "Precisión de 1 gramo y función tara para pesar sobre el bowl. Se conecta al celular para convertir tazas a gramos y llevar la cuenta de macros sin calculadora.",
      price: 79900, listPrice: 129900, rating: 4.9, reviews: 1296, image: "assets/img/cat-scale.jpg",
      tags: ["Full", "Cuotas sin interés"], url: "" },

    { name: "Molino de Café Cónico con 30 Niveles de Molienda", niche: "Grano fresco",
      description: "Muelas cónicas de acero que no queman el grano: del polvo para espresso al grueso para prensa francesa en 30 pasos. Tolva hermética para 250 g de café.",
      price: 269900, listPrice: 389900, rating: 4.7, reviews: 489, image: "assets/img/cat-grinder.jpg",
      tags: ["Full", "MercadoLíder Platinum"], url: "" },

    { name: "Purificador y Dispensador de Agua con Filtro de 5 Etapas", niche: "Agua sin garrafones",
      description: "Cinco etapas de filtrado que quitan cloro, sedimentos y sabor a tubería, con dispensador de agua fría y al tiempo. Un filtro rinde 1.500 litros: unos seis meses de familia.",
      price: 399900, listPrice: 559900, rating: 4.6, reviews: 612, image: "assets/img/cat-water.jpg",
      tags: ["Full", "12 meses de garantía"], url: "" },
  ],

  /* ── Testimonios (PLANTILLA: pega aquí reseñas reales de la publicación) ── */
  reviews: {
    /* Deja en false si no quieres publicar calificaciones en los datos
       estructurados (Google penaliza reseñas no verificables). */
    useSchema: false,
    items: [
      { name: "Diana R.", city: "Bogotá",    text: "Llegó en 24 horas con envío Full. La uso todos los días para el almuerzo de los niños y el recibo de la luz no subió.", stars: 5 },
      { name: "Camilo A.", city: "Medellín", text: "Venía mirando freidoras hace semanas y todas parecían iguales. Compré la de este enlace por el vendedor y no tuve ningún problema.", stars: 5 },
      { name: "Luz M.", city: "Cali",        text: "La canasta se lava en segundos y no deja olor a fritura en el apartamento. Lo que más me gustó.", stars: 4 },
    ],
  },

  /* ── Preguntas frecuentes ───────────────────────────────────────────────── */
  faq: [
    { q: "¿Le cuesta más caro comprar por este enlace?", a: "No. Pagas exactamente el mismo precio que aparece en Mercado Libre. El enlace es de afiliado: Mercado Libre nos paga una comisión por la recomendación y a ti no te cobra nada extra." },
    { q: "¿A quién le compro, a ustedes o a Mercado Libre?", a: "Le compras directamente al vendedor dentro de Mercado Libre, con Compra Protegida, factura y garantía. Nosotros solo seleccionamos la publicación: no manejamos tu pago, tu dirección ni tus datos." },
    { q: "¿Cuánto tarda el envío?", a: "Las publicaciones que seleccionamos tienen Envío Full, que sale de las bodegas de Mercado Libre: 24 a 48 horas en ciudades principales y 2 a 5 días en el resto del país. Puedes verificar tu ciudad en el mapa de cobertura." },
    { q: "¿Y si el producto llega con fallas?", a: "Tienes 30 días para devolverlo gratis y la garantía del fabricante (12 meses en este modelo). La devolución se hace desde la app de Mercado Libre, sin pasar por nosotros." },
    { q: "¿Puedo pagar a cuotas?", a: "Sí. La publicación acepta cuotas sin interés con tarjeta de crédito, además de PSE, Efecty y débito. Las cuotas las define Mercado Libre al momento de pagar." },
    { q: "¿Por qué recomiendan este modelo y no el más barato?", a: "Porque el más barato suele tener canasta sin recubrimiento y termostato impreciso: se quema por fuera y queda cruda por dentro. Este es el punto donde el precio y la durabilidad se cruzan." },
  ],

  /* ── Aviso legal de afiliación (obligatorio y honesto) ──────────────────── */
  disclosure:
    "Esta página contiene enlaces de afiliado de Mercado Libre. Si compras a través de ellos, " +
    "recibimos una comisión de Mercado Libre sin ningún costo adicional para ti. Los precios, " +
    "calificaciones y tiempos de entrega los define Mercado Libre y pueden cambiar en cualquier momento. " +
    "No somos Mercado Libre ni el fabricante del producto.",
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
