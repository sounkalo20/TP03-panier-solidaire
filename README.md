# Les Paniers Solidaires du Val

## Objectif

Application web statique (HTML5/CSS3 sans serveur, sans base de données et sans JavaScript) permettant aux familles adhérentes et aux bénévoles de consulter l'offre hebdomadaire de paniers solidaires (formats S, M, L et grille tarifaire selon le quotient familial) et de remplir une demande de réservation.

## Lancer le projet

1. Ouvrir le dossier du projet `TP03-panier-solidaire`.
2. Double-cliquer sur `frontend/index.html` pour l'ouvrir directement dans un navigateur web (aucun serveur requis).

## Structure

```text
TP03-panier-solidaire/
├── .gitignore
├── README.md
├── backend/
│   └── README.md
└── frontend/
    ├── index.html
    ├── commande.html
    └── css/
        └── style.css
```

## Fonctionnalités

* **Écran d'accueil (`frontend/index.html`)** :
  * Présentation des trois formats de paniers (**S**, **M**, **L**).
  * Grille tarifaire selon le Quotient Familial (**Solidaire 25 %**, **Intermédiaire 50 %**, **Plein 100 %**, **Urgence 0 €**).
  * Rappel du fonctionnement : clôture le **lundi à 12h00**, retrait le **jeudi de 17h00 à 19h00** à la **salle Jean-Moulin**, absence de paiement par carte bancaire en ligne en v1.
  * Navigation relative bidirectionnelle vers `commande.html`.
* **Écran de commande (`frontend/commande.html`)** :
  * Formulaire sémantique accessible (`<label for="...">` lié à l'`id` et attribut `name` sur chaque champ) pour les acteurs *Famille adhérente* et *Bénévole*.
  * Contrôles de saisie natifs HTML5 (`required`, `type="email"`, `type="tel"`, `type="number"`, `min`, `max`, `step`, `minlength`, `maxlength`, `pattern`, `title`), sans JavaScript.
  * Conformité `EXG-12` : aucun dépôt de justificatif fiscal (`<input type="file">` absent) et case facultative de consentement aux rappels.
  * Lien de retour vers `index.html`.
* **Mise en page responsive (`frontend/css/style.css`)** :
  * CSS pur (Flexbox et CSS Grid), largeur confortable sur grand écran (`1280 px`, conteneur centré à `960 px`) et adaptation mobile (`@media (max-width: 600px)`) assurant une police `>= 16 px` et l'absence de défilement horizontal à `390 px`.

## Tests effectués

### Vérifications techniques automatisées / statiques (réalisées)
* **Contrôle des attributs de `frontend/commande.html`** : 17 champs détectés, 17 `<label for="...">` correspondants, 0 attribut `id` ou `name` manquant, 0 doublon d'`id`, aucune balise `<script>` et aucun `<input type="file">`.
* **Audit du dépôt Git** : `.gitignore` présent et suivi, `frontend/` et `backend/` suivis, aucun fichier `.env`, clé ou mot de passe présent dans l'espace de travail ou l'historique Git.

### Essais manuels dans le navigateur (à compléter avec vos observations réelles)
* **Ouverture directe (`file://`) et console** : double-clic sur `frontend/index.html` et navigation aller-retour `index.html` ↔ `commande.html` → *[À compléter : ex. aucune erreur dans la console DevTools]*.
* **Essai 1 — Formulaire vide** : soumission sans saisie → *[À compléter : ex. bloqué par le navigateur sur le premier champ obligatoire]*.
* **Essai 2 — Mauvais format** : e-mail invalide, téléphone non conforme (`pattern`), numéro d'adhérent avec caractères spéciaux → *[À compléter : ex. bloqué avec message natif]*.
* **Essai 3 — Valeurs hors limites** : `taille_foyer` hors `[1..15]`, `quantite` hors `[1..2]`, texte sous `minlength` → *[À compléter : ex. bloqué par les attributs `min`/`max`/`minlength`]*.
* **Essai 4 — Formulaire valide** : saisie conforme avec consentement rappels décoché → *[À compléter : ex. soumission acceptée]*.
* **Affichage `390 px` et `1280 px`** : lisibilité (`>= 16 px`), tableau tarifaire empilé sur mobile sans défilement horizontal → *[À compléter : observations sur navigateur]*.

## Auteur

* `sounkalo20` *(à compléter avec votre nom, prénom et groupe)*.
* **Entraide** : *Aucune / À préciser si applicable.*
