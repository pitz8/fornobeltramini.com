/* Forno Pasticceria Beltramini — script del sito (nessuna dipendenza) */
(function () {
  "use strict";
  var d = document;
  var html = d.documentElement;
  html.classList.add("js");
  var motion = html.classList.contains("anim"); // false se l'utente preferisce meno movimento
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- Menu mobile ---------------- */
  var toggle = d.querySelector(".nav-toggle");
  var nav = d.getElementById("site-nav");
  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    d.body.classList.toggle("nav-open", open);
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setNav(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
  }

  /* ---------------- Transizione al cambio pagina ---------------- */
  if (motion) {
    d.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || /^(tel|mailto|javascript):/i.test(href)) return;
      var url = new URL(a.href, window.location.href);
      if (url.protocol !== window.location.protocol || url.host !== window.location.host) return;
      // ancora nella stessa pagina: scroll normale
      if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
      e.preventDefault();
      setNav(false);
      html.classList.add("is-leaving");
      window.setTimeout(function () { window.location.href = a.href; }, 440);
    });
    // Torna indietro dalla cache del browser: togli la tendina
    window.addEventListener("pageshow", function (e) {
      if (e.persisted) html.classList.remove("is-leaving");
    });
  }

  /* ---------------- Comparsa allo scroll (con effetto a cascata) ---------------- */
  var revealEls = d.querySelectorAll(".reveal, .reveal-img, .timeline__item");
  // ritardo progressivo tra elementi fratelli
  revealEls.forEach(function (el) {
    if (!el.parentElement || el.classList.contains("timeline__item")) return;
    var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
      return c.classList.contains("reveal") || c.classList.contains("reveal-img");
    });
    var idx = siblings.indexOf(el);
    if (idx > 0) el.style.setProperty("--delay", Math.min(idx, 5) * 0.09 + "s");
  });
  d.querySelectorAll(".reveal-img").forEach(function (el) {
    el.addEventListener("transitionend", function (e) {
      if (e.propertyName === "clip-path" && el.classList.contains("is-in")) el.classList.add("is-done");
    });
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
    d.querySelectorAll(".section-head").forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------------- Numeri che contano ---------------- */
  var counters = d.querySelectorAll("[data-count]");
  if (motion && counters.length && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        cio.unobserve(el);
        var target = parseFloat(el.getAttribute("data-count"));
        var suffix = el.getAttribute("data-suffix") || "";
        var start = null;
        var dur = 1600;
        function step(t) {
          if (start === null) start = t;
          var p = Math.min((t - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 4);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) window.requestAnimationFrame(step);
        }
        el.textContent = "0" + suffix;
        window.requestAnimationFrame(step);
        // rete di sicurezza: valore finale comunque garantito
        window.setTimeout(function () { el.textContent = target + suffix; }, dur + 400);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------------- Scroll: header, barra di avanzamento, parallasse, timeline ---------------- */
  var header = d.querySelector(".site-header");
  var progress = d.querySelector(".progress");
  var parallax = Array.prototype.slice.call(d.querySelectorAll("[data-speed]"));
  var timelines = Array.prototype.slice.call(d.querySelectorAll(".timeline"));
  var lastY = window.scrollY;
  var ticking = false;

  function onFrame() {
    ticking = false;
    var y = window.scrollY;
    var vh = window.innerHeight;

    if (header) {
      header.classList.toggle("is-scrolled", y > 8);
      var goingDown = y > lastY + 4;
      var goingUp = y < lastY - 4;
      if (goingDown && y > 420 && !d.body.classList.contains("nav-open")) header.classList.add("is-hidden");
      else if (goingUp || y < 420) header.classList.remove("is-hidden");
    }
    lastY = y;

    if (progress) {
      var max = d.documentElement.scrollHeight - vh;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    }

    if (motion && window.innerWidth > 760) {
      parallax.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var center = r.top + r.height / 2 - vh / 2;
        var speed = parseFloat(el.getAttribute("data-speed")) || 0;
        var offset = Math.max(-70, Math.min(70, center * speed));
        el.style.translate = "0 " + offset.toFixed(1) + "px";
      });
    }

    timelines.forEach(function (tl) {
      var r = tl.getBoundingClientRect();
      var p = (vh * 0.6 - r.top) / r.height;
      tl.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3));
    });
  }
  function requestFrame() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onFrame); }
  }
  window.addEventListener("scroll", requestFrame, { passive: true });
  window.addEventListener("resize", requestFrame);
  onFrame();

  /* ---------------- Profondità nella hero al movimento del mouse ---------------- */
  var hero = d.querySelector("[data-depth-scene]");
  if (hero && motion && finePointer) {
    var tx = 0, ty = 0, cx = 0, cy = 0, running = false;
    function loop() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      hero.style.setProperty("--mx", cx.toFixed(3));
      hero.style.setProperty("--my", cy.toFixed(3));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) window.requestAnimationFrame(loop);
      else running = false;
    }
    function kick() { if (!running) { running = true; window.requestAnimationFrame(loop); } }
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      kick();
    });
    hero.addEventListener("pointerleave", function () { tx = 0; ty = 0; kick(); });
  }

  /* ---------------- Anno nel footer ---------------- */
  d.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------------- Giorno di oggi nella tabella orari (0 = domenica) ---------------- */
  var today = String(new Date().getDay());
  d.querySelectorAll('[data-day="' + today + '"]').forEach(function (row) { row.classList.add("is-today"); });

  /* ---------------- Mappa Google caricata solo al click ---------------- */
  d.querySelectorAll("[data-map-src]").forEach(function (box) {
    var btn = box.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var iframe = d.createElement("iframe");
      iframe.src = box.getAttribute("data-map-src");
      iframe.title = box.getAttribute("data-map-title") || "Mappa";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.allowFullscreen = true;
      box.innerHTML = "";
      box.appendChild(iframe);
    });
  });

  /* ---------------- Form contatti (Formspree) ---------------- */
  d.querySelectorAll("form[data-contact]").forEach(function (form) {
    var status = form.querySelector(".form__status");
    var bizBlock = form.querySelector("[data-only='azienda']");
    var subject = form.querySelector("input[name='_subject']");
    var submit = form.querySelector("button[type='submit']");

    function isBusiness() {
      var checked = form.querySelector("input[name='tipo_cliente']:checked");
      return !!checked && checked.value === "azienda";
    }
    function sync() {
      var biz = isBusiness();
      if (bizBlock) {
        bizBlock.hidden = !biz;
        bizBlock.querySelectorAll("[data-required]").forEach(function (input) { input.required = biz; });
      }
      if (subject) subject.value = biz ? form.getAttribute("data-subject-azienda") : form.getAttribute("data-subject-privato");
    }

    var params = new URLSearchParams(window.location.search);
    var wanted = params.get("tipo") || form.getAttribute("data-default");
    if (wanted) {
      var radio = form.querySelector("input[name='tipo_cliente'][value='" + wanted + "']");
      if (radio) radio.checked = true;
    }
    form.querySelectorAll("input[name='tipo_cliente']").forEach(function (r) { r.addEventListener("change", sync); });
    sync();

    function show(kind, text) {
      if (!status) return;
      status.className = "form__status is-" + kind;
      status.textContent = text;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (form.action.indexOf("YOUR_FORM_ID") !== -1) {
        show("info", form.getAttribute("data-msg-setup"));
        return;
      }
      submit.disabled = true;
      show("info", form.getAttribute("data-msg-sending"));
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          form.reset();
          sync();
          show("ok", form.getAttribute("data-msg-success"));
        })
        .catch(function () { show("error", form.getAttribute("data-msg-error")); })
        .finally(function () { submit.disabled = false; });
    });
  });
})();
