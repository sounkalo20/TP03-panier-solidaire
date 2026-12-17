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

### Essais dans le navigateur (Google Chrome, ouverture locale `file://`)
* **Ouverture directe (`file://`) et console** : double-clic sur `frontend/index.html`, clic sur `commande.html` puis retour vers `index.html` → navigation aller-retour fonctionnelle, `0` erreur console et `0` exception runtime.
* **Essai 1 — Formulaire vide** : soumission sans saisie → bloqué par la validation HTML5 native (`checkValidity() = false`), premier champ signalé : `profil-famille` (*Veuillez sélectionner l'une de ces options*).
* **Essai 2 — Mauvais format** : `numero_adherent` = `PSV@!`, `email` = `jean.dupont`, `telephone` = `0012345678` → tous les trois rejetés nativement (`patternMismatch` sur le numéro d'adhérent et le téléphone, `typeMismatch` sur l'e-mail).
* **Essai 3 — Valeurs hors limites** : `nom` = `A` (`tooShort`), `taille_foyer` = `0` et `16` (`rangeUnderflow` / `rangeOverflow`), `quantite` = `3` et `1.5` (`rangeOverflow` / `stepMismatch`) → tous bloqués nativement selon les bornes `minlength`, `min`, `max` et `step`.
* **Essai 4 — Formulaire valide** : tous les champs obligatoires renseignés avec des données conformes (`PSV-1024`, `06 12 34 56 78`, foyer `4`, quantité `1`) et `consentement_rappels` laissé décoché → validation acceptée (`checkValidity() = true`).
* **Affichage `390 px` et `1280 px`** :
  * À `390 × 844` : `scrollWidth = 390 px` sur les deux pages (aucun défilement horizontal), police calculée à `16 px` sur le corps et les champs, lignes du tableau `.tarif-table` empilées (`display: block`).
  * À `1280 × 800` : `scrollWidth <= 1280 px`, police à `16 px`, `index.html` tient en `800 px` de haut et `commande.html` en `817 px` sans débordement horizontal.

## Auteur

* `sounkalo20` 

