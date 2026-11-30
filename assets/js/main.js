/* Belgis Waffles · interacciones */
(function () {
  "use strict";

  var doc = document;
  var head = doc.getElementById("site-head");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header state --------------------------------------------------------- */
  var lastScroll = -1;
  function updateHeader() {
    var y = window.scrollY || window.pageYOffset;
    if (y === lastScroll) return;
    lastScroll = y;
    if (!head) return;
    head.classList.toggle("is-scrolled", y > 34);
  }
  updateHeader();
  window.addEventListener("scroll", function () {
    window.requestAnimationFrame(updateHeader);
  }, { passive: true });

  /* Mobile menu ---------------------------------------------------------- */
  var mobileMenu = doc.getElementById("mobile-menu");
  var menuToggle = doc.querySelector(".menu-toggle");
  var menuClose = doc.querySelector("[data-close-menu]");
  var lastFocus = null;

  function openMenu() {
    if (!mobileMenu) return;
    lastFocus = doc.activeElement;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    if (menuToggle) menuToggle.setAttribute("aria-label", "Cerrar menú");
    doc.body.classList.add("is-locked");
    if (menuClose) menuClose.focus();
  }
  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.setAttribute("aria-label", "Abrir menú");
    doc.body.classList.remove("is-locked");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }
  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      if (mobileMenu && mobileMenu.classList.contains("is-open")) closeMenu();
      else openMenu();
    });
  }
  if (menuClose) menuClose.addEventListener("click", closeMenu);
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobileMenu && mobileMenu.classList.contains("is-open")) closeMenu();
  });

  /* Background video toggles -------------------------------------------- */
  doc.querySelectorAll("[data-video-toggle]").forEach(function (btn) {
    var section = btn.closest("section");
    var video = section ? section.querySelector("video") : null;
    if (!video) return;
    var label = btn.querySelector("span");

    function paint(paused) {
      btn.classList.toggle("is-paused", paused);
      if (label) label.textContent = paused ? "Reproducir video" : "Pausar video";
      btn.setAttribute("aria-label", paused ? "Reproducir video" : "Pausar video");
    }

    btn.addEventListener("click", function () {
      if (video.paused) {
        var play = video.play();
        if (play && typeof play.catch === "function") play.catch(function () {});
        paint(false);
      } else {
        video.pause();
        paint(true);
      }
    });

    if (reduceMotion) {
      video.pause();
      paint(true);
    }
  });

  /* Product filters ------------------------------------------------------ */
  var filterButtons = Array.prototype.slice.call(doc.querySelectorAll("[data-filter]"));
  var productCards = Array.prototype.slice.call(doc.querySelectorAll(".product-card"));

  function applyFilter(cat) {
    filterButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-filter") === cat;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    productCards.forEach(function (card) {
      var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
      var show = cat === "todos" || cats.indexOf(cat) !== -1;
      card.classList.toggle("is-hidden", !show);
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter") || "todos");
    });
  });

  doc.querySelectorAll("[data-filter-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      applyFilter(link.getAttribute("data-filter-link") || "todos");
    });
  });

  /* Product dialog ------------------------------------------------------- */
  var products = {
    bruselas: {
      title: "Bruselas",
      tag: "Dulce",
      desc: "Nutella, Oreos y 1 fruta a elección (banana, frutilla o frambuesa).",
      img: "assets/img/belgis-1.png?v=5"
    },
    waterloo: {
      title: "Waterloo",
      tag: "Dulce",
      desc: "Nutella y barritas Kinder.",
      img: "assets/img/belgis-2.png?v=5"
    },
    ardenas: {
      title: "Ardenas",
      tag: "Dulce",
      desc: "Fondue de chocolate Águila y frambuesas.",
      img: "assets/img/belgis-3.png?v=5"
    },
    namur: {
      title: "Namur",
      tag: "Dulce",
      desc: "Pasta marroc, cofler y cuadrados marroc.",
      img: "assets/img/belgis-4.png?v=5"
    },
    westende: {
      title: "Westende",
      tag: "Salado",
      desc: "Jamón crudo, rúcula y queso gratinado.",
      img: "assets/img/belgis-5.png?v=5"
    },
    amberes: {
      title: "Amberes",
      tag: "Salado",
      desc: "Jamón cocido con queso gratinado.",
      img: "assets/img/belgis-6.png?v=5"
    },
    floreffe: {
      title: "Floreffe",
      tag: "Salado",
      desc: "Queso gratinado, rúcula y tomates cherry.",
      img: "assets/img/belgis-7.png?v=5"
    },
    dinant: {
      title: "Dinant",
      tag: "Dulce",
      desc: "Dulce de leche, salsa y chips de chocolate.",
      img: "assets/img/belgis-8.png?v=5"
    },
    gante: {
      title: "Gante",
      tag: "Dulce",
      desc: "Pasta de pistacho con chocolate blanco y chocolate pistacho.",
      img: "assets/img/belgis-1.png?v=5"
    },
    mons: {
      title: "Mons",
      tag: "Dulce",
      desc: "Pasta de chocotorta con chocolinas.",
      img: "assets/img/belgis-2.png?v=5"
    }
  };

