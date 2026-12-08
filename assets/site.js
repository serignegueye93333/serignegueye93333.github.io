/* Batau : réglages et petits comportements. Aucune dépendance. */

/* Adresse de contact.
   Laissez vide pour masquer les boutons d'envoi de message (parrainage, adhésion).
   Renseignez par exemple : "contact@exemple.org" pour les afficher. */
const CONTACT_EMAIL = "";

(function () {
  /* Menu mobile accessible */
  var menuButton = document.querySelector(".menu-toggle");
  var mainNav = document.querySelector(".tabs");
  if (menuButton && mainNav) {
    function closeMenu() {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
      mainNav.classList.remove("is-open");
    }
    menuButton.addEventListener("click", function () {
      var opening = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(opening));
      menuButton.setAttribute("aria-label", opening ? "Fermer le menu" : "Ouvrir le menu");
      mainNav.classList.toggle("is-open", opening);
    });
    mainNav.querySelectorAll("a").forEach(function (link) { link.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeMenu(); });
    document.addEventListener("click", function (event) {
      if (!mainNav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 760) closeMenu(); });
  }

  /* 1. Boutons de contact */
  if (CONTACT_EMAIL) {
    document.querySelectorAll("[data-contact]").forEach(function (el) { el.hidden = false; });
    document.querySelectorAll("[data-mailto]").forEach(function (a) {
      var subject = a.getAttribute("data-subject") || "Message pour l'association Batau";
      a.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject);
    });
  }

  /* 2. Halo lumineux qui suit le pointeur sur les cartes projets */
  document.querySelectorAll(".tile").forEach(function (t) {
    t.addEventListener("pointermove", function (e) {
      var r = t.getBoundingClientRect();
      t.style.setProperty("--mx", (e.clientX - r.left) + "px");
      t.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* 3. Agrandissement des photos de la galerie */
  var dlg = document.getElementById("lightbox");
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-gallery] a"));
  if (!dlg || !dlg.showModal || !links.length) return;

  var img = dlg.querySelector("img");
  var current = 0;

  function show(i) {
    current = (i + links.length) % links.length;
    var thumb = links[current].querySelector("img");
    img.src = links[current].getAttribute("href");
    img.alt = thumb ? thumb.alt : "";
  }

  links.forEach(function (a, i) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      show(i);
      dlg.showModal();
    });
  });

  dlg.querySelector(".lb__prev").addEventListener("click", function () { show(current - 1); });
  dlg.querySelector(".lb__next").addEventListener("click", function () { show(current + 1); });
  dlg.querySelector(".lb__close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
})();
