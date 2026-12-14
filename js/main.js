/* ============================================================
   15 de diciembre · JavaScript principal
   Todo el comportamiento de la web vive aquí.
   ============================================================ */

(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Marca para saber si ya abrió la carta alguna vez */
  var CARTA_VISTA = "carta-abierta";

  function cartaYaAbierta() {
    try { return localStorage.getItem(CARTA_VISTA) === "1"; } catch (e) { return false; }
  }

  function recordarCarta() {
    try { localStorage.setItem(CARTA_VISTA, "1"); } catch (e) {}
  }

  function $(selector, context) {
    return (context || document).querySelector(selector);
  }

  function $$(selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  }

  /* ---------- Datos personales ---------- */
  function initNames() {
    $$("[data-name]").forEach(function (el) {
      el.textContent = CFG.nombre || "Amanda";
    });
    $$("[data-signature]").forEach(function (el) {
      el.textContent = CFG.firma || "Con todo mi amor.";
    });
    var year = $("[data-year]");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- Navegación móvil ---------- */
  function initNav() {
    var toggle = $(".nav-toggle");
    var nav = $("#primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    });

    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }

  /* ---------- Pétalos flotantes ---------- */
  function initPetals() {
    var layer = $(".petals");
    if (!layer || reduceMotion) return;

    var total = window.innerWidth < 600 ? 8 : 14;

    for (var i = 0; i < total; i++) {
      var petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = Math.random() * 100 + "%";
      petal.style.animationDuration = 14 + Math.random() * 14 + "s";
      petal.style.animationDelay = -Math.random() * 20 + "s";
      petal.style.width = 8 + Math.random() * 8 + "px";
      petal.style.height = 8 + Math.random() * 8 + "px";
      petal.style.opacity = (0.25 + Math.random() * 0.35).toFixed(2);
      layer.appendChild(petal);
    }
  }

  /* ---------- Aparición al hacer scroll ---------- */
  function initReveal() {
    var items = $$("[data-reveal]");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    /* La espera cuenta dentro de cada grupo: dos tarjetas hermanas se
       escalonan, pero una sección nueva vuelve a empezar desde cero. */
    items.forEach(function (item) {
      var group = item.parentNode ? $$("[data-reveal]", item.parentNode) : [];
      var position = group.indexOf(item);
      if (position < 0) position = 0;
      item.style.setProperty("--delay", Math.min(position, 5) * 100 + "ms");
      observer.observe(item);
    });
  }

  /* ---------- Contador al 15 de diciembre ---------- */
  var countdownTimer = null;

  function initCountdown() {
    if (countdownTimer) {
      window.clearInterval(countdownTimer);
      countdownTimer = null;
    }

    var root = $("[data-countdown]");
    if (!root) return;

    var base = new Date(CFG.fechaEspecial);
    if (isNaN(base.getTime())) return;

    var caption = $("[data-countdown-caption]");
    var cells = {
      days: $('[data-unit="days"]', root),
      hours: $('[data-unit="hours"]', root),
      minutes: $('[data-unit="minutes"]', root),
      seconds: $('[data-unit="seconds"]', root)
    };

    function nextTarget(now) {
      var target = new Date(now.getFullYear(), base.getMonth(), base.getDate(), 0, 0, 0);
      var endOfDay = new Date(target.getTime() + 24 * 60 * 60 * 1000);
      if (now >= endOfDay) {
        target = new Date(now.getFullYear() + 1, base.getMonth(), base.getDate(), 0, 0, 0);
        endOfDay = new Date(target.getTime() + 24 * 60 * 60 * 1000);
      }
      return { start: target, end: endOfDay };
    }

    function pad(value) {
      return String(value).padStart(2, "0");
    }

    function write(key, value) {
      var cell = cells[key];
      if (!cell || cell.textContent === value) return;

      cell.textContent = value;
      if (reduceMotion) return;

      cell.classList.remove("is-ticking");
      void cell.offsetWidth; /* reinicia la animación aunque el valor cambie rápido */
      cell.classList.add("is-ticking");
    }

    function tick() {
      var now = new Date();
      var range = nextTarget(now);
      var remaining = range.start - now;
      var isToday = now >= range.start && now < range.end;

      if (isToday) {
        write("days", "00");
        write("hours", "00");
        write("minutes", "00");
        write("seconds", "00");
        root.classList.add("is-today");
        if (caption && !caption.dataset.done) {
          caption.dataset.done = "true";
          caption.textContent = "Hoy es el día · Feliz cumpleaños";
        }
        return;
      }

      var seconds = Math.floor(remaining / 1000);
      write("days", pad(Math.floor(seconds / 86400)));
      write("hours", pad(Math.floor((seconds % 86400) / 3600)));
      write("minutes", pad(Math.floor((seconds % 3600) / 60)));
      write("seconds", pad(seconds % 60));
    }

    tick();
    countdownTimer = window.setInterval(tick, 1000);
  }

  /* ---------- Estadísticas del aniversario ---------- */
  function initAnniversaryStats() {
    var root = $("[data-anniversary-stats]");
    if (!root) return;

    var start = new Date(CFG.inicioRelacion);
    if (isNaN(start.getTime())) return;

    var now = new Date();
    var days = Math.max(0, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
    var years = Math.floor(days / 365.25);
    var months = Math.floor(days / 30.4375);

    var output = {
      dias: days.toLocaleString("es-ES"),
      anos: years,
      meses: months,
      horas: (days * 24).toLocaleString("es-ES")
    };

    Object.keys(output).forEach(function (key) {
      $$('[data-stat="' + key + '"]', root).forEach(function (el) {
        el.textContent = output[key];
      });
    });
  }

  /* ---------- Zona de botones de la cabecera ---------- */
  function headerTools(header) {
    var tools = $(".header-tools", header);
    if (tools) return tools;

    tools = document.createElement("div");
    tools.className = "header-tools";

    var brand = $(".brand", header);
    if (brand && brand.parentNode === header) header.insertBefore(tools, brand.nextSibling);
    else header.appendChild(tools);
    return tools;
  }

  /* ---------- Modo oscuro / claro ---------- */
  function initTheme() {
    var root = document.documentElement;
    var header = $(".site-header__inner");
    if (!header) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.innerHTML =
      '<svg class="theme-toggle__moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 14.2A8.4 8.4 0 0 1 9.8 4a7.6 7.6 0 1 0 10.2 10.2z"/></svg>' +
      '<svg class="theme-toggle__sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></svg>';

    headerTools(header).appendChild(button);

    function paint() {
      var dark = root.getAttribute("data-theme") === "dark";
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      button.setAttribute("title", dark ? "Modo claro" : "Modo oscuro");
    }

    button.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("tema", next); } catch (e) {}
      paint();
    });

    paint();
  }

  /* ---------- Música (un solo reproductor para toda la web) ----------
     El audio vive en el <body>, fuera de <main>, así que no se destruye
     cuando cambiamos de página. Por eso la canción sigue sonando. */
  var player = { audio: null, controls: [] };

  function ensureAudio() {
    if (player.audio) return player.audio;

    var audio = document.createElement("audio");
    audio.src = encodeURI(CFG.cancion);
    audio.loop = true;
    audio.preload = "metadata";
    audio.className = "site-audio";
    audio.setAttribute("aria-hidden", "true");
    document.body.appendChild(audio);

    ["play", "pause", "error", "loadedmetadata"].forEach(function (name) {
      audio.addEventListener(name, paintMusic);
    });

    /* Recuerda por dónde iba la canción: al recargar o abrir otra página
       el audio se crea de nuevo y vuelve al principio. */
    audio.addEventListener("loadedmetadata", function () {
      var saved = 0;
      try { saved = parseFloat(sessionStorage.getItem("cancion-segundo") || "0"); } catch (e) { saved = 0; }
      if (saved > 0 && isFinite(audio.duration) && saved < audio.duration - 1) {
        try { audio.currentTime = saved; } catch (e) {}
      }
    });

    audio.addEventListener("timeupdate", function () {
      try { sessionStorage.setItem("cancion-segundo", String(audio.currentTime)); } catch (e) {}
    });

    player.audio = audio;
    return audio;
  }

  function paintMusic() {
    var audio = player.audio;
    var failed = !audio || !!audio.error;
    var playing = !failed && !audio.paused;

    player.controls.forEach(function (paint) {
      paint(playing, failed);
    });
  }

  function toggleMusic() {
    var audio = ensureAudio();

    if (audio.paused) {
      var attempt = audio.play();
      if (attempt && attempt.catch) attempt.catch(function () { paintMusic(); });
    } else {
      audio.pause();
    }

    paintMusic();
  }

  function initMusic() {
    player.controls = [];
    if (!CFG.cancion) return;

    ensureAudio();

    /* Botón pequeño en la cabecera: vale en todas las páginas */
    var header = $(".site-header__inner");
    if (header) {
      var headerBtn = $(".music-toggle", header);
      if (!headerBtn) {
        headerBtn = document.createElement("button");
        headerBtn.type = "button";
        headerBtn.className = "theme-toggle music-toggle";
        headerBtn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>';
        headerTools(header).appendChild(headerBtn);
      }

      if (!headerBtn.dataset.ready) {
        headerBtn.dataset.ready = "1";
        headerBtn.addEventListener("click", toggleMusic);
      }

      player.controls.push(function (playing, failed) {
        headerBtn.hidden = failed;
        headerBtn.classList.toggle("is-playing", playing);
        headerBtn.setAttribute("aria-pressed", String(playing));
        headerBtn.setAttribute("aria-label", playing ? "Pausar la canción" : "Poner la canción");
        headerBtn.setAttribute("title", playing ? "Pausar la canción" : "Poner la canción");
      });
    }

    /* Botón grande de la portada */
    var root = $("[data-music]");
    var toggle = root ? $("[data-music-toggle]", root) : null;
    var label = root ? $("[data-music-label]", root) : null;

    if (root && toggle) {
      if (!toggle.dataset.ready) {
        toggle.dataset.ready = "1";
        toggle.addEventListener("click", toggleMusic);
      }

      player.controls.push(function (playing, failed) {
        root.hidden = failed;
        root.classList.toggle("is-playing", playing);
        toggle.setAttribute("aria-pressed", String(playing));
        toggle.setAttribute("aria-label", playing ? "Pausar la canción" : "Poner la canción");
        if (label) label.textContent = playing ? "Pausar la canción" : "Pon nuestra canción";
      });
    }

    paintMusic();
  }

  /* ---------- Cambio de página sin recargar (la música sigue) ---------- */
  function navigate(url, push) {
    return fetch(url.href, { credentials: "same-origin" })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.text();
      })
      .then(function (html) {
        var fresh = new DOMParser().parseFromString(html, "text/html");
        var nextMain = fresh.querySelector("main");
        var currentMain = document.querySelector("main");
        if (!nextMain || !currentMain) throw new Error("Sin <main>");

        currentMain.replaceWith(document.importNode(nextMain, true));
        document.title = fresh.title;

        var description = $('meta[name="description"]');
        var freshDescription = fresh.querySelector('meta[name="description"]');
        if (description && freshDescription) description.setAttribute("content", freshDescription.getAttribute("content"));

        closeNav(url.pathname);
        if (push) history.pushState({ pagina: url.pathname }, "", url.href);
        window.scrollTo(0, 0);
        startPage();
        paintMusic();
      });
  }

  function closeNav(pathname) {
    var nav = $("#primary-nav");
    var toggle = $(".nav-toggle");

    document.body.classList.remove("nav-open");
    if (nav) {
      nav.classList.remove("is-open");
      $$("a", nav).forEach(function (link) {
        var target = new URL(link.href, location.href);
        if (target.pathname === pathname) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    }
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function initRouter() {
    document.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      var link = event.target.closest ? event.target.closest("a") : null;
      if (!link) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;

      var url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      if (!/\.html$/i.test(url.pathname) && !/\/$/.test(url.pathname)) return;

      if (url.pathname === location.pathname && url.search === location.search) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        closeNav(url.pathname);
        return;
      }

      event.preventDefault();
      navigate(url, true).catch(function () {
        location.href = url.href;
      });
    });

    window.addEventListener("popstate", function () {
      navigate(new URL(location.href), false).catch(function () {
        location.reload();
      });
    });
  }

  /* ---------- Collage de fotos del aniversario ---------- */
  function initCollage() {
    var wall = $("[data-collage]");
    if (!wall || !Array.isArray(CFG.aniversarioFotos)) return;

    var tilts = [-3, 2.5, -2, 2, -2.5, 3];

    CFG.aniversarioFotos.forEach(function (item, index) {
      var figure = document.createElement("figure");
      figure.className = "polaroid";
      figure.style.setProperty("--tilt", tilts[index % tilts.length] + "deg");
      if (index % 3 === 1) figure.classList.add("polaroid--offset");
      if (index % 4 === 0) figure.classList.add("polaroid--tape");

      var frame = document.createElement("div");
      frame.className = "polaroid__photo";

      var img = document.createElement("img");
      img.src = item.src;
      img.alt = item.nota || "Recuerdo " + (index + 1);
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("load", function () {
        var ratio = img.naturalWidth / img.naturalHeight;
        frame.style.aspectRatio = Math.min(1.35, Math.max(0.75, ratio));
      });
      img.addEventListener("error", function () {
        figure.classList.add("is-missing");
        img.remove();
      });
      frame.appendChild(img);

      figure.appendChild(frame);

      if (item.nota) {
        var caption = document.createElement("figcaption");
        caption.textContent = item.nota;
        figure.appendChild(caption);
      }

      wall.appendChild(figure);
    });
  }

  /* ---------- Línea de tiempo ---------- */
  function initTimeline() {
    var list = $("#timeline");
    if (!list || !Array.isArray(CFG.historia)) return;

    CFG.historia.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "timeline__item";
      li.setAttribute("data-reveal", "");

      var date = document.createElement("span");
      date.className = "timeline__date";
      date.textContent = item.fecha || "";

      var title = document.createElement("h3");
      title.className = "timeline__title";
      title.textContent = item.titulo || "";

      var card = document.createElement("div");
      card.className = "timeline__card";
      var text = document.createElement("p");
      text.textContent = item.texto || "";
      card.appendChild(text);

      li.appendChild(date);
      li.appendChild(title);
      li.appendChild(card);
      list.appendChild(li);
    });
  }

  /* ---------- Galería y lightbox ---------- */
  function initGallery() {
    var grid = $("#gallery-grid");
    if (!grid) return;

    var items = Array.isArray(CFG.galeria) ? CFG.galeria : [];
    if (!items.length) return;

    items.forEach(function (item, index) {
      var figure = document.createElement("figure");
      figure.className = "gallery-item";
      figure.setAttribute("tabindex", "0");
      figure.setAttribute("role", "button");
      figure.setAttribute("aria-label", "Ampliar foto: " + (item.titulo || "recuerdo"));

      var img = document.createElement("img");
      img.src = item.src;
      img.alt = item.titulo || "Recuerdo";
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", function () {
        figure.classList.add("is-missing");
        img.remove();
      });

      var caption = document.createElement("figcaption");
      var strong = document.createElement("strong");
      strong.textContent = item.titulo || "";
      var span = document.createElement("span");
      span.textContent = item.nota || "";
      caption.appendChild(strong);
      caption.appendChild(span);

      figure.appendChild(img);
      figure.appendChild(caption);

      function open() { openLightbox(index); }
      figure.addEventListener("click", open);
      figure.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });

      grid.appendChild(figure);
    });

    initLightbox(items);
  }

  /* El visor vive fuera de <main>: si la página se cargó por navegación
     interna hay que crearlo, o el diálogo no existe. */
  function ensureLightbox() {
    var dialog = $("#lightbox");
    if (dialog) return dialog;

    dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.id = "lightbox";
    dialog.setAttribute("aria-label", "Visor de fotos");
    dialog.innerHTML =
      '<div class="lightbox__frame">' +
        '<img class="lightbox__img" alt="">' +
        '<div class="lightbox__bar">' +
          '<p class="lightbox__caption"></p>' +
          '<div class="lightbox__controls">' +
            '<button class="icon-btn" type="button" data-lightbox-prev aria-label="Foto anterior">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>' +
            '</button>' +
            '<button class="icon-btn" type="button" data-lightbox-next aria-label="Foto siguiente">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>' +
            '</button>' +
            '<button class="icon-btn" type="button" data-lightbox-close aria-label="Cerrar visor">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(dialog);
    return dialog;
  }

  var lightboxItems = [];
  var lightboxIndex = 0;

  function paintLightbox(dialog, index) {
    if (!dialog || !lightboxItems.length) return;

    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    var item = lightboxItems[lightboxIndex];
    var image = $(".lightbox__img", dialog);
    var caption = $(".lightbox__caption", dialog);

    if (image) {
      image.classList.remove("is-loaded");
      image.onload = image.onerror = function () { image.classList.add("is-loaded"); };
      image.src = item.src;
      image.alt = item.titulo || "Recuerdo";
      if (image.complete && image.naturalWidth) image.classList.add("is-loaded");
    }
    if (caption) {
      caption.textContent = (item.titulo || "Recuerdo") +
        (item.nota ? " · " + item.nota : "") +
        "  (" + (lightboxIndex + 1) + "/" + lightboxItems.length + ")";
    }
  }

  function initLightbox(items) {
    var dialog = ensureLightbox();
    if (!dialog || typeof dialog.showModal !== "function") return;

    lightboxItems = items;

    window.openLightbox = function (index) {
      paintLightbox(dialog, index);
      dialog.showModal();
    };

    /* Los botones se enlazan una sola vez, aunque se vuelva a la galería */
    if (dialog.dataset.ready === "1") return;
    dialog.dataset.ready = "1";

    $("[data-lightbox-prev]", dialog).addEventListener("click", function () { paintLightbox(dialog, lightboxIndex - 1); });
    $("[data-lightbox-next]", dialog).addEventListener("click", function () { paintLightbox(dialog, lightboxIndex + 1); });
    $("[data-lightbox-close]", dialog).addEventListener("click", function () { dialog.close(); });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") paintLightbox(dialog, lightboxIndex - 1);
      if (event.key === "ArrowRight") paintLightbox(dialog, lightboxIndex + 1);
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    /* En el móvil se pasa de foto deslizando el dedo */
    var inicioToque = null;

    dialog.addEventListener("touchstart", function (event) {
      if (event.touches.length !== 1) { inicioToque = null; return; }
      inicioToque = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });

    dialog.addEventListener("touchend", function (event) {
      if (!inicioToque || !event.changedTouches.length) return;

      var toque = event.changedTouches[0];
      var dx = toque.clientX - inicioToque.x;
      var dy = toque.clientY - inicioToque.y;
      inicioToque = null;

      /* Solo cuenta si el gesto es sobre todo horizontal */
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;

      paintLightbox(dialog, lightboxIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ---------- Cumpleaños: velas y confeti ---------- */
  function burstConfetti(total) {
    if (reduceMotion) return;

    /* La capa vive fuera de <main>: se crea si la página llegó por navegación interna. */
    var layer = $(".confetti-layer");
    if (!layer) {
      layer = document.createElement("div");
      layer.className = "confetti-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }

    var colors = ["#c97b84", "#e8b4b8", "#d9b26f", "#6f333c", "#f6e7d8", "#f3d9d5"];

    for (var i = 0; i < total; i++) {
      var piece = document.createElement("i");
      piece.style.left = Math.random() * 100 + "%";
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = 2.6 + Math.random() * 2.2 + "s";
      piece.style.animationDelay = Math.random() * 0.9 + "s";
      piece.style.width = 6 + Math.random() * 6 + "px";
      piece.style.height = 10 + Math.random() * 10 + "px";
      piece.style.setProperty("--drift", (Math.random() * 160 - 80).toFixed(0) + "px");
      layer.appendChild(piece);

      (function (node) {
        window.setTimeout(function () { node.remove(); }, 6000);
      })(piece);
    }
  }

  function initBirthday() {
    var cake = $("[data-cake]");
    var button = $("[data-blow]");
    var message = $("[data-birthday-message]");
    if (!cake || !button) return;

    button.addEventListener("click", function () {
      cake.classList.add("is-blown");
      burstConfetti(110);

      if (message) message.classList.add("is-visible");

      $$(".candle", cake).forEach(function (candle, index) {
        window.setTimeout(function () {
          candle.style.transform = "translateY(2px)";
        }, index * 90);
      });

      button.textContent = "¡Deseo pedido!";
      button.disabled = true;
      button.classList.add("is-done");

      var heading = $("[data-birthday-heading]");
      if (heading) heading.focus({ preventScroll: true });
    });

    if (message) message.setAttribute("aria-live", "polite");
  }

  /* ---------- Regalos ---------- */
  function initGifts() {
    var grid = $("#gift-grid");
    if (!grid || !Array.isArray(CFG.regalos)) return;

    CFG.regalos.forEach(function (gift) {
      var card = document.createElement("article");
      card.className = "gift";

      var tag = document.createElement("span");
      tag.className = "gift__tag";
      tag.textContent = "Para ti";

      var title = document.createElement("h3");
      title.className = "gift__title";
      title.textContent = gift.titulo || "";

      var reveal = document.createElement("div");
      reveal.className = "gift__reveal";
      var inner = document.createElement("div");
      var text = document.createElement("p");
      text.textContent = gift.texto || "";
      inner.appendChild(text);
      reveal.appendChild(inner);

      var toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "gift__toggle";
      toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML = '<span>Abrir</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

      toggle.addEventListener("click", function () {
        var open = card.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.querySelector("span").textContent = open ? "Cerrar" : "Abrir";
      });

      card.appendChild(tag);
      card.appendChild(title);
      card.appendChild(reveal);
      card.appendChild(toggle);
      grid.appendChild(card);
    });
  }

  /* Sube la página hasta la carta. Se calcula a mano porque la carta
     entra con una animación y el navegador mediría mal su posición. */
  function scrollToLetter(letter) {
    var top = 0;
    var node = letter;
    while (node) {
      top += node.offsetTop;
      node = node.offsetParent;
    }

    var header = $(".site-header");
    var gap = (header ? header.offsetHeight : 0) + 24;

    window.scrollTo({ top: Math.max(0, top - gap), behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* ---------- Carta ---------- */
  function initLetter() {
    var envelope = $("[data-envelope]");
    var letter = $("#letter");
    if (!envelope || !letter) return;

    var line = 0;

    var body = $("#letter-body");
    if (body && Array.isArray(CFG.carta)) {
      CFG.carta.forEach(function (paragraph) {
        var p = document.createElement("p");
        p.textContent = paragraph;
        p.style.setProperty("--i", line++);
        body.appendChild(p);
      });
    }

    var signature = $("[data-letter-signature]");
    if (signature) {
      signature.textContent = CFG.firma || "Con amor.";
      signature.style.setProperty("--i", line++);
    }

    var date = $("[data-letter-date]");
    if (date && CFG.fechaCarta) {
      date.textContent = CFG.fechaCarta;
      date.style.setProperty("--i", line++);
    }

    var hintInicial = $(".envelope__hint", envelope);
    if (hintInicial && cartaYaAbierta()) hintInicial.textContent = "Ábrela otra vez";

    envelope.addEventListener("click", function () {
      if (envelope.classList.contains("is-open")) return;
      recordarCarta();
      envelope.classList.add("is-open");
      envelope.setAttribute("aria-expanded", "true");
      envelope.setAttribute("aria-label", "Carta abierta");

      /* El sobre ya no hace nada: se apaga y el foco pasa a la carta */
      envelope.disabled = true;
      envelope.setAttribute("aria-disabled", "true");

      var hint = $(".envelope__hint", envelope);
      if (hint) hint.textContent = "";

      window.setTimeout(function () {
        letter.classList.add("is-open");
        scrollToLetter(letter);
        letter.setAttribute("tabindex", "-1");
        letter.focus({ preventScroll: true });
      }, reduceMotion ? 0 : 640);
    });
  }

  /* ---------- Saludo para la segunda visita ---------- */
  function initWelcome() {
    var welcome = $("[data-welcome]");
    if (!welcome) return;
    welcome.hidden = !cartaYaAbierta();
  }

  /* ---------- Contenido de la página ----------
     Se repite cada vez que se cambia de página sin recargar. */
  function startPage() {
    initNames();
    initWelcome();
    initCountdown();
    initMusic();
    initAnniversaryStats();
    initCollage();
    initTimeline();
    initGallery();
    initBirthday();
    initGifts();
    initLetter();
    /* Va al final: así también anima lo que crean las funciones anteriores */
    initReveal();
  }

  /* ---------- Arranque ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initTheme();
    initPetals();
    initRouter();
    startPage();
  });
})();
