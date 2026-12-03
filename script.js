/* =========================================================
   CampingShop — script principal
   - données des produits
   - panier (stocké dans le localStorage)
   - affichage : accueil, catalogue, fiche produit, panier
   - validation du formulaire de commande
   ========================================================= */
"use strict";

/* ---------- 1. Données ---------- */

const CATEGORIES = {
  tentes: "Tentes",
  couchage: "Couchage",
  cuisine: "Cuisine",
  eclairage: "Éclairage",
  accessoires: "Accessoires"
};

const PRODUITS = [
  {
    id: 1,
    nom: "Tente dôme Trekker 2 places",
    categorie: "tentes",
    prix: 289,
    stock: 12,
    vedette: true,
    resume: "Tente légère et rapide à monter, idéale pour la randonnée à deux.",
    description: "La Trekker est une tente dôme autoportante pensée pour les randonneurs. Ses arceaux en aluminium se montent en moins de cinq minutes et son double toit protège efficacement de la pluie et de la condensation. Deux absides permettent de ranger les sacs à l'abri.",
    caracteristiques: {
      "Type de matériel": "Tente dôme",
      "Capacité": "2 personnes",
      "Poids": "2,4 kg",
      "Dimensions montée": "210 × 140 × 110 cm",
      "Imperméabilité": "3000 mm",
      "Saison": "3 saisons"
    }
  },
  {
    id: 2,
    nom: "Tente familiale Horizon 4 places",
    categorie: "tentes",
    prix: 549,
    stock: 5,
    vedette: true,
    resume: "Grande tente avec séjour et deux chambres séparées pour la famille.",
    description: "L'Horizon offre un vrai confort pour le camping en famille : un séjour où l'on tient debout, deux chambres occultantes séparées et de grandes fenêtres moustiquaires pour l'aération. Son tapis de sol cousu évite les entrées d'eau et d'insectes.",
    caracteristiques: {
      "Type de matériel": "Tente familiale",
      "Capacité": "4 personnes",
      "Poids": "11,8 kg",
      "Dimensions montée": "430 × 250 × 195 cm",
      "Imperméabilité": "4000 mm",
      "Chambres": "2 chambres occultantes"
    }
  },
  {
    id: 3,
    nom: "Tente tunnel Nomade 3 places",
    categorie: "tentes",
    prix: 399,
    stock: 8,
    vedette: false,
    resume: "Tente tunnel stable au vent avec grand vestibule de rangement.",
    description: "La Nomade adopte une structure tunnel à trois arceaux qui résiste très bien au vent lorsqu'elle est orientée correctement. Son vestibule spacieux accueille le matériel de cuisine et les chaussures, tandis que la chambre reste propre et sèche.",
    caracteristiques: {
      "Type de matériel": "Tente tunnel",
      "Capacité": "3 personnes",
      "Poids": "4,1 kg",
      "Dimensions montée": "380 × 190 × 120 cm",
      "Imperméabilité": "3000 mm",
      "Arceaux": "3 arceaux en fibre de verre"
    }
  },
  {
    id: 4,
    nom: "Sac de couchage Alpin −5 °C",
    categorie: "couchage",
    prix: 189,
    stock: 15,
    vedette: true,
    resume: "Sac momie chaud et compressible pour les nuits fraîches.",
    description: "Le sac Alpin adopte une forme momie qui limite les pertes de chaleur. Sa capuche ajustable et son col isolant le rendent adapté aux nuits en montagne ou en hiver doux. Il est livré avec un sac de compression pour réduire son volume dans le sac à dos.",
    caracteristiques: {
      "Type de matériel": "Sac de couchage momie",
      "Température de confort": "0 °C",
      "Température limite": "−5 °C",
      "Poids": "1,5 kg",
      "Dimensions": "220 × 80 cm",
      "Garnissage": "Fibres synthétiques creuses"
    }
  },
  {
    id: 5,
    nom: "Sac de couchage Été +15 °C",
    categorie: "couchage",
    prix: 79,
    stock: 25,
    vedette: false,
    resume: "Sac rectangulaire léger pour le camping d'été et les nuits douces.",
    description: "Ce sac rectangulaire s'ouvre entièrement grâce à sa fermeture à glissière et peut se transformer en couverture. Léger et facile à laver, c'est le compagnon idéal des vacances d'été à la plage ou au camping.",
    caracteristiques: {
      "Type de matériel": "Sac de couchage rectangulaire",
      "Température de confort": "+15 °C",
      "Température limite": "+10 °C",
      "Poids": "0,8 kg",
      "Dimensions": "190 × 75 cm",
      "Entretien": "Lavable en machine à 30 °C"
    }
  },
  {
    id: 6,
    nom: "Matelas autogonflant Confort",
    categorie: "couchage",
    prix: 129,
    stock: 18,
    vedette: false,
    resume: "Matelas isolant de 5 cm qui se gonfle tout seul en quelques minutes.",
    description: "Il suffit d'ouvrir la valve : la mousse intérieure se dilate et le matelas se gonfle seul. Épais de 5 cm, il isole efficacement du sol froid et améliore nettement la qualité du sommeil sous la tente.",
    caracteristiques: {
      "Type de matériel": "Matelas autogonflant",
      "Épaisseur": "5 cm",
      "Dimensions": "190 × 60 cm",
      "Poids": "1,2 kg",
      "Isolation (valeur R)": "3,5",
      "Rangement": "Housse avec sangles"
    }
  },
  {
    id: 7,
    nom: "Réchaud à gaz compact Flamme",
    categorie: "cuisine",
    prix: 65,
    stock: 30,
    vedette: false,
    resume: "Mini réchaud pliable à visser sur cartouche, ultra léger.",
    description: "Le réchaud Flamme se visse directement sur une cartouche de gaz à valve. Ses supports de casserole se replient pour tenir dans une popote. Il fait bouillir un litre d'eau en environ quatre minutes.",
    caracteristiques: {
      "Type de matériel": "Réchaud à gaz",
      "Puissance": "2 700 W",
      "Poids": "85 g",
      "Ébullition (1 L)": "≈ 4 min",
      "Allumage": "Piézoélectrique",
      "Cartouche": "À valve (non fournie)"
    }
  },
  {
    id: 8,
    nom: "Réchaud double brûleur Chef",
    categorie: "cuisine",
    prix: 159,
    stock: 7,
    vedette: true,
    resume: "Deux feux puissants avec pare-vent pour cuisiner comme à la maison.",
    description: "Le réchaud Chef dispose de deux brûleurs réglables indépendamment et d'un couvercle qui sert de pare-vent. Il est idéal pour cuisiner pour toute la famille au camping. Il se raccorde à une bouteille de gaz via le détendeur fourni.",
    caracteristiques: {
      "Type de matériel": "Réchaud double",
      "Puissance": "2 × 2 000 W",
      "Poids": "4,3 kg",
      "Dimensions": "55 × 32 × 9 cm",
      "Allumage": "Piézoélectrique",
      "Accessoire": "Détendeur fourni"
    }
  },
  {
    id: 9,
    nom: "Popote inox 4 pièces",
    categorie: "cuisine",
    prix: 89,
    stock: 20,
    vedette: false,
    resume: "Casserole, poêle et couvercles en inox qui s'emboîtent.",
    description: "Cette popote en acier inoxydable comprend une casserole de 1,6 L, une petite casserole de 0,8 L, une poêle et un couvercle-passoire. Les pièces s'emboîtent les unes dans les autres et se rangent dans une housse en filet.",
    caracteristiques: {
      "Type de matériel": "Popote",
      "Matière": "Acier inoxydable",
      "Contenance": "1,6 L + 0,8 L",
      "Poids": "690 g",
      "Pièces": "4",
      "Compatible": "Tous réchauds"
    }
  },
  {
    id: 10,
    nom: "Lanterne LED rechargeable",
    categorie: "eclairage",
    prix: 59,
    stock: 22,
    vedette: false,
    resume: "Lanterne 400 lumens rechargeable en USB, avec trois modes.",
    description: "Cette lanterne éclaire tout l'espace de la tente ou de la table de camping. Elle propose trois intensités et un mode rouge qui n'éblouit pas. Sa batterie se recharge en USB et peut même dépanner un téléphone.",
    caracteristiques: {
      "Type de matériel": "Lanterne",
      "Puissance lumineuse": "400 lumens",
      "Autonomie": "Jusqu'à 30 h",
      "Recharge": "USB-C",
      "Poids": "320 g",
      "Étanchéité": "IPX4"
    }
  },
  {
    id: 11,
    nom: "Lampe frontale 300 lumens",
    categorie: "eclairage",
    prix: 45,
    stock: 40,
    vedette: false,
    resume: "Frontale légère pour garder les mains libres la nuit.",
    description: "Indispensable au camping, cette lampe frontale offre un faisceau de 300 lumens réglable en inclinaison. Son bandeau élastique s'ajuste à toutes les tailles et son mode veilleuse préserve la batterie.",
    caracteristiques: {
      "Type de matériel": "Lampe frontale",
      "Puissance lumineuse": "300 lumens",
      "Portée": "80 m",
      "Autonomie": "Jusqu'à 40 h",
      "Alimentation": "3 piles AAA (fournies)",
      "Poids": "78 g"
    }
  },
  {
    id: 12,
    nom: "Sac à dos randonnée 50 L",
    categorie: "accessoires",
    prix: 219,
    stock: 9,
    vedette: false,
    resume: "Sac à dos ventilé avec dos réglable et housse de pluie intégrée.",
    description: "Ce sac de 50 litres convient aux treks de plusieurs jours. Son dos réglable et sa ceinture rembourrée répartissent la charge sur les hanches. Il comprend une housse de pluie intégrée et de nombreuses poches d'accès rapide.",
    caracteristiques: {
      "Type de matériel": "Sac à dos",
      "Volume": "50 L",
      "Poids": "1,6 kg",
      "Dos": "Réglable et ventilé",
      "Matière": "Polyester ripstop",
      "Housse de pluie": "Intégrée"
    }
  },
  {
    id: 13,
    nom: "Chaise pliante Détente",
    categorie: "accessoires",
    prix: 75,
    stock: 14,
    vedette: false,
    resume: "Chaise de camping pliante avec porte-gobelet.",
    description: "Robuste et confortable, la chaise Détente se déplie en une seconde. Son armature en acier supporte jusqu'à 110 kg et son porte-gobelet garde votre boisson à portée de main. Elle se range dans une housse avec bandoulière.",
    caracteristiques: {
      "Type de matériel": "Mobilier de camping",
      "Charge maximale": "110 kg",
      "Poids": "2,9 kg",
      "Hauteur d'assise": "45 cm",
      "Matière": "Acier et polyester 600D",
      "Rangement": "Housse fournie"
    }
  },
  {
    id: 14,
    nom: "Gourde isotherme 1 L",
    categorie: "accessoires",
    prix: 39,
    stock: 3,
    vedette: false,
    resume: "Garde l'eau fraîche 24 h ou chaude 12 h.",
    description: "Cette gourde à double paroi en inox conserve vos boissons fraîches toute la journée, même en plein soleil. Son bouchon étanche avec anneau se fixe facilement au sac à dos.",
    caracteristiques: {
      "Type de matériel": "Gourde",
      "Contenance": "1 L",
      "Matière": "Inox à double paroi",
      "Isolation": "24 h froid / 12 h chaud",
      "Poids": "420 g",
      "Sans BPA": "Oui"
    }
  }
];

