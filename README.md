# Site de l'association Batau Calequisse Ascendance

Site statique (HTML, CSS, un peu de JavaScript). Aucune installation ni compilation : les fichiers se publient tels quels.

## Publier sur GitHub Pages

1. Créez un dépôt GitHub (par exemple `batau`) et envoyez-y le contenu de ce dossier (le fichier `index.html` doit être à la racine).
2. Dans le dépôt : **Settings > Pages**.
3. Source : **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Le site est en ligne au bout d'une minute à `https://VOTRE-NOM.github.io/batau/`.

Pour un nom de domaine à vous, ajoutez-le dans **Settings > Pages > Custom domain**.

## Modifier le contenu

- **Pages** : `index.html` (Présentation), `sport.html`, `sante.html`, `ecole.html`, `membres.html`, `don.html`, `dons-en-action.html`. Ce sont de simples fichiers texte, à ouvrir avec n'importe quel éditeur.
- **Couleurs et polices** : début de `assets/style.css` (variables `--red`, `--ink`, etc.).
- **Photos** : dossier `assets/img/` (format WebP, 1400 px de large suffisent).
- **Adresse e-mail de contact** : première ligne de `assets/site.js` (`CONTACT_EMAIL`). Tant qu'elle est vide, les boutons « Devenir parrain », « Rejoindre l'association », etc. restent masqués.

## Tester en local

```
python3 -m http.server 8000
```
puis ouvrir http://localhost:8000


## Version claire et démonstration du don

Le sélecteur de thème est placé sur la page d'accueil. Le choix clair/sombre est mémorisé dans le navigateur et s'applique à toutes les pages du site.

Le formulaire de don actuel est un parcours de démonstration : il permet de choisir un montant et une affectation, d'afficher un récapitulatif et de simuler une confirmation. Il ne collecte aucune donnée de carte et ne réalise aucun paiement. Pour encaisser de vrais dons, il faudra connecter un prestataire de paiement (par exemple Stripe ou HelloAsso) avec un compte marchand/association et une intégration sécurisée côté serveur.

## Mettre à jour les chiffres

Cagnottes, montants et actions réalisées : tout se modifie dans `assets/donnees.js`. Désignez une personne qui le fait chaque mois.
