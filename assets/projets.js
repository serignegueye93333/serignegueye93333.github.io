(function () {
  var D = window.BATAU; if (!D) return;
  var eur = function (n) { return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n); };
  var num = function (n) { return typeof n === "number" && isFinite(n); };
  var txt = function (v) { return v || "À compléter"; };

  document.querySelectorAll("[data-cagnotte]").forEach(function (box) {
    var id = box.getAttribute("data-cagnotte");
    box.innerHTML = D.cagnottes[id].map(function (p) {
      var ok = num(p.objectif) && p.objectif > 0, got = num(p.collecte);
      var pct = ok && got ? Math.min(100, Math.round(p.collecte / p.objectif * 100)) : 0;
      return '<div class="pot"><h3>' + p.titre + '</h3><p>' + p.detail + '</p>' +
        '<div class="pot__bar" role="progressbar" aria-label="Collecte" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
        '<dl><div><dt>Objectif</dt><dd>' + (ok ? eur(p.objectif) : "À chiffrer") + '</dd></div>' +
        '<div><dt>Collecté</dt><dd>' + (got ? eur(p.collecte) : "À renseigner") + '</dd></div>' +
        '<div><dt>Reste</dt><dd>' + (ok && got ? eur(Math.max(0, p.objectif - p.collecte)) : "—") + '</dd></div></dl></div>';
    }).join("") + (D.maj ? '<p class="pot__maj">Chiffres mis à jour le ' + D.maj + '.</p>' : "") +
      '<a class="btn" href="don.html?projet=' + id + '">Faire un don</a>';
  });

  var list = document.querySelector("[data-actions]");
  if (list) {
    var img = function (src, label) {
      return '<figure>' + (src ? '<img src="' + src + '" alt="' + label + '" loading="lazy">' : '<div class="action__vide">Photo à ajouter</div>') + '<figcaption>' + label + '</figcaption></figure>';
    };
    list.innerHTML = D.actions.map(function (a) {
      var photos = a.photo && !a.apres ? img(a.photo, "En images") : img(a.avant, "Avant") + img(a.apres, "Après");
      return '<article class="action"><p class="action__statut">' + a.statut + '</p><h2>' + a.titre + '</h2><p>' + a.fait + '</p>' +
        '<div class="action__photos">' + photos + '</div><dl>' +
        [["Quand", txt(a.quand)], ["Somme récoltée", num(a.recolte) ? eur(a.recolte) : "À compléter"], ["Campagne", txt(a.campagne)], ["Utilisation de l\u2019argent", txt(a.usage)], ["Résultat", txt(a.resultat)]]
          .map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join("") + '</dl></article>';
    }).join("");
  }

  var m = document.querySelector("[data-montants]");
  if (m) m.innerHTML = D.montants.map(function (x) { return '<li><strong>' + eur(x.somme) + '</strong><span>' + (x.achat || "Exemple d\u2019achat à venir") + '</span></li>'; }).join("");

  var sel = document.getElementById("donation-project");
  var q = new URLSearchParams(location.search).get("projet");
  var map = { ecole: "L'école", sante: "L'eau et la santé", sport: "Le sport" };
  if (sel && map[q]) sel.value = map[q];
})();
