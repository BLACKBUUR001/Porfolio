/* Données des projets : copie de assets/js/main.js (site actuel) */
const Y = "#ffc61a", K = "#0a0a0a", D1 = "#161616", D2 = "#1d1d1d";

const PROJECTS = [
  { name: "MuridPro", type: "Mobile", desc: "Accompagnement spirituel", wide: true, img: "assets/img/muridpro.jpg",
    url: "https://www.figma.com/proto/R1UovdnSla519lwIdwfO3e/Murid-pro-V4?node-id=1782-10949&viewport=639%2C300%2C0.12&t=2VgUJ8ey9BNZoPcZ-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1782%3A10949&page-id=0%3A1" },
  { name: "Domtrust", type: "Mobile", desc: "Aide ménagère", img: "assets/img/domtrust.webp",
    url: "https://www.figma.com/proto/zTXUbU0cSBhNrevVGUsg6M/Maquette-UI?node-id=186-4307&viewport=750%2C487%2C0.43&t=M7ssMc5fImnTqHtf-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=76%3A3&page-id=8%3A4486" },
  // hidden : absent des listes, visible seulement via projet.html?p=gouvnum&k=<key>
  { name: "Gouvnum", type: "Web", desc: "Plateforme gouvernementale", wide: true, tone: Y, ac: K, hidden: true, key: "rJ3rP3Xm",
    url: "https://www.figma.com/proto/nFFNc3kwgvcmswoyT9gffY/GouvNum?node-id=132-2198&viewport=-260%2C-722%2C0.16&t=kgAGWjvBHDKI8oop-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=132%3A2198&page-id=0%3A1&show-proto-sidebar=1" },
  { name: "SenDon", type: "Mobile", desc: "Don de sang · CNTS", img: "assets/img/sendon.jpg",
    url: "https://www.figma.com/proto/yjgTqAqKJzrRcJX3rggype/SenDon?node-id=202-2230&viewport=138%2C438%2C0.09&t=nFpfcZ7NGf7VqjEJ-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=201%3A1239&show-proto-sidebar=1&page-id=0%3A1" },
  { name: "The Booker Hotels", type: "Web", desc: "Réservation d'hôtels", wide: true, tone: D1, ac: Y,
    url: "https://www.figma.com/proto/fnKU4v23NoWQueM89710WM/Bookers-hotels?node-id=298-4011&t=jipBfZqCRMwEX1zf-1&scaling=scale-down&content-scaling=fixed&page-id=298%3A1546&starting-point-node-id=298%3A4011" },
  { name: "The Bookers App", type: "Mobile", desc: "Réservation d'hôtels", tone: Y, ac: K,
    url: "https://www.figma.com/proto/fnKU4v23NoWQueM89710WM/Bookers-hotels?node-id=1227-19254&t=Fn7mLQ2By0dQaYDP-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1227%3A19254" },
  { name: "Sunu Events", type: "Web", desc: "Billetterie & événementiel", tone: D2, ac: Y,
    url: "https://www.figma.com/proto/RFdHzTEwzCh38Ucz3CEOOD/Sen-Events?node-id=1-166&starting-point-node-id=1%3A166&t=WVXtrvQyfjDCfZI1-1" },
  { name: "Smart Park", type: "Web", desc: "Réservation de parking", tone: D1, ac: Y,
    url: "https://www.figma.com/proto/AfU2RgnaIsMBkkZYgsLIVB/Smart-park?node-id=2-2&t=MtDQissVwidW7x8Z-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2&show-proto-sidebar=1" },
  { name: "ONN", type: "Web", desc: "Observatoire National du Numérique", tone: Y, ac: K,
    url: "https://www.figma.com/proto/zFHIhkHjyaNHSkdohhPZQm/Observatoire-National-de-Num%C3%A9rique?node-id=1-2&t=hR7bFxWYJNmW1Obq-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1" },
  { name: "Batinov", type: "Web", desc: "Site vitrine · construction modulaire", tone: D1, ac: Y,
    url: "https://www.figma.com/proto/zEKWZ6aXTLSvmwWEepjryo/Batinov-2.0?node-id=147-110&p=f&t=AmG82ginkumEP48r-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1" },
  { name: "Diass Industries", type: "Web", desc: "Site corporate", tone: D2, ac: Y,
    url: "https://www.figma.com/proto/78zv7Fl8Er3K0SQAEYTvI2/Diass-industries?node-id=1-2&page-id=0%3A1&starting-point-node-id=1%3A2&t=ZoB3pdTOeJhtxGZW-1" },
  { name: "CPPS", type: "Web", desc: "Chaîne parlementaire", tone: Y, ac: K,
    url: "https://www.figma.com/proto/OnyCsM1lSm7VnOPRQtS9aQ/CPPS?node-id=251-4013&t=gTR1AgdKNASyCDNo-0&scaling=scale-down&content-scaling=fixed&page-id=251%3A3472&starting-point-node-id=251%3A4013" },
  { name: "Landing Page NT", type: "Web", desc: "Landing page · Niane Technologie", wide: true, tone: D2, ac: Y,
    url: "https://www.figma.com/proto/qOpzn2iVEW7V1Htlt3fCn0/NT-landingpage?node-id=5-2&t=AjmOsrJrkoVzUDVB-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1" },
];