var dialog = doc.getElementById("product-dialog");
  var dialogImg = doc.getElementById("product-dialog-img");
  var dialogTag = doc.getElementById("product-dialog-tag");
  var dialogTitle = doc.getElementById("product-dialog-title");
  var dialogDesc = doc.getElementById("product-dialog-desc");
  var dialogBtn = doc.getElementById("product-dialog-btn");

  function openProduct(key) {
    var p = products[key];
    if (!p || !dialog) return;
    if (dialogImg) { dialogImg.src = p.img; dialogImg.alt = p.title + " de Belgis"; }
    if (dialogTag) dialogTag.textContent = p.tag;
    if (dialogTitle) dialogTitle.textContent = p.title;
    if (dialogDesc) dialogDesc.textContent = p.desc;
    if (dialogBtn) {
      dialogBtn.href = "https://ig.me/m/belgiswaffles";
    }
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  doc.querySelectorAll("[data-open-product]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openProduct(btn.getAttribute("data-open-product"));
    });
  });
  doc.querySelectorAll("[data-close-product]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (dialog && typeof dialog.close === "function") dialog.close();
      else if (dialog) dialog.removeAttribute("open");
    });
  });
  if (dialog) {
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  /* Order form -> WhatsApp ---------------------------------------------- */
  var form = doc.getElementById("order-form");
  var status = doc.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (doc.getElementById("name") || {}).value || "";
      var branch = (doc.getElementById("branch") || {}).value || "";
      var topic = (doc.getElementById("topic") || {}).value || "";
      var message = (doc.getElementById("message") || {}).value || "";
      name = name.trim();
      message = message.trim();

      if (!name) {
        if (status) { status.textContent = "Contanos tu nombre para poder responderte."; status.classList.add("is-error"); }
        var nameField = doc.getElementById("name");
        if (nameField) nameField.focus();
        return;
      }
      if (!topic) {
        if (status) { status.textContent = "Elegí una opción para saber qué estás buscando."; status.classList.add("is-error"); }
        var topicField = doc.getElementById("topic");
        if (topicField) topicField.focus();
        return;
      }

      var text = "Hola Belgis! Soy " + name + ".\n" +
        "Consulta: " + topic + ".";
      if (message) text += "\n" + message;

      if (status) {
        status.classList.remove("is-error");
        status.textContent = "Abriendo Instagram para enviar tu mensaje…";
      }
      window.open("https://ig.me/m/belgiswaffles", "_blank", "noopener");
    });
  }

  /* Reveal on scroll ----------------------------------------------------- */
  var revealItems = doc.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealItems.forEach(function (el) { observer.observe(el); });
  }

  /* Year ----------------------------------------------------------------- */
  var year = doc.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
