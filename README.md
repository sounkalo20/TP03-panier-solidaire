# Les Paniers Solidaires du Val

## Objectif

Application web statique (HTML/CSS sans serveur, sans base de données et sans JavaScript) permettant aux familles adhérentes et aux bénévoles de consulter l'offre hebdomadaire de paniers solidaires (formats S, M, L et grille tarifaire selon le quotient familial) et d'accéder au formulaire de réservation.

## Lancer le projet

1. Ouvrir le dossier du projet.
2. Ouvrir le fichier `frontend/index.html` directement dans un navigateur web (une fois les écrans créés à l'étape suivante).

## Structure

```text
TP03-panier-solidaire/
├── .gitignore
├── README.md
├── backend/
│   └── README.md
└── frontend/
    └── css/
        └── style.css
```

## Fonctionnalités

* **Étape actuelle (initialisation)** : structure du dépôt Git, fichiers de configuration et base CSS.
* **À venir** :
  * Écran d'accueil (`frontend/index.html`) : présentation des paniers (S, M, L), grille tarifaire QF (Solidaire 25 %, Intermédiaire 50 %, Plein 100 %, Urgence 0 €), horaires de clôture (lundi 12h00) et de retrait (jeudi 17h00-19h00, salle Jean-Moulin).
  * Écran de commande (`frontend/commande.html`) : formulaire de réservation avec validation HTML5 native (sans envoi de justificatif fiscal et avec consentement aux rappels).

## Tests effectués

Aucun test fonctionnel effectué à ce stade (socle du dépôt initialisé ; les vérifications d'affichage et de validation HTML5 seront réalisées après la création des pages).

## Auteur

À compléter (nom / prénom / groupe).
