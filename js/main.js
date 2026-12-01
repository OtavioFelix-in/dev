(function () {
  "use strict";

  // ---- Transição suave entre páginas ----
  requestAnimationFrame(function () {
    document.body.classList.add("page-loaded");
  });

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href) return;
    if (a.target === "_blank" || a.hasAttribute("download")) return;
    if (href.charAt(0) === "#") return;
    if (/^(https?:)?\/\//.test(href) || href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0) return;
    if (href.slice(-5) !== ".html") return;

    e.preventDefault();
    document.body.classList.remove("page-loaded");
    document.body.classList.add("page-leaving");
    setTimeout(function () {
      window.location.href = href;
    }, 180);
  });

  // ---- Tema claro/escuro (persistido em localStorage) ----
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var STORAGE_KEY = "of-theme";

  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      /* localStorage indisponível — segue sem persistir */
    }
  }

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.setAttribute("data-theme", "dark");
    }
  }

  var stored = getStoredTheme();
  if (stored) {
    applyTheme(stored);
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      var next = current === "light" ? "dark" : "light";
      applyTheme(next);
      setStoredTheme(next);
    });
  }

  // ---- Idioma PT/EN ----
  var langToggle = document.getElementById("lang-toggle");
  var langLabel = document.getElementById("lang-toggle-label");
  var LANG_KEY = "of-lang";

  function getStoredLang() {
    try {
      return localStorage.getItem(LANG_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStoredLang(value) {
    try {
      localStorage.setItem(LANG_KEY, value);
    } catch (e) {
      /* localStorage indisponível — segue sem persistir */
    }
  }

  function applyLang(lang) {
    var nodes = document.querySelectorAll("[data-en], [data-en-html]");
    nodes.forEach(function (el) {
      if (lang === "en") {
        if (el.hasAttribute("data-en-html")) {
          if (!el.hasAttribute("data-pt-html")) {
            el.setAttribute("data-pt-html", el.innerHTML);
          }
          el.innerHTML = el.getAttribute("data-en-html");
        } else {
          if (!el.hasAttribute("data-pt")) {
            el.setAttribute("data-pt", el.textContent);
          }
          el.textContent = el.getAttribute("data-en");
        }
      } else {
        if (el.hasAttribute("data-pt-html")) {
          el.innerHTML = el.getAttribute("data-pt-html");
        } else if (el.hasAttribute("data-pt")) {
          el.textContent = el.getAttribute("data-pt");
        }
      }
    });
    document.querySelectorAll("[data-en-content]").forEach(function (el) {
      if (!el.hasAttribute("data-pt-content")) {
        el.setAttribute("data-pt-content", el.getAttribute("content"));
      }
      el.setAttribute(
        "content",
        lang === "en" ? el.getAttribute("data-en-content") : el.getAttribute("data-pt-content")
      );
    });
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    if (langLabel) {
      langLabel.textContent = lang === "en" ? "PT" : "EN";
    }
    if (langToggle) {
      langToggle.setAttribute(
        "aria-label",
        lang === "en" ? "Mudar para português" : "Switch to English"
      );
    }
  }

  var storedLang = getStoredLang();
  if (storedLang) {
    applyLang(storedLang);
  }

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      var current = document.documentElement.lang === "en" ? "en" : "pt";
      var next = current === "en" ? "pt" : "en";
      applyLang(next);
      setStoredLang(next);
    });
  }

  // ---- Menu mobile ----
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---- Telefone: só aparece no clique (evita raspagem por robôs de spam) ----
  var phone = document.getElementById("phone-reveal");
  if (phone) {
    phone.addEventListener("click", function (e) {
      if (phone.getAttribute("href") !== "#") return;
      e.preventDefault();
      var n = atob(phone.getAttribute("data-n"));
      var label = phone.querySelector("span");
      label.removeAttribute("data-en");
      label.removeAttribute("data-pt");
      label.textContent = "(" + n.slice(2, 4) + ") " + n.slice(4, 9) + "-" + n.slice(9);
      phone.setAttribute("href", "tel:+" + n);
      phone.removeAttribute("role");
    });
  }

  // ---- Filtros: trajetória (Tudo / Profissional / Pessoal) e projetos (por tipo) ----
  var filterBtns = document.querySelectorAll(".tl-filter-btn");
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        document.querySelectorAll(".tl-item").forEach(function (item) {
          item.hidden = f !== "all" && !item.classList.contains(f);
        });
        document.querySelectorAll(".pcard").forEach(function (card) {
          card.hidden = f !== "all" && card.getAttribute("data-cat") !== f;
        });
      });
    });
  }

  // ---- Capas em vídeo: tocam só enquanto estão na tela (e não com "reduzir movimento") ----
  var capas = document.querySelectorAll("video.capa-video");
  if (capas.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var capaObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting) {
          var tocando = v.play();
          if (tocando && tocando.catch) tocando.catch(function () {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.25 });
    capas.forEach(function (v) { capaObs.observe(v); });
  }

  // ---- Ano no rodapé ----
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---- Reveal on scroll ----
  var revealTargets = document.querySelectorAll(
    ".section, .tl-item, .card, .contact-item, .stat, .about-facts li, .about-body, .about-portrait, .about-intro-text, .skill-group"
  );
  // O conteúdo fica visível desde o início; o observer só dispara os contadores e os traços dos títulos.


  // ---- Contadores que sobem até o valor ----
  function countUp(el) {
    if (el.getAttribute("data-done")) return;
    el.setAttribute("data-done", "1");
    var target = el.getAttribute("data-count") === "years"
      ? new Date().getFullYear() - parseInt(el.getAttribute("data-since"), 10)
      : parseInt(el.getAttribute("data-count"), 10);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = target; return; }
    var start = null, dur = 1200;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.hasAttribute("data-count")) countUp(entry.target);
            entry.target.querySelectorAll("[data-count]").forEach(countUp);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
      el.querySelectorAll("[data-count]").forEach(countUp);
    });
  }
})();
