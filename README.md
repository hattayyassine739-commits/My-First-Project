# CampingShop — Projet 16 (TI3)

Site e-commerce responsive de vente de matériel de camping : tentes, sacs de couchage, réchauds et accessoires.
Les produits sont **classés par type de matériel** : Tentes, Couchage, Cuisine, Éclairage, Accessoires.

Réalisé uniquement en **HTML5, CSS3 et JavaScript** (sans framework ni bibliothèque).

## Pages

| Page | Fichier | Contenu |
|------|---------|---------|
| Accueil | `index.html` | logo et nom, menu, bannière, catégories, produits mis en avant, conseils |
| Catalogue | `produits.html` | 14 produits (image, nom, prix, description), recherche, filtre par catégorie, tri, bouton « Ajouter au panier » |
| Fiche produit | `produit.html?id=1` | image, description détaillée, prix, caractéristiques, choix de la quantité, ajout au panier, produits similaires |
| Panier | `panier.html` | modification de la quantité (+ / − / saisie), suppression, sous-total par ligne, sous-total, livraison, total |
| Commande | `commande.html` | nom, prénom, e-mail, téléphone, adresse, mode de livraison, paiement fictif, validation de tous les champs |
| Crédits | `credits.html` | auteurs et licences des photos de produits |

## Fonctionnalités JavaScript

- Panier dynamique enregistré dans le `localStorage` (conservé entre les pages et après fermeture du navigateur).
- Compteur d'articles dans le menu, mis à jour sur toutes les pages.
- Recherche sans tenir compte des accents (« rechaud » trouve « Réchaud »), filtre et tri combinables.
- Livraison standard offerte dès 300 DT ; total recalculé selon le mode de livraison choisi.
- Validation du formulaire : messages d'erreur sous chaque champ, vérification à la sortie du champ et à l'envoi,
  focus sur le premier champ en erreur, contrôle du numéro de carte (algorithme de Luhn) et de la date d'expiration.
- Confirmation de commande avec numéro, puis vidage du panier.

Carte de test pour le paiement fictif : `4242 4242 4242 4242`, date future (ex. `12/30`), cryptogramme `123`.

## Contraintes techniques respectées

- **HTML5 sémantique** : `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `address`, `fieldset`/`legend`,
  chaque `label` a un attribut `for` identique à l'`id` de son champ, formulaires avec `action` et `method="post"`.
- **CSS3 responsive**, approche **Mobile First** (styles de base pour mobile puis `@media (min-width: …)` à 600, 900 et 1200 px).
- **Flexbox** (en-tête, cartes, panier) et **Grid** (grilles de produits, catégories, formulaire, mise en page panier/commande).
- **Accessibilité** : lien d'évitement, menu mobile avec `aria-expanded`, messages d'erreur liés par `aria-describedby`.

## Structure

```
campingshop/
├── index.html
├── produits.html
├── produit.html
├── panier.html
├── commande.html
├── credits.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── logo.svg
    ├── banniere.jpg
    └── produit1.jpg … produit14.jpg
```

## Photos

Les photos de produits viennent de Wikimedia Commons (auteurs et licences dans `credits.html`). Le produit 5 garde son illustration.

## Lancer le site

Ouvrir `index.html` dans un navigateur, ou utiliser l'extension *Live Server* de VS Code.

## Publier sur GitHub

```bash
git remote add origin https://github.com/<votre-compte>/campingshop.git
git branch -M main
git push -u origin main
```

Pour mettre le site en ligne : *Settings → Pages → Branch : main / (root)*.
