/* ===========================================================================
   Landing afiliado Mercado Libre · Hogar y Cocina
   Todo el contenido se arma desde config.js. No necesitas editar este archivo.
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

  function money(value) {
    if (value === null || value === undefined || value === "") return "";
    try {
      return new Intl.NumberFormat(P.locale || "es-CO", {
        style: "currency", currency: P.currency || "COP", maximumFractionDigits: 0,
      }).format(value).replace(/\s/g, " ");
    } catch (e) {
      return (P.currencySymbol || "$") + Number(value).toLocaleString("es-CO");
    }
  }

  function affiliate(url) {
    var base = (url && String(url).trim()) || window.AFFILIATE_URL || "#";
    var track = (window.AFFILIATE_TRACKING || "").replace(/^[?&]+/, "");
    if (!track || base === "#") return base;
    return base + (base.indexOf("?") > -1 ? "&" : "?") + track;
  }

  function icon(name, cls) {
    return '<svg aria-hidden="true"' + (cls ? ' class="' + cls + '"' : "") + '><use href="#i-' + name + '"/></svg>';
  }

  function stars(n, size) {
    var full = Math.round(n || 0), out = "";
    for (var i = 0; i < 5; i++) out += '<svg aria-hidden="true" style="opacity:' + (i < full ? 1 : 0.22) + (size ? ";width:" + size + ";height:" + size : "") + '"><use href="#i-star"/></svg>';
    return out;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function setText(sel, value) { $$(sel).forEach(function (el) { el.textContent = value; }); }
  function setHTML(sel, value) { $$(sel).forEach(function (el) { el.innerHTML = value; }); }

  /* ── 1 · Contenido estático desde config ──────────────────────────────── */
  function renderBrand() {
    var b = CFG.brand || {};
    setText("[data-brand-name]", b.name || "");
    setText("[data-brand-tagline]", b.tagline || "");
    setText("[data-brand-initial]", (b.name || "C").trim().charAt(0));
    setText("[data-year]", new Date().getFullYear());
    setText("[data-disclosure]", CFG.disclosure || "");
    if (b.name && P.name) document.title = P.name + " · " + b.name;
  }

  function renderHero() {
    setText("[data-product-category]", P.category || "");
    setText("[data-product-short]", P.shortDescription || "");
    setHTML("[data-product-subheadline]", P.subheadline || "");

    var title = $("[data-product-headline]");
    if (title) title.textContent = (P.headline || P.name || "").replace(/\\n/g, "\n");

    setText("[data-price]", money(P.price));
    setText("[data-list-price]", P.listPrice ? money(P.listPrice) : "");
    var off = P.discount != null ? P.discount
      : (P.listPrice && P.price ? Math.round((1 - P.price / P.listPrice) * 100) : 0);
    $$("[data-discount]").forEach(function (el) {
      if (off > 0) el.textContent = off + "% OFF"; else el.remove();
    });

    var inst = P.installments;
    setHTML("[data-installments]", inst && inst.count
      ? inst.count + " cuotas de " + money(inst.amount) + (inst.interestFree ? " <span>sin interés</span>" : "")
      : "");

    setText("[data-cta-price]", [money(P.price), off > 0 ? "con " + off + "% de descuento" : null,
      P.soldCount].filter(Boolean).join(" · "));

    /* El sello del hero sale de los sellos reales de la publicación. */
    if (P.badges && P.badges.length) setText("[data-hero-badge]", P.badges[0]);

    var img = $("[data-product-image]");
    if (img && P.image) { img.src = P.image; img.alt = P.imageAlt || P.name || "Producto"; }

    /* Si la publicación no informa número de opiniones, se muestran las
       unidades vendidas en vez de inventar un dato. */
    var opiniones = P.reviewsCount
      ? P.reviewsCount.toLocaleString("es-CO") + " opiniones"
      : (P.soldCount || "");
    setText("[data-rating]", (P.rating || "") + " / 5");
    setText("[data-reviews-count]", opiniones);
    setHTML("[data-hero-stars]", stars(P.rating));
    setText("[data-rating-score]", String(P.rating || "").replace(".", ","));
    setHTML("[data-rating-stars]", stars(P.rating));
    setText("[data-rating-meta]", [opiniones, "en Mercado Libre"].filter(Boolean).join(" ") +
      (P.reviewsCount && P.soldCount ? " · " + P.soldCount : ""));

    setHTML("[data-trust]", (P.badges || []).map(function (b) {
      return '<li class="trust__item">' + icon("verified") + esc(b) + "</li>";
    }).join(""));

    var marquee = $("[data-marquee]");
    if (marquee) {
      var items = (P.badges || []).concat(["Reseñas verificadas", "Mismo precio de la publicación",
        "Envío Full 24 – 48 h", "Devolución gratis en 30 días", "Selección curada", "Sin costo extra para ti"]);
      var row = items.map(function (t) {
        return '<span class="marquee__item">' + icon("check") + esc(t) + "</span>";
      }).join("");
      marquee.innerHTML = row + row; /* duplicado para el loop infinito */
    }
  }

  function renderBenefits() {
    var host = $("[data-benefits]");
    if (!host) return;
    host.innerHTML = (CFG.benefits || []).map(function (b) {
      return '<article class="benefit"><div class="benefit__icon">' + icon(b.icon || "check") + "</div>" +
        '<h3 class="h3">' + esc(b.title) + "</h3><p>" + esc(b.text) + "</p></article>";
    }).join("");
  }

  function renderAmbience() {
    var section = $("[data-ambience]");
    var amb = CFG.ambience || {};
    var imgs = (amb.images || []).filter(function (x) { return x && x.image; }).slice(0, 3);
    /* Sin imágenes de ambiente, la sección no se renderiza en absoluto. */
    if (!section || !imgs.length) { if (section) section.remove(); return; }

    section.hidden = false;
    setText("[data-ambience-eyebrow]", amb.eyebrow || "");
    setText("[data-ambience-text]", amb.text || "");
    var title = $("[data-ambience-title]");
    if (title) title.textContent = amb.title || "";

    var grid = $("[data-ambience-grid]");
    grid.setAttribute("data-count", imgs.length);
    grid.innerHTML = imgs.map(function (it) {
      return '<figure class="ambience__item"><img src="' + esc(it.image) + '" alt="' +
        esc(it.caption || amb.title || "Ambiente de cocina") + '" loading="lazy" decoding="async">' +
        (it.caption ? "<figcaption>" + esc(it.caption) + "</figcaption>" : "") + "</figure>";
    }).join("");
  }

  function renderWhy() {
    var host = $("[data-why]");
    if (host) {
      host.innerHTML = (CFG.whyUs || []).map(function (w) {
        return '<article class="why__card"><span class="why__step">' + esc(w.step) + "</span>" +
          '<h3 class="h3">' + esc(w.title) + "</h3><p>" + esc(w.text) + "</p></article>";
      }).join("");
    }
    var cmp = $("[data-compare]");
    if (cmp) {
      var head = '<div class="compare__row"><div class="compare__head">Criterio</div>' +
        '<div class="compare__head compare__head--us">Con nuestra selección</div>' +
        '<div class="compare__head">Buscando a ciegas</div></div>';
      cmp.innerHTML = head + (CFG.comparison || []).map(function (r) {
        return '<div class="compare__row"><div class="compare__feature">' + esc(r.feature) + "</div>" +
          '<div class="compare__us">' + icon("check-circle") + "<span>" + esc(r.us) + "</span></div>" +
          '<div class="compare__them">' + icon("x-circle") + "<span>" + esc(r.them) + "</span></div></div>";
      }).join("");
    }
  }

  function renderCatalog() {
    var host = $("[data-catalog]");
    if (!host) return;
    host.innerHTML = (CFG.catalog || []).map(function (c) {
      /* `discount` es el porcentaje que muestra Mercado Libre. Solo se calcula
         cuando la publicación no lo informa, para no contradecirla. */
      var off = c.discount != null ? c.discount
        : (c.listPrice && c.price ? Math.round((1 - c.price / c.listPrice) * 100) : 0);
      return '<a class="card" href="' + esc(affiliate(c.url)) + '" target="_blank" rel="nofollow sponsored noopener">' +
        '<div class="card__media"><img src="' + esc(c.image) + '" alt="' + esc(c.name) + '" width="900" height="900" loading="lazy" decoding="async">' +
        (c.niche ? '<span class="card__niche">' + esc(c.niche) + "</span>" : "") +
        (off > 0 ? '<span class="card__off">' + off + "% OFF</span>" : "") +
        "</div>" +
        '<div class="card__body">' +
        '<h3 class="card__title">' + esc(c.name) + "</h3>" +
        '<p class="card__desc">' + esc(c.description) + "</p>" +
        (c.rating
          ? '<div class="card__meta">' + icon("star") + "<b>" + String(c.rating).replace(".", ",") + "</b>" +
            (c.reviews ? "<span>(" + c.reviews.toLocaleString("es-CO") + ")</span>" : "") + "</div>"
          : "") +
        '<div class="card__tags">' + (c.tags || []).map(function (t) {
          return '<span class="card__tag' + (/full/i.test(t) ? " card__tag--full" : "") + '">' + esc(t) + "</span>";
        }).join("") + "</div></div>" +
        '<div class="card__foot"><span class="card__price"><b>' + money(c.price) + "</b>" +
        (c.listPrice ? "<s>" + money(c.listPrice) + "</s>" : "") + "</span>" +
        '<span class="card__link">Ver oferta' + icon("arrow-ur") + "</span></div></a>";
    }).join("");
  }

  function renderReviews() {
    var host = $("[data-reviews]");
    if (!host) return;
    var items = (CFG.reviews && CFG.reviews.items) || [];
    /* Sin testimonios reales no se muestra nada inventado: solo el resumen. */
    if (!items.length) { host.remove(); return; }
    host.innerHTML = items.map(function (r) {
      return '<article class="review"><div class="review__stars">' + stars(r.stars) + "</div>" +
        "<p>“" + esc(r.text) + "”</p>" +
        '<div class="review__who"><span class="review__avatar">' + esc((r.name || "?").charAt(0)) + "</span>" +
        "<span><b>" + esc(r.name) + "</b><br><span>" + esc(r.city) + "</span></span></div></article>";
    }).join("");
  }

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
      var item = btn.parentElement;
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function renderLinks() {
    $$("[data-affiliate]").forEach(function (a) {
      a.href = affiliate();
      a.setAttribute("rel", "nofollow sponsored noopener");
      a.setAttribute("target", "_blank");
    });
    if (/TU_LINK_AQUI/.test(window.AFFILIATE_URL || "")) {
      console.warn("[landing] Falta tu link de afiliado: edita AFFILIATE_URL en config.js");
    }
  }

  function renderSchema() {
    var off = P.listPrice && P.price ? Math.round((1 - P.price / P.listPrice) * 100) : 0;
    var data = {
      "@context": "https://schema.org", "@type": "Product",
      name: P.name, description: P.shortDescription, category: P.category,
      image: [(CFG.brand && CFG.brand.siteUrl ? CFG.brand.siteUrl + "/" : "") + (P.image || "")],
      offers: {
        "@type": "Offer", price: P.price, priceCurrency: P.currency || "COP",
        availability: "https://schema.org/InStock", url: affiliate(),
        seller: { "@type": "Organization", name: "Mercado Libre" },
      },
    };
    if (CFG.reviews && CFG.reviews.useSchema && P.rating) {
      data.aggregateRating = { "@type": "AggregateRating", ratingValue: P.rating, reviewCount: P.reviewsCount };
    }
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(data) + (off ? "" : "");
    document.head.appendChild(s);
  }

  /* ── 2 · Galería con scroll (inspirada en CMS Scroll Gallery) ─────────── */
  function initGallery() {
    var section = $("[data-gallery]");
    var scroller = $("[data-gallery-scroll]");
    var items = CFG.gallery || [];
    if (!section || !scroller || !items.length) return;

    var ambient = $("[data-gallery-ambient]"), media = $("[data-gallery-media]"), thumbs = $("[data-gallery-thumbs]");
    var figureHTML = function (g, i, lazy) {
      return '<figure><img src="' + esc(g.image) + '" alt="' + esc(g.title) + '" width="1100" height="1375"' +
        (i || lazy ? ' loading="lazy"' : "") + ' decoding="async"></figure>';
    };
    ambient.innerHTML = items.map(function (g, i) { return figureHTML(g, i, true); }).join("");
    media.innerHTML = items.map(function (g, i) { return figureHTML(g, i, false); }).join("");
    thumbs.innerHTML = items.map(function (g, i) {
      return '<button class="gallery__thumb" type="button" data-index="' + i + '" aria-label="Ver ' + esc(g.title) + '">' +
        '<img src="' + esc(g.image) + '" alt="" loading="lazy" decoding="async"><span>' + esc(g.title) + "</span></button>";
    }).join("");

    /* Sin animación: cuadrícula simple y accesible */
    if (REDUCED) {
      section.classList.add("gallery--fallback");
      scroller.innerHTML = items.map(function (g) {
        return '<figure style="margin:0"><img src="' + esc(g.image) + '" alt="' + esc(g.title) +
          '" loading="lazy" style="border-radius:var(--r-m)"><figcaption style="padding:12px 2px">' +
          '<b style="color:var(--cream)">' + esc(g.title) + "</b><br>" + esc(g.caption) + "</figcaption></figure>";
      }).join("");
      return;
    }

    scroller.style.height = (items.length * 100) + "vh";

    var ambientFigs = $$("figure", ambient), mediaFigs = $$("figure", media);
    var thumbEls = $$(".gallery__thumb", thumbs);
    var elTitle = $("[data-gallery-title]"), elCaption = $("[data-gallery-caption]");
    var elIndex = $("[data-gallery-index]"), elProgress = $("[data-gallery-progress]");
    var last = -1, raf = 0;

    function bounds() {
      var rect = scroller.getBoundingClientRect();
      var stage = $(".gallery__stage", scroller);
      var travel = scroller.offsetHeight - stage.offsetHeight;
      return { top: rect.top, travel: travel > 0 ? travel : 1 };
    }

    function paint() {
      var b = bounds();
      var progress = clamp(-b.top / b.travel, 0, 1);
      var t = progress * (items.length - 1);
      var index = Math.round(t);

      /* Transición tipo cortina: la siguiente imagen entra por debajo y cubre
         a la actual. Evita el fantasma del fundido cruzado. */
      var k = Math.min(Math.floor(t), items.length - 1);
      var frac = t - k;
      var easeFrac = frac * frac * (3 - 2 * frac);

      for (var i = 0; i < items.length; i++) {
        var fig = mediaFigs[i];
        var amb = ambientFigs[i];
        amb.style.opacity = clamp(1 - Math.abs(t - i), 0, 1);

        if (i === k) {
          fig.style.opacity = 1;
          fig.style.zIndex = 1;
          fig.style.transform = "translate3d(0," + (-easeFrac * 14) + "%,0)";
          fig.firstChild.style.transform = "scale(" + (1 + easeFrac * 0.06) + ")";
        } else if (i === k + 1) {
          fig.style.opacity = 1;
          fig.style.zIndex = 2;
          fig.style.transform = "translate3d(0," + ((1 - easeFrac) * 100) + "%,0)";
          fig.firstChild.style.transform = "scale(1.06) translate3d(0," + ((1 - easeFrac) * -8) + "%,0)";
        } else {
          fig.style.opacity = 0;
          fig.style.zIndex = 0;
        }
      }

      var tw = thumbEls[0] ? thumbEls[0].offsetWidth + 14 : 100;
      thumbs.style.transform = "translate3d(" + (-t * tw) + "px,0,0)";
      elProgress.style.transform = "scaleX(" + progress + ")";

      if (index !== last) {
        last = index;
        var item = items[index];
        elIndex.textContent = String(index + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
        [[elTitle, item.title], [elCaption, item.caption]].forEach(function (pair, k) {
          var el = pair[0];
          el.style.transition = "none";
          el.style.opacity = 0;
          el.style.transform = "translateY(" + (18 + k * 6) + "px)";
          el.textContent = pair[1];
          requestAnimationFrame(function () {
            el.style.transition = "opacity .7s cubic-bezier(.16,1,.3,1) " + (k * 0.06) + "s, transform .9s cubic-bezier(.16,1,.3,1) " + (k * 0.06) + "s";
            el.style.opacity = 1;
            el.style.transform = "none";
          });
        });
        thumbEls.forEach(function (el, i) { el.classList.toggle("is-active", i === index); });
      }
    }

    function loop() {
      var r = section.getBoundingClientRect();
      if (r.bottom > -200 && r.top < window.innerHeight + 200) paint();
      raf = requestAnimationFrame(loop);
    }
    loop();

    function scrollToIndex(i) {
      var b = bounds();
      var target = window.scrollY + b.top + (i / (items.length - 1)) * b.travel;
      if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.1 });
      else window.scrollTo({ top: target, behavior: "smooth" });
    }

    thumbs.addEventListener("click", function (e) {
      var btn = e.target.closest(".gallery__thumb");
      if (btn && !thumbs.__dragged) scrollToIndex(+btn.dataset.index);
    });

    /* Arrastre del carrusel de miniaturas → desplaza la página */
    var dragging = false, startX = 0, startScroll = 0;
    thumbs.addEventListener("pointerdown", function (e) {
      dragging = true; thumbs.__dragged = false;
      startX = e.clientX; startScroll = window.scrollY;
      thumbs.classList.add("is-dragging");
      thumbs.setPointerCapture(e.pointerId);
    });
    thumbs.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) thumbs.__dragged = true;
      var b = bounds();
      var factor = b.travel / (items.length * (thumbEls[0] ? thumbEls[0].offsetWidth + 14 : 100));
      var target = startScroll - dx * factor;
      if (window.__lenis) window.__lenis.scrollTo(target, { immediate: true });
      else window.scrollTo(0, target);
    });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      thumbs.addEventListener(ev, function () {
        dragging = false;
        thumbs.classList.remove("is-dragging");
        setTimeout(function () { thumbs.__dragged = false; }, 60);
      });
    });

    /* Teclado */
    thumbs.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") scrollToIndex(Math.min(last + 1, items.length - 1));
      if (e.key === "ArrowLeft") scrollToIndex(Math.max(last - 1, 0));
    });
  }

  /* ── 3 · Mapa de cobertura ────────────────────────────────────────────── */
  function initMap() {
    var canvas = $("[data-map-canvas]"), list = $("[data-map-list]"), legend = $("[data-map-legend]");
    var cities = SHIP.cities || [];
    if (!list) return;

    var LABEL = { full: "Envío Full", express: "Envío rápido", standard: "Cobertura nacional" };

    list.innerHTML = cities.map(function (c, i) {
      return '<button class="map__city" type="button" role="listitem" data-city="' + i + '">' +
        '<span class="map__dot map__dot--' + c.type + '"></span>' +
        '<span><span class="map__city-name">' + esc(c.name) + '</span><br>' +
        '<span class="map__city-region">' + esc(c.region) + "</span></span>" +
        '<span class="map__city-eta">' + esc(c.eta) + "</span></button>";
    }).join("");

    if (legend) {
      legend.innerHTML = (SHIP.legend || []).map(function (l) {
        return '<div class="map__legend-item"><span class="map__dot map__dot--' + l.type + '"></span>' +
          "<span><b>" + esc(l.label) + "</b> · <span>" + esc(l.hint) + "</span></span></div>";
      }).join("");
    }

    var search = $("[data-map-search]");
    if (search) {
      search.addEventListener("input", function () {
        var q = search.value.trim().toLowerCase();
        $$(".map__city", list).forEach(function (el, i) {
          var c = cities[i];
          var hit = !q || (c.name + " " + c.region).toLowerCase().indexOf(q) > -1;
          el.style.display = hit ? "" : "none";
        });
      });
    }

    var map = null, markers = [];
    if (typeof L === "undefined" || !canvas) {
      if (canvas) canvas.classList.add("is-failed");
    } else {
      try {
        map = L.map("coverage-map", {
          center: SHIP.center || [4.6, -74.1], zoom: SHIP.zoom || 5.4,
          scrollWheelZoom: false, zoomControl: true, attributionControl: true,
        });
        var base = L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
          { attribution: "&copy; Esri, HERE, Garmin, &copy; OpenStreetMap", maxZoom: 16 }
        ).addTo(map);
        var tileErrors = 0;
        base.on("tileerror", function () {
          if (++tileErrors !== 3) return;        /* respaldo: OpenStreetMap */
          base.remove();
          L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 18,
          }).addTo(map);
        });
        map.on("click", function () { map.scrollWheelZoom.enable(); });
        map.on("mouseout", function () { map.scrollWheelZoom.disable(); });

        cities.forEach(function (c, i) {
          if (c.type === "full") {
            L.circle(c.coords, {
              radius: 55000, color: "#00a650", weight: 1, opacity: 0.35,
              fillColor: "#00a650", fillOpacity: 0.1, interactive: false,
            }).addTo(map);
          }
          var m = L.marker(c.coords, {
            icon: L.divIcon({ className: "", html: '<span class="map-pin map-pin--' + c.type + '"><i></i></span>', iconSize: [16, 16], iconAnchor: [8, 8] }),
            title: c.name, keyboard: false,
          }).addTo(map);
          m.bindTooltip("<b>" + esc(c.name) + "</b><br>" + LABEL[c.type] + " · " + esc(c.eta), { direction: "top", offset: [0, -8] });
          m.on("click", function () { select(i, true); });
          markers.push(m);
        });
      } catch (err) {
        canvas.classList.add("is-failed");
        map = null;
      }
    }

    function select(i, skipFly) {
      var c = cities[i];
      if (!c) return;
      $$(".map__city", list).forEach(function (el, k) { el.classList.toggle("is-active", k === i); });
      setText("[data-map-city]", c.name);
      setText("[data-map-eta]", LABEL[c.type] + " · " + c.eta);
      $$(".map-pin").forEach(function (el) { el.classList.remove("is-active"); });
      var m = markers[i];
      if (m && m._icon) $(".map-pin", m._icon) && $(".map-pin", m._icon).classList.add("is-active");
      if (map && !skipFly) map.flyTo(c.coords, Math.max(map.getZoom(), 7), { duration: 1.1 });
      if (map && skipFly) map.panTo(c.coords, { duration: 0.6 });
    }

    list.addEventListener("click", function (e) {
      var btn = e.target.closest(".map__city");
      if (btn) select(+btn.dataset.city);
    });
    if (cities.length) select(0, true);
  }

  /* ── 4 · Compartir (Web Share API + alternativas) ─────────────────────── */
  function initShare() {
    var url = (CFG.brand && CFG.brand.siteUrl && CFG.brand.siteUrl.indexOf("tu-dominio") === -1)
      ? CFG.brand.siteUrl : location.href.split("#")[0];
    var title = P.name || document.title;
    var text = (P.name || "") + (P.price ? " por " + money(P.price) : "") +
      (P.badges && P.badges.length ? " — " + P.badges.slice(0, 2).join(" y ").toLowerCase() + "." : ".");
    var toast = $("[data-toast]"), toastText = $("[data-toast-text]"), toastTimer = 0;

    function notify(msg) {
      if (!toast) return;
      toastText.textContent = msg;
      toast.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove("is-visible"); }, 2600);
    }

    function copy() {
      var done = function () { notify("Enlace copiado"); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(done).catch(fallback);
      } else fallback();
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = 0;
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { notify("Copia el enlace: " + url); }
        document.body.removeChild(ta);
      }
    }

    function native() {
      if (!navigator.share) return copy();
      navigator.share({ title: title, text: text, url: url }).catch(function () {});
    }

    var targets = [
      { key: "native", label: "Compartir", icon: "share", action: native, mobileOnly: true },
      { key: "whatsapp", label: "WhatsApp", icon: "whatsapp", href: "https://wa.me/?text=" + encodeURIComponent(text + " " + url) },
      { key: "facebook", label: "Facebook", icon: "facebook", href: "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url) },
      { key: "x", label: "X", icon: "x", href: "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url) },
      { key: "copy", label: "Copiar enlace", icon: "link", action: copy },
    ];

    function build(container, cls) {
      if (!container) return;
      container.innerHTML = "";
      targets.forEach(function (t) {
        if (t.mobileOnly && !navigator.share) return;
        var el = document.createElement(t.href ? "a" : "button");
        el.className = cls;
        el.innerHTML = icon(t.icon) + "<span>" + t.label + "</span>";
        if (t.href) {
          el.href = t.href; el.target = "_blank"; el.rel = "noopener noreferrer";
        } else {
          el.type = "button";
          el.addEventListener("click", t.action);
        }
        container.appendChild(el);
      });
    }

    build($("[data-share-row]"), "share__btn");
    build($("[data-share-menu]"), "share-fab__item");

    var fab = $("[data-share-fab]"), toggle = $("[data-share-toggle]");
    if (fab && toggle) {
      toggle.addEventListener("click", function () {
        if (navigator.share && window.matchMedia("(max-width: 760px)").matches) return native();
        var open = fab.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!fab.contains(e.target)) { fab.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
      });
    }
    $$("[data-share-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (navigator.share) return native();
        if (fab) { fab.classList.add("is-open"); toggle && toggle.setAttribute("aria-expanded", "true"); }
        else copy();
      });
    });
  }

  /* ── 5 · Movimiento: scroll suave, reveals, parallax ──────────────────── */
  function initMotion() {
    var nav = $("[data-nav]"), bar = $("[data-progress]"), sticky = $("[data-sticky-buy]");
    var fab = $("[data-share-fab]");

    /* Scroll suave (Lenis) */
    if (!REDUCED && window.Lenis) {
      var lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.6 });
      window.__lenis = lenis;
      if (window.gsap && window.ScrollTrigger) {
        lenis.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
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

    /* Barra de progreso + nav + barra de compra */
    var heroH = 0;
    function onScroll() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? window.scrollY / max : 0;
      if (bar) bar.style.transform = "scaleX(" + p + ")";
      if (nav) nav.classList.toggle("is-stuck", window.scrollY > 40);
      heroH = heroH || (($(".hero") || {}).offsetHeight || 600);
      var past = window.scrollY > heroH * 0.7;
      if (sticky) sticky.classList.toggle("is-visible", past);
      if (fab) fab.classList.toggle("is-visible", past);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* Divide titulares en líneas animables */
    if (!REDUCED) {
      $$("[data-split]").forEach(function (el) {
        var words = el.textContent.trim().split(/\s+/);
        el.setAttribute("aria-label", el.textContent.trim());
        el.innerHTML = words.map(function (w) {
          return '<span class="reveal-line" aria-hidden="true"><span>' + esc(w) + "</span></span>";
        }).join(" ");
        el.style.display = "block";
        $$(".reveal-line", el).forEach(function (l) { l.style.display = "inline-block"; l.style.verticalAlign = "top"; });
      });
    }

    /* Reveals. Si el navegador no trae IntersectionObserver, se muestra todo
       de una vez: más vale sin animación que con media página invisible. */
    function mostrarTodo() {
      $$(".reveal, [data-split], [data-stagger]").forEach(function (el) {
        el.classList.add("is-in");
        $$(".reveal-line", el).forEach(function (l) { l.classList.add("is-in"); });
      });
    }
    if (!("IntersectionObserver" in window)) { mostrarTodo(); return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("is-in");
        if (el.hasAttribute("data-split")) {
          $$(".reveal-line", el).forEach(function (line, i) {
            line.style.transitionDelay = (i * 0.045) + "s";
            line.classList.add("is-in");
          });
        }
        if (el.hasAttribute("data-stagger")) {
          Array.prototype.forEach.call(el.children, function (child, i) {
            child.style.transitionDelay = Math.min(i * 0.07, 0.6) + "s";
          });
        }
        io.unobserve(el);
      });
      /* threshold 0: un bloque más alto que la pantalla (una cuadrícula de 12
         tarjetas en móvil) nunca alcanzaría un umbral proporcional. */
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });

    $$(".reveal, [data-split], [data-stagger]").forEach(function (el) { io.observe(el); });

    /* Seguro adicional: si algo quedó invisible pasados 4 segundos (un
       observer que no disparó, una pestaña en segundo plano), se muestra. */
    setTimeout(function () {
      $$(".reveal, [data-split], [data-stagger]").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (!el.classList.contains("is-in") && r.top < window.innerHeight * 2) {
          el.classList.add("is-in");
          $$(".reveal-line", el).forEach(function (l) { l.classList.add("is-in"); });
        }
      });
    }, 4000);

    /* Parallax suave de la imagen del hero */
    if (!REDUCED) {
      var pxEls = $$("[data-parallax]");
      if (pxEls.length) {
        var tick = function () {
          pxEls.forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > window.innerHeight) return;
            var rel = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
            el.style.transform = "scale(1.06) translate3d(0," + (rel * parseFloat(el.dataset.parallax) * 100) + "px,0)";
          });
          requestAnimationFrame(tick);
        };
        tick();
      }
    }
  }

  /* ── Slideshow de destacados (inspirado en Omni Slideshow) ────────────── */
  /* A sangre completa, con parallax, autoplay con barra de progreso por
     diapositiva, flechas y arrastre. Cada slide lleva su propio enlace. */
  function initSlideshow() {
    var section = $("[data-slideshow]");
    if (!section) return;

    var cfg = CFG.slideshow || {};
    var items = (cfg.items && cfg.items.length)
      ? cfg.items
      : (CFG.catalog || []).filter(function (c) { return c.url && String(c.url).trim(); });
    if (cfg.enabled === false || items.length < 2) { section.remove(); return; }

    section.hidden = false;
    var stage = $("[data-slides]", section);
    var barra = $("[data-slide-progresos]", section);
    var duracion = Math.max(2500, cfg.autoplayMs || 5200);

    stage.innerHTML = items.map(function (it, i) {
      var off = it.discount != null ? it.discount
        : (it.listPrice && it.price ? Math.round((1 - it.price / it.listPrice) * 100) : 0);
      return '<a class="slide" href="' + esc(affiliate(it.url)) + '" target="_blank" rel="nofollow sponsored noopener"' +
        ' aria-hidden="' + (i ? "true" : "false") + '" tabindex="' + (i ? -1 : 0) + '">' +
        '<div class="slide__media"><img src="' + esc(it.image) + '" alt="' + esc(it.name) + '" ' +
        (i ? 'loading="lazy" ' : "") + 'decoding="async"></div>' +
        '<div class="slide__body">' +
        '<div class="slide__tags">' + (it.tags || []).slice(0, 3).map(function (t) {
          return '<span class="slide__tag">' + esc(t) + "</span>";
        }).join("") + "</div>" +
        '<h2 class="slide__titulo">' + esc(it.name) + "</h2>" +
        '<p class="slide__texto">' + esc(it.description || "") + "</p>" +
        '<div class="slide__precio"><b>' + money(it.price) + "</b>" +
        (it.listPrice ? "<s>" + money(it.listPrice) + "</s>" : "") +
        (off > 0 ? "<em>" + off + "% OFF</em>" : "") + "</div>" +
        '<span class="btn btn--light" style="margin-top:6px">' + icon("cart") + "Ver esta oferta</span>" +
        "</div></a>";
    }).join("");

    barra.innerHTML = items.map(function (it, i) {
      return '<button class="slideshow__p" type="button" data-ir="' + i + '" aria-label="Ir a ' + esc(it.name) + '"><i></i></button>';
    }).join("");

    var slides = $$(".slide", stage);
    var pistas = $$(".slideshow__p i", barra);
    var actual = 0, temporizador = 0, inicio = 0, raf = 0, pausado = false;

    function pintar(indice) {
      slides.forEach(function (s, i) {
        var activa = i === indice;
        s.classList.toggle("is-activa", activa);
        s.setAttribute("aria-hidden", activa ? "false" : "true");
        s.setAttribute("tabindex", activa ? "0" : "-1");
      });
      $$(".slideshow__p", barra).forEach(function (p, i) {
        p.classList.toggle("is-hecha", i < indice);
        if (i !== indice) pistas[i].style.transform = i < indice ? "scaleX(1)" : "scaleX(0)";
      });
      actual = indice;
    }

    function ir(indice, manual) {
      pintar((indice + items.length) % items.length);
      reiniciar(manual);
    }

    function tick() {
      if (!pausado) {
        var t = clamp((Date.now() - inicio) / duracion, 0, 1);
        pistas[actual].style.transform = "scaleX(" + t + ")";
        if (t >= 1) return ir(actual + 1);
      } else {
        inicio = Date.now() - (parseFloat(pistas[actual].dataset.t || 0) * duracion);
      }
      raf = requestAnimationFrame(tick);
    }

    function reiniciar() {
      inicio = Date.now();
      cancelAnimationFrame(raf);
      if (!REDUCED && cfg.autoplay !== false) raf = requestAnimationFrame(tick);
    }

    pintar(0);
    reiniciar();

    section.addEventListener("mouseenter", function () { pausado = true; });
    section.addEventListener("mouseleave", function () { pausado = false; inicio = Date.now() - (parseFloat(pistas[actual].style.transform.replace(/[^\d.]/g, "")) || 0) * duracion; });
    $("[data-slide-next]", section).addEventListener("click", function () { ir(actual + 1, true); });
    $("[data-slide-prev]", section).addEventListener("click", function () { ir(actual - 1, true); });
    barra.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ir]");
      if (b) ir(+b.dataset.ir, true);
    });

    /* Arrastre lateral en móvil y escritorio */
    var x0 = null, arrastrado = false;
    stage.addEventListener("pointerdown", function (e) { x0 = e.clientX; arrastrado = false; });
    stage.addEventListener("pointermove", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0;
      if (Math.abs(dx) > 60 && !arrastrado) {
        arrastrado = true;
        ir(actual + (dx < 0 ? 1 : -1), true);
      }
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
      stage.addEventListener(ev, function () { x0 = null; });
    });
    stage.addEventListener("click", function (e) { if (arrastrado) e.preventDefault(); });

    /* No gastar CPU con la sección fuera de pantalla */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        pausado = !es[0].isIntersecting;
      }, { threshold: 0 }).observe(section);
    }
  }

  /* ── Manifiesto: el texto se ilumina palabra a palabra con el scroll ───── */
  function initManifiesto() {
    var section = $("[data-manifiesto]");
    var scroller = $("[data-manifiesto-scroll]");
    var host = $("[data-manifiesto-texto]");
    var m = CFG.manifiesto || {};
    if (!section || !host || !m.texto) { if (section) section.remove(); return; }

    var acentos = (m.acentos || []).map(function (p) { return p.toLowerCase(); });
    var palabras = String(m.texto).trim().split(/\s+/);
    host.innerHTML = palabras.map(function (p) {
      var limpia = p.toLowerCase().replace(/[.,;:¿?¡!"'()]/g, "");
      return '<span class="w' + (acentos.indexOf(limpia) > -1 ? " acento" : "") + '">' + esc(p) + "</span>";
    }).join(" ");
    var ws = $$(".w", host);

    /* Sin animación: el texto se lee entero y la sección no ocupa dos pantallas */
    if (REDUCED) {
      ws.forEach(function (w) { w.classList.add("on"); });
      scroller.style.height = "auto";
      $(".manifiesto__stage", scroller).style.minHeight = "0";
      var pista = $(".manifiesto__pista", section);
      if (pista) pista.remove();
      return;
    }

    function pintar() {
      var rect = scroller.getBoundingClientRect();
      var stage = $(".manifiesto__stage", scroller);
      var recorrido = scroller.offsetHeight - stage.offsetHeight;
      var p = clamp(-rect.top / (recorrido > 0 ? recorrido : 1), 0, 1);
      /* El texto termina de encenderse al 85% para que se lea completo */
      var frente = (p / 0.85) * ws.length;
      ws.forEach(function (w, i) { w.classList.toggle("on", i < frente); });
    }

    (function bucle() {
      var r = section.getBoundingClientRect();
      if (r.bottom > -100 && r.top < window.innerHeight + 100) pintar();
      requestAnimationFrame(bucle);
    })();
  }

  /* ── Mini mapa del CTA final ──────────────────────────────────────────── */
  function initMiniMapa() {
    var caja = $("[data-minimapa]");
    if (!caja) return;
    var ciudades = SHIP.cities || [];
    var full = ciudades.filter(function (c) { return c.type === "full"; });

    setText("[data-minimapa-titulo]", "Envío a todo " + (SHIP.country || "el país"));
    setText("[data-minimapa-detalle]",
      ciudades.length + " ciudades verificadas · " + full.length + " con entrega en 24 – 48 h");

    if (typeof L === "undefined" || !document.getElementById("mini-map")) return;
    try {
      var mapa = L.map("mini-map", {
        center: SHIP.center || [4.6, -74.1],
        zoom: 4, zoomSnap: 0,
        zoomControl: false, attributionControl: false,
        dragging: false, scrollWheelZoom: false, doubleClickZoom: false,
        touchZoom: false, boxZoom: false, keyboard: false, tap: false,
      });
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 12 }
      ).addTo(mapa);
      ciudades.forEach(function (c) {
        L.circleMarker(c.coords, {
          radius: c.type === "full" ? 3.4 : 2.2,
          color: "#fff", weight: 1,
          fillColor: c.type === "full" ? "#00a650" : c.type === "express" ? "#3483fa" : "#b9ae9d",
          fillOpacity: 0.95, interactive: false,
        }).addTo(mapa);
      });
      /* El contenedor nace oculto por la animación de entrada: Leaflet mide
         mal y no pide teselas. Se recalcula cuando la tarjeta se ve. */
      var remedir = function () { mapa.invalidateSize(); };
      setTimeout(remedir, 600);
      if ("IntersectionObserver" in window) {
        var obs = new IntersectionObserver(function (es) {
          if (es[0].isIntersecting) { remedir(); setTimeout(remedir, 350); }
        }, { threshold: 0.1 });
        obs.observe(caja);
      }
      window.addEventListener("resize", remedir);
    } catch (e) { /* sin mapa, la tarjeta sigue diciendo la cobertura */ }
  }

  /* ── Imágenes que no cargan ───────────────────────────────────────────── */
  /* Un bloqueador de anuncios, una red con restricciones o una URL caducada
     pueden tumbar una foto. En vez del icono de imagen rota, se deja un
     bloque neutro con el nombre del producto. */
  function initImagenesRotas() {
    document.addEventListener("error", function (e) {
      var img = e.target;
      if (!img || img.tagName !== "IMG") return;
      var caja = img.closest(".card__media, .hero__frame, .gallery__media figure, .ambience__item");
      if (!caja) { img.style.visibility = "hidden"; return; }
      caja.classList.add("is-missing");
      caja.setAttribute("data-missing-label", img.getAttribute("alt") || "Foto no disponible");
      img.style.visibility = "hidden";
    }, true);
  }

  /* ── Arranque ─────────────────────────────────────────────────────────── */
  function boot() {
    initImagenesRotas();
    renderBrand();
    renderHero();
    renderBenefits();
    renderAmbience();
    renderWhy();
    renderCatalog();
    renderReviews();
    renderFaq();
    renderLinks();
    renderSchema();
    initGallery();
    initSlideshow();
    initManifiesto();
    initShare();
    initMap();
    initMiniMapa();
    initMotion();
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