const MODES_LIVRAISON = {
  standard: { nom: "Standard (2 à 4 jours)", prix: 7, gratuitDes: 300 },
  express: { nom: "Express (24 h)", prix: 15, gratuitDes: null },
  relais: { nom: "Point relais (3 à 5 jours)", prix: 4, gratuitDes: 300 }
};

const MODES_PAIEMENT = {
  livraison: "Paiement à la livraison",
  carte: "Carte bancaire (simulation)",
  virement: "Virement bancaire"
};

const CLE_PANIER = "campingshop-panier";

/* ---------- 2. Outils ---------- */

function formaterPrix(montant) {
  return montant.toFixed(3).replace(".", ",") + " DT";
}

function trouverProduit(id) {
  return PRODUITS.find((p) => p.id === Number(id));
}

function imageProduit(produit) {
  return "images/produit" + produit.id + ".jpg";
}

// Supprime les accents et met en minuscules pour une recherche tolérante
function normaliser(texte) {
  return texte.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

function parametreUrl(nom) {
  return new URLSearchParams(window.location.search).get(nom);
}

function afficherToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("est-visible");
  clearTimeout(afficherToast.minuteur);
  afficherToast.minuteur = setTimeout(() => toast.classList.remove("est-visible"), 2500);
}

/* ---------- 3. Panier (localStorage) ---------- */

