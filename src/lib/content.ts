export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const site = {
  name: "Silex",
  descriptor: "Ingénierie numérique",
  legalName: "Mohamed Radi",
  city: "Villeurbanne",
  address: "429 cours Émile Zola, 69100 Villeurbanne",
  email: "mohamed.radi1911@gmail.com",
  formAccessKey: "99400261-f96f-43cf-8d4d-755da5f82198",
  phone: "06 22 13 72 33",
  phoneHref: "tel:+33622137233",
  hours: "Lundi au vendredi, 9 h – 18 h",
  responseTime: "sous 24 h, devis écrit sous 48 h",
} as const;

export const cta = {
  href: "/devis",
  label: "Estimer un devis",
} as const;

export const quoteBases = [
  {
    id: "page",
    title: "Page unique",
    price: 450,
    note: "Une page, formulaire, mise en ligne.",
  },
  {
    id: "vitrine",
    title: "Site vitrine",
    price: 890,
    note: "Jusqu’à 5 pages, formulaire, bases du référencement local.",
  },
  {
    id: "reservation",
    title: "Site et réservation",
    price: 1090,
    note: "Le site vitrine, plus un agenda en ligne.",
  },
  {
    id: "identite",
    title: "Identité visuelle",
    price: 790,
    note: "Logo, couleurs, polices et mini-guide d’usage.",
  },
  {
    id: "logiciel",
    title: "Logiciel métier",
    price: 5400,
    note: "Première version : devis, fiches, une équipe.",
  },
  {
    id: "plateforme",
    title: "Plateforme ou application",
    price: 6900,
    note: "Plusieurs personnes, sur le web ou sur mobile.",
  },
  {
    id: "automatisation",
    title: "Automatisation",
    price: 690,
    note: "Un flux, du déclencheur jusqu’au résultat.",
  },
  {
    id: "diagnostic",
    title: "Diagnostic écrit",
    price: 450,
    note: "Carte des flux et ordre des travaux. L’échange préalable est offert.",
  },
] as const;

export const quoteOptions = [
  {
    id: "textes",
    title: "Rédaction des textes",
    price: 220,
    note: "On écrit avec vous, à partir de vos faits.",
  },
  {
    id: "reservation",
    title: "Réservation en ligne",
    price: 320,
    note: "À ajouter si la base ne l’inclut pas.",
    for: ["page", "vitrine"],
  },
  {
    id: "langue",
    title: "Deuxième langue",
    price: 420,
    note: "Les mêmes pages, dans une seconde langue.",
  },
  {
    id: "paiement",
    title: "Paiement en ligne",
    price: 390,
    note: "Acompte ou règlement, via une passerelle.",
    for: ["page", "vitrine", "reservation", "logiciel", "plateforme"],
  },
  {
    id: "espace",
    title: "Espace comptes",
    price: 590,
    note: "Connexion et droits séparés.",
    for: ["vitrine", "reservation", "logiciel", "plateforme"],
  },
  {
    id: "horsligne",
    title: "Mode hors ligne",
    price: 890,
    note: "L’outil continue sans réseau, puis se synchronise.",
    for: ["logiciel", "plateforme"],
  },
  {
    id: "formation",
    title: "Formation d’une heure",
    price: 190,
    note: "Sur place à Villeurbanne, ou en visio.",
  },
] as const;

export const extraPagePrice = 140;

export const monthlyFollowUp = [
  { id: "suivi-site", title: "Suivi mensuel du site", price: 39, for: ["page", "vitrine", "reservation", "identite"] },
  { id: "suivi-outil", title: "Suivi mensuel de l’outil", price: 79, for: ["logiciel", "plateforme", "automatisation"] },
] as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/methode", label: "Méthode" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/ressources", label: "Ressources" },
  { href: "/a-propos", label: "L’agence" },
] as const;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  problems: string[];
  deliverables: string[];
  duration: string;
  price: string;
  prerequisites: string[];
};

