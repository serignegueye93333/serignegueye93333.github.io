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
    var fig = function (p, w) {
      return '<figure class="report-figure report-figure--' + (w || "wide") + '" data-gallery><a href="' + p.src + '"><img src="' + p.src + '" loading="lazy" alt="' + p.alt + '"></a><figcaption>' + p.legende + '</figcaption></figure>';
    };
    list.innerHTML = D.actions.map(function (a) {
      var etat = { "Terminé": "Action réalisée", "En cours": "Action en cours", "À venir": "Action à venir" }[a.statut] || a.statut;
      var avap = (a.avant || a.apres) ? '<div class="report-gallery-pair">' +
        [["Avant", a.avant], ["Après", a.apres]].filter(function (x) { return x[1]; }).map(function (x) { return fig({ src: x[1], alt: x[0], legende: x[0] }, "wide"); }).join("") + '</div>' : "";
      var rows = [["Quand", a.quand], ["Somme récoltée", num(a.recolte) ? eur(a.recolte) : null], ["Campagne", a.campagne], ["À quoi l’argent a servi", a.usage], ["Résultat", a.resultat]]
        .filter(function (r) { return r[1]; });
      var fiche = rows.length ? '<dl class="fiche">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join("") + '</dl>' : "";
      var note = rows.length < 5 ? '<p class="fiche-note">Les informations manquantes (date, budget, utilisation des fonds, résultat) seront publiées ici dès que nous les aurons réunies.</p>' : "";
      return '<section class="report-chapter"><p class="report-kicker">' + etat + '</p><h2>' + a.titre + '</h2>' +
        a.texte.map(function (t) { return '<p>' + t + '</p>'; }).join("") + avap + (a.photos || []).map(function (p) { return fig(p); }).join("") + fiche + note + '</section>';
    }).join("");
  }

  var m = document.querySelector("[data-montants]");
  if (m) {
    var connus = D.montants.filter(function (x) { return x.achat; });
    m.innerHTML = connus.map(function (x) { return '<li><strong>' + eur(x.somme) + '</strong><span>' + x.achat + '</span></li>'; }).join("");
    m.hidden = m.previousElementSibling.hidden = !connus.length;
  }

  var sel = document.getElementById("donation-project");
  var q = new URLSearchParams(location.search).get("projet");
  var map = { ecole: "L'école", sante: "L'eau et la santé", sport: "Le sport" };
  if (sel && map[q]) sel.value = map[q];
})();