function lirePanier() {
  try {
    const donnees = JSON.parse(localStorage.getItem(CLE_PANIER));
    if (!Array.isArray(donnees)) return [];
    // On ne garde que les lignes valides (produit existant, quantité positive)
    return donnees.filter((ligne) => trouverProduit(ligne.id) && ligne.qte > 0);
  } catch (erreur) {
    return [];
  }
}

function enregistrerPanier(panier) {
  try {
    localStorage.setItem(CLE_PANIER, JSON.stringify(panier));
  } catch (erreur) {
    // stockage indisponible (navigation privée stricte…) : on ignore
  }
  majCompteurPanier(true);
}

function ajouterAuPanier(id, quantite = 1) {
  const produit = trouverProduit(id);
  if (!produit) return;
  const panier = lirePanier();
  const ligne = panier.find((l) => l.id === produit.id);
  const dejaPresent = ligne ? ligne.qte : 0;
  const nouvelleQte = Math.min(produit.stock, dejaPresent + quantite);

  if (nouvelleQte === dejaPresent) {
    afficherToast("Stock maximum atteint pour ce produit (" + produit.stock + ")");
    return;
  }
  if (ligne) {
    ligne.qte = nouvelleQte;
  } else {
    panier.push({ id: produit.id, qte: nouvelleQte });
  }
  enregistrerPanier(panier);
  afficherToast("« " + produit.nom + " » ajouté au panier");
}

function modifierQuantite(id, quantite) {
  const produit = trouverProduit(id);
  const panier = lirePanier();
  const ligne = panier.find((l) => l.id === Number(id));
  if (!ligne || !produit) return;
  const qte = Math.round(Number(quantite));
  ligne.qte = Math.min(produit.stock, Math.max(1, Number.isFinite(qte) ? qte : 1));
  enregistrerPanier(panier);
}