/* =========================================================
   Études de cas (page projet.html?p=slug)
   Source : explications de Cheikh projet par projet, + Notion pour Domtrust.
   Un projet sans entrée ici affiche une page courte : présentation + prototype.
   Champs : tagline, status (optionnel), context, problem[], solution[[titre, texte]],
   method[[titre, texte]], features[], audience[]
   ========================================================= */
const CASES = {
  MuridPro: {
    tagline: "Une application qui accompagne chaque utilisateur dans son cheminement spirituel, au quotidien.",
    context: "MuridPro est une application d'accompagnement spirituel. Elle réunit au même endroit tout ce dont l'utilisateur a besoin pour sa pratique : lire des xassidas et le Coran, programmer ses lectures (drouss), faire ses duas et son tasbih, trouver la Qibla et regarder des vidéos spirituelles.",
    problem: [
      "Les contenus spirituels (xassidas, Coran, vidéos) sont éparpillés entre plusieurs applications, sites et groupes.",
      "Il est difficile de garder une pratique régulière sans outil pour programmer et suivre ses lectures.",
      "Les outils du quotidien (tasbih, duas, direction de la Qibla) ne sont pas réunis dans une même expérience.",
      "Les vidéos spirituelles sont noyées dans des réseaux sociaux qui ne sont pas pensés pour elles.",
    ],
    solution: [
      ["Bibliothèque spirituelle", "Lecture des xassidas et du Coran en PDF, dans un lecteur pensé pour une lecture confortable."],
      ["Programme de lectures", "L'utilisateur planifie ses drouss et ses lectures pour garder une pratique régulière."],
      ["Outils de pratique", "Duas, tasbih numérique et boussole de la Qibla, accessibles en un geste depuis l'accueil."],
      ["Vidéos spirituelles", "Un fil de vidéos courtes, au format vertical façon TikTok, dédié aux contenus spirituels."],
    ],
    method: [
      ["Comprendre la pratique", "Lister les gestes spirituels du quotidien que l'application doit accompagner, de la lecture au tasbih."],
      ["Organiser les contenus", "Regrouper xassidas, Coran, drouss, duas et vidéos dans une architecture simple à parcourir."],
      ["Concevoir les écrans", "Un accueil qui met les outils de pratique à portée de main, puis chaque module dans une UI apaisée et lisible."],
      ["Prototyper", "Relier les parcours clés dans un prototype Figma interactif, de l'accueil à la lecture et aux vidéos."],
    ],
    features: [
      "Lecture des xassidas et du Coran en PDF",
      "Programmation des lectures et des drouss",
      "Duas et tasbih numérique",
      "Boussole de la Qibla",
      "Fil de vidéos spirituelles au format vertical",
    ],
    audience: ["Fidèles qui veulent une pratique régulière", "Lecteurs de xassidas et du Coran", "Communauté mouride, au Sénégal et dans la diaspora"],
  },

  Domtrust: {
    tagline: "Aider les foyers sénégalais à trouver facilement une aide ménagère de confiance.",
    status: "Projet en cours",
    context: "Domtrust est une application qui met en relation les foyers sénégalais avec des aides ménagères et des agences de services à domicile : ménage, garde d'enfants, aide aux personnes âgées. Un système de matching propose les profils les plus adaptés au besoin de chaque foyer.",
    problem: [
      "Trouver une aide ménagère fiable passe encore surtout par le bouche-à-oreille.",
      "Les compétences, les disponibilités et les tarifs manquent de transparence.",
      "Aucun espace centralisé ne regroupe plusieurs agences et profils.",
      "Les prestations sont difficiles à suivre une fois la personne trouvée.",
    ],
    solution: [
      ["Matching", "Le foyer décrit son besoin, l'application propose les profils les plus adaptés selon le service, la localisation et la disponibilité."],
      ["Profils transparents", "Expérience, services proposés, avis et tarifs visibles avant de réserver."],
      ["Réservation & suivi", "Réservation avec calendrier, paiement sécurisé et suivi des prestations dans l'application."],
    ],
    method: [
      ["Analyser le problème", "Partir des freins concrets des foyers : confiance, manque de transparence, offre dispersée."],
      ["Penser deux publics", "Les foyers qui cherchent une aide, et les agences qui gèrent leurs profils et leur planning."],
      ["Définir le matching", "Choisir les critères qui comptent pour proposer le bon profil : besoin, localisation, disponibilité."],
      ["Maquetter & prototyper", "Concevoir les parcours de l'application mobile dans Figma, jusqu'au prototype interactif."],
    ],
    features: [
      "Matching selon le besoin, la localisation et la disponibilité",
      "Profils détaillés avec avis",
      "Réservation en ligne avec calendrier",
      "Paiement sécurisé",
      "Suivi des prestations",
      "Messagerie intégrée",
    ],
    audience: ["Foyers et familles", "Actifs avec peu de temps", "Personnes âgées", "Agences de services à domicile"],
  },

  Gouvnum: {
    tagline: "Centraliser et valider les projets numériques de l'État avant leur lancement.",
    context: "Gouvnum est une plateforme gouvernementale du Sénégal. Le constat de départ : beaucoup de projets numériques publics se ressemblent, et certaines institutions les lancent sans vérification préalable. Avec Gouvnum, chaque institution soumet son projet digital, qui est examiné par différentes commissions avant d'être validé.",
    problem: [
      "De nombreux projets numériques publics se ressemblent et font doublon.",
      "Des institutions lancent leurs projets sans vérification ni coordination.",
      "Aucune vue d'ensemble ne recense les projets numériques de l'État.",
      "Les décisions sur les projets ne suivent pas un circuit de validation clair.",
    ],
    solution: [
      ["Soumission centralisée", "Chaque institution dépose son projet digital sur une seule plateforme, dans un format commun."],
      ["Circuit de commissions", "Le projet passe devant les commissions concernées, avec un suivi de son avancement à chaque étape."],
      ["Décision claire", "Le projet est validé, ou on oriente l'institution vers la fusion avec un projet existant."],
      ["Vue d'ensemble", "Un référentiel des projets numériques de l'État pour repérer les doublons."],
    ],
    method: [
      ["Comprendre le circuit", "Cartographier le parcours d'un projet, de la soumission par l'institution à la décision finale."],
      ["Définir les rôles", "Distinguer l'expérience des institutions qui soumettent et celle des commissions qui examinent."],
      ["Concevoir les écrans", "Formulaire de soumission guidé, tableau de suivi des statuts, espace d'examen pour les commissions."],
      ["Prototyper", "Relier les parcours clés dans un prototype Figma interactif."],
    ],
    features: [
      "Soumission guidée d'un projet digital",
      "Suivi du statut à chaque étape d'examen",
      "Espace d'examen pour les commissions",
      "Décision : validation ou fusion avec un projet existant",
      "Référentiel des projets numériques de l'État",
    ],
    audience: ["Institutions publiques", "Commissions d'examen", "Pilotage du numérique de l'État"],
  },

  SenDon: {
    tagline: "Donner son sang plus facilement, et être récompensé pour son engagement.",
    context: "SenDon est une application de don de sang pensée pour la CNTS (Centre National de Transfusion Sanguine) au Sénégal. Elle aide les donneurs à suivre les campagnes de collecte, à réserver leur créneau, à connaître leur groupe sanguin et à être récompensés pour leurs dons.",
    problem: [
      "Les donneurs ne savent pas toujours où et quand ont lieu les campagnes de collecte.",
      "Prendre rendez-vous pour donner son sang n'est pas simple.",
      "Beaucoup de personnes ne connaissent pas leur groupe sanguin.",
      "Peu de choses motivent les donneurs à revenir régulièrement.",
    ],
    solution: [
      ["Campagnes & planning", "Les campagnes de don de sang affichées avec leur lieu et leurs dates, et la réservation d'un créneau."],
      ["Groupe sanguin", "Le donneur retrouve son groupe sanguin et l'historique de ses dons dans son profil."],
      ["Récompenses", "Des prix et des bons d'achat pour remercier et fidéliser les donneurs."],
    ],
    method: [
      ["Comprendre le parcours du donneur", "De la découverte d'une campagne jusqu'au don, puis au retour pour un nouveau don."],
      ["Lever les freins", "Rendre visibles les campagnes et simplifier la réservation d'un créneau."],
      ["Motiver le retour", "Intégrer un système de récompenses pour encourager le don régulier."],
      ["Maquetter & prototyper", "Concevoir les écrans de l'application mobile et le prototype interactif dans Figma."],
    ],
    features: [
      "Liste des campagnes de don de sang",
      "Réservation d'un créneau dans le planning",
      "Groupe sanguin et historique des dons",
      "Prix et bons d'achat pour les donneurs",
    ],
    audience: ["Donneurs de sang", "Nouveaux donneurs", "CNTS et équipes de collecte"],
  },

  "The Booker Hotels": {
    tagline: "Trouver et réserver un hôtel ou une chambre en quelques clics, depuis le web.",
    context: "The Booker Hotels est une plateforme web de réservation. Les visiteurs y découvrent des hôtels, comparent les chambres et réservent leur séjour en ligne. Le projet existe aussi en version application mobile (The Bookers App).",
    problem: [
      "Comparer plusieurs hôtels et chambres prend du temps.",
      "Les informations utiles (prix, disponibilités, équipements) sont dispersées.",
      "Réserver demande souvent d'appeler ou de passer par plusieurs intermédiaires.",
    ],
    solution: [
      ["Recherche & filtres", "Trouver un hôtel selon la destination, les dates et le budget."],
      ["Fiches claires", "Photos, chambres, équipements et prix réunis sur une même page."],
      ["Réservation en ligne", "Choix de la chambre et confirmation de la réservation dans un parcours court."],
    ],
    method: [
      ["Cartographier le parcours", "De la recherche d'un hôtel jusqu'à la confirmation de la réservation."],
      ["Hiérarchiser l'information", "Mettre en avant ce qui aide à décider : photos, prix, disponibilités."],
      ["Concevoir les pages", "Accueil, résultats de recherche, fiche hôtel et tunnel de réservation."],
      ["Prototyper", "Relier le parcours complet dans un prototype Figma interactif."],
    ],
    features: [
      "Recherche par destination, dates et budget",
      "Fiches hôtels et chambres détaillées",
      "Réservation en ligne",
      "Récapitulatif et confirmation de séjour",
    ],
    audience: ["Voyageurs", "Touristes", "Professionnels en déplacement"],
  },

  "The Bookers App": {
    tagline: "Réserver un hôtel, une chambre ou un restaurant, directement depuis son téléphone.",
    context: "The Bookers App est la version mobile de The Booker Hotels. Elle reprend le même service de réservation d'hôtels et de chambres, élargi aux restaurants, avec des parcours pensés pour le téléphone.",
    problem: [
      "Réserver un hôtel ou un restaurant depuis un téléphone est souvent laborieux.",
      "Les informations utiles sont dispersées entre plusieurs applications et sites.",
      "Les parcours de réservation web ne sont pas adaptés à un usage mobile rapide.",
    ],
    solution: [
      ["Recherche rapide", "Trouver un hôtel, une chambre ou un restaurant en quelques gestes."],
      ["Fiches lisibles", "Photos, prix et disponibilités adaptés à un petit écran."],
      ["Réservation mobile", "Un parcours court, pensé pour être fait d'une main."],
    ],
    method: [
      ["Partir du web", "Reprendre le service de The Booker Hotels et l'adapter aux usages mobiles."],
      ["Simplifier les parcours", "Réduire le nombre d'étapes entre la recherche et la confirmation."],
      ["Concevoir les écrans", "Accueil, recherche, fiche établissement et réservation, en mobile first."],
      ["Prototyper", "Relier les écrans dans un prototype Figma interactif."],
    ],
    features: [
      "Réservation d'hôtels et de chambres",
      "Réservation de restaurants",
      "Recherche et filtres",
      "Suivi des réservations",
    ],
    audience: ["Voyageurs", "Clients de restaurants", "Utilisateurs mobiles"],
  },

  "Sunu Events": {
    tagline: "Une plateforme événementielle pour acheter ses billets et organiser ses événements.",
    context: "Sunu Events réunit tout ce qui touche à l'événementiel au Sénégal, avec deux espaces. L'espace acheteur permet de découvrir les événements, d'acheter ses billets et de les retrouver. L'espace organisateur permet de créer, planifier et suivre l'avancement de ses événements.",
    problem: [
      "Trouver les événements à venir et acheter un billet reste compliqué.",
      "Les billets achetés sont difficiles à retrouver le jour J.",
      "Les organisateurs n'ont pas d'outil simple pour créer et suivre leurs événements.",
    ],
    solution: [
      ["Espace acheteur", "Découvrir les événements, acheter son billet et retrouver tous ses billets au même endroit."],
      ["Espace organisateur", "Créer un événement, le planifier et suivre son état d'avancement."],
      ["Une seule plateforme", "Les deux côtés de l'événement, public et organisateurs, réunis dans un même produit."],
    ],
    method: [
      ["Séparer les deux publics", "Concevoir deux espaces distincts : acheteurs et organisateurs."],
      ["Parcours acheteur", "De la découverte d'un événement à l'achat, puis à la consultation des billets."],
      ["Parcours organisateur", "De la création d'un événement à sa planification et à son suivi."],
      ["Prototyper", "Relier les deux espaces dans un prototype Figma interactif."],
    ],
    features: [
      "Catalogue des événements",
      "Achat de billets en ligne",
      "Espace « Mes billets »",
      "Création et planification d'événements",
      "Suivi de l'avancement des événements",
    ],
    audience: ["Public et participants", "Organisateurs d'événements"],
  },

  "Smart Park": {
    tagline: "Trouver et réserver une place de parking au Sénégal, sans tourner en rond.",
    context: "Smart Park est une application de stationnement pensée pour le Sénégal. Elle aide les automobilistes à trouver un parking et à réserver leur place à l'avance.",
    problem: [
      "Trouver une place de parking en ville fait perdre du temps.",
      "On ne sait pas à l'avance si un parking a encore des places libres.",
      "Il n'est pas possible de réserver sa place avant d'arriver.",
    ],
    solution: [
      ["Trouver un parking", "Les parkings disponibles autour de soi ou de sa destination."],
      ["Réserver sa place", "Choisir un créneau et réserver sa place avant d'arriver."],
      ["Suivre sa réservation", "Retrouver ses réservations en cours dans l'application."],
    ],
    method: [
      ["Comprendre le besoin", "Partir du trajet de l'automobiliste, jusqu'à l'arrivée au parking."],
      ["Simplifier la réservation", "Réduire la réservation à quelques étapes : parking, créneau, confirmation."],
      ["Concevoir les écrans", "Recherche, fiche parking, réservation et suivi."],
      ["Prototyper", "Relier le parcours complet dans un prototype Figma interactif."],
    ],
    features: [
      "Recherche de parkings",
      "Réservation d'une place",
      "Choix du créneau",
      "Suivi des réservations",
    ],
    audience: ["Automobilistes", "Gestionnaires de parkings"],
  },

  ONN: {
    tagline: "Suivre les indicateurs clés du numérique au Sénégal, en un coup d'œil.",
    context: "L'ONN (Observatoire National du Numérique) est une plateforme qui permet de consulter les KPI du secteur numérique au Sénégal, sous forme d'indicateurs lisibles.",
    problem: [
      "Les données sur le numérique sont dispersées entre plusieurs sources.",
      "Les chiffres bruts sont difficiles à lire et à comparer.",
      "Il manque une vue d'ensemble de l'évolution du secteur.",
    ],
    solution: [
      ["Indicateurs centralisés", "Les KPI du numérique réunis sur une seule plateforme."],
      ["Visualisation", "Des graphiques et des chiffres clés pour lire les données rapidement."],
      ["Vue d'ensemble", "Une lecture claire de l'état du secteur numérique."],
    ],
    method: [
      ["Recenser les indicateurs", "Identifier les KPI à présenter et leur organisation par thème."],
      ["Choisir les visualisations", "Associer à chaque indicateur la forme la plus lisible : chiffre clé, courbe, comparaison."],
      ["Concevoir les pages", "Tableaux de bord et pages thématiques, de la vue d'ensemble au détail."],
      ["Prototyper", "Relier les pages dans un prototype Figma interactif."],
    ],
    features: [
      "Tableau de bord des KPI du numérique",
      "Indicateurs organisés par thème",
      "Graphiques et chiffres clés",
    ],
    audience: ["Décideurs publics", "Acteurs du numérique", "Chercheurs et journalistes"],
  },

  Batinov: {
    tagline: "Un site vitrine aussi modulaire que les bâtiments qu'il présente.",
    context: "Batinov est une entreprise privée spécialisée dans la construction modulaire de bâtiments. Le site devait refléter ce savoir-faire : une landing page et un site vitrine soignés, eux-mêmes construits de façon modulaire.",
    problem: [
      "La construction modulaire est un concept encore peu connu du grand public.",
      "Il fallait donner confiance et présenter le savoir-faire de l'entreprise.",
      "Le site devait pouvoir évoluer facilement avec de nouvelles réalisations et offres.",
    ],
    solution: [
      ["Design modulaire", "Une page construite en blocs réutilisables, à l'image des bâtiments de Batinov."],
      ["Mise en valeur", "Réalisations, avantages de la construction modulaire et offres présentés clairement."],
      ["Conversion", "Des appels à l'action pour prendre contact avec l'entreprise."],
    ],
    method: [
      ["Comprendre l'activité", "Saisir ce qui fait la différence de la construction modulaire."],
      ["Penser en modules", "Concevoir un système de sections réutilisables, comme une construction modulaire."],
      ["Concevoir la vitrine", "Landing page et pages vitrines soignées, orientées prise de contact."],
      ["Prototyper", "Relier les pages dans un prototype Figma interactif."],
    ],
    features: [
      "Landing page de présentation",
      "Pages vitrines de l'entreprise",
      "Mise en avant des réalisations",
      "Prise de contact",
    ],
    audience: ["Particuliers", "Entreprises", "Promoteurs immobiliers"],
  },

  "Diass Industries": {
    tagline: "Un site corporate pour présenter une entreprise du bâtiment avec sérieux et clarté.",
    context: "Diass Industries est une entreprise privée du secteur du bâtiment. Le projet : concevoir son site corporate, une vitrine qui présente l'entreprise, ses activités et ses réalisations.",
    problem: [
      "L'entreprise avait besoin d'une présence en ligne professionnelle.",
      "Ses activités et réalisations devaient être présentées clairement.",
      "Les visiteurs devaient pouvoir prendre contact facilement.",
    ],
    solution: [
      ["Site corporate", "Une vitrine qui présente l'entreprise, ses valeurs et ses activités."],
      ["Réalisations", "Les projets de l'entreprise mis en valeur."],
      ["Prise de contact", "Des points de contact visibles sur l'ensemble du site."],
    ],
    method: [
      ["Comprendre l'entreprise", "Ses activités, ses clients et l'image à transmettre."],
      ["Structurer le site", "Organiser les pages : entreprise, activités, réalisations, contact."],
      ["Concevoir l'interface", "Une identité corporate sobre et professionnelle."],
      ["Prototyper", "Relier les pages dans un prototype Figma interactif."],
    ],
    features: [
      "Présentation de l'entreprise",
      "Pages activités",
      "Réalisations",
      "Contact",
    ],
    audience: ["Clients", "Partenaires", "Investisseurs"],
  },

  CPPS: {
    tagline: "La chaîne parlementaire sénégalaise et panafricaine, en direct et à la demande.",
    context: "CPPS est une chaîne parlementaire sénégalaise et panafricaine. La plateforme permet de regarder la chaîne en direct, de consulter le programme et de retrouver les émissions.",
    problem: [
      "Le public a besoin d'un accès simple au direct de la chaîne.",
      "Le programme et les émissions doivent être faciles à consulter.",
      "Les contenus parlementaires doivent rester accessibles et lisibles par tous.",
    ],
    solution: [
      ["Direct", "Le live de la chaîne mis en avant dès l'arrivée sur la plateforme."],
      ["Programme", "La grille des programmes, claire et facile à parcourir."],
      ["Émissions", "Un espace pour retrouver les émissions et leurs vidéos."],
    ],
    method: [
      ["Comprendre les usages", "Regarder en direct, consulter le programme, retrouver une émission."],
      ["Hiérarchiser", "Placer le direct au cœur de l'expérience, puis le programme et les émissions."],
      ["Concevoir les pages", "Accueil avec le live, programme, émissions et lecteur vidéo."],
      ["Prototyper", "Relier les pages dans un prototype Figma interactif."],
    ],
    features: [
      "Lecteur du direct",
      "Programme de la chaîne",
      "Catalogue des émissions",
      "Vidéos à la demande",
    ],
    audience: ["Citoyens", "Public panafricain", "Journalistes et observateurs"],
  },

  "Landing Page NT": {
    tagline: "Une landing page pour présenter Niane Technologie et convertir les visiteurs en clients.",
    context: "NT (Niane Technologie) avait besoin d'une page vitrine. Le projet : concevoir une landing page qui présente l'entreprise et ses services, et qui transforme les visiteurs en clients.",
    problem: [
      "L'entreprise avait besoin d'une présence en ligne claire et convaincante.",
      "L'offre devait être comprise en quelques secondes.",
      "Les visiteurs devaient être guidés jusqu'à la prise de contact.",
    ],
    solution: [
      ["Message clair", "Une accroche et une présentation des services qui vont droit au but."],
      ["Preuves", "Des sections qui rassurent et donnent envie de faire confiance."],
      ["Conversion", "Des appels à l'action répartis le long de la page jusqu'au contact."],
    ],
    method: [
      ["Comprendre l'offre", "Ce que propose Niane Technologie et à qui."],
      ["Construire le récit", "Organiser la page de l'accroche jusqu'à l'appel à l'action."],
      ["Concevoir la landing", "Une interface pensée pour la conversion."],
      ["Prototyper", "Finaliser la page dans un prototype Figma interactif."],
    ],
    features: [
      "Section d'accroche",
      "Présentation des services",
      "Appels à l'action",
      "Formulaire de contact",
    ],
    audience: ["Prospects", "Entreprises clientes"],
  },
};

const slugify = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
PROJECTS.forEach(p => { p.slug = slugify(p.name); p.case = CASES[p.name] || null; });
const RATIO = {"muridpro":"1600/800","domtrust":"3000/2250","sendon":"1800/1200","the-booker-hotels":"1312/824","diass-industries":"1312/824","cpps":"692/432","the-bookers-app":"586/1358"};
PROJECTS.forEach(p => {
  p.shot = p.img || `assets/img/proto/${p.slug}.jpg`;
  p.ar = RATIO[p.slug] || '656/412';
});
const LISTED = PROJECTS.filter(p => !p.hidden);
const projectUrl = p => `projet.html?p=${p.slug}${p.hidden ? `&k=${p.key}` : ""}`;
