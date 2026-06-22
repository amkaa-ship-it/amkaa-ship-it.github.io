// ---- LES CHIFFRES DU JEU ----
let score = 0;
let multiplicateur = 1;
let productionParSeconde = 0;
let planeteActuelle = 0;

// ---- LES PLANETES ----
// chaque planete a un nom et un nombre d'etoiles pour l'atteindre
const planetes = [
  { nom: "🌊 Neptune",  seuil: 0 },
  { nom: "🔵 Uranus",   seuil: 50 },
  { nom: "💍 Saturne",  seuil: 200 },
  { nom: "🪐 Jupiter",  seuil: 500 },
  { nom: "🔴 Mars",     seuil: 1000 },
  { nom: "🌍 Terre",    seuil: 2000 },
  { nom: "♀️ Vénus",   seuil: 5000 },
  { nom: "☿ Mercure",  seuil: 10000 },
  { nom: "☀️ Soleil",  seuil: 20000 },
];

// ---- LES ITEMS DU SHOP ----
// chaque item a un nom, une production par seconde, un prix et un prix de base
const items = [
  { id: "sonde",     nom: "🛸 Sonde spatiale", production: 1,   prix: 100,   prixBase: 100   },
  { id: "satellite", nom: "🛰️ Satellite",      production: 5,   prix: 200,   prixBase: 200   },
  { id: "telescope", nom: "🔭 Téléscope",       production: 20,  prix: 300,  prixBase: 300  },
  { id: "trou_noir", nom: "⚫ Trou noir",        production: 100, prix: 400, prixBase: 400 },
];

// ---- ON RECUPERE LES ELEMENTS DE LA PAGE ----
const affichage = document.getElementById("affichage");
const bouton = document.getElementById("clic");
const planeteAffichage = document.getElementById("planete");
const shop = document.querySelector(".shop");

// ---- ON CREE LES BOUTONS DU SHOP ----
// pour chaque item on cree un bouton et on l'ajoute au shop
items.forEach(function(item) {
  const btn = document.createElement("button");
  btn.id = item.id;
  btn.innerHTML = item.nom + "<br><small>" + item.prix + " étoiles • ×0</small>";

  btn.addEventListener("click", function() {
    if (score >= item.prix) {
      // on achete l'item
      score -= item.prix;
      item.quantite = (item.quantite || 0) + 1;
      productionParSeconde += item.production;
      // le prix augmente a chaque achat
      item.prix = Math.floor(item.prixBase * Math.pow(1.5, item.quantite));
      btn.innerHTML = item.nom + "<br><small>" + item.prix + " étoiles • ×" + item.quantite + "</small>";
      mettreAJour();
    } else {
      // pas assez d'etoiles
      afficherMessage();
    }
  });

  shop.appendChild(btn);
});

// ---- CLIC SUR LA FUSEE ----
bouton.addEventListener("click", function() {
  score += multiplicateur;
  mettreAJour();
  verifierPlanete();

  // on fait tomber des fusees
  for (let i = 0; i < 3; i++) {
    setTimeout(creerFusee, i * 100);
  }

  // animation de la fusee
  bouton.style.transform = "scale(0.95) rotate(5deg)";
  bouton.style.animation = "none";
  setTimeout(function() {
    bouton.style.transform = "";
    bouton.style.animation = "";
  }, 300);
});

// ---- PRODUCTION AUTOMATIQUE ----
// toutes les secondes on ajoute les etoiles automatiques
setInterval(function() {
  score += productionParSeconde;
  mettreAJour();
  verifierPlanete();
}, 1000);

// ---- MET A JOUR LE SCORE ----
function mettreAJour() {
  affichage.textContent = score + " étoiles";
}

// ---- CHANGE LA PLANETE ----
// verifie si on a assez d'etoiles pour une nouvelle planete
function verifierPlanete() {
  const carteHTML = document.querySelector(".planete-item");

  for (let i = planetes.length - 1; i >= 0; i--) {
    if (score >= planetes[i].seuil) {
      if (i !== planeteActuelle) {
        planeteActuelle = i;
        planeteAffichage.textContent = planetes[i].nom;

        // on garde la planete en memoire avant le timeout
        const planete = planetes[i];

        // fondu sortant
        carteHTML.style.opacity = "0";

        setTimeout(function() {
          const parties = planete.nom.split(" ");
          carteHTML.querySelector(".planete-emoji").textContent = parties[0];
          carteHTML.querySelector(".planete-nom").textContent = parties.slice(1).join(" ");
          carteHTML.querySelector(".planete-seuil").textContent = planete.seuil + " étoiles";
          // fondu entrant
          carteHTML.style.opacity = "1";
        }, 500);
      }
      break;
    }
  }
}

// ---- MESSAGE ERREUR ----
// apparait quand on a pas assez d'etoiles
function afficherMessage() {
  const msg = document.createElement("div");
  msg.textContent = "❌ Pas assez d'étoiles !";

  // on place le message au dessus du score
  const pos = affichage.getBoundingClientRect();
  msg.style.position = "fixed";
  msg.style.left = (pos.left + pos.width / 2) + "px";
  msg.style.top = (pos.top - 50) + "px";
  msg.style.transform = "translateX(-50%)";
  msg.style.color = "red";
  msg.style.fontSize = "30px";
  msg.style.fontWeight = "bold";
  msg.style.fontFamily = "Orbitron, sans-serif";
  msg.style.pointerEvents = "none";
  msg.style.zIndex = "999";
  msg.style.opacity = "0";
  msg.style.transition = "opacity 0.5s ease";
  document.body.appendChild(msg);

  setTimeout(function() { msg.style.opacity = "1"; }, 10);
  setTimeout(function() { msg.style.opacity = "0"; }, 1500);
  setTimeout(function() { msg.remove(); }, 2000);
}

// ---- FUSEES QUI TOMBENT ----
// cree une fusee qui tombe depuis le haut de l'ecran
function creerFusee() {
  const fusee = document.createElement("div");
  fusee.textContent = "🚀";
  fusee.style.position = "fixed";
  fusee.style.top = "-50px";
  fusee.style.left = Math.random() * 100 + "vw";
  fusee.style.fontSize = Math.random() * 30 + 30 + "px";
  fusee.style.opacity = "1";
  fusee.style.zIndex = "0";
  fusee.style.pointerEvents = "none";
  fusee.style.transition = "top " + (Math.random() * 3 + 2) + "s linear";
  document.body.appendChild(fusee);

  // la fusee tombe
  setTimeout(function() { fusee.style.top = "110vh"; }, 100);
  // on la supprime apres
  setTimeout(function() { fusee.remove(); }, 6000);
}