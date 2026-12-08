# Site de l'association Batau Calequisse Ascendance

Site statique (HTML, CSS, un peu de JavaScript). Aucune installation ni compilation : les fichiers se publient tels quels.

## Publier sur GitHub Pages

1. Créez un dépôt GitHub (par exemple `batau`) et envoyez-y le contenu de ce dossier (le fichier `index.html` doit être à la racine).
2. Dans le dépôt : **Settings > Pages**.
3. Source : **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Le site est en ligne au bout d'une minute à `https://VOTRE-NOM.github.io/batau/`.

Pour un nom de domaine à vous, ajoutez-le dans **Settings > Pages > Custom domain**.

## Modifier le contenu

- **Pages** : `index.html` (Présentation), `sport.html`, `sante.html`, `ecole.html`, `membres.html`, `parrainage.html`. Ce sont de simples fichiers texte, à ouvrir avec n'importe quel éditeur.
- **Couleurs et polices** : début de `assets/style.css` (variables `--red`, `--ink`, etc.).
- **Photos** : dossier `assets/img/` (format WebP, 1400 px de large suffisent).
- **Adresse e-mail de contact** : première ligne de `assets/site.js` (`CONTACT_EMAIL`). Tant qu'elle est vide, les boutons « Devenir parrain », « Rejoindre l'association », etc. restent masqués.

## Tester en local

```
python3 -m http.server 8000
```
puis ouvrir http://localhost:8000

## Dons par virement

La page `parrainage.html` permet de choisir un montant et un projet, puis prépare une référence de virement. Le site est statique : il ne débite pas de carte bancaire et ne confirme pas automatiquement la réception d'un virement. Avant publication, renseignez l'IBAN (et éventuellement le BIC) de l'association dans `parrainage.html` et activez le bouton de copie de l'IBAN en retirant l'attribut `disabled` du bouton `data-copy-iban`.
