/* ============================================================
   DONNÉES DU SITE : c'est ici qu'on met à jour les chiffres.
   - c (récolté), d (date), camp (campagne), b (budget utilisé),
     usage, res (résultat) : laisser vide ou null tant qu'on ne sait pas.
     Ce qui est vide n'est pas affiché sur le site.
   - s (statut) : "termine", "encours" ou "avenir"
   - maj : date de la dernière mise à jour des chiffres
   ============================================================ */
window.BATAU={
 maj:"",
 lienDon:"",      // ex. "https://www.helloasso.com/..." : si rempli, tous les boutons « Faire un don » y mènent
 recuFiscal:"",   // texte sur le reçu fiscal : si vide, le site invite à écrire au bureau
 cagnottes:{
  "ecole":{t:"École de Batau : le projet complet",o:39667,c:null,p:"ecole",tot:true,u:"Toiture, énergie solaire, salle d’informatique, sols, mobilier et salle école-familles : un pôle éducatif pour 150 à 200 enfants."},
  "ecole-1":{t:"Phase 1 : la toiture",o:9855,c:null,p:"ecole",u:"Charpente traitée et couverture en bac acier garantie 20 ans, pour que la pluie n’interrompe plus les cours."},
  "ecole-2":{t:"Phase 2 : l’énergie solaire",o:2920,c:null,p:"ecole",u:"Panneaux, onduleur et batteries pour éclairer les classes et ouvrir des cours du soir."},
  "ecole-3":{t:"Phase 3 : la salle d’informatique",o:7200,c:null,p:"ecole",u:"Quinze postes reconditionnés, protégés des coupures et des surtensions."},
  "ecole-4":{t:"Phase 4 : sols, murs, mobilier et salle école-familles",o:19692,c:null,p:"ecole",u:"Maçonnerie, sols lisses, peintures, tables-bancs fabriqués localement et salle de réunion."},
  "sante":{t:"Objectif annuel : eau, santé et hygiène",o:null,c:null,p:"sante",u:"Puits, produits d’hygiène et accès aux soins pour les familles de Calequisse."},
  "sport":{t:"Objectif par tournoi : maillots, ballons et matériel",o:null,c:null,p:"sport",u:"Équipements des équipes, organisation du tournoi et entretien du terrain."}
 },
 actions:[
  {t:"Tournoi de football en hommage",s:"termine",d:"",camp:"",c:null,b:null,usage:[],page:"sport",
   desc:"Équipes de filles et de garçons réunies sous la bannière du Batau FC, devant les familles et les anciens du village.",
   res:"Un tournoi qui a rassemblé tout le village.",
   photos:[["s2","Les équipes avant le coup d’envoi"],["s8","Un joueur devant la bannière"],["s20","Le public autour du terrain"],["s5","Les équipes réunies"]]},
  {t:"Distribution de produits d’hygiène",s:"termine",d:"",camp:"",c:null,b:null,usage:[],page:"sante",
   desc:"Savons, produits d’entretien et articles du quotidien remis aux familles de Calequisse lors de rencontres ouvertes à tous.",
   res:"Des familles équipées en produits d’hygiène.",
   photos:[["h1","Les produits rassemblés"],["h2","La rencontre avec les familles"],["h3","Femmes réunies à l’abri"],["h7","Le village sous les arbres"]]},
  {t:"École : la nouvelle toiture",s:"encours",d:"",camp:"",c:null,b:null,usage:[],page:"ecole",
   desc:"Remplacer les tôles percées et la charpente fragilisée, pour que la pluie n’interrompe plus les cours.",
   res:"",avant:["e1"],apres:[]},
  {t:"École : énergie solaire",s:"avenir",d:"",camp:"",c:null,b:null,usage:[],page:"ecole",
   desc:"Panneaux, onduleur et batteries pour éclairer les classes et ouvrir des cours du soir aux adultes.",res:"",photos:[["e3","La salle de classe aujourd’hui"]]},
  {t:"École : salle d’informatique",s:"avenir",d:"",camp:"",c:null,b:null,usage:[],page:"ecole",
   desc:"Quinze postes reconditionnés pour initier les élèves au numérique.",res:"",photos:[["e2","Une salle à rénover"]]},
  {t:"Des puits pour toutes et tous",s:"avenir",d:"",camp:"",c:null,b:null,usage:[],page:"sante",
   desc:"Construire des puits durables au plus près des familles, face à la sécheresse.",res:"",photos:[["h5","Les habitants réunis"]]}
 ]
};