function supprimerDuPanier(id) {
  const panier = lirePanier().filter((l) => l.id !== Number(id));
  enregistrerPanier(panier);
}

function viderPanier() {
  enregistrerPanier([]);
}

function nombreArticles(panier) {
  return panier.reduce((total, l) => total + l.qte, 0);
}

function calculerSousTotal(panier) {
  return panier.reduce((total, l) => total + trouverProduit(l.id).prix * l.qte, 0);
}

function calculerLivraison(sousTotal, mode = "standard") {
  const choix = MODES_LIVRAISON[mode] || MODES_LIVRAISON.standard;
  if (sousTotal === 0) return 0;
  if (choix.gratuitDes !== null && sousTotal >= choix.gratuitDes) return 0;
  return choix.prix;
}

function majCompteurPanier(animer = false) {
  const nombre = nombreArticles(lirePanier());
  document.querySelectorAll("[data-compteur-panier]").forEach((badge) => {
    badge.textContent = nombre;
    badge.setAttribute("aria-label", nombre + (nombre > 1 ? " articles" : " article") + " dans le panier");
    if (animer) {
      badge.classList.remove("anime");
      void badge.offsetWidth; // relance l'animation
      badge.classList.add("anime");
    }
  });
}

/* ---------- 4. Composants communs ---------- */

function creerCarteProduit(produit) {
  return `
    <article class="carte-produit">
      <a class="carte-produit__image" href="produit.html?id=${produit.id}" tabindex="-1" aria-hidden="true">
        <img src="${imageProduit(produit)}" alt="" width="600" height="450" loading="lazy">
        ${produit.vedette ? '<span class="badge">Coup de cœur</span>' : ""}
      </a>
      <div class="carte-produit__corps">
        <p class="carte-produit__categorie">${CATEGORIES[produit.categorie]}</p>
        <h3 class="carte-produit__titre"><a href="produit.html?id=${produit.id}">${produit.nom}</a></h3>
        <p class="carte-produit__desc">${produit.resume}</p>
        <div class="carte-produit__pied">
          <p class="prix">${formaterPrix(produit.prix)}</p>
          <button type="button" class="bouton bouton--principal" data-ajouter="${produit.id}"
            aria-label="Ajouter ${produit.nom} au panier">Ajouter au panier</button>
        </div>
      </div>
    </article>`;
}

function afficherProduits(conteneur, produits) {
  conteneur.innerHTML = produits.map(creerCarteProduit).join("");
}

// Un seul écouteur pour tous les boutons « Ajouter au panier » des cartes
function gererBoutonsAjout(evenement) {
  const bouton = evenement.target.closest("[data-ajouter]");
  if (bouton) ajouterAuPanier(bouton.dataset.ajouter, 1);
}

function initMenu() {
  const bouton = document.querySelector(".menu-bouton");
  const menu = document.getElementById("menu-principal");
  if (!bouton || !menu) return;
  bouton.addEventListener("click", () => {
    const ouvert = bouton.getAttribute("aria-expanded") === "true";
    bouton.setAttribute("aria-expanded", String(!ouvert));
    bouton.querySelector(".sr-only").textContent = ouvert ? "Ouvrir le menu" : "Fermer le menu";
    menu.classList.toggle("est-ouvert", !ouvert);
  });
}

/* ---------- 5. Page d'accueil ---------- */

function initAccueil() {
  const conteneur = document.getElementById("produits-vedette");
  if (conteneur) afficherProduits(conteneur, PRODUITS.filter((p) => p.vedette));
}

/* ---------- 6. Catalogue : recherche, filtre, tri ---------- */

