/* Batau : réglages et petits comportements. Aucune dépendance. */

/* Adresse de contact.
   Laissez vide pour masquer les boutons d'envoi de message (adhésion).
   Renseignez par exemple : "contact@exemple.org" pour les afficher. */
const CONTACT_EMAIL = "";

(function () {
  /* Thème global : la préférence choisie depuis l'accueil est conservée sur le site. */
  var themeButton = document.querySelector("[data-theme-toggle]");
  var theme = "dark";
  try { theme = localStorage.getItem("batau-theme") === "light" ? "light" : "dark"; } catch (e) {}
  document.documentElement.setAttribute("data-theme", theme);
  function paintThemeControl() {
    if (!themeButton) return;
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    themeButton.setAttribute("aria-pressed", String(isLight));
    var label = themeButton.querySelector("[data-theme-label]");
    var symbol = themeButton.querySelector(".theme-toggle__symbol");
    if (label) label.textContent = isLight ? "Version sombre" : "Version claire";
    if (symbol) symbol.textContent = isLight ? "☾" : "☀";
  }
  paintThemeControl();
  if (themeButton) themeButton.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("batau-theme", next); } catch (e) {}
    paintThemeControl();
  });

  /* Parcours de don simulé : aucune carte ni coordonnée bancaire n'est collectée. */
  var donationForm = document.getElementById("donation-form");
  if (donationForm) {
    var amount = 50;
    var amountButtons = Array.prototype.slice.call(donationForm.querySelectorAll("[data-amount]"));
    var custom = document.getElementById("donation-custom");
    var project = document.getElementById("donation-project");
    var total = document.getElementById("donation-total");
    var checkout = document.getElementById("demo-checkout");
    var checkoutAmount = document.getElementById("checkout-amount");
    var checkoutProject = document.getElementById("checkout-project");
    var success = document.getElementById("demo-success");
    function amountValue() { return custom && custom.value.trim() !== "" ? Number(custom.value) : amount; }
    function euro(value) { return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value); }
    function refreshAmount() {
      var value = amountValue();
      total.textContent = Number.isFinite(value) && value > 0 ? euro(value) : "Montant invalide";
    }
    amountButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        amount = Number(button.getAttribute("data-amount"));
        if (custom) custom.value = "";
        amountButtons.forEach(function (item) {
          var active = item === button;
          item.classList.toggle("is-selected", active);
          item.setAttribute("aria-pressed", String(active));
        });
        refreshAmount();
      });
    });
    if (custom) custom.addEventListener("input", function () {
      amountButtons.forEach(function (item) { item.classList.remove("is-selected"); item.setAttribute("aria-pressed", "false"); });
      refreshAmount();
    });
    donationForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = amountValue();
      if (!Number.isFinite(value) || value < 1 || value > 100000) {
        if (custom) { custom.setCustomValidity("Saisissez un montant compris entre 1 € et 100 000 €."); custom.reportValidity(); }
        return;
      }
      if (custom) custom.setCustomValidity("");
      checkoutAmount.textContent = euro(value);
      checkoutProject.textContent = project.value;
      donationForm.hidden = true;
      checkout.hidden = false;
      success.hidden = true;
      checkout.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    document.getElementById("demo-confirm").addEventListener("click", function () {
      success.hidden = false;
      document.getElementById("demo-confirm").hidden = true;
      document.getElementById("demo-back").hidden = true;
    });
    document.getElementById("demo-back").addEventListener("click", function () {
      checkout.hidden = true; donationForm.hidden = false;
      donationForm.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    document.getElementById("demo-restart").addEventListener("click", function () {
      checkout.hidden = true; donationForm.hidden = false;
      if (custom) custom.value = "";
      amount = 50;
      amountButtons.forEach(function (item) {
        var active = item.getAttribute("data-amount") === "50";
        item.classList.toggle("is-selected", active); item.setAttribute("aria-pressed", String(active));
      });
      document.getElementById("demo-confirm").hidden = false;
      document.getElementById("demo-back").hidden = false;
      refreshAmount();
      donationForm.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    refreshAmount();
  }
  /* Sous-menu « Nos actions » */
  document.querySelectorAll(".sub").forEach(function (sub) {
    var b = sub.querySelector(".sub__btn");
    function set(open) { sub.classList.toggle("is-open", open); b.setAttribute("aria-expanded", String(open)); }
    b.addEventListener("click", function () { set(!sub.classList.contains("is-open")); });
    document.addEventListener("click", function (e) { if (!sub.contains(e.target)) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  });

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
