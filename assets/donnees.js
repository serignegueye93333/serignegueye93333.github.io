/* LE SEUL FICHIER À METTRE À JOUR pour les chiffres.
   Montants en euros, sans guillemets (ex. 1500). null = pas encore connu : le site l'indique.
   Statut : "Terminé", "En cours", "À venir" ou "À confirmer".
   Pensez à changer la date "maj" à chaque mise à jour (ex. "10 décembre 2026"). */
window.BATAU = {
  maj: null,

  cagnottes: {
    ecole: [
      { titre: "Phase 1 : toiture et charpente", detail: "Matériaux et main-d’œuvre, d’après le devis établi à Bissau.", objectif: 9855, collecte: null },
      { titre: "Phase 2 : murs, sols et classes", detail: "Maçonnerie, peinture, latrines et tables-bancs.", objectif: null, collecte: null },
      { titre: "Phase 3 : électricité solaire", detail: "Panneau, batteries et fixations, d’après le devis du matériel.", objectif: 2920, collecte: null },
      { titre: "Phase 4 : salle informatique", detail: "Ordinateurs, écrans et protection électrique. Budget estimatif, hors transport et douane.", objectif: 7200, collecte: null },
      { titre: "Phase 5 : salle des familles", detail: "Table, chaises et tableau pour les réunions.", objectif: null, collecte: null }
    ],
    sante: [
      { titre: "Objectif 2027 : eau et hygiène", detail: "Accès à l'eau et produits d'hygiène. Liste des achats de l'année à préciser.", objectif: null, collecte: null }
    ],
    sport: [
      { titre: "Prochain tournoi", detail: "Maillots, ballons et filets, préparation du terrain, eau et repas le jour des matchs.", objectif: null, collecte: null }
    ]
  },

  /* Exemple concret par montant, ex. { somme: 20, achat: "2 ballons" } */
  montants: [
    { somme: 10, achat: null }, { somme: 20, achat: null }, { somme: 50, achat: null }, { somme: 100, achat: null }
  ],

  /* Photos : chemin du fichier, ex. "assets/img/toit-apres.webp". Textes : null = "À compléter". */
  actions: [
    { titre: "Tournoi de football Batau FC", statut: "Terminé",
      fait: "Un tournoi en hommage à Marcelo Co, avec des équipes de filles et de garçons.",
      quand: null, recolte: null, campagne: null, usage: null, resultat: null,
      avant: null, apres: null, photo: "assets/img/g-bleus.webp" },
    { titre: "Produits d'hygiène pour le village", statut: "Terminé",
      fait: "Des produits d'hygiène et d'entretien réunis pour être distribués.",
      quand: null, recolte: null, campagne: null, usage: null, resultat: null,
      avant: null, apres: null, photo: "assets/img/g-dons.webp" }
  ]
};