function initCatalogue() {
  const form = document.getElementById("form-filtres");
  const champRecherche = document.getElementById("recherche");
  const champCategorie = document.getElementById("filtre-categorie");
  const champTri = document.getElementById("tri");
  const liste = document.getElementById("liste-produits");
  const info = document.getElementById("nb-resultats");

  // Pré-remplissage depuis l'URL (ex. produits.html?categorie=tentes)
  const categorieUrl = parametreUrl("categorie");
  if (categorieUrl && CATEGORIES[categorieUrl]) champCategorie.value = categorieUrl;
  champRecherche.value = parametreUrl("q") || "";
  const triUrl = parametreUrl("tri");
  if (triUrl && champTri.querySelector(`option[value="${triUrl}"]`)) champTri.value = triUrl;

  function mettreAJour() {
    const terme = normaliser(champRecherche.value);
    const categorie = champCategorie.value;
    const tri = champTri.value;

    let resultats = PRODUITS.filter((p) => {
      const texte = normaliser(p.nom + " " + p.resume + " " + CATEGORIES[p.categorie]);
      return (!categorie || p.categorie === categorie) && (!terme || texte.includes(terme));
    });

    if (tri === "prix-croissant") resultats.sort((a, b) => a.prix - b.prix);
    if (tri === "prix-decroissant") resultats.sort((a, b) => b.prix - a.prix);
    if (tri === "nom") resultats.sort((a, b) => a.nom.localeCompare(b.nom, "fr"));

    if (resultats.length === 0) {
      liste.innerHTML = `<div class="message-vide"><p>Aucun produit ne correspond à votre recherche.</p>
        <button type="button" class="bouton bouton--contour" data-reinitialiser>Voir tous les produits</button></div>`;
    } else {
      afficherProduits(liste, resultats);
    }
    info.textContent = resultats.length + (resultats.length > 1 ? " produits trouvés" : " produit trouvé") +
      (categorie ? " dans « " + CATEGORIES[categorie] + " »" : "");

    // Garde les filtres dans l'URL (partage du lien, bouton retour)
    const params = new URLSearchParams();
    if (champRecherche.value.trim()) params.set("q", champRecherche.value.trim());
    if (categorie) params.set("categorie", categorie);
    if (tri) params.set("tri", tri);
    const requete = params.toString();
    history.replaceState(null, "", requete ? "?" + requete : window.location.pathname);
  }

  function reinitialiser() {
    form.reset();
    mettreAJour();
    champRecherche.focus();
  }

  champRecherche.addEventListener("input", mettreAJour);
  champCategorie.addEventListener("change", mettreAJour);
  champTri.addEventListener("change", mettreAJour);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    mettreAJour();
  });
  form.addEventListener("reset", () => setTimeout(mettreAJour, 0));
  liste.addEventListener("click", (e) => {
    if (e.target.closest("[data-reinitialiser]")) reinitialiser();
  });

  mettreAJour();
}

/* ---------- 7. Fiche produit ---------- */

function initFicheProduit() {
  const zone = document.getElementById("fiche-produit");
  const produit = trouverProduit(parametreUrl("id"));

  if (!produit) {
    zone.innerHTML = `<div class="alerte"><p>Ce produit est introuvable.</p>
      <a class="bouton bouton--principal" href="produits.html">Retour au catalogue</a></div>`;
    return;
  }

  document.title = produit.nom + " — CampingShop";
  document.getElementById("fil-ariane").insertAdjacentHTML("beforeend",
    `<li><a href="produits.html?categorie=${produit.categorie}">${CATEGORIES[produit.categorie]}</a></li>
     <li aria-current="page">${produit.nom}</li>`);

  const stockFaible = produit.stock <= 5;
  const lignesCaract = Object.entries(produit.caracteristiques)
    .map(([nom, valeur]) => `<tr><th scope="row">${nom}</th><td>${valeur}</td></tr>`)
    .join("");

  zone.innerHTML = `
    <article class="fiche">
      <div class="fiche__image">
        <img src="${imageProduit(produit)}" alt="${produit.nom}" width="600" height="450">
      </div>
      <div class="fiche__infos">
        <p class="carte-produit__categorie">${CATEGORIES[produit.categorie]}</p>
        <h1 class="fiche__titre">${produit.nom}</h1>
        <p class="fiche__prix">${formaterPrix(produit.prix)}</p>
        <p class="stock ${stockFaible ? "stock--faible" : ""}">
          ${stockFaible ? "Plus que " + produit.stock + " en stock" : "En stock"}</p>
        <p>${produit.resume}</p>

        <form class="form-ajout" id="form-ajout" action="panier.html" method="post" novalidate>
          <div class="champ">
            <label for="quantite">Quantité</label>
            <input type="number" id="quantite" name="quantite" value="1" min="1" max="${produit.stock}" step="1" required>
          </div>
          <button type="submit" class="bouton bouton--principal">Ajouter au panier</button>
          <p class="erreur" id="erreur-quantite"></p>
        </form>
      </div>
    </article>

    <div class="fiche__details">
      <section class="bloc" aria-labelledby="titre-description">
        <h2 id="titre-description">Description détaillée</h2>
        <p>${produit.description}</p>
      </section>
      <section class="bloc" aria-labelledby="titre-caracteristiques">
        <h2 id="titre-caracteristiques">Caractéristiques</h2>
        <table class="caracteristiques">
          <caption class="sr-only">Caractéristiques de ${produit.nom}</caption>
          <tbody>${lignesCaract}</tbody>
        </table>
      </section>
    </div>`;

  // Ajout au panier avec la quantité choisie
  document.getElementById("form-ajout").addEventListener("submit", (e) => {
    e.preventDefault();
    const champ = document.getElementById("quantite");
    const erreur = document.getElementById("erreur-quantite");
    const qte = Number(champ.value);
    if (!Number.isInteger(qte) || qte < 1 || qte > produit.stock) {
      erreur.textContent = "Choisissez une quantité entre 1 et " + produit.stock + ".";
      champ.setAttribute("aria-invalid", "true");
      champ.focus();
      return;
    }
    erreur.textContent = "";
    champ.removeAttribute("aria-invalid");
    ajouterAuPanier(produit.id, qte);
    champ.value = 1;
  });

  // Produits de la même catégorie
  const similaires = PRODUITS.filter((p) => p.categorie === produit.categorie && p.id !== produit.id).slice(0, 4);
  if (similaires.length) {
    afficherProduits(document.getElementById("produits-similaires"), similaires);
    document.getElementById("bloc-similaires").hidden = false;
  }
}

