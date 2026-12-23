/* =====================================================================
   GREEN 2.0 · Landing /green · Lógica
   Eventos dataLayer:
     cta_click {cta_location, cta_text}
     menu_view {dia} · menu_day_click {dia}
     fourvenues_view · video_play {video}
     form_start | form_step {step} | form_error {reason}
     generate_lead {lead_type, first_name, last_name, email, phone}
   ===================================================================== */
(function () {
  "use strict";
  var CFG = window.GREEN_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function dl(obj) { window.dataLayer = window.dataLayer || []; window.dataLayer.push(obj); }
  var hasEndpoint = CFG.sheetsEndpoint && CFG.sheetsEndpoint.indexOf('PEGA_AQUI') === -1;
  var IO = 'IntersectionObserver' in window;

  /* ---------- Atribución (UTM y click IDs, se conservan durante la sesión) ---------- */
  var ATTR = (function () {
    var p = new URLSearchParams(location.search), stored = {};
    try { stored = JSON.parse(sessionStorage.getItem('green_attr') || '{}'); } catch (e) {}
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'ttclid'].forEach(function (k) { if (p.get(k)) stored[k] = p.get(k); });
    stored.first_landing = stored.first_landing || location.href.split('#')[0];
    stored.referrer = stored.referrer || document.referrer || '(direct)';
    try { sessionStorage.setItem('green_attr', JSON.stringify(stored)); } catch (e) {}
    return stored;
  })();

  /* ---------- CTAs ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-cta]');
    if (el) dl({ event: 'cta_click', cta_location: el.getAttribute('data-cta'), cta_text: (el.textContent || '').trim().slice(0, 60) });
  });

  /* ---------- Día y noche: el tono del body sigue a la sección que cruza el centro de la pantalla ---------- */
  var navLinks = $$('#siteNav a');
  var NAV_OF = { menu: '#menu', eventos: '#eventos', cumpleanos: '#eventos', formulario: '#eventos', listas: '#listas' };
  if (IO) {
    var toneIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        document.body.setAttribute('data-tone', en.target.getAttribute('data-tone'));
        var target = NAV_OF[en.target.id] || '';
        navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === target); });
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    $$('[data-tone]:not(body)').forEach(function (s) { toneIO.observe(s); });
  }

  /* ---------- Vídeos: solo se cargan y reproducen en pantalla ---------- */
  var videos = $$('video');
  if (IO) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          var p = v.play(); if (p && p.catch) p.catch(function () {});
          if (!v._seen) { v._seen = true; dl({ event: 'video_play', video: (v.getAttribute('src') || '').split('/').pop() }); }
        } else v.pause();
      });
    }, { threshold: .5 });
    videos.forEach(function (v) { vio.observe(v); });
  }

  /* ---------- Menú del día: datos de reserva en el HTML, sustituidos por los de la hoja de Google ---------- */
  var DAYS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
  var NAMES = { lunes: 'Lunes', martes: 'Martes', miercoles: 'Miércoles', jueves: 'Jueves', viernes: 'Viernes' };
  var menu = {}, menuBody = $('#menuBody'), dayBtns = $$('#menuDays button');
  try { menu = JSON.parse($('#menuData').textContent); } catch (e) {}
  // Fin de semana: se enseña el lunes; entre semana, hoy
  var wd = new Date().getDay(), today = wd >= 1 && wd <= 5 ? DAYS[wd - 1] : null, current = today || 'lunes';
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML.replace(/"/g, '&quot;'); }
  function course(title, items) {
    if (!Array.isArray(items) || !items.length) return '';
    return '<div class="course"><h3>' + title + '</h3><ul>' + items.map(function (i) {
      var parts = String(i).split('|');
      return '<li>' + esc(parts[0].trim()) + (parts[1] ? ' <small>' + esc(parts[1].trim()) + '</small>' : '') + '</li>';
    }).join('') + '</ul></div>';
  }
  function renderMenu(day, animate) {
    current = day;
    var d = (menu.dias || {})[day] || {};
    var html = course('Primeros', d.primeros) + course('Segundos', d.segundos) + course('Postres', d.postres);
    if (!html) html = '<p class="carta__empty">El menú del ' + NAMES[day].toLowerCase() + ' se publica esa misma mañana. Llámanos al 656 48 50 99 y te lo contamos.</p>';
    dayBtns.forEach(function (b) {
      var on = b.getAttribute('data-day') === day;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.classList.toggle('is-today', b.getAttribute('data-day') === today);
      b.setAttribute('aria-label', NAMES[b.getAttribute('data-day')]);
    });
    function paint() { menuBody.innerHTML = html; menuBody.classList.remove('is-swapping'); }
    if (animate) { menuBody.classList.add('is-swapping'); setTimeout(paint, 180); } else paint();
    if (menu.precio) $('#menuPrice').textContent = menu.precio;
    if (menu.nota) $('#menuNote').textContent = menu.nota;
  }
  if (menuBody) {
    dayBtns.forEach(function (b) { b.addEventListener('click', function () { renderMenu(b.getAttribute('data-day'), true); dl({ event: 'menu_day_click', dia: b.getAttribute('data-day') }); }); });
    renderMenu(current);
    if (hasEndpoint) {
      fetch(CFG.sheetsEndpoint + '?menu=1').then(function (r) { return r.json(); }).then(function (data) {
        if (data && data.dias) { menu = data; renderMenu(current); }
      }).catch(function () { /* se queda el menú de reserva */ });
    }
    if (IO) {
      var mio = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { dl({ event: 'menu_view', dia: current }); mio.disconnect(); } }, { threshold: .4 });
      mio.observe(menuBody);
    }
  }

  /* ---------- Fourvenues: el script oficial se carga al acercarse a la sección ---------- */
  var fvBox = $('#fvBox');
  function loadFourvenues() {
    var s = document.createElement('script');
    s.src = 'https://www.fourvenues.com/assets/iframe/green/events';
    document.body.appendChild(s);
    dl({ event: 'fourvenues_view' });
  }
  // Embudo de listas y entradas: el widget avisa a la página de cada paso (view_item, add_to_cart,
  // begin_checkout, purchase…) con formato de comercio de GA4 y los datos del comprador. Se reenvía al
  // dataLayer como fv_<evento>: solo el aviso para GTM (el de Meta lo dispara Fourvenues) y una vez por evento.
  var fvSeen = {};
  window.addEventListener('message', function (e) {
    if (!/^https:\/\/([a-z0-9-]+\.)*fourvenues\.com$/.test(e.origin)) return;
    var d = e.data, o = d && d.eventObject;
    if (!d || d.key !== 'track' || !d.trackingTarget || d.trackingTarget.platform !== 'gtm') return;
    if (!o || typeof o !== 'object' || !/^[a-z_]{1,40}$/.test(o.event)) return;
    if (o.event_id) { var k = o.event + '|' + o.event_id; if (fvSeen[k]) return; fvSeen[k] = 1; }
    var ec = o.ecommerce && typeof o.ecommerce === 'object' ? o.ecommerce : {}, it = (ec.items || [])[0] || {};
    dl({ ecommerce: null });
    dl({ event: 'fv_' + o.event, fv_event: o.event, fv_event_id: o.event_id || '', fv_tipo: it.item_category || '', fv_evento: it.item_category5 || '',
      ecommerce: ec, user_data: o.user_data && typeof o.user_data === 'object' ? o.user_data : {} });
  });
  if (fvBox) {
    if (IO) {
      var fio = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { loadFourvenues(); fio.disconnect(); } }, { rootMargin: '600px 0px' });
      fio.observe(fvBox);
    } else loadFourvenues();
  }

  /* ---------- Aparición al hacer scroll ---------- */
  var revealEls = $$('.reveal');
  if (IO) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); rio.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    revealEls.forEach(function (el) { rio.observe(el); });
  } else revealEls.forEach(function (el) { el.classList.add('is-in'); });

  /* ---------- Movimiento ---------- */
  var MOTION = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hoy hay sesión: se marca el día con un ecualizador
  var todayNight = $('.night[data-dow="' + new Date().getDay() + '"]');
  if (todayNight) {
    todayNight.classList.add('is-today');
    todayNight.insertAdjacentHTML('beforeend', '<span class="night__hoy"><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>Hoy</span>');
  }

  // Marquesina: deriva sola y el scroll la empuja. Solo corre mientras está en pantalla.
  var ticker = $('.ticker');
  if (ticker && MOTION && IO) {
    var rows = $$('.ticker__row span', ticker), drift = 0, lastT = 0, running = false;
    var tick = function (t) {
      if (!running) return;
      drift += Math.min(t - (lastT || t), 50) * .04; lastT = t;
      var x = drift + window.scrollY * .35;
      rows.forEach(function (r, i) {
        var third = r.offsetWidth / 3, m = x % third; // el texto va repetido tres veces
        r.style.transform = 'translate3d(' + (i % 2 ? m - third : -m) + 'px,0,0)';
      });
      requestAnimationFrame(tick);
    };
    new IntersectionObserver(function (e) {
      running = e[0].isIntersecting; lastT = 0;
      if (running) requestAnimationFrame(tick);
    }).observe(ticker);
  }

  // Recorrido por los espacios: foto activa, segmentos y flechas
  var track = $('.tour__track');
  if (track) {
    var slides = $$('.tour__slide', track), dots = $$('.tour__dots i');
    var setSlide = function (i) {
      slides.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
    };
    setSlide(0);
    if (IO) {
      var tio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) setSlide(slides.indexOf(en.target)); });
      }, { root: track, threshold: .6 });
      slides.forEach(function (s) { tio.observe(s); });
    } else slides.forEach(function (s) { s.classList.add('is-on'); });
    var stepW = function () { return slides[1].offsetLeft - slides[0].offsetLeft; };
    $$('.tour__btn').forEach(function (b) {
      b.addEventListener('click', function () { track.scrollBy({ left: b.getAttribute('data-dir') * stepW(), behavior: MOTION ? 'smooth' : 'auto' }); });
    });
    autoRotate(track, slides, $('#tour'));
  }
  var reels = $('.rail--reels');
  if (reels) autoRotate(reels, $$('.reel', reels), reels);

  // Rotación automática: cada 5 s pasa al siguiente y, al llegar al final, vuelve al principio.
  // Se para fuera de pantalla y con el ratón encima; si la persona la toca, espera 10 s antes de seguir.
  function autoRotate(track, items, holder) {
    if (!MOTION || !IO || items.length < 2) return;
    var auto = null, held = false, visible = false, wait = null;
    var stop = function () { clearInterval(auto); auto = null; };
    var start = function () {
      if (auto || held || !visible) return;
      auto = setInterval(function () {
        var end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
        track.scrollTo({ left: end ? 0 : track.scrollLeft + (items[1].offsetLeft - items[0].offsetLeft), behavior: 'smooth' });
      }, 5000);
    };
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) start(); else stop(); }, { threshold: .4 }).observe(track);
    holder.addEventListener('pointerdown', function () {
      held = true; stop(); clearTimeout(wait);
      wait = setTimeout(function () { held = false; start(); }, 10000);
    });
    track.addEventListener('mouseenter', stop);
    track.addEventListener('mouseleave', start);
  }

  /* ---------- Eventos: cartas que giran. Nombres, precios y viñetas salen de las .offer ocultas ---------- */
  var evBox = $('#evStage');
  if (evBox) {
    var evOffers = function (field) {
      return $$('.offer[data-group="evento"][data-field="' + field + '"]').map(function (o) {
        return {
          name: $('.offer__name', o).textContent.trim(), price: o.getAttribute('data-price') || $('.offer__price', o).textContent.trim(),
          desc: $('p', o).textContent.trim(), img: o.getAttribute('data-img'), points: (o.getAttribute('data-points') || '').split('|')
        };
      });
    };
    evBox.innerHTML = '<div class="evC">' + evOffers('propuesta').map(function (f) {
      return '<div class="flip"><div class="flip__in"><button type="button" class="flip__f" aria-expanded="false"><img src="' + esc(f.img) + '" alt="" loading="lazy"><b>' + esc(f.name) + '</b><span>' + esc(f.price) + '</span><i aria-hidden="true">+</i></button>' +
        '<div class="flip__b"><b>' + esc(f.name) + '</b><span class="flip__p">' + esc(f.price) + ' por persona</span><ul>' + f.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div></div></div>';
    }).join('') + '</div><p class="offers__title">Bebida</p><div class="evC__drinks">' + evOffers('complemento').map(function (d) {
      return '<div><b>' + esc(d.name) + '</b><span>' + esc(d.price) + '</span><p>' + esc(d.desc) + '</p></div>';
    }).join('') + '</div>';
    // Con ratón gira sola al pasar el cursor (CSS). En táctil no hay cursor: gira al tocarla.
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    evBox.addEventListener('click', function (e) {
      var fl = e.target.closest('.flip');
      if (!fl || canHover.matches) return;
      $('.flip__f', fl).setAttribute('aria-expanded', fl.classList.toggle('is-on'));
    });
  }

  /* ---------- Formulario ---------- */
  var form = $('#leadForm');
  if (!form) return;
  var selPers = $('#f-personas'), selMom = $('#f-momento'), selProp = $('#f-propuesta'), selComp = $('#f-complemento');
  var LATER = 'Lo decido más adelante';
  // Los desplegables cambian según sea cumpleaños o evento. Propuesta y complemento se leen de las
  // tarjetas .offer de la página (una sola fuente de nombres y precios).
  var GROUPS = {
    evento: {
      labels: ['Formato de catering', 'Servicio de bebida'],
      personas: ['15 a 30', '30 a 50', '50 a 100', 'Más de 100'],
      momento: ['Mañana', 'Mediodía', 'Tarde', 'Noche'],
      extra: ['Solo bebida, sin catering']
    },
    cumple: {
      labels: ['Pack de cumpleaños', '¿Añadimos algo?'],
      personas: ['10 a 15', '15 a 30', '30 a 50', '50 a 100', 'Más de 100'],
      momento: ['Jueves tarde', 'Jueves noche', 'Viernes tarde', 'Viernes noche', 'Sábado tarde', 'Sábado noche', 'Otro día'],
      extra: []
    }
  };
  function groupOf(tipo) { return tipo === 'Cumpleaños' ? 'cumple' : 'evento'; }
  function offers(group, field) {
    return $$('.offer[data-group="' + group + '"][data-field="' + field + '"]').map(function (o) {
      var name = $('.offer__name', o).textContent.trim(), price = o.getAttribute('data-price');
      return { value: name, text: name + (price ? ' · ' + price : '') };
    });
  }
  function fill(select, list, placeholder) {
    var prev = select.value;
    select.innerHTML = '<option value="">' + esc(placeholder) + '</option>' + list.map(function (i) {
      var o = typeof i === 'string' ? { value: i, text: i } : i;
      return '<option value="' + esc(o.value) + '">' + esc(o.text) + '</option>';
    }).join('');
    if (prev && $$('option', select).some(function (o) { return o.value === prev; })) select.value = prev;
  }
  var currentGroup = null;
  function syncTipo() {
    var checked = $('input[name="tipo_evento"]:checked', form), tipo = checked ? checked.value : '';
    var key = groupOf(tipo), g = GROUPS[key];
    $('#wrap-empresa').hidden = !(tipo === 'Evento de empresa' || tipo === 'Evento de marca');
    if (key === currentGroup) return;
    currentGroup = key;
    [selPers, selMom, selProp, selComp].forEach(function (s) { s.value = ''; });
    $('#l-propuesta').textContent = g.labels[0];
    $('#l-complemento').textContent = g.labels[1];
    fill(selPers, g.personas.map(function (p) { return p + ' personas'; }), 'Elige…');
    fill(selMom, g.momento, 'Elige…');
    fill(selProp, offers(key, 'propuesta').concat(g.extra, [LATER]), 'Elige…');
    fill(selComp, offers(key, 'complemento').concat(key === 'cumple' ? ['Nada más'] : [], [LATER]), 'Elige…');
  }
  $$('input[name="tipo_evento"]', form).forEach(function (r) { r.addEventListener('change', syncTipo); });

  // Preselección desde los botones de la página
  // (delegado en document: los botones de la sección de eventos se pintan después)
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-select-tipo]');
    if (!el) return;
    var r = $('input[name="tipo_evento"][value="' + el.getAttribute('data-select-tipo') + '"]', form);
    if (r) { r.checked = true; syncTipo(); }
    [['propuesta', selProp], ['complemento', selComp], ['personas', selPers]].forEach(function (p) {
      var v = el.getAttribute('data-select-' + p[0]);
      if (v) p[1].value = v;
    });
  });

  var fecha = $('#f-fecha', form), now = new Date();
  fecha.min = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');

  var steps = $$('.form__step', form), step = 0, started = false;
  var bar = $('.form__bar i', form), label = $('#formStepLabel', form), errBox = $('#formError', form), submitBtn = $('#formSubmit', form);
  function showStep(i) {
    step = i;
    steps.forEach(function (s, idx) { s.hidden = idx !== i; });
    bar.style.width = ((i + 1) / steps.length * 100) + '%';
    label.textContent = 'Paso ' + (i + 1) + ' de ' + steps.length;
    if (i > 0) { var first = steps[i].querySelector('input, select'); if (first) first.focus({ preventScroll: true }); }
  }
  function setError(field, msg) {
    var wrap = field.closest('.field'); if (!wrap) return;
    var err = wrap.querySelector('.err');
    wrap.classList.toggle('has-error', !!msg);
    if (msg) { field.setAttribute('aria-invalid', 'true'); if (err) err.textContent = msg; } else field.removeAttribute('aria-invalid');
  }
  function validateStep(i) {
    var ok = true, radiosDone = false;
    $$('input, select, textarea', steps[i]).forEach(function (f) {
      if (f.closest('[hidden]') && f.closest('[hidden]') !== steps[i]) return;
      var msg = '';
      if (f.type === 'radio') {
        if (radiosDone) return; radiosDone = true;
        if (!$('input[name="' + f.name + '"]:checked', form)) msg = 'Elige qué celebras.';
      } else if (f.type === 'checkbox') { if (f.required && !f.checked) msg = 'Necesitamos tu consentimiento para enviarte la propuesta.'; }
      else if (f.required && !f.value.trim()) msg = 'Este campo es obligatorio.';
      else if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.value)) msg = 'Revisa el email, parece incorrecto.';
      else if (f.type === 'tel' && f.value.replace(/\D/g, '').length < 9) msg = 'Escribe un teléfono de 9 cifras.';
      else if (f.type === 'date' && f.value < f.min) msg = 'La fecha no puede ser anterior a hoy.';
      setError(f, msg);
      if (msg) ok = false;
    });
    if (!ok) { var bad = $('.has-error input, .has-error select', steps[i]); if (bad) bad.focus(); }
    return ok;
  }

  form.addEventListener('focusin', function () { if (!started) { started = true; dl({ event: 'form_start', landing: CFG.landing }); } });
  $$('input, select, textarea', form).forEach(function (f) {
    f.addEventListener('input', function () { if (f.closest('.has-error')) setError(f, ''); });
  });
  $$('[data-next]', form).forEach(function (b) {
    b.addEventListener('click', function () { if (!validateStep(step)) return; dl({ event: 'form_step', step: step + 2, landing: CFG.landing }); showStep(step + 1); });
  });
  $$('[data-prev]', form).forEach(function (b) { b.addEventListener('click', function () { showStep(step - 1); }); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateStep(step)) return;
    if ($('.hp input', form).value) return; // honeypot

    var fd = new FormData(form);
    if ($('#wrap-empresa').hidden) fd.set('empresa', '');
    fd.set('categoria', groupOf(fd.get('tipo_evento')) === 'cumple' ? 'Cumpleaños' : 'Eventos');
    Object.keys(ATTR).forEach(function (k) { fd.set(k, ATTR[k]); });
    fd.set('landing', CFG.landing || '');
    fd.set('page_url', location.href.split('#')[0]);
    fd.set('timestamp', new Date().toISOString());
    fd.set('user_agent', navigator.userAgent);

    submitBtn.disabled = true;
    var oldText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando…';
    errBox.classList.remove('is-visible');

    function success() {
      dl({ event: 'generate_lead', lead_type: fd.get('categoria'), first_name: fd.get('nombre'), last_name: fd.get('apellidos'), email: fd.get('email'), phone: fd.get('telefono') });
      form.hidden = true;
      var ok = $('#formSuccess');
      $('#successTipo', ok).textContent = fd.get('categoria') === 'Cumpleaños' ? 'cumpleaños' : 'eventos';
      ok.hidden = false; ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(function () { confettiFrom(ok, 60); }, 450);
    }
    function fail(reason) { dl({ event: 'form_error', reason: reason }); submitBtn.disabled = false; submitBtn.textContent = oldText; errBox.classList.add('is-visible'); }
    if (!hasEndpoint) {
      console.warn('[Green] sheetsEndpoint sin configurar: el lead no se ha enviado.');
      setTimeout(success, 500);
      return;
    }
    // Sin no-cors: se lee la respuesta del script y solo se da por recibido si confirma que guardó el lead
    fetch(CFG.sheetsEndpoint, { method: 'POST', body: fd }).then(function (r) { return r.json(); })
      .then(function (d) { if (d && d.ok) success(); else fail((d && d.error) || 'server'); })
      .catch(function () { fail('network'); });
  });

  syncTipo();
  showStep(0);
})();
