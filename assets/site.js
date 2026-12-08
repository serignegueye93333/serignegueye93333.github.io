/* Batau : réglages et petits comportements. Aucune dépendance. */

/* Adresse de contact.
   Laissez vide pour masquer les boutons d'envoi de message (parrainage, adhésion).
   Renseignez par exemple : "contact@exemple.org" pour les afficher. */
const CONTACT_EMAIL = "";

(function () {
  /* Thème clair/sombre : préférence mémorisée dans le navigateur. */
  var themeButton = document.querySelector("[data-theme-toggle]");
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("batau-theme"); } catch (e) {}
  var initialTheme = savedTheme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", initialTheme);
  function updateThemeButton() {
    if (!themeButton) return;
    var light = document.documentElement.getAttribute("data-theme") === "light";
    themeButton.setAttribute("aria-label", light ? "Passer au thème sombre" : "Passer au thème clair");
    themeButton.setAttribute("title", light ? "Passer au thème sombre" : "Passer au thème clair");
    var label = themeButton.querySelector(".theme-toggle__label");
    var icon = themeButton.querySelector(".theme-toggle__icon");
    if (label) label.textContent = light ? "Mode sombre" : "Mode clair";
    if (icon) icon.textContent = light ? "☾" : "☀";
  }
  updateThemeButton();
  if (themeButton) themeButton.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("batau-theme", next); } catch (e) {}
    updateThemeButton();
  });

  /* Préparation du don par virement. Les coordonnées restent à compléter par l'association. */
  var amountButtons = Array.prototype.slice.call(document.querySelectorAll("[data-amount]"));
  var customAmount = document.getElementById("donation-custom");
  var projectSelect = document.getElementById("donation-project");
  var total = document.getElementById("donation-total");
  var summaryProject = document.getElementById("donation-summary-project");
  var reference = document.getElementById("donation-reference");
  var chosenAmount = 50;
  function formatAmount(value) {
    return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(value) + " €";
  }
  function updateDonation() {
    if (!total || !projectSelect) return;
    var raw = customAmount && customAmount.value !== "" ? Number(customAmount.value) : chosenAmount;
    var valid = Number.isFinite(raw) && raw > 0;
    total.textContent = valid ? formatAmount(raw) : "Montant à vérifier";
    summaryProject.textContent = projectSelect.value;
    var amountCode = valid ? String(raw).replace(",", ".").replace(".", "-") : "MONTANT-LIBRE";
    var projectCode = projectSelect.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "");
    reference.textContent = "DON-BATAU-" + amountCode + "-" + projectCode;
  }
  amountButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      chosenAmount = Number(button.getAttribute("data-amount"));
      if (customAmount) customAmount.value = "";
      amountButtons.forEach(function (item) {
        var selected = item === button;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      updateDonation();
    });
  });
  if (customAmount) customAmount.addEventListener("input", function () {
    amountButtons.forEach(function (item) {
      item.classList.remove("is-selected");
      item.setAttribute("aria-pressed", "false");
    });
    updateDonation();
  });
  if (projectSelect) projectSelect.addEventListener("change", updateDonation);
  var copyRef = document.getElementById("copy-reference");
  if (copyRef && reference) copyRef.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(reference.textContent).then(function () {
        copyRef.textContent = "Référence copiée";
      }).catch(function () { copyRef.textContent = "Copie indisponible"; });
    } else {
      copyRef.textContent = "Copie indisponible sur ce navigateur";
    }
  });
  var copyIban = document.querySelector("[data-copy-iban]");
  if (copyIban) copyIban.addEventListener("click", function () {
    var iban = document.getElementById("donation-iban").textContent.trim();
    if (iban && iban !== "À renseigner" && navigator.clipboard) {
      navigator.clipboard.writeText(iban).then(function () { copyIban.textContent = "IBAN copié"; });
    }
  });
  updateDonation();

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
