# Site Association Batau Calequisse Ascendance

Site statique (HTML, CSS, JS) : un fichier par page. Publier sur GitHub Pages : déposer tout le contenu à la racine du dépôt (index.html à la racine), puis Settings > Pages > branche main, dossier / (root).

## Mettre à jour les chiffres (cagnottes et bilans)
Tout se fait dans UN seul fichier : `js/data.js`. Il suffit de le modifier sur GitHub (icône crayon), puis de valider (Commit changes).

- Barre de cagnotte : renseigner `c` (montant récolté, en euros) dans la cagnotte voulue. La barre, le reste à trouver et le pourcentage s'affichent seuls. Tant que `c` vaut `null`, seul l'objectif est affiché.
- Objectifs : `o` (montant visé). Pour la santé et le sport, mettre un montant dans `o` quand les membres ont voté l'objectif de l'année ou du tournoi.
- Bilan d'une action (page « Vos dons en action ») : renseigner `d` (date), `camp` (campagne), `c` (récolté), `b` (budget utilisé), `usage` (liste de textes), `res` (résultat). Ce qui est vide n'est pas affiché.
- Statut : `s` vaut "termine", "encours" ou "avenir".
- Photos après travaux : ajouter les images dans `assets/img/` puis écrire leur nom (sans .jpg) dans `apres`, ex. `apres:["toit-apres"]`.
- `maj` : date de dernière mise à jour, affichée sur le site (ex. "12 janvier 2027").
- `lienDon` : si l'association ouvre une page de don en ligne (HelloAsso, Leetchi...), coller le lien ici : tous les boutons « Faire un don » y mèneront.
- `recuFiscal` : texte à afficher sur le reçu fiscal.

Penser à mettre les chiffres à jour régulièrement : une barre qui ne bouge jamais donne l'impression que rien n'avance.