/* ---------- 8. Panier ---------- */

function initPanier() {
  const liste = document.getElementById("liste-panier");

  function afficher() {
    const panier = lirePanier();
    const vide = panier.length === 0;
    document.getElementById("panier").hidden = vide;
    document.getElementById("panier-vide").hidden = !vide;
    if (vide) return;

    liste.innerHTML = panier.map((ligne) => {
      const p = trouverProduit(ligne.id);
      return `
        <li class="ligne-panier" data-id="${p.id}">
          <img src="${imageProduit(p)}" alt="" width="110" height="110">
          <div>
            <h3 class="ligne-panier__nom"><a href="produit.html?id=${p.id}">${p.nom}</a></h3>
            <p class="ligne-panier__pu">Prix unitaire : ${formaterPrix(p.prix)}</p>
          </div>
          <div class="ligne-panier__actions">
            <div class="quantite">
              <button type="button" data-action="moins" aria-label="Diminuer la quantité de ${p.nom}" ${ligne.qte <= 1 ? "disabled" : ""}>−</button>
              <label class="sr-only" for="qte-${p.id}">Quantité de ${p.nom}</label>
              <input type="number" id="qte-${p.id}" value="${ligne.qte}" min="1" max="${p.stock}" data-action="saisie">
              <button type="button" data-action="plus" aria-label="Augmenter la quantité de ${p.nom}" ${ligne.qte >= p.stock ? "disabled" : ""}>+</button>
            </div>
            <p class="ligne-panier__total">${formaterPrix(p.prix * ligne.qte)}</p>
            <button type="button" class="supprimer" data-action="supprimer" aria-label="Supprimer ${p.nom} du panier">✕ Supprimer</button>
          </div>
        </li>`;
    }).join("");

    const sousTotal = calculerSousTotal(panier);
    const livraison = calculerLivraison(sousTotal, "standard");
    document.getElementById("panier-sous-total").textContent = formaterPrix(sousTotal);
    document.getElementById("panier-livraison").textContent = livraison === 0 ? "Offerte" : formaterPrix(livraison);
    document.getElementById("panier-total").textContent = formaterPrix(sousTotal + livraison);

    const reste = MODES_LIVRAISON.standard.gratuitDes - sousTotal;
    document.getElementById("panier-info-livraison").textContent = reste > 0
      ? "Plus que " + formaterPrix(reste) + " pour profiter de la livraison offerte !"
      : "Bonne nouvelle : la livraison standard est offerte.";
  }

  liste.addEventListener("click", (e) => {
    const bouton = e.target.closest("button[data-action]");
    if (!bouton) return;
    const ligne = bouton.closest(".ligne-panier");
    const id = Number(ligne.dataset.id);
    const actuelle = lirePanier().find((l) => l.id === id).qte;
    const action = bouton.dataset.action;

    if (action === "plus") modifierQuantite(id, actuelle + 1);
    if (action === "moins") modifierQuantite(id, actuelle - 1);
    if (action === "supprimer") {
      supprimerDuPanier(id);
      afficherToast("Produit retiré du panier");
    }
    afficher();
    // Garde le focus sur le même bouton après le réaffichage
    const meme = liste.querySelector(`[data-id="${id}"] [data-action="${action}"]`);
    if (meme && !meme.disabled) meme.focus();
  });

  liste.addEventListener("change", (e) => {
    if (e.target.dataset.action !== "saisie") return;
    const id = Number(e.target.closest(".ligne-panier").dataset.id);
    modifierQuantite(id, e.target.value);
    afficher();
  });

  document.getElementById("vider-panier").addEventListener("click", () => {
    if (confirm("Voulez-vous vraiment vider votre panier ?")) {
      viderPanier();
      afficher();
    }
  });

  afficher();
}

/* ---------- 9. Formulaire de commande ---------- */