export const services: Service[] = [
  {
    slug: "diagnostic-feuille-de-route",
    title: "Diagnostic et feuille de route",
    summary: "Cartographier ce qui existe, puis décider de l’ordre des travaux.",
    audience:
      "Dirigeant de commerce, d’atelier ou de petite structure qui sent que les outils se marchent dessus, sans savoir lequel remplacer en premier.",
    problems: [
      "Les mêmes informations sont ressaisies dans un tableur, une messagerie et un logiciel de caisse.",
      "Personne ne peut dire, en une phrase, où se trouve la version juste d’un devis ou d’un dossier.",
      "Un nouvel outil a déjà été acheté, et l’équipe est revenue aux anciennes habitudes.",
    ],
    deliverables: [
      "Carte des flux actuels : qui fait quoi, avec quel outil, à quel moment.",
      "Liste priorisée : ce qui se règle tout de suite, ce qui attend, ce qui ne vaut pas un logiciel.",
      "Ordre de mise en œuvre et budget indicatif, avant tout devis de réalisation.",
    ],
    duration: "1 à 2 semaines",
    price: "Premier échange offert",
    prerequisites: [
      "Un interlocuteur qui décide, et une personne qui fait le travail au quotidien.",
      "Deux entretiens, plus un accès en lecture aux outils déjà en place.",
      "La liste des tâches qui bloquent vraiment cette semaine, pas un catalogue de souhaits.",
    ],
  },
  {
    slug: "outils-metier",
    title: "Outils métier",
    summary: "Caisse, commandes, dossiers ou suivi client, paramétrés pour votre façon de travailler.",
    audience:
      "Commerce, artisan ou activité de service qui a dépassé le cahier, et qui a besoin d’un outil tenu à jour par toute l’équipe.",
    problems: [
      "Le stock, les commandes ou les rendez-vous vivent dans la tête d’une seule personne.",
      "La caisse et le suivi commercial ne se parlent pas.",
      "Un tableur partagé devient illisible dès que deux personnes le modifient.",
    ],
    deliverables: [
      "Choix argumenté : outil existant à paramétrer, ou développement ciblé si rien ne convient.",
      "Paramétrage, reprise des données utiles, et comptes pour chaque personne.",
      "Formation sur les tâches réelles, puis un court guide de reprise.",
    ],
    duration: "3 à 8 semaines",
    price: "À partir de 5 400 € HT",
    prerequisites: [
      "Un diagnostic, ou un périmètre déjà écrit.",
      "Des exemples de dossiers, tickets ou commandes anonymisés.",
      "Du temps d’équipe pour tester sur de vrais cas, pas seulement en démonstration.",
    ],
  },
  {
    slug: "automatisation",
    title: "Automatisation des flux",
    summary: "Relier ce qui est déjà là, pour que la ressaisie s’arrête.",
    audience:
      "Équipe qui passe la journée à copier des informations d’un formulaire vers un tableur, un e-mail ou un agenda.",
    problems: [
      "Une demande arrivée par message est oubliée dès que la conversation descend.",
      "La facture, le rendez-vous et le dossier client sont créés à la main, trois fois.",
      "Les relances partent quand quelqu’un y pense.",
    ],
    deliverables: [
      "Flux documenté : déclencheur, étapes, cas d’erreur, personne prévenue.",
      "Mise en place par script ou par outil d’automatisation, selon ce qui est le plus simple à maintenir.",
      "Jeu d’essai et courte session pour que l’équipe sache reprendre la main.",
    ],
    duration: "1 à 4 semaines",
    price: "À partir de 690 € HT",
    prerequisites: [
      "Les accès aux outils concernés, et le droit de les connecter.",
      "Un exemple réel du flux, du premier message jusqu’à la pièce finale.",
      "Une personne interne qui accepte d’être le référent après la mise en route.",
    ],
  },
  {
    slug: "site-presence",
    title: "Site et présence locale",
    summary: "Vitrine, réservation et fiche locale. Identité visuelle si vous n’en avez pas.",
    audience:
      "Activité locale qui est invisible, ou dont le site ne dit pas comment démarrer un travail ensemble.",
    problems: [
      "Le site parle de l’entreprise, et le visiteur ne voit pas l’offre ni le moyen de vous écrire.",
      "La fiche Google, les horaires et les services racontent trois versions différentes.",
      "Le site est lent ou illisible sur téléphone, là où vos clients vous cherchent.",
    ],
    deliverables: [
      "Pages essentielles : accueil, offre, preuves, contact, mentions.",
      "Titres, textes et maillage pensés pour les recherches locales.",
      "Mise en ligne, et checklist pour tenir la fiche d’établissement à jour.",
      "Identité (logo, couleurs, polices) à partir de 790 € HT, quand elle n’existe pas.",
      "Réservation en ligne, à partir de 1 090 € HT.",
    ],
    duration: "2 à 5 semaines",
    price: "À partir de 450 € HT",
    prerequisites: [
      "Une phrase vraie sur ce que vous vendez, et à qui.",
      "Photos que vous avez le droit d’utiliser, ou un plan pour les produire.",
      "Le nom de domaine, ou la décision de le créer.",
    ],
  },
  {
    slug: "applications-terrain",
    title: "Applications de terrain",
    summary: "Un outil qui marche dans l’atelier, en magasin, ou sans réseau stable.",
    audience:
      "Équipe qui ne travaille pas derrière un bureau : atelier, point de vente, tournée, collecte.",
    problems: [
      "Le logiciel du siège est inutilisable debout, les mains prises, ou hors ligne.",
      "Les mesures, ventes ou signalements sont notés puis retranscrits le soir.",
      "Le téléphone de l’équipe est devenu l’outil principal, sans filet.",
    ],
    deliverables: [
      "Parcours court, testé sur les tâches du terrain.",
      "Mode hors ligne quand la connexion n’est pas fiable, avec synchronisation ensuite.",
      "Publication ou installation accompagnée, et recette sur des cas réels.",
    ],
    duration: "Selon le périmètre, chiffré après diagnostic",
    price: "À partir de 6 900 € HT",
    prerequisites: [
      "Observation d’une vraie séquence de travail, sur place ou en visio filmée.",
      "Les règles métier qui ne se négocient pas : prix, stocks, pièces obligatoires.",
      "Un groupe pilote prêt à utiliser la version d’essai pendant une semaine.",
    ],
  },
  {
    slug: "mise-en-ligne-securite",
    title: "Mise en ligne et bases de sécurité",
    summary: "Comptes, sauvegardes, accès et lecture simple de vos obligations.",
    audience:
      "Structure qui met un outil en ligne et veut savoir qui peut voir quoi, et comment revenir en arrière.",
    problems: [
      "Tout le monde partage le même mot de passe.",
      "Personne ne sait si une copie des données existe ailleurs que sur un ordinateur.",
      "Le formulaire collecte des informations sans que l’on sache pourquoi, ni combien de temps.",
    ],
    deliverables: [
      "Comptes nominatifs, droits séparés, et procédure quand quelqu’un part.",
      "Sauvegardes testées, et liste de ce qui est hébergé où.",
      "Note courte sur les données collectées : finalité, durée, droit des personnes. Ce n’est pas un audit certifié.",
    ],
    duration: "En même temps que la mise en ligne, puis un point à 30 jours",
    price: "Puis 39 € HT / mois",
    prerequisites: [
      "La liste des personnes qui doivent entrer dans l’outil.",
      "L’hébergeur choisi, ou la décision de le choisir ensemble.",
      "Les formulaires et fichiers qui contiennent des données de clients ou d’adhérents.",
    ],
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  context: string;
  stake: string;
  solution: string;
  result: string;
  stack: string[];
  link?: { href: string; label: string };
};

export const cases: CaseStudy[] = [
  {
    slug: "boutik",
    title: "BoutiK, caisse et gestion pour commerçants",
    kicker: "Caisse",
    context:
      "Logiciel de caisse et de gestion commerciale pour des points de vente : ventes, stocks, employés, reporting, au contact des commerçants.",
    stake:
      "Tenir une caisse utilisable en magasin, encaisser via une passerelle de paiement, et préparer une version iOS publiable, tout en vérifiant que les parcours tiennent.",
    solution:
      "Co-conception de l’application mobile, intégration de la passerelle FedaPay, portage iOS vers App Store Connect, recette fonctionnelle et landing page du produit. La prospection auprès de commerçants a servi à confronter l’outil au terrain.",
    result:
      "103 cas de tests exécutés. Une application menée jusqu’au geste de publication iOS, et des échanges directs avec une centaine de commerçants.",
    stack: ["Flutter", "FedaPay", "iOS", "Recette"],
    link: { href: "https://boutik-landing.web.app/", label: "Voir la landing BoutiK" },
  },
  {
    slug: "miab-tela",
    title: "Miab Tela, commandes d’atelier pour tailleurs",
    kicker: "Application métier",
    context:
      "Artisans tailleurs qui prennent des mesures et des commandes sur-mesure, souvent loin d’un poste fixe et d’une connexion stable.",
    stake:
      "Le carnet de mesures et le calendrier de confection devaient rester utilisables dans l’atelier, même quand le réseau coupe.",
    solution:
      "Application mobile de mensurations, de commandes et de calendrier, conçue hors ligne d’abord, avec synchronisation quand la connexion revient.",
    result:
      "Un flux d’atelier qui continue sans réseau, puis se rattrape. Le code est public, la démo se juge sur le geste métier, pas sur une promesse de chiffre d’affaires.",
    stack: ["Flutter", "Hors ligne", "Synchronisation"],
    link: { href: "https://github.com/RoHsk14/Miab_tela_v2", label: "Voir le dépôt" },
  },
  {
    slug: "objets-perdus",
    title: "Objets perdus, du signalement au dossier",
    kicker: "Plateforme web",
    context:
      "Service de dépôt d’annonces pour biens égarés : une personne signale, une autre recherche, un tiers doit pouvoir suivre le dossier.",
    stake:
      "Éviter les annonces en vrac. Relier un signalement à un lieu, à un moment, et à une suite administrative compréhensible.",
    solution:
      "Plateforme web avec base relationnelle, recherche, et mise en relation. Le modèle de données porte la correspondance entre déclarations, plutôt qu’une simple liste.",
    result:
      "Un parcours complet, du signalement à la gestion du dossier, déployé et consultable. C’est une réalisation de parcours, présentée comme telle.",
    stack: ["Web", "MySQL", "Recherche"],
    link: { href: "https://lost-mu.vercel.app/", label: "Ouvrir la plateforme" },
  },
];

export const steps = [
  {
    title: "Découverte",
    duration: "30 à 60 min",
    text: "On regarde ensemble les outils, les personnes et le blocage principal. Cet échange sert à dire si un diagnostic plus long est utile.",
  },
  {
    title: "Proposition",
    duration: "Quelques jours",
    text: "Vous recevez un périmètre écrit : ce qui est inclus, ce qui ne l’est pas, l’ordre des jalons, et le prix. Rien ne démarre sans cet écrit.",
  },
  {
    title: "Réalisation",
    duration: "Selon le devis",
    text: "Le travail avance par jalons visibles. Vous testez sur vos cas, pas sur une démonstration générique. Un point régulier tient le cap.",
  },
  {
    title: "Reprise",
    duration: "30 à 90 jours",
    text: "L’équipe utilise l’outil pour de vrai. On corrige ce qui coince, et on laisse un guide court pour le jour où l’agence n’est plus dans la pièce.",
  },
] as const;

export const benefits = [
  {
    title: "Moins d’outils ouverts",
    text: "Le but est de réduire les allers-retours, pas d’ajouter une application de plus.",
  },
  {
    title: "Mis en place avec l’équipe",
    text: "Paramétrage, formation et guide de reprise font partie du travail, au même titre que le logiciel.",
  },
  {
    title: "Accès et sauvegardes prévus",
    text: "Qui entre, qui voit quoi, et comment on restaure : ces questions sont dans le périmètre.",
  },
  {
    title: "Devis avant démarrage",
    text: "Le prix et les jalons sont écrits. Ce site n’encaisse rien.",
  },
] as const;

export const audiences = [
  {
    title: "Commerces",
    text: "Caisse, stock, encaissement, et ce que l’équipe doit retrouver en cinq secondes.",
  },
  {
    title: "Artisans",
    text: "Commandes, mesures, agenda d’atelier, y compris quand le réseau manque.",
  },
  {
    title: "Associations",
    text: "Adhésions, collectes, fichiers de membres, et qui a le droit de les ouvrir.",
  },
  {
    title: "Professions libérales",
    text: "Dossiers, rendez-vous, documents, avec une lecture simple des données collectées.",
  },
] as const;

export const engagements = [
  {
    title: "Délai écrit",
    text: "La date est dans le devis. Le retard est à la charge de l’agence.",
  },
  {
    title: "Fichiers remis",
    text: "Le code et les fichiers livrés restent la propriété du client.",
  },
  {
    title: "Réponse sous 24 h",
    text: "Même pour dire que le sujet est en cours de lecture.",
  },
  {
    title: "50 % / 50 %",
    text: "La moitié à la commande, la moitié à la livraison. Rien ne s’encaisse sur ce site.",
  },
] as const;

export const faq = [
  {
    q: "Le diagnostic est-il un engagement ?",
    a: "Non. Le premier échange sert à voir si le sujet est le bon. La suite, diagnostic approfondi ou réalisation, fait l’objet d’un écrit séparé.",
  },
  {
    q: "Travaillez-vous seulement à Villeurbanne ?",
    a: "Les rendez-vous se font à Villeurbanne ou en visio. La mise en place se fait à distance dès que les accès et un interlocuteur sont là. Un passage sur place se décide quand le geste métier ne se comprend pas autrement.",
  },
  {
    q: "Faut-il déjà avoir choisi un logiciel ?",
    a: "Non. Le diagnostic sert justement à éviter d’acheter un outil avant de savoir quel flux il doit porter. Si un logiciel est déjà là, on part de celui-ci.",
  },
  {
    q: "Les prix affichés sont-ils le devis ?",
    a: "Les départs affichés sont une estimation, légèrement sous les grilles publiées par les petits studios en 2026. Une page à 450 € HT, un site vitrine à 890 € HT, un site avec réservation à 1 090 € HT, une identité à 790 € HT, une automatisation à 690 € HT, un premier logiciel métier à 5 400 € HT, une plateforme à 6 900 € HT. Le suivi d’un site part à 39 € HT par mois. Le simulateur additionne ces départs. Le devis réel se revoit ensuite, ligne par ligne. Paiement : 50 % à la commande, 50 % à la livraison.",
  },
  {
    q: "Que se passe-t-il après la mise en route ?",
    a: "Une période de reprise est prévue dans le devis, en général 30 à 90 jours. Au-delà, un support se chifre à part, pour que chacun sache ce qui est inclus.",
  },
] as const;

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  blocks: Block[];
};

