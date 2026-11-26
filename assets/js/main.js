(function () {
  'use strict';

  /* =========================================================
     Año dinámico en footer
     ========================================================= */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     Anti-spam: marca de tiempo de carga de página.
     Un bot que envía el formulario en menos de 1.5s de cargada
     la página, o que llena el campo honeypot, se descarta en
     silencio (sin alertar al script automatizado).
     ========================================================= */
  var PAGE_LOADED_AT = Date.now();
  var MIN_FILL_TIME_MS = 1500;

  /* =========================================================
     Menú móvil a pantalla completa
     ========================================================= */
  var menuToggle = document.getElementById('menuToggle');
  var menuOverlay = document.getElementById('menuOverlay');
  var body = document.body;

  function openMenu() {
    menuOverlay.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Cerrar menú');
    body.style.overflow = 'hidden';
  }
  function closeMenu() {
    menuOverlay.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    body.style.overflow = '';
  }
  if (menuToggle && menuOverlay) {
    menuToggle.addEventListener('click', function () {
      var isOpen = menuOverlay.classList.contains('is-open');
      if (isOpen) { closeMenu(); } else { openMenu(); }
    });
    menuOverlay.querySelectorAll('[data-link]').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* =========================================================
     Acordeones (servicios + FAQ)
     ========================================================= */
  document.querySelectorAll('.accordion').forEach(function (accordion) {
    var exclusive = !accordion.classList.contains('accordion--faq') ? false : false; // all allow independent toggle
    accordion.querySelectorAll('.accordion__item').forEach(function (item) {
      var trigger = item.querySelector('.accordion__trigger');
      trigger.addEventListener('click', function () {
        var willOpen = !item.classList.contains('is-open');

        // Dentro del mismo acordeón, cerrar los otros abiertos (comportamiento tipo "menu" de servicios)
        if (accordion.id === 'servicesAccordion') {
          accordion.querySelectorAll('.accordion__item').forEach(function (other) {
            if (other !== item) {
              other.classList.remove('is-open');
              other.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
            }
          });
        }

        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });
    });
  });

  /* =========================================================
     Manifiesto: revelado de texto palabra por palabra al hacer scroll
     ========================================================= */
  var manifestoEl = document.getElementById('manifestoText');
  if (manifestoEl) {
    var rawText = manifestoEl.textContent.trim();
    var words = rawText.split(/\s+/);
    manifestoEl.innerHTML = words.map(function (w) {
      return '<span class="word">' + w + '</span>';
    }).join(' ');

    var wordEls = Array.prototype.slice.call(manifestoEl.querySelectorAll('.word'));

    function updateManifesto() {
      var rect = manifestoEl.getBoundingClientRect();
      var vh = window.innerHeight;
      // progreso 0 -> 1 según cuánto ha avanzado el bloque por la ventana
      var start = vh * 0.85;
      var end = vh * 0.25;
      var total = rect.top - end;
      var range = start - end;
      var raw = 1 - (rect.top - end) / range;
      var progress = Math.max(0, Math.min(1, raw));
      var litCount = Math.round(progress * wordEls.length);
      wordEls.forEach(function (el, i) {
        el.classList.toggle('is-lit', i < litCount);
      });
    }

    var manifestoTicking = false;
    function onScrollManifesto() {
      if (!manifestoTicking) {
        manifestoTicking = true;
        requestAnimationFrame(function () {
          updateManifesto();
          manifestoTicking = false;
        });
      }
    }
    window.addEventListener('scroll', onScrollManifesto, { passive: true });
    window.addEventListener('resize', onScrollManifesto);
    updateManifesto();
  }

  /* =========================================================
     Carrusel horizontal de servicios destacados
     ========================================================= */
  var track = document.getElementById('carouselTrack');
  var prevBtn = document.getElementById('carPrev');
  var nextBtn = document.getElementById('carNext');
  if (track && prevBtn && nextBtn) {
    function scrollAmount() {
      var card = track.querySelector('.carousel__card');
      return card ? card.getBoundingClientRect().width + 18 : 300;
    }
    prevBtn.addEventListener('click', function () {
      track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', function () {
      track.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });
  }

  /* =========================================================
     Slider interactivo Antes / Después
     ========================================================= */
  var baSlider = document.getElementById('baSlider');
  var baFrame = baSlider ? baSlider.querySelector('.ba-slider__frame') : null;
  var baBeforeWrap = document.getElementById('baBeforeWrap');
  var baHandle = document.getElementById('baHandle');
  var baBeforeImg = baBeforeWrap ? baBeforeWrap.querySelector('.ba-slider__img--before') : null;

  if (baFrame && baBeforeWrap && baHandle) {
    var dragging = false;

    function syncBeforeImgWidth() {
      // la imagen "before" interna debe medir el ancho completo del frame,
      // no el del wrapper recortado, para que no se deforme al mover el handle.
      var frameWidth = baFrame.getBoundingClientRect().width;
      baBeforeImg.style.width = frameWidth + 'px';
    }

    function setPosition(percent) {
      percent = Math.max(0, Math.min(100, percent));
      baBeforeWrap.style.width = percent + '%';
      baHandle.style.left = percent + '%';
    }

    function percentFromClientX(clientX) {
      var rect = baFrame.getBoundingClientRect();
      var x = clientX - rect.left;
      return (x / rect.width) * 100;
    }

    function onMove(clientX) {
      setPosition(percentFromClientX(clientX));
    }

    baFrame.addEventListener('pointerdown', function (e) {
      dragging = true;
      baFrame.setPointerCapture(e.pointerId);
      onMove(e.clientX);
    });
    baFrame.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      onMove(e.clientX);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (evt) {
      baFrame.addEventListener(evt, function () { dragging = false; });
    });

    // Click directo sobre el frame (sin necesidad de arrastrar primero)
    baFrame.addEventListener('click', function (e) {
      onMove(e.clientX);
    });

    // Teclado: cuando el handle tiene foco, flechas izquierda/derecha
    baHandle.setAttribute('tabindex', '0');
    baHandle.setAttribute('role', 'slider');
    baHandle.setAttribute('aria-label', 'Comparar antes y después, usa las flechas para deslizar');
    baHandle.setAttribute('aria-valuemin', '0');
    baHandle.setAttribute('aria-valuemax', '100');
    baHandle.addEventListener('keydown', function (e) {
      var current = parseFloat(baBeforeWrap.style.width) || 62;
      if (e.key === 'ArrowLeft') { setPosition(current - 5); e.preventDefault(); }
      if (e.key === 'ArrowRight') { setPosition(current + 5); e.preventDefault(); }
    });

    window.addEventListener('resize', syncBeforeImgWidth);
    syncBeforeImgWidth();
    setPosition(62);
  }

  /* =========================================================
     Formulario de reserva: validación + modal de confirmación
     ========================================================= */
  var form = document.getElementById('bookingForm');
  var modalBackdrop = document.getElementById('modalBackdrop');
  var modalSummary = document.getElementById('modalSummary');
  var modalClose = document.getElementById('modalClose');
  var modalOk = document.getElementById('modalOk');
  var modalWhatsapp = document.getElementById('modalWhatsapp');
  var WHATSAPP_NUMBER = '573222006431'; // Motolavado Stiven

  function fieldValid(field) {
    if (!field.hasAttribute('required')) return true;
    if (field.type === 'email') {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
    }
    if (field.type === 'tel') {
      return field.value.replace(/\D/g, '').length >= 7;
    }
    return field.value.trim().length > 0;
  }

  function validateForm() {
    var ok = true;
    form.querySelectorAll('.form-row').forEach(function (row) {
      var field = row.querySelector('input, select, textarea');
      if (!field) return;
      var valid = fieldValid(field);
      row.classList.toggle('has-error', !valid);
      if (!valid) ok = false;
    });
    return ok;
  }

  if (form) {
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        var row = field.closest('.form-row');
        if (row && row.classList.contains('has-error') && fieldValid(field)) {
          row.classList.remove('has-error');
        }
      });
      field.addEventListener('blur', function () {
        var row = field.closest('.form-row');
        if (row && field.hasAttribute('required')) {
          row.classList.toggle('has-error', !fieldValid(field));
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Anti-spam silencioso: honeypot lleno o envío demasiado rápido = bot.
      // No se muestra ningún aviso (para no darle pistas a un script automatizado).
      var honeypot = form.fwebsite ? form.fwebsite.value : '';
      var fillTime = Date.now() - PAGE_LOADED_AT;
      if (honeypot || fillTime < MIN_FILL_TIME_MS) {
        form.reset();
        return;
      }

      if (!validateForm()) {
        var firstError = form.querySelector('.has-error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      var data = {
        nombre: form.fname.value.trim(),
        telefono: form.fphone.value.trim(),
        correo: form.femail.value.trim(),
        moto: form.fmoto.value.trim(),
        fecha: form.fdate.value,
        servicio: form.fservice.value,
        notas: form.fnotes.value.trim()
      };

      var fechaLegible = data.fecha
        ? new Date(data.fecha + 'T00:00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })
        : '';

      modalSummary.innerHTML =
        '<div><dt>Nombre</dt><dd>' + escapeHtml(data.nombre) + '</dd></div>' +
        '<div><dt>Teléfono</dt><dd>' + escapeHtml(data.telefono) + '</dd></div>' +
        '<div><dt>Moto</dt><dd>' + escapeHtml(data.moto) + '</dd></div>' +
        '<div><dt>Fecha</dt><dd>' + escapeHtml(fechaLegible) + '</dd></div>' +
        '<div><dt>Servicio</dt><dd>' + escapeHtml(data.servicio) + '</dd></div>';

      // Construye el mensaje y abre WhatsApp directo al número del negocio.
      var lines = [
        'Hola, quiero agendar un lavado 🏍️',
        'Nombre: ' + data.nombre,
        'Teléfono: ' + data.telefono,
        'Moto: ' + data.moto,
        'Fecha preferida: ' + (fechaLegible || data.fecha),
        'Servicio: ' + data.servicio
      ];
      if (data.notas) lines.push('Notas: ' + data.notas);
      var waText = encodeURIComponent(lines.join('\n'));
      var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + waText;

      if (modalWhatsapp) modalWhatsapp.href = waUrl;
      modalBackdrop.classList.add('is-open');

      // Abre WhatsApp automáticamente (gesto directo del usuario al enviar el formulario).
      window.open(waUrl, '_blank', 'noopener');

      form.reset();
    });
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOk) modalOk.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('is-open')) closeModal();
  });

})();