const REGLES = {
  nom: {
    test: (v) => /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,40}$/.test(v),
    vide: "Veuillez saisir votre nom.",
    invalide: "Le nom doit contenir au moins 2 lettres (lettres, espaces, tirets)."
  },
  prenom: {
    test: (v) => /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,40}$/.test(v),
    vide: "Veuillez saisir votre prénom.",
    invalide: "Le prénom doit contenir au moins 2 lettres (lettres, espaces, tirets)."
  },
  email: {
    test: (v) => /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(v),
    vide: "Veuillez saisir votre adresse e-mail.",
    invalide: "Adresse e-mail invalide (ex. : nom@exemple.com)."
  },
  telephone: {
    test: (v) => /^(\+216)?[2-9]\d{7}$/.test(v.replace(/[\s.-]/g, "")),
    vide: "Veuillez saisir votre numéro de téléphone.",
    invalide: "Numéro invalide : 8 chiffres, éventuellement précédés de +216."
  },
  adresse: {
    test: (v) => v.length >= 5,
    vide: "Veuillez saisir votre adresse de livraison.",
    invalide: "L'adresse doit contenir au moins 5 caractères."
  },
  ville: {
    test: (v) => /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,40}$/.test(v),
    vide: "Veuillez saisir votre ville.",
    invalide: "Nom de ville invalide."
  },
  "code-postal": {
    test: (v) => /^\d{4}$/.test(v),
    vide: "Veuillez saisir votre code postal.",
    invalide: "Le code postal doit contenir 4 chiffres."
  },
  titulaire: {
    carte: true,
    test: (v) => /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{3,50}$/.test(v),
    vide: "Veuillez saisir le nom du titulaire.",
    invalide: "Nom du titulaire invalide."
  },
  "numero-carte": {
    carte: true,
    test: (v) => verifierLuhn(v.replace(/\s/g, "")),
    vide: "Veuillez saisir le numéro de carte.",
    invalide: "Numéro de carte invalide (16 chiffres)."
  },
  expiration: {
    carte: true,
    test: (v) => dateExpirationValide(v),
    vide: "Veuillez saisir la date d'expiration.",
    invalide: "Date invalide ou carte expirée (format MM/AA)."
  },
  cvv: {
    carte: true,
    test: (v) => /^\d{3}$/.test(v),
    vide: "Veuillez saisir le cryptogramme.",
    invalide: "Le cryptogramme contient 3 chiffres."
  }
};

// Algorithme de Luhn : contrôle de cohérence des numéros de carte
function verifierLuhn(numero) {
  if (!/^\d{16}$/.test(numero)) return false;
  let somme = 0;
  for (let i = 0; i < numero.length; i++) {
    let chiffre = Number(numero[numero.length - 1 - i]);
    if (i % 2 === 1) {
      chiffre *= 2;
      if (chiffre > 9) chiffre -= 9;
    }
    somme += chiffre;
  }
  return somme % 10 === 0;
}

function dateExpirationValide(valeur) {
  const correspondance = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(valeur);
  if (!correspondance) return false;
  const mois = Number(correspondance[1]);
  const annee = 2000 + Number(correspondance[2]);
  const finDuMois = new Date(annee, mois, 0, 23, 59, 59); // dernier jour du mois
  return finDuMois >= new Date();
}

function afficherErreur(champ, message) {
  const zone = document.getElementById("erreur-" + champ.id);
  if (zone) zone.textContent = message;
  if (message) {
    champ.setAttribute("aria-invalid", "true");
    champ.classList.remove("est-valide");
  } else {
    champ.removeAttribute("aria-invalid");
    champ.classList.add("est-valide");
  }
}

function validerChamp(champ) {
  const regle = REGLES[champ.id];
  if (!regle) return true;
  const valeur = champ.value.trim();
  let message = "";
  if (!valeur) message = regle.vide;
  else if (!regle.test(valeur)) message = regle.invalide;
  afficherErreur(champ, message);
  return message === "";
}

function validerGroupe(nom, message) {
  const coche = document.querySelector(`input[name="${nom}"]:checked`);
  document.getElementById("erreur-" + nom).textContent = coche ? "" : message;
  return Boolean(coche);
}

