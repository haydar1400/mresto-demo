# M’RESTO — Démonstration web (v1.2.1)

**Projet pédagogique NurTech — AI Developer (Projet 1)**  
Auteur : Heydar Mammadov

**Démo en ligne (GitHub Pages) :** https://haydar1400.github.io/mresto-demo/  
**Cuisine / Comptoir (démo) :** https://haydar1400.github.io/mresto-demo/kitchen.html *(code de démonstration : `2026`)*

Version statique autonome du site restaurant **M’RESTO**. Le moteur panier, les règles de prix, la simulation de paiement, le suivi client et le tableau de bord cuisine fonctionnent directement dans le navigateur grâce à `demo-api.js` + `localStorage` (aucun serveur requis sur GitHub Pages). La version locale étendue Python + SQLite reste disponible dans le dossier projet (`START_MRESTO.bat`).

## Fonctionnalités

- **Identité visuelle** : palette vert émeraude & bronze, intro vidéo aux braises avec son activable/désactivable, logo réversible (*Merci*).
- **Catalogue complet** : 49 articles dans 8 catégories (`menu_cart_db.json`).
- **5 langues** : Français (défaut), Anglais, Espagnol, Arabe (RTL) et Russe.
- **Personnalisation en direct (2,5D)** : Solo/Menu, pains, viandes tacos (+2,50 € par viande différente supplémentaire), frites incluses / supplémentaires (+1,00 €), portion de frites (2,50 €, 2 sauces incluses), 13 sauces (2 offertes, +0,50 € ensuite), suppléments, option gratuite **Sans oignons**.
- **Panier persistant** (`localStorage`) : ajout, modification, quantités +/−, suppression, calcul validé.
- **Informations de commande** : nom (optionnel), choix **À emporter / Sur place** ou **Livraison (démo)** avec adresse obligatoire, commentaire/allergies.
- **Brouillon Telegram / WhatsApp** : aperçu localisé complet, bouton Copier, aucun envoi automatique.
- **Simulation de paiement** : paiement en ligne simulé (succès / refus / annulation) ou demande de paiement au comptoir.
- **Suivi client & Cuisine** : `track.html` et `kitchen.html` (code démo `2026`).

## Avertissement pédagogique et sécurité

- **Prototype éducatif uniquement** : aucune transaction bancaire réelle, aucune collecte de carte bancaire.
- **Code cuisine `2026`** : verrou de démonstration pédagogique uniquement — **ce n’est pas une authentification professionnelle ni un mécanisme de sécurité de production**.
- Les données des commandes en mode GitHub Pages sont stockées localement dans le navigateur du visiteur (`localStorage`). Aucun secret, aucune base de données, aucun token ni donnée personnelle n’est inclus dans ce dépôt.
- Les adresse/horaires réels du restaurant ne sont pas définis (enseigne fictive).
