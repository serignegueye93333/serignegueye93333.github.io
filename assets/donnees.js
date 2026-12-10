/* LE SEUL FICHIER À METTRE À JOUR pour les chiffres.
   Montants en euros, sans guillemets (ex. 1500). null = pas encore connu : le site l'indique.
   Statut : "Terminé", "En cours", "À venir" ou "À confirmer".
   Pensez à changer la date "maj" à chaque mise à jour (ex. "10 décembre 2026"). */
window.BATAU = {
  maj: null,

  cagnottes: {
    ecole: [
      { titre: "Phase 1 : toiture, sols et classes", detail: "Charpente, couverture, fissures, sols, peinture, latrines et tables-bancs.", objectif: null, collecte: null },
      { titre: "Phase 2 : électricité solaire", detail: "Panneaux, batteries et éclairage des classes.", objectif: null, collecte: null },
      { titre: "Phase 3 : salle informatique", detail: "10 à 15 ordinateurs portables et une imprimante-scanner.", objectif: null, collecte: null },
      { titre: "Phase 4 : salle des familles", detail: "Table, chaises et tableau pour les réunions.", objectif: null, collecte: null }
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
      avant: null, apres: null, photo: "assets/img/g-dons.webp" },
    { titre: "Nouvelle toiture de l'école", statut: "À confirmer",
      fait: "Remplacement de la toiture de l'école.",
      quand: null, recolte: null, campagne: null, usage: null, resultat: null,
      avant: "assets/img/ecole-facade.webp", apres: null, photo: null }
  ]
};