function initCommande() {
  const form = document.getElementById("form-commande");
  const blocCommande = document.getElementById("bloc-commande");
  const champsCarte = document.getElementById("champs-carte");
  const erreurGlobale = document.getElementById("erreur-globale");

  function modeLivraison() {
    const coche = form.querySelector('input[name="livraison"]:checked');
    return coche ? coche.value : "standard";
  }

  function afficherRecap() {
    const panier = lirePanier();
    const vide = panier.length === 0;
    document.getElementById("alerte-panier-vide").hidden = !vide;
    blocCommande.hidden = vide;
    if (vide) return;

    document.getElementById("recap-articles").innerHTML = panier.map((l) => {
      const p = trouverProduit(l.id);
      return `<li><span>${l.qte} × ${p.nom}</span><span>${formaterPrix(p.prix * l.qte)}</span></li>`;
    }).join("");
    const sousTotal = calculerSousTotal(panier);
    const livraison = calculerLivraison(sousTotal, modeLivraison());
    document.getElementById("commande-sous-total").textContent = formaterPrix(sousTotal);
    document.getElementById("commande-livraison").textContent = livraison === 0 ? "Offerte" : formaterPrix(livraison);
    document.getElementById("commande-total").textContent = formaterPrix(sousTotal + livraison);
  }

  // Affiche/masque les champs de carte selon le paiement choisi
  function majPaiement() {
    const carte = form.querySelector('input[name="paiement"]:checked')?.value === "carte";
    champsCarte.hidden = !carte;
    champsCarte.querySelectorAll("input").forEach((input) => {
      input.required = carte;
      if (!carte) {
        afficherErreur(input, "");
        input.classList.remove("est-valide");
      }
    });
  }

  form.addEventListener("change", (e) => {
    if (e.target.name === "livraison") {
      validerGroupe("livraison", "");
      afficherRecap();
    }
    if (e.target.name === "paiement") {
      validerGroupe("paiement", "");
      majPaiement();
    }
    if (e.target.id === "conditions" && e.target.checked) {
      afficherErreur(e.target, "");
    }
  });

  // Validation au fil de la saisie : à la sortie du champ, puis en direct s'il était en erreur
  form.addEventListener("focusout", (e) => {
    if (REGLES[e.target.id] && e.target.value.trim() !== "") validerChamp(e.target);
  });
  form.addEventListener("input", (e) => {
    const champ = e.target;
    // Mise en forme automatique des champs de carte
    if (champ.id === "numero-carte") {
      champ.value = champ.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
    }
    if (champ.id === "expiration") {
      const chiffres = champ.value.replace(/\D/g, "").slice(0, 4);
      champ.value = chiffres.length > 2 ? chiffres.slice(0, 2) + "/" + chiffres.slice(2) : chiffres;
    }
    if (champ.id === "cvv" || champ.id === "code-postal") {
      champ.value = champ.value.replace(/\D/g, "");
    }
    if (champ.getAttribute("aria-invalid") === "true") validerChamp(champ);
    if (!erreurGlobale.hidden && !form.querySelector(".erreur:not(:empty)")) erreurGlobale.hidden = true;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // site statique : la commande est simulée en JavaScript

    if (lirePanier().length === 0) {
      afficherRecap();
      return;
    }

    const paiementCarte = form.querySelector('input[name="paiement"]:checked')?.value === "carte";
    let premierInvalide = null;

    Object.keys(REGLES).forEach((id) => {
      if (REGLES[id].carte && !paiementCarte) return;
      const champ = document.getElementById(id);
      if (!validerChamp(champ) && !premierInvalide) premierInvalide = champ;
    });

    if (!validerGroupe("livraison", "Veuillez choisir un mode de livraison.") && !premierInvalide) {
      premierInvalide = document.getElementById("livraison-standard");
    }
    if (!validerGroupe("paiement", "Veuillez choisir un mode de paiement.") && !premierInvalide) {
      premierInvalide = document.getElementById("paiement-livraison");
    }

    const conditions = document.getElementById("conditions");
    if (!conditions.checked) {
      afficherErreur(conditions, "Vous devez accepter les conditions générales de vente.");
      if (!premierInvalide) premierInvalide = conditions;
    }

    if (premierInvalide) {
      const nbErreurs = form.querySelectorAll(".erreur:not(:empty)").length;
      erreurGlobale.textContent = nbErreurs > 1
        ? "Le formulaire contient " + nbErreurs + " erreurs. Corrigez les champs signalés en rouge."
        : "Le formulaire contient une erreur. Corrigez le champ signalé en rouge.";
      erreurGlobale.hidden = false;
      premierInvalide.focus();
      return;
    }

    erreurGlobale.hidden = true;
    confirmerCommande();
  });

  function confirmerCommande() {
    const panier = lirePanier();
    const sousTotal = calculerSousTotal(panier);
    const mode = modeLivraison();
    const total = sousTotal + calculerLivraison(sousTotal, mode);
    const paiement = form.querySelector('input[name="paiement"]:checked').value;
    const numero = "CS-" + Date.now().toString().slice(-6);
    const prenom = document.getElementById("prenom").value.trim();
    const email = document.getElementById("email").value.trim();

    const texte = document.getElementById("confirmation-texte");
    texte.textContent = `${prenom}, votre commande n° ${numero} d'un montant de ${formaterPrix(total)} a bien été enregistrée. ` +
      `Livraison : ${MODES_LIVRAISON[mode].nom}. Paiement : ${MODES_PAIEMENT[paiement]}. ` +
      `Un e-mail de confirmation (fictif) sera envoyé à ${email}.`;

    viderPanier();
    form.reset();
    blocCommande.hidden = true;
    document.querySelector(".page__titre").textContent = "Commande confirmée";
    const confirmation = document.getElementById("confirmation");
    confirmation.hidden = false;
    confirmation.focus();
  }

  majPaiement();
  afficherRecap();
}

/* ---------- 10. Démarrage ---------- */

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  majCompteurPanier();
  document.querySelectorAll("[data-annee]").forEach((el) => (el.textContent = new Date().getFullYear()));
  document.addEventListener("click", gererBoutonsAjout);

  const page = document.body.dataset.page;
  if (page === "accueil") initAccueil();
  if (page === "catalogue") initCatalogue();
  if (page === "produit") initFicheProduit();
  if (page === "panier") initPanier();
  if (page === "commande") initCommande();
});

// Synchronise le compteur si le panier change dans un autre onglet
window.addEventListener("storage", (e) => {
  if (e.key === CLE_PANIER) majCompteurPanier();
});
