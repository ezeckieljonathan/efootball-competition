# CESTOM-FES eFOOTBALL CUP — 2026–2027
Site communautaire statique en HTML5, CSS3 et JavaScript natif, sans dépendances ni serveur applicatif. Première édition, eFootball Mobile, participation 10 DH.

## Publier gratuitement sur GitHub Pages
1. Décompresser l'archive. Créer un dépôt GitHub public, par exemple `cestom-fes-cup`.
2. Déposer **le contenu** du dossier dans la racine du dépôt : index.html, style.css, app.js, admin.html, admin.js, data.json, assets/ et README.md. Ne pas déposer seulement le ZIP.
3. Commit sur la branche `main`. Dans Settings > Pages, choisir Deploy from a branch, puis main et /(root), Save.
4. Le lien exact apparaîtra dans Settings > Pages lorsque le déploiement sera terminé. Il ressemble à `https://VOTRE-PSEUDO.github.io/cestom-fes-cup/`.
Documentation : https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Tester sur ordinateur
Depuis le dossier, ouvrir un terminal et lancer `python -m http.server 8000`, puis visiter http://localhost:8000/ (et /admin.html). L'ouverture directe de index.html en file:// peut bloquer le chargement de data.json par le navigateur.

## Gestion des résultats
Ouvrir `admin.html` depuis le site, ou via le lien Gestion du tournoi. Ajouter les pseudos publics et leurs groupes, créer les rencontres, renseigner les scores validés en cliquant Modifier. En cas d'égalité en élimination directe, noter le vainqueur aux tirs au but dans la note. Les tours et adversaires sont renseignés manuellement : pas de tirage ou de qualification automatique. Le classement des groupes est recalculé automatiquement à partir des matchs validés (3/1/0, différence de buts, buts marqués). Les ex aequo restants partagent leur rang; le comité doit les départager. Exporter data.json, puis remplacer le fichier de même nom dans le dépôt GitHub et valider le commit. Le prochain déploiement publiera les résultats pour tous.

## Inscriptions
Par défaut, les inscriptions officielles sont fermées. Le formulaire du site génère uniquement une fiche texte sur l'appareil du joueur; il ne transmet aucune donnée, ne valide aucun paiement et ne réserve aucune place. Pour recevoir les inscriptions, créer un formulaire externe (ex. Google Forms), renseigner son URL HTTPS dans la configuration de l'outil admin, cocher l'ouverture, puis exporter et publier data.json. Le formulaire externe collecte les réponses selon vos propres paramètres. Ne pas mettre de contacts personnels ni données sensibles dans data.json : il est public. Aucun paiement en ligne n'est intégré.

## Limites et décisions à valider
GitHub Pages héberge des fichiers statiques; admin.html n'est pas un espace authentifié. Il ne peut pas modifier le dépôt, et ses brouillons locaux ne sont pas synchronisés. Les droits d'écriture GitHub constituent le contrôle réel de publication. Ne pas intégrer de mot de passe, token GitHub ou clé secrète dans les fichiers. Le format exact, les dates, les règles et les récompenses n'ont pas été fixés : le site affiche des états vides et un projet de règlement. Les images sont des versions WebP optimisées du logo final et du teaser anglais. Le tournoi est communautaire et aucune affiliation à KONAMI n'est revendiquée.
