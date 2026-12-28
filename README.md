# Fodé Koné · Portfolio 2027

Ouvrir index.html dans un navigateur récent. Il embarque le CV sans numéro de téléphone, cinq démos isolées, leurs vidéos et un atelier de requêtes. Le portfolio est bilingue, les vidéos et la plupart des démos sont en français. L’atelier reconnaît un sous-ensemble SQL en JavaScript.

## Essai

Choisir le mode recruteur puis AeroPredict. Fermer la fenêtre et sélectionner un autre projet dans la liste. Dans l’atelier, changer une clause WHERE et relancer la requête. Les modifications dans une démo intégrée sont temporaires. Télécharger le fichier d’une démo pour la lancer séparément. N’utiliser que des données de test.

## Reconstruction

- Python 3.10+ avec la bibliothèque standard, commande `python build.py`. Les fichiers de media, le portrait et le PDF sont intégrés au document HTML.
- Node et Playwright avec Chrome disponible à l’emplacement Windows standard ou indiqué via CHROMIUM_PATH. Lancer `node test.cjs` après reconstruction.
- Pour adapter le texte, modifier template.html. Les textes en anglais et en français sont associés dans le balisage ou les données des projets. Le portrait est un extrait du CV vidéo de Fodé Koné.

Cette édition présente les résultats agrégés d’AeroPredict. Les données sources des simulations et les trajectoires individuelles restent en dehors du dépôt.
