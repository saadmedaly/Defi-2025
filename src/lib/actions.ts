import { Action } from "./types";

// Toutes les URLs ci-dessous sont celles citées dans le sujet officiel
// "La Nuit de l'Info 2025" (collectif NIRD). Aucune URL inventée.
export const ACTIONS: Action[] = [
  {
    id: "linux-postes",
    pilier: "durabilite",
    seuil: 2,
    titre: "Installer Linux sur les postes jugés obsolètes",
    description:
      "Plutôt que de jeter du matériel qui fonctionne encore, installez une distribution Linux légère pour prolonger sa durée de vie de plusieurs années.",
    ressources: [
      {
        titre: "Windows 11 : l'alternative des logiciels libres (France 3 Alpes)",
        url: "https://video.echirolles.fr/w/hVykGUtRZqRen6eiutqRvQ",
        type: "video",
      },
      {
        titre: "\"Linux, c'est facile !\" — élèves du lycée Carnot",
        url: "https://tube-numerique-educatif.apps.education.fr/w/3LXem3XK4asbwZa5R1qGkW",
        type: "video",
      },
    ],
    parProfil: {
      eleve: "Proposez à votre club informatique d'organiser une \"install party\" Linux sur les vieux postes du CDI.",
      enseignant: "Testez une distribution Linux sur un poste de classe avant d'envisager un déploiement plus large.",
      famille: "Demandez en conseil d'établissement si le réemploi de matériel via Linux a été étudié.",
      collectivite: "Chiffrez le coût évité (achat neuf vs. reconditionnement + Linux) pour arbitrer le budget informatique.",
    },
  },
  {
    id: "reconditionnement",
    pilier: "durabilite",
    seuil: 1,
    titre: "Mettre en place une filière de réemploi / reconditionnement",
    description:
      "L'obsolescence est souvent programmée par le logiciel, pas par le matériel. Organisez une filière locale de reconditionnement.",
    ressources: [
      {
        titre: "Logiciel obsolète : l'État obligé de jeter des milliers d'ordinateurs ? (France Info)",
        url: "https://www.youtube.com/watch?v=76T8oubek-c",
        type: "video",
      },
      {
        titre: "L'Ordinateur Obsolète (Back Market)",
        url: "https://www.youtube.com/watch?v=S6GLqkhykmA",
        type: "video",
      },
    ],
    parProfil: {
      eleve: "Rejoignez ou créez un club informatique dédié au reconditionnement des postes de l'établissement.",
      enseignant: "Intégrez un mini-projet de reconditionnement dans un cours de technologie ou NSI.",
      famille: "Proposez de donner un ordinateur familial encore fonctionnel à la filière de réemploi de l'établissement.",
      collectivite: "Mettez en relation l'établissement avec une recyclerie ou association locale de reconditionnement.",
    },
  },
  {
    id: "forge-souveraine",
    pilier: "responsabilite",
    seuil: 2,
    titre: "Migrer les données vers une plateforme souveraine",
    description:
      "Rapatrier les données pédagogiques hors des clouds américains grand public, vers des outils hébergés en Europe ou en interne.",
    ressources: [
      {
        titre: "Site officiel du projet NIRD (Forge des communs numériques éducatifs)",
        url: "https://nird.forge.apps.education.fr/",
        type: "site",
      },
      {
        titre: "Mises à jour de Windows : le logiciel libre comme solution ? (France Inter)",
        url: "https://www.radiofrance.fr/franceinter/podcasts/le-grand-reportage-de-france-inter/le-grand-reportage-du-mardi-14-octobre-2025-4136495",
        type: "podcast",
      },
    ],
    parProfil: {
      eleve: "Utilisez de préférence les outils proposés par votre ENT ou la Forge plutôt que des services grand public.",
      enseignant: "Centralisez vos ressources de cours sur un espace institutionnel plutôt qu'un drive personnel grand public.",
      famille: "Vérifiez auprès de l'établissement où sont hébergées les données scolaires de votre enfant.",
      collectivite: "Soutenez le passage à un hébergement académique ou souverain dans vos prochains marchés publics numériques.",
    },
  },
  {
    id: "suite-libre",
    pilier: "responsabilite",
    seuil: 2,
    titre: "Adopter une suite bureautique et de visioconférence libre",
    description:
      "Remplacer progressivement les outils propriétaires par des équivalents libres, pérennes et sans abonnement obligatoire.",
    ressources: [
      {
        titre: "Site officiel du projet NIRD",
        url: "https://nird.forge.apps.education.fr/",
        type: "site",
      },
    ],
    parProfil: {
      eleve: "Essayez LibreOffice pour vos devoirs et exposés au lieu d'une suite propriétaire.",
      enseignant: "Partagez vos supports de cours au format ouvert (.odt, .odp) pour qu'ils restent lisibles par tous.",
      famille: "Installez une suite libre gratuite à la maison, compatible avec les documents envoyés par l'école.",
      collectivite: "Budgétez la formation des équipes aux outils libres plutôt que le renouvellement de licences.",
    },
  },
  {
    id: "desabonnement",
    pilier: "responsabilite",
    seuil: 1,
    titre: "Auditer et réduire les abonnements numériques",
    description:
      "Lister tous les abonnements numériques de l'établissement et challenger chacun : est-il indispensable ? Existe-t-il une alternative libre ?",
    ressources: [
      {
        titre: "Site officiel du projet NIRD",
        url: "https://nird.forge.apps.education.fr/",
        type: "site",
      },
    ],
    parProfil: {
      eleve: "Faites remonter via vos éco-délégués les outils numériques que vous jugez peu utiles ou mal adaptés.",
      enseignant: "Signalez à votre direction les abonnements que vous n'utilisez plus dans votre pratique.",
      famille: "Demandez en conseil d'établissement une transparence sur le budget des abonnements numériques.",
      collectivite: "Centralisez un audit annuel des licences numériques financées pour arbitrer les renouvellements.",
    },
  },
  {
    id: "outils-inclusifs",
    pilier: "inclusion",
    seuil: 2,
    titre: "Choisir des outils accessibles sans équipement ni compte spécifique",
    description:
      "Vérifier que chaque outil numérique utilisé fonctionne sur un navigateur standard, sans exiger de matériel ou de compte propriétaire coûteux.",
    ressources: [
      {
        titre: "Site officiel du projet NIRD",
        url: "https://nird.forge.apps.education.fr/",
        type: "site",
      },
    ],
    parProfil: {
      eleve: "Signalez à un enseignant si un outil demandé en devoir ne fonctionne pas sur votre équipement.",
      enseignant: "Avant d'imposer un outil numérique, vérifiez qu'il fonctionne pour tous les élèves de la classe.",
      famille: "Faites remonter à l'établissement les difficultés d'accès rencontrées par votre enfant.",
      collectivite: "Intégrez un critère d'accessibilité matérielle dans le cahier des charges des outils numériques financés.",
    },
  },
  {
    id: "club-numerique",
    pilier: "inclusion",
    seuil: 1,
    titre: "Créer ou renforcer un club informatique / éco-délégués numérique",
    description:
      "Associer les élèves aux choix et à la maintenance numérique de l'établissement, pour construire une autonomie collective durable.",
    ressources: [
      {
        titre: "En savoir plus sur le projet NIRD au lycée Carnot (Café Pédagogique)",
        url: "https://www.cafepedagogique.net/2025/04/27/bruay-labuissiere-voyage-au-centre-du-libre-educatif/",
        type: "article",
      },
      {
        titre: "Le projet NIRD présenté en vidéo par les élèves du lycée Carnot",
        url: "https://tube-numerique-educatif.apps.education.fr/w/pZCnzPKTYX2iF38Qh4ZGmq",
        type: "video",
      },
    ],
    parProfil: {
      eleve: "Proposez la création d'un club informatique ou rejoignez les éco-délégués pour porter ces sujets.",
      enseignant: "Accompagnez un groupe d'élèves volontaires dans un club informatique autour du réemploi et du libre.",
      famille: "Encouragez votre enfant à s'investir dans une initiative numérique de l'établissement.",
      collectivite: "Financez du matériel ou des interventions associatives pour soutenir ces clubs.",
    },
  },
  {
    id: "autonomie-technique",
    pilier: "inclusion",
    seuil: 1,
    titre: "Former une petite équipe technique interne, documentée et transmissible",
    description:
      "Réduire la dépendance à un prestataire unique en formant plusieurs personnes (y compris des élèves) capables de maintenir les outils numériques.",
    ressources: [
      {
        titre: "Site officiel du projet NIRD",
        url: "https://nird.forge.apps.education.fr/",
        type: "site",
      },
    ],
    parProfil: {
      eleve: "Participez aux côtés des techniciens réseau pour apprendre à maintenir les postes de l'établissement.",
      enseignant: "Documentez vos pratiques numériques pour qu'elles survivent à un changement de prestataire.",
      famille: "Valorisez auprès de l'établissement les compétences numériques que vous pourriez apporter bénévolement.",
      collectivite: "Mutualisez un poste de technicien numérique entre plusieurs petits établissements.",
    },
  },
];
