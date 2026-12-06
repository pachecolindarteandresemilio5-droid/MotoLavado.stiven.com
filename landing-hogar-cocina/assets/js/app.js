/* ===========================================================================
   Ofertas de cocina en Mercado Libre
   Todo el contenido sale de config.js. No hace falta tocar este archivo.
   =========================================================================== */
(function () {
  "use strict";

  var CFG = window.PRODUCT_CONFIG || {};
  var SHIP = window.SHIPPING_CONFIG || { cities: [], legend: [] };
  var P = CFG.product || {};
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Utilidades ───────────────────────────────────────────────────────── */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  function money(v) {
    if (v == null || v === "") return "";
    try {
      return new Intl.NumberFormat(P.locale || "es-CO", {
        style: "currency", currency: P.currency || "COP", maximumFractionDigits: 0,
      }).format(v).replace(/\s/g, " ");
    } catch (e) {
      return (P.currencySymbol || "$") + Number(v).toLocaleString("es-CO");
    }
  }

  function affiliate(url) {
    var base = (url && String(url).trim()) || window.AFFILIATE_URL || "#";
    var track = (window.AFFILIATE_TRACKING || "").replace(/^[?&]+/, "");
    if (!track || base === "#") return base;
    return base + (base.indexOf("?") > -1 ? "&" : "?") + track;
  }

  function icon(n) { return '<svg aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function setText(sel, v) { $$(sel).forEach(function (el) { el.textContent = v; }); }
  function setHTML(sel, v) { $$(sel).forEach(function (el) { el.innerHTML = v; }); }
  function descuento(x) {
    if (x.discount != null) return x.discount;
    return x.listPrice && x.price ? Math.round((1 - x.price / x.listPrice) * 100) : 0;
  }

  /* ── Marca y portada ──────────────────────────────────────────────────── */
  function renderMarca() {
    var b = CFG.brand || {};
    setText("[data-brand-name]", b.name || "");
    setText("[data-year]", new Date().getFullYear());
    setText("[data-disclosure]", CFG.disclosure || "");
    if (b.updated) setText("[data-updated]", b.updated);
    if (b.name && P.name) document.title = P.name + " · " + b.name;
  }

  function renderPortada() {
    setText("[data-product-category]", P.category || "");
    setHTML("[data-product-subheadline]", P.subheadline || "");

    var titulo = $("[data-split].display");
    if (titulo && P.headline) titulo.innerHTML = P.headline;

    setText("[data-price]", money(P.price));
    var off = descuento(P);
    setText("[data-list-price-line]", (P.listPrice ? "Antes " + money(P.listPrice) : "") + (off ? " · " + off + "% menos" : ""));

    var inst = P.installments;
    setText("[data-installments-amount]", inst ? money(inst.amount) : "");
    setText("[data-installments-label]", inst ? inst.count + " cuotas" + (inst.interestFree ? " sin interés" : "") : "");

    setText("[data-rating-score]", String(P.rating || "").replace(".", ","));
    setText("[data-rating-meta]", P.soldCount ? "Estrellas · " + P.soldCount : "Calificación en Mercado Libre");

    setText("[data-cta-price]", [money(P.price), off ? "con " + off + "% de descuento" : null, "envío gratis"]
      .filter(Boolean).join(", ") + ".");
    if (P.name) setText("[data-cierre-titulo]", "¿Te sirve el juego de " + (P.pieces || "11") + " piezas?");

    var img = $("[data-product-image]");
    if (img && P.image) { img.src = P.image; img.alt = P.imageAlt || P.name || "Producto"; }
  }

  /* ── Colección: filtros + rejilla ─────────────────────────────────────── */
  function renderColeccion() {
    var host = $("[data-catalogo]");
    var barra = $("[data-filtros]");
    if (!host) return;
    var items = CFG.catalog || [];

    host.innerHTML = items.map(function (c, i) {
      var off = descuento(c);
      var tags = c.tags || [];
      var sellos = [
        tags.some(function (t) { return /full|gratis/i.test(t); }) ? ["full", "Envío gratis"] : null,
        tags.some(function (t) { return /cuota/i.test(t); }) ? ["cuotas", "Cuotas sin interés"] : null,
        tags.some(function (t) { return /vendido/i.test(t); }) ? ["top", "Más vendido"] : null,
      ].filter(Boolean);
      /* El vendedor solo se repite si aporta algo que la categoría no diga */
      var vendedor = c.niche && c.niche !== c.category ? c.niche : "";

      return '<article class="pieza" data-cat="' + esc(c.category || "otros") + '" data-i="' + i + '">' +
        '<a class="pieza__foto" href="' + esc(affiliate(c.url)) + '" target="_blank" rel="nofollow sponsored noopener" aria-label="' + esc(c.name) + '">' +
        '<img src="' + esc(c.image) + '" alt="' + esc(c.name) + '" width="900" height="900" loading="lazy" decoding="async">' +
        (c.category ? '<span class="pieza__cat">' + esc(c.category) + "</span>" : "") +
        (off > 0 ? '<span class="pieza__off">' + off + "% menos</span>" : "") +
        "</a>" +
        '<div class="pieza__fila">' +
        '<a class="pieza__nombre" href="' + esc(affiliate(c.url)) + '" target="_blank" rel="nofollow sponsored noopener">' + esc(c.name) + "</a>" +
        '<span class="pieza__precio">' + money(c.price) + "</span></div>" +
        '<div class="pieza__meta"><span>' + [esc(vendedor), c.listPrice ? "<s>" + money(c.listPrice) + "</s>" : ""]
          .filter(Boolean).join(" · ") + "</span>" +
        '<span class="pieza__sellos">' + sellos.map(function (s) {
          return '<i class="pieza__sello pieza__sello--' + s[0] + '" title="' + s[1] + '"></i>';
        }).join("") + "</span></div>" +
        (c.description ? '<p class="pieza__desc">' + esc(c.description) + "</p>" : "") +
        "</article>";
    }).join("");

    if (!barra) return;
    var cuentas = {};
    items.forEach(function (c) {
      var k = c.category || "Otros";
      cuentas[k] = (cuentas[k] || 0) + 1;
    });
    var cats = Object.keys(cuentas);
    barra.innerHTML = '<button class="filtro is-activo" type="button" data-cat="todo" role="tab" aria-selected="true">Todo <span>' + items.length + "</span></button>" +
      cats.map(function (c) {
        return '<button class="filtro" type="button" data-cat="' + esc(c) + '" role="tab" aria-selected="false">' + esc(c) + " <span>" + cuentas[c] + "</span></button>";
      }).join("");

    barra.addEventListener("click", function (e) {
      var b = e.target.closest(".filtro");
      if (!b) return;
      var cat = b.dataset.cat;
      $$(".filtro", barra).forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-activo", on);
        x.setAttribute("aria-selected", on ? "true" : "false");
      });
      $$(".pieza", host).forEach(function (p) {
        p.classList.toggle("is-oculta", cat !== "todo" && p.dataset.cat !== cat);
      });
    });
  }

  /* ── Criterios ────────────────────────────────────────────────────────── */
  function renderCriterios() {
    var host = $("[data-criterios]");
    if (!host) return;
    host.innerHTML = (CFG.whyUs || []).map(function (w) {
      return '<article class="criterio"><span class="criterio__n">' + esc(w.step) + "</span>" +
        "<h3>" + esc(w.title) + "</h3><p>" + esc(w.text) + "</p></article>";
    }).join("");
  }

  /* ── Preguntas ────────────────────────────────────────────────────────── */
  function renderFaq() {
    var host = $("[data-faq]");
    if (!host) return;
    host.innerHTML = (CFG.faq || []).map(function (f, i) {
      return '<div class="faq__item"><button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-' + i + '">' +
        "<span>" + esc(f.q) + '</span><span class="faq__icon">' + icon("plus") + "</span></button>" +
        '<div class="faq__a" id="faq-' + i + '"><div><p>' + esc(f.a) + "</p></div></div></div>";
    }).join("");
    host.addEventListener("click", function (e) {
      var btn = e.target.closest(".faq__q");
      if (!btn) return;
      var abierto = btn.parentElement.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
  }

  function renderEnlaces() {
    $$("[data-affiliate]").forEach(function (a) {
      a.href = affiliate();
      a.setAttribute("rel", "nofollow sponsored noopener");
      a.setAttribute("target", "_blank");
    });
    if (/TU_LINK_AQUI/.test(window.AFFILIATE_URL || "")) {
      console.warn("[landing] Falta el link de afiliado en config.js");
    }
  }

  function renderSchema() {
    var data = {
      "@context": "https://schema.org", "@type": "Product",
      name: P.name, description: P.shortDescription, category: P.category,
      image: [P.image || ""],
      offers: {
        "@type": "Offer", price: P.price, priceCurrency: P.currency || "COP",
        availability: "https://schema.org/InStock", url: affiliate(),
        seller: { "@type": "Organization", name: "Mercado Libre" },
      },
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  /* ── Galería con scroll ───────────────────────────────────────────────── */
  function initGallery() {
    var section = $("[data-gallery]");
    var scroller = $("[data-gallery-scroll]");
    var items = CFG.gallery || [];
    if (!section || !scroller || !items.length) { if (section) section.remove(); return; }

    var ambient = $("[data-gallery-ambient]"), media = $("[data-gallery-media]"), thumbs = $("[data-gallery-thumbs]");
    var fig = function (g, i, lazy) {
      return '<figure><img src="' + esc(g.image) + '" alt="' + esc(g.title) + '" width="1100" height="1375"' +
        (i || lazy ? ' loading="lazy"' : "") + ' decoding="async"></figure>';
    };
    ambient.innerHTML = items.map(function (g, i) { return fig(g, i, true); }).join("");
    media.innerHTML = items.map(function (g, i) { return fig(g, i, false); }).join("");
    thumbs.innerHTML = items.map(function (g, i) {
      return '<button class="gallery__thumb" type="button" data-index="' + i + '" aria-label="Ver ' + esc(g.title) + '">' +
        '<img src="' + esc(g.image) + '" alt="" loading="lazy" decoding="async"><span>' + esc(g.title) + "</span></button>";
    }).join("");

    if (REDUCED) {
      section.classList.add("gallery--fallback");
      scroller.innerHTML = items.map(function (g) {
        return '<figure style="margin:0"><img src="' + esc(g.image) + '" alt="' + esc(g.title) +
          '" loading="lazy" style="border-radius:var(--r-s)"><figcaption style="padding:12px 2px">' +
          '<b style="color:var(--crema)">' + esc(g.title) + "</b><br>" + esc(g.caption) + "</figcaption></figure>";
      }).join("");
      return;
    }

    scroller.style.height = (items.length * 100) + "vh";
    var ambFigs = $$("figure", ambient), medFigs = $$("figure", media);
    var thumbEls = $$(".gallery__thumb", thumbs);
    var elTitle = $("[data-gallery-title]"), elCap = $("[data-gallery-caption]");
    var elIdx = $("[data-gallery-index]"), elProg = $("[data-gallery-progress]");
    var last = -1;

    function bounds() {
      var rect = scroller.getBoundingClientRect();
      var stage = $(".gallery__stage", scroller);
      var travel = scroller.offsetHeight - stage.offsetHeight;
      return { top: rect.top, travel: travel > 0 ? travel : 1 };
    }

    function paint() {
      var b = bounds();
      var p = clamp(-b.top / b.travel, 0, 1);
      var t = p * (items.length - 1);
      var k = Math.min(Math.floor(t), items.length - 1);
      var frac = t - k;
      var e = frac * frac * (3 - 2 * frac);

      for (var i = 0; i < items.length; i++) {
        var fg = medFigs[i];
        ambFigs[i].style.opacity = clamp(1 - Math.abs(t - i), 0, 1);
        if (i === k) {
          fg.style.opacity = 1; fg.style.zIndex = 1;
          fg.style.transform = "translate3d(0," + (-e * 14) + "%,0)";
          fg.firstChild.style.transform = "scale(" + (1 + e * 0.06) + ")";
        } else if (i === k + 1) {
          fg.style.opacity = 1; fg.style.zIndex = 2;
          fg.style.transform = "translate3d(0," + ((1 - e) * 100) + "%,0)";
          fg.firstChild.style.transform = "scale(1.06) translate3d(0," + ((1 - e) * -8) + "%,0)";
        } else { fg.style.opacity = 0; fg.style.zIndex = 0; }
      }

      var tw = thumbEls[0] ? thumbEls[0].offsetWidth + 12 : 100;
      thumbs.style.transform = "translate3d(" + (-t * tw) + "px,0,0)";
      elProg.style.transform = "scaleX(" + p + ")";

      var index = Math.round(t);
      if (index !== last) {
        last = index;
        var it = items[index];
        elIdx.textContent = String(index + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
        [[elTitle, it.title], [elCap, it.caption]].forEach(function (par, n) {
          var el = par[0];
          el.style.transition = "none"; el.style.opacity = 0;
          el.style.transform = "translateY(" + (16 + n * 6) + "px)";
          el.textContent = par[1];
          requestAnimationFrame(function () {
            el.style.transition = "opacity .7s cubic-bezier(.16,1,.3,1) " + (n * .06) + "s, transform .9s cubic-bezier(.16,1,.3,1) " + (n * .06) + "s";
            el.style.opacity = 1; el.style.transform = "none";
          });
        });
        thumbEls.forEach(function (el, i) { el.classList.toggle("is-active", i === index); });
      }
    }

    (function loop() {
      var r = section.getBoundingClientRect();
      if (r.bottom > -200 && r.top < window.innerHeight + 200) paint();
      requestAnimationFrame(loop);
    })();

    function irA(i) {
      var b = bounds();
      var target = window.scrollY + b.top + (i / (items.length - 1)) * b.travel;
      if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.1 });
      else window.scrollTo({ top: target, behavior: "smooth" });
    }
    thumbs.addEventListener("click", function (e) {
      var b = e.target.closest(".gallery__thumb");
      if (b && !thumbs.__dragged) irA(+b.dataset.index);
    });
    var drag = false, x0 = 0, s0 = 0;
    thumbs.addEventListener("pointerdown", function (e) {
      drag = true; thumbs.__dragged = false; x0 = e.clientX; s0 = window.scrollY;
      thumbs.classList.add("is-dragging"); thumbs.setPointerCapture(e.pointerId);
    });
    thumbs.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - x0;
      if (Math.abs(dx) > 4) thumbs.__dragged = true;
      var b = bounds();
      var f = b.travel / (items.length * (thumbEls[0] ? thumbEls[0].offsetWidth + 12 : 100));
      var target = s0 - dx * f;
      if (window.__lenis) window.__lenis.scrollTo(target, { immediate: true });
      else window.scrollTo(0, target);
    });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      thumbs.addEventListener(ev, function () {
        drag = false; thumbs.classList.remove("is-dragging");
        setTimeout(function () { thumbs.__dragged = false; }, 60);
      });
    });
    thumbs.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") irA(Math.min(last + 1, items.length - 1));
      if (e.key === "ArrowLeft") irA(Math.max(last - 1, 0));
    });
  }

  /* ── Slideshow de destacados ──────────────────────────────────────────── */
  function initSlideshow() {
    var section = $("[data-slideshow]");
    if (!section) return;
    var cfg = CFG.slideshow || {};
    var items = (cfg.items && cfg.items.length) ? cfg.items
      : (CFG.catalog || []).filter(function (c) { return c.url && String(c.url).trim(); });
    if (cfg.enabled === false || items.length < 2) { section.remove(); return; }

    section.hidden = false;
    var stage = $("[data-slides]", section), barra = $("[data-slide-progresos]", section);
    var dur = Math.max(2500, cfg.autoplayMs || 5200);

    stage.innerHTML = items.map(function (it, i) {
      var off = descuento(it);
      return '<a class="slide" href="' + esc(affiliate(it.url)) + '" target="_blank" rel="nofollow sponsored noopener"' +
        ' aria-hidden="' + (i ? "true" : "false") + '" tabindex="' + (i ? -1 : 0) + '">' +
        '<div class="slide__media"><img src="' + esc(it.image) + '" alt="' + esc(it.name) + '"' +
        (i ? ' loading="lazy"' : "") + ' decoding="async"></div>' +
        '<div class="slide__body">' +
        '<span class="eyebrow eyebrow--claro">' + esc(it.category || "Destacado") + "</span>" +
        '<h2 class="slide__titulo">' + esc(it.name) + "</h2>" +
        '<p class="slide__texto">' + esc(it.description || "") + "</p>" +
        '<div class="slide__precio"><b>' + money(it.price) + "</b>" +
        (it.listPrice ? "<s>" + money(it.listPrice) + "</s>" : "") +
        (off > 0 ? "<em>" + off + "% menos</em>" : "") + "</div>" +
        '<span class="btn btn--claro" style="margin-top:6px">Ver la publicación</span>' +
        "</div></a>";
    }).join("");

    barra.innerHTML = items.map(function (it, i) {
      return '<button class="slideshow__p" type="button" data-ir="' + i + '" aria-label="Ir a ' + esc(it.name) + '"><i></i></button>';
    }).join("");

    var slides = $$(".slide", stage), pistas = $$(".slideshow__p i", barra);
    var actual = 0, raf = 0, inicio = 0, pausado = false;

    function pintar(i) {
      slides.forEach(function (s, n) {
        var on = n === i;
        s.classList.toggle("is-activa", on);
        s.setAttribute("aria-hidden", on ? "false" : "true");
        s.setAttribute("tabindex", on ? "0" : "-1");
      });
      $$(".slideshow__p", barra).forEach(function (p, n) {
        p.classList.toggle("is-hecha", n < i);
        if (n !== i) pistas[n].style.transform = n < i ? "scaleX(1)" : "scaleX(0)";
      });
      actual = i;
    }
    function ir(i) { pintar((i + items.length) % items.length); reiniciar(); }
    function tick() {
      if (!pausado) {
        var t = clamp((Date.now() - inicio) / dur, 0, 1);
        pistas[actual].style.transform = "scaleX(" + t + ")";
        if (t >= 1) return ir(actual + 1);
      } else { inicio = Date.now(); }
      raf = requestAnimationFrame(tick);
    }
    function reiniciar() {
      inicio = Date.now();
      cancelAnimationFrame(raf);
      if (!REDUCED && cfg.autoplay !== false) raf = requestAnimationFrame(tick);
    }
    pintar(0); reiniciar();

    section.addEventListener("mouseenter", function () { pausado = true; });
    section.addEventListener("mouseleave", function () { pausado = false; });
    $("[data-slide-next]", section).addEventListener("click", function () { ir(actual + 1); });
    $("[data-slide-prev]", section).addEventListener("click", function () { ir(actual - 1); });
    barra.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ir]");
      if (b) ir(+b.dataset.ir);
    });
    var x0 = null, movido = false;
    stage.addEventListener("pointerdown", function (e) { x0 = e.clientX; movido = false; });
    stage.addEventListener("pointermove", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0;
      if (Math.abs(dx) > 60 && !movido) { movido = true; ir(actual + (dx < 0 ? 1 : -1)); }
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
      stage.addEventListener(ev, function () { x0 = null; });
    });
    stage.addEventListener("click", function (e) { if (movido) e.preventDefault(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { pausado = !es[0].isIntersecting; }, { threshold: 0 }).observe(section);
    }
  }

  /* ── Manifiesto ───────────────────────────────────────────────────────── */
  function initManifiesto() {
    var section = $("[data-manifiesto]"), scroller = $("[data-manifiesto-scroll]"), host = $("[data-manifiesto-texto]");
    var m = CFG.manifiesto || {};
    if (!section || !host || !m.texto) { if (section) section.remove(); return; }

    var acentos = (m.acentos || []).map(function (p) { return p.toLowerCase(); });
    host.innerHTML = String(m.texto).trim().split(/\s+/).map(function (p) {
      var limpia = p.toLowerCase().replace(/[.,;:¿?¡!"'()]/g, "");
      return '<span class="w' + (acentos.indexOf(limpia) > -1 ? " acento" : "") + '">' + esc(p) + "</span>";
    }).join(" ");
    var ws = $$(".w", host);

    if (REDUCED) {
      ws.forEach(function (w) { w.classList.add("on"); });
      scroller.style.height = "auto";
      $(".manifiesto__stage", scroller).style.minHeight = "0";
      var pista = $(".manifiesto__pista", section);
      if (pista) pista.remove();
      return;
    }

    (function loop() {
      var r = section.getBoundingClientRect();
      if (r.bottom > -100 && r.top < window.innerHeight + 100) {
        var rect = scroller.getBoundingClientRect();
        var stage = $(".manifiesto__stage", scroller);
        var travel = scroller.offsetHeight - stage.offsetHeight;
        var p = clamp(-rect.top / (travel > 0 ? travel : 1), 0, 1);
        var frente = (p / 0.85) * ws.length;
        ws.forEach(function (w, i) { w.classList.toggle("on", i < frente); });
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ── Mapa de envíos ───────────────────────────────────────────────────── */
  var LABEL = { full: "Entrega", express: "Entrega", standard: "Entrega" };

  function initMap() {
    var canvas = $("[data-map-canvas]"), list = $("[data-map-list]"), legend = $("[data-map-legend]");
    var cities = SHIP.cities || [];
    if (!list) return;

    list.innerHTML = cities.map(function (c, i) {
      return '<button class="map__city" type="button" role="listitem" data-city="' + i + '">' +
        '<span class="map__dot map__dot--' + c.type + '"></span>' +
        '<span><span class="map__city-name">' + esc(c.name) + '</span><br><span class="map__city-region">' + esc(c.region) + "</span></span>" +
        '<span class="map__city-eta">' + esc(c.eta) + "</span></button>";
    }).join("");

    if (legend) {
      legend.innerHTML = (SHIP.legend || []).map(function (l) {
        return '<div class="map__legend-item"><span class="map__dot map__dot--' + l.type + '"></span><span><b>' + esc(l.label) + "</b> " + esc(l.hint) + "</span></div>";
      }).join("");
    }

    var search = $("[data-map-search]");
    if (search) {
      search.addEventListener("input", function () {
        var q = search.value.trim().toLowerCase();
        $$(".map__city", list).forEach(function (el, i) {
          var c = cities[i];
          el.style.display = !q || (c.name + " " + c.region).toLowerCase().indexOf(q) > -1 ? "" : "none";
        });
      });
    }

    var map = null, markers = [];
    if (typeof L === "undefined" || !canvas) { if (canvas) canvas.classList.add("is-failed"); }
    else {
      try {
        map = L.map("coverage-map", {
          center: SHIP.center || [4.6, -74.1], zoom: SHIP.zoom || 5.4,
          scrollWheelZoom: false, zoomControl: true,
        });
        var base = L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
          { attribution: "&copy; Esri, HERE, Garmin, &copy; OpenStreetMap", maxZoom: 16 }
        ).addTo(map);
        var fallos = 0;
        base.on("tileerror", function () {
          if (++fallos !== 3) return;
          base.remove();
          L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 18,
          }).addTo(map);
        });
        map.on("click", function () { map.scrollWheelZoom.enable(); });
        map.on("mouseout", function () { map.scrollWheelZoom.disable(); });

        cities.forEach(function (c, i) {
          if (c.type === "full") {
            L.circle(c.coords, { radius: 55000, color: "#2f7d4f", weight: 1, opacity: .3, fillColor: "#2f7d4f", fillOpacity: .09, interactive: false }).addTo(map);
          }
          var m = L.marker(c.coords, {
            icon: L.divIcon({ className: "", html: '<span class="map-pin map-pin--' + c.type + '"><i></i></span>', iconSize: [14, 14], iconAnchor: [7, 7] }),
            title: c.name, keyboard: false,
          }).addTo(map);
          m.bindTooltip("<b>" + esc(c.name) + "</b><br>" + LABEL[c.type] + " · " + esc(c.eta), { direction: "top", offset: [0, -8] });
          m.on("click", function () { elegir(i, true); });
          markers.push(m);
        });
      } catch (e) { canvas.classList.add("is-failed"); map = null; }
    }

    function elegir(i, sinVuelo) {
      var c = cities[i];
      if (!c) return;
      $$(".map__city", list).forEach(function (el, k) { el.classList.toggle("is-active", k === i); });
      setText("[data-map-city]", c.name);
      setText("[data-map-eta]", LABEL[c.type] + " · " + c.eta);
      $$(".map-pin").forEach(function (el) { el.classList.remove("is-active"); });
      var m = markers[i];
      if (m && m._icon && $(".map-pin", m._icon)) $(".map-pin", m._icon).classList.add("is-active");
      if (map && !sinVuelo) map.flyTo(c.coords, Math.max(map.getZoom(), 7), { duration: 1.1 });
    }
    list.addEventListener("click", function (e) {
      var b = e.target.closest(".map__city");
      if (b) elegir(+b.dataset.city);
    });
    if (cities.length) elegir(0, true);
  }

  /* ── Mini mapa del final ──────────────────────────────────────────────── */
  function initMiniMapa() {
    var caja = $("[data-minimapa]");
    if (!caja) return;
    var cities = SHIP.cities || [];
    var full = cities.filter(function (c) { return c.type === "full"; });

    setText("[data-minimapa-titulo]", "Envío gratis a todo " + (SHIP.country || "el país"));
    setText("[data-minimapa-detalle]", cities.length + " ciudades revisadas, " + full.length + " con entrega en 24 a 48 horas.");

    var ley = $("[data-minimapa-leyenda]");
    if (ley) {
      ley.innerHTML = (SHIP.legend || []).map(function (l) {
        return '<div><span class="map__dot map__dot--' + l.type + '"></span>' + esc(l.label) + "</div>";
      }).join("");
    }

    if (typeof L === "undefined" || !document.getElementById("mini-map")) return;
    try {
      var mapa = L.map("mini-map", {
        center: SHIP.center || [4.6, -74.1], zoom: 4, zoomSnap: 0,
        zoomControl: false, attributionControl: false, dragging: false, scrollWheelZoom: false,
        doubleClickZoom: false, touchZoom: false, boxZoom: false, keyboard: false, tap: false,
      });
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", { maxZoom: 12 }).addTo(mapa);
      cities.forEach(function (c) {
        L.circleMarker(c.coords, {
          radius: c.type === "full" ? 3.4 : 2.2, color: "#fff", weight: 1,
          fillColor: c.type === "full" ? "#2f7d4f" : c.type === "express" ? "#3483fa" : "#d9cdb8",
          fillOpacity: .95, interactive: false,
        }).addTo(mapa);
      });
      var remedir = function () { mapa.invalidateSize(); };
      setTimeout(remedir, 600);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) {
          if (es[0].isIntersecting) { remedir(); setTimeout(remedir, 350); }
        }, { threshold: 0.1 }).observe(caja);
      }
      window.addEventListener("resize", remedir);
    } catch (e) { /* la tarjeta sigue diciendo la cobertura */ }
  }

  /* ── Mapa de Google (cierre, antes del pie) ───────────────────────────── */
  function initGoogleMap() {
    var caja = $("[data-google-map]");
    if (!caja) return;
    var pais = SHIP.country || "Colombia";
    var centro = SHIP.center || [4.63, -74.1];
    /* ll= (coordenadas) + t=m (mapa de calles) evita que Google elija vista
       satelital con huecos de imagen a este nivel de zoom, y centra bien el
       país en vez de desplazarlo como hace la búsqueda por nombre (q=). */
    var zoom = Math.max(4, Math.round((SHIP.zoom || 5.4) + 0.5));
    var src = "https://maps.google.com/maps?ll=" + centro[0] + "," + centro[1] +
      "&z=" + zoom + "&t=m&output=embed";
    var iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = "Mapa de " + pais + " en Google Maps";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.setAttribute("allowfullscreen", "");
    caja.appendChild(iframe);
  }

  /* ── Compartir ────────────────────────────────────────────────────────── */
  function initShare() {
    var url = (CFG.brand && CFG.brand.siteUrl && CFG.brand.siteUrl.indexOf("tu-dominio") === -1)
      ? CFG.brand.siteUrl : location.href.split("#")[0];
    var title = P.name || document.title;
    var text = (P.name || "") + (P.price ? " por " + money(P.price) : "") + ", con envío gratis.";
    var toast = $("[data-toast]"), toastText = $("[data-toast-text]"), timer = 0;

    function avisar(msg) {
      if (!toast) return;
      toastText.textContent = msg;
      toast.classList.add("is-visible");
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove("is-visible"); }, 2600);
    }
    function copiar() {
      var ok = function () { avisar("Enlace copiado"); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(ok).catch(plan2);
      else plan2();
      function plan2() {
        var ta = document.createElement("textarea");
        ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = 0;
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); ok(); } catch (e) { avisar("Copia el enlace: " + url); }
        document.body.removeChild(ta);
      }
    }
    function nativo() {
      if (!navigator.share) return copiar();
      navigator.share({ title: title, text: text, url: url }).catch(function () {});
    }

    var destinos = [
      { key: "native", label: "Compartir", icon: "share", action: nativo, soloMovil: true },
      { key: "wa", label: "WhatsApp", icon: "whatsapp", href: "https://wa.me/?text=" + encodeURIComponent(text + " " + url) },
      { key: "fb", label: "Facebook", icon: "facebook", href: "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url) },
      { key: "x", label: "X", icon: "x", href: "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url) },
      { key: "copy", label: "Copiar enlace", icon: "link", action: copiar },
    ];
    function armar(cont, cls) {
      if (!cont) return;
      cont.innerHTML = "";
      destinos.forEach(function (d) {
        if (d.soloMovil && !navigator.share) return;
        var el = document.createElement(d.href ? "a" : "button");
        el.className = cls;
        el.innerHTML = icon(d.icon) + "<span>" + d.label + "</span>";
        if (d.href) { el.href = d.href; el.target = "_blank"; el.rel = "noopener noreferrer"; }
        else { el.type = "button"; el.addEventListener("click", d.action); }
        cont.appendChild(el);
      });
    }
    armar($("[data-share-row]"), "share__btn");
    armar($("[data-share-menu]"), "share-fab__item");

    var fab = $("[data-share-fab]"), toggle = $("[data-share-toggle]");
    if (fab && toggle) {
      toggle.addEventListener("click", function () {
        if (navigator.share && window.matchMedia("(max-width: 760px)").matches) return nativo();
        var abierto = fab.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", abierto ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!fab.contains(e.target)) { fab.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
      });
    }
    $$("[data-share-open]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (navigator.share) return nativo();
        if (fab) { fab.classList.add("is-open"); toggle && toggle.setAttribute("aria-expanded", "true"); }
        else copiar();
      });
    });
  }

  /* ── Imágenes que no cargan ───────────────────────────────────────────── */
  function initImagenesRotas() {
    document.addEventListener("error", function (e) {
      var img = e.target;
      if (!img || img.tagName !== "IMG") return;
      var caja = img.closest(".pieza__foto, .portada__foto, .gallery__media figure, .cierre__foto");
      if (!caja) { img.style.visibility = "hidden"; return; }
      caja.classList.add("is-missing");
      caja.setAttribute("data-missing-label", img.getAttribute("alt") || "Foto no disponible");
      img.style.visibility = "hidden";
    }, true);
  }

  /* ── Menú en pantallas pequeñas ───────────────────────────────────────── */
  function initMenu() {
    var menu = $("[data-menu]"), abrir = $("[data-menu-abrir]"), cerrar = $("[data-menu-cerrar]");
    if (!menu || !abrir) return;
    setText("[data-menu-precio]", P.price ? money(P.price) + " con envío gratis" : "");

    function mostrar(si) {
      if (si) {
        menu.hidden = false;
        requestAnimationFrame(function () { menu.classList.add("is-abierto"); });
        document.body.style.overflow = "hidden";
      } else {
        menu.classList.remove("is-abierto");
        document.body.style.overflow = "";
        setTimeout(function () { menu.hidden = true; }, 350);
      }
      abrir.setAttribute("aria-expanded", si ? "true" : "false");
    }
    abrir.addEventListener("click", function () { mostrar(true); });
    if (cerrar) cerrar.addEventListener("click", function () { mostrar(false); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { mostrar(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) mostrar(false); });
  }

  /* ── Movimiento ───────────────────────────────────────────────────────── */
  function initMotion() {
    var nav = $("[data-nav]"), bar = $("[data-progress]"), sticky = $("[data-sticky-buy]"), fab = $("[data-share-fab]");

    if (!REDUCED && window.Lenis) {
      var lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.6 });
      window.__lenis = lenis;
      if (window.gsap && window.ScrollTrigger) {
        lenis.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        requestAnimationFrame(function raf(t) { lenis.raf(t); requestAnimationFrame(raf); });
      }
      $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          var id = a.getAttribute("href");
          if (id.length < 2) return;
          var target = document.querySelector(id);
          if (!target) return;
          e.preventDefault();
          lenis.scrollTo(target, { offset: -70, duration: 1.2 });
        });
      });
    }

    var heroH = 0;
    function onScroll() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
      if (nav) nav.classList.toggle("is-stuck", window.scrollY > 40);
      heroH = heroH || (($(".portada") || {}).offsetHeight || 600);
      var pasado = window.scrollY > heroH * 0.7;
      if (sticky) sticky.classList.toggle("is-visible", pasado);
      if (fab) fab.classList.toggle("is-visible", pasado);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (!REDUCED) {
      $$("[data-split]").forEach(function (el) {
        var html = el.innerHTML;
        el.setAttribute("aria-label", el.textContent.trim());
        /* Se respetan las cursivas <em> al partir en palabras */
        var tmp = document.createElement("div");
        tmp.innerHTML = html;
        var out = "";
        Array.prototype.forEach.call(tmp.childNodes, function (n) {
          var cursiva = n.nodeType === 1 && n.tagName === "EM";
          var txt = (n.textContent || "").trim();
          if (!txt) return;
          out += txt.split(/\s+/).map(function (w) {
            return '<span class="reveal-line" aria-hidden="true"><span>' +
              (cursiva ? "<em>" + esc(w) + "</em>" : esc(w)) + "</span></span>";
          }).join(" ") + " ";
        });
        el.innerHTML = out;
      });
    }

    function mostrarTodo(el) {
      el.classList.add("is-in");
      $$(".reveal-line", el).forEach(function (l) { l.classList.add("is-in"); });
    }
    if (!("IntersectionObserver" in window)) {
      $$(".reveal, [data-split], [data-stagger]").forEach(mostrarTodo);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add("is-in");
        $$(".reveal-line", el).forEach(function (l, i) {
          l.style.transitionDelay = (i * 0.04) + "s";
          l.classList.add("is-in");
        });
        if (el.hasAttribute("data-stagger")) {
          Array.prototype.forEach.call(el.children, function (ch, i) {
            ch.style.transitionDelay = Math.min(i * 0.06, 0.5) + "s";
          });
        }
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
    $$(".reveal, [data-split], [data-stagger]").forEach(function (el) { io.observe(el); });

    setTimeout(function () {
      $$(".reveal, [data-split], [data-stagger]").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (!el.classList.contains("is-in") && r.top < window.innerHeight * 2) mostrarTodo(el);
      });
    }, 4000);

    if (!REDUCED) {
      var px = $$("[data-parallax]");
      if (px.length) {
        (function tick() {
          px.forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > window.innerHeight) return;
            var rel = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
            el.style.transform = "scale(1.06) translate3d(0," + (rel * parseFloat(el.dataset.parallax) * 100) + "px,0)";
          });
          requestAnimationFrame(tick);
        })();
      }
    }
  }

  /* ── Arranque ─────────────────────────────────────────────────────────── */
  function boot() {
    initImagenesRotas();
    renderMarca();
    renderPortada();
    renderColeccion();
    renderCriterios();
    renderFaq();
    renderEnlaces();
    renderSchema();
    initGallery();
    initSlideshow();
    initManifiesto();
    initShare();
    initMap();
    initMiniMapa();
    initGoogleMap();
    initMenu();
    initMotion();
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
