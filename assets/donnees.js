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

  /* Photos : chemin du fichier, ex. "assets/img/toit-apres.webp". Textes : laisser null tant que l'on ne sait pas.
     Pour un avant/après, remplir avant et apres. */
  actions: [
    { titre: "Le tournoi de football Batau FC", statut: "Terminé",
      texte: ["Le tournoi organisé sous la bannière de Batau FC a réuni des équipes de filles et de garçons, en hommage à Marcelo Co.",
              "Les familles, les anciens et les enfants se sont rassemblés autour des matchs : une journée pensée pour les jeunes et pour tout le village."],
      quand: null, recolte: null, campagne: null, usage: null, resultat: null,
      photos: [ { src: "assets/img/g-bleus.webp", alt: "Équipe en bleu ciel alignée avant le match", legende: "Les équipes se présentent avant les rencontres." },
                { src: "assets/img/tournoi-match.webp", alt: "Public rassemblé autour du terrain pendant le tournoi", legende: "Tout le village autour du terrain." },
                { src: "assets/img/tournoi-ceremonie.webp", alt: "Habitants installés sous un abri pendant la cérémonie", legende: "Un moment de rassemblement pendant la journée." } ] },
    { titre: "Les produits d’hygiène pour le village", statut: "Terminé",
      texte: ["Des produits d’hygiène et d’entretien ont été réunis pour être distribués aux familles de Calequisse.",
              "Cette action répond à des besoins immédiats et renforce l’entraide entre les habitants."],
      quand: null, recolte: null, campagne: null, usage: null, resultat: null,
      photos: [ { src: "assets/img/g-dons.webp", alt: "Produits d’hygiène et d’entretien rassemblés", legende: "Les produits réunis avant leur partage." },
                { src: "assets/img/g-reunion.webp", alt: "Habitantes réunies pour échanger sur les besoins", legende: "Se réunir, échanger sur les besoins et organiser les réponses." } ] }
  ]
};