export const articles: Article[] = [
  {
    slug: "signes-outils-disperses",
    title: "Cinq signes qu’un commerce jongle avec trop d’outils",
    description:
      "Comment reconnaître qu’un tableur, une messagerie et une caisse font le même travail, et par où commencer sans acheter un sixième logiciel.",
    date: "2026-12-10",
    blocks: [
      {
        type: "p",
        text: "La plupart des petites structures n’ont pas « un problème de digitalisation ». Elles ont trois endroits où la même information devrait vivre, et aucun des trois n’est à jour en même temps.",
      },
      {
        type: "h2",
        text: "Le message devient le dossier",
      },
      {
        type: "p",
        text: "Une commande, un rendez-vous ou une réclamation arrive dans une conversation. Tant que le fil est visible, tout va bien. Dès qu’il descend, la demande n’existe plus pour le reste de l’équipe. Si votre historique de messages est votre seul CRM, le premier signe est là.",
      },
      {
        type: "h2",
        text: "Deux tableurs portent le même nom",
      },
      {
        type: "p",
        text: "« Stocks-final », « stocks-final-v3 », « stocks-final-v3-marie ». La personne qui sait lequel ouvrir est en congé, et les autres attendent. Un fichier partagé sans règle de saisie n’est pas un outil : c’est une archive en mouvement.",
      },
      {
        type: "h2",
        text: "La caisse et le suivi ne se parlent pas",
      },
      {
        type: "p",
        text: "La vente est encaissée. Le stock, la fiche client ou la commande atelier sont mis à jour plus tard, à la main. L’écart ne se voit pas le jour même. Il se voit au moment de commander, de relancer, ou de répondre à un client qui a déjà payé.",
      },
      {
        type: "h2",
        text: "Une seule personne « sait comment ça marche »",
      },
      {
        type: "p",
        text: "Ce n’est pas une compétence, c’est un point de panne. Le jour où cette personne est absente, l’activité ralentit. Un outil utile est celui qu’un remplaçant ouvre sans appel téléphonique.",
      },
      {
        type: "h2",
        text: "Le chiffre du mois demande trois ouvertures",
      },
      {
        type: "p",
        text: "Si répondre à « qu’est-ce qu’on a vendu ? » demande la caisse, un tableur et une boîte mail, le pilotage est déjà en retard sur la journée. Le correctif n’est pas un tableau de bord de plus. C’est de choisir une source, et d’arrêter d’en alimenter trois.",
      },
      {
        type: "p",
        text: "Le diagnostic sert à dessiner ces cinq situations sur votre cas, puis à n’en traiter qu’une en premier. Ajouter un logiciel avant ce tri reproduit le même enchevêtrement, avec un mot de passe supplémentaire.",
      },
    ],
  },
  {
    slug: "ce-que-regarde-un-diagnostic",
    title: "Ce qu’un diagnostic numérique regarde vraiment",
    description:
      "Le contenu d’un diagnostic pour une petite structure : flux, absences, données, et l’ordre des travaux. Pas un catalogue de logiciels.",
    date: "2026-12-10",
    blocks: [
      {
        type: "p",
        text: "Un diagnostic utile tient en une carte et une décision. La carte dit comment le travail circule aujourd’hui. La décision dit ce qu’on change en premier, et ce qu’on laisse tranquille.",
      },
      {
        type: "h2",
        text: "Les outils, et surtout les passages entre eux",
      },
      {
        type: "p",
        text: "La liste des logiciels compte moins que les copier-coller. On suit une information précise — un client, une commande, un adhérent — depuis son arrivée jusqu’à la pièce qui la clôt. Chaque ressaisie est un candidat.",
      },
      {
        type: "h2",
        text: "Ce qui casse quand quelqu’un est absent",
      },
      {
        type: "ul",
        items: [
          "Qui est le seul à connaître le mot de passe.",
          "Quelle tâche attend le retour d’une personne.",
          "Où est rangé le document que tout le monde croit « quelque part sur l’ordinateur ».",
        ],
      },
      {
        type: "h2",
        text: "Ce qui ne doit pas bouger",
      },
      {
        type: "p",
        text: "La caisse, les pièces comptables, les données de santé ou les fichiers d’adhérents ne se migrent pas « pour voir ». Le diagnostic marque ce qui reste en place, et ce qui peut changer sans risque pour la semaine en cours.",
      },
      {
        type: "h2",
        text: "La sortie attendue",
      },
      {
        type: "p",
        text: "Vous repartez avec un ordre : un flux à simplifier maintenant, un outil à paramétrer ou à remplacer ensuite, et une liste de sujets qu’il serait coûteux de traiter trop tôt. Le devis de réalisation vient après, sur ce périmètre-là, pas sur un catalogue.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((item) => item.slug === slug);
}

export function getCase(slug: string) {
  return cases.find((item) => item.slug === slug);
}

export function getArticle(slug: string) {
  return articles.find((item) => item.slug === slug);
}
