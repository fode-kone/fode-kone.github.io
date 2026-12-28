# Fodé Koné · Data, IA et développement

[Ouvrir le portfolio](https://fode-kone.github.io/) · [Essayer les six applications](https://fode-kone.github.io/#projects) · [Laboratoire](https://fode-kone.github.io/#lab)

Le portfolio est bilingue. Les cinq vidéos et les démonstrations métier sont en français. Chaque exemple fonctionne sur des données de test ou des simulations. Les modifications apportées dans les démos intégrées durent le temps de la session.

## Applications

| Outil | Manipulation proposée |
| --- | --- |
| [AeroPredict](https://github.com/fode-kone/AeroPredict) | Comparer les erreurs de trois modèles et ajuster le seuil d’alerte sur des moteurs simulés |
| [TicketLens](ticket.html) | Orienter un message de support et corriger le classifieur local |
| [DataFlow](https://github.com/fode-kone/DataFlow) | Distinguer corrections et rejets dans un fichier de commandes |
| [NetGuard](https://github.com/fode-kone/NetGuard) | Rejouer un incident sur une carte réseau simulée |
| [TalentMatch](https://github.com/fode-kone/TalentMatch) | Comparer des offres et suivre des candidatures |
| [Commerce360](https://github.com/fode-kone/Commerce360) | Prioriser le réapprovisionnement de trois magasins fictifs |

AeroPredict présente uniquement les résultats agrégés précalculés. Les trajectoires individuelles restent en dehors du dépôt. TicketLens entraîne un classifieur bayésien naïf sur 48 exemples fictifs, avec lissage de Laplace. Ses scores sont illustratifs. Le tri d’offres du mode recruteur utilise séparément des mots-clés explicites.

## Expériences interactives

- Dans le Studio 3D, faire pivoter le nuage de 16 320 points, changer de surface, personnaliser la teinte ou enregistrer une image. Le rendu Canvas suit la préférence de réduction des animations.
- Utiliser Ctrl K ou Cmd K pour rechercher un outil au clavier. Taper / pour les commandes.
- Ouvrir le mode recruteur et comparer une offre aux compétences mobilisées par les projets. Le texte reste dans le navigateur.
- Essayer les trois exercices de l’atelier SQL. L’interpréteur JavaScript reconnaît un sous-ensemble SQL sur huit commandes fictives.

## Construire et vérifier

Lancer `python build.py` depuis la racine avec Python 3.10 ou plus récent. La génération assemble le HTML, le CSS, les scripts, les cinq aperçus et vidéos, la vue du moteur, le portrait issu du CV vidéo et la version publique du CV. En ligne, les liens du CV pointent vers le PDF du dépôt. Hors connexion, ouvrir directement `index.html` pour utiliser le PDF embarqué.

Lancer `node test.cjs` avec Node.js, Playwright et Chrome. Définir CHROMIUM_PATH si Chrome est installé ailleurs qu’à son emplacement standard sous Windows. Les tests vérifient cinq largeurs, les filtres, les changements de langue, la recherche, la classification et ses corrections, les démos, les vidéos et les fichiers téléchargés.
