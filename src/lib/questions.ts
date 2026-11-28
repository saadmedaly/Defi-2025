import { Question } from "./types";

export const QUESTIONS: Question[] = [
  {
    id: "materiel",
    pilier: "durabilite",
    texte: "Que faites-vous du matériel informatique jugé \"trop vieux\" pour la dernière version de Windows ?",
    aide: "Fin du support de Windows 10 (octobre 2025) : beaucoup de postes encore fonctionnels sont menacés de mise au rebut.",
    options: [
      { label: "On le remplace par du matériel neuf dès que possible", valeur: 0 },
      { label: "On ne sait pas trop, ça traîne dans un local", valeur: 1 },
      { label: "On le réemploie ou le reconditionne en interne", valeur: 2 },
      { label: "On installe Linux dessus et on continue à l'utiliser", valeur: 3 },
    ],
  },
  {
    id: "systeme",
    pilier: "durabilite",
    texte: "Quel système d'exploitation est installé sur la majorité des postes de l'établissement ?",
    options: [
      { label: "Windows avec licences payantes renouvelées régulièrement", valeur: 0 },
      { label: "Un mélange, sans politique claire", valeur: 1 },
      { label: "Windows mais on étudie une alternative libre", valeur: 2 },
      { label: "Une distribution Linux (ou en cours de déploiement)", valeur: 3 },
    ],
  },
  {
    id: "stockage",
    pilier: "responsabilite",
    texte: "Où sont stockées les données pédagogiques et administratives (notes, documents, échanges) ?",
    aide: "Stockage hors UE : enjeu de souveraineté numérique et de conformité RGPD.",
    options: [
      { label: "Sur des services cloud américains grand public", valeur: 0 },
      { label: "On ne sait pas précisément où", valeur: 1 },
      { label: "Sur des services européens, hébergeurs identifiés", valeur: 2 },
      { label: "Sur une Forge/plateforme souveraine ou auto-hébergée", valeur: 3 },
    ],
  },
  {
    id: "logiciels",
    pilier: "responsabilite",
    texte: "Quels logiciels de bureautique et de visioconférence utilisez-vous au quotidien ?",
    options: [
      { label: "Suite propriétaire avec abonnement obligatoire", valeur: 0 },
      { label: "Suite propriétaire mais on commence à chercher des alternatives", valeur: 1 },
      { label: "Mélange libre/propriétaire selon les besoins", valeur: 2 },
      { label: "Suite libre (LibreOffice, BigBlueButton, etc.)", valeur: 3 },
    ],
  },
  {
    id: "abonnements",
    pilier: "responsabilite",
    texte: "Comment décririez-vous le budget \"abonnements numériques\" de l'établissement ?",
    options: [
      { label: "Plusieurs abonnements indispensables et coûteux, difficiles à remettre en cause", valeur: 0 },
      { label: "On les subit sans vraiment les challenger", valeur: 1 },
      { label: "On a commencé à en abandonner certains", valeur: 2 },
      { label: "Très peu d'abonnements, on privilégie le libre et le gratuit pérenne", valeur: 3 },
    ],
  },
  {
    id: "ecosysteme",
    pilier: "inclusion",
    texte: "Les élèves et familles qui n'ont pas d'équipement \"de marque\" ou récent arrivent-ils à suivre sans difficulté ?",
    aide: "Écosystèmes fermés : des outils qui ne fonctionnent bien que sur du matériel ou des comptes spécifiques excluent une partie du public.",
    options: [
      { label: "Non, certains outils demandent un équipement ou compte spécifique", valeur: 0 },
      { label: "Parfois, selon les enseignants", valeur: 1 },
      { label: "Globalement oui, on y fait attention", valeur: 2 },
      { label: "Oui, nos outils sont pensés pour fonctionner partout, pour tous", valeur: 3 },
    ],
  },
  {
    id: "sensibilisation",
    pilier: "inclusion",
    texte: "Les élèves et équipes sont-ils sensibilisés et associés aux choix numériques de l'établissement ?",
    options: [
      { label: "Non, ce sont des décisions prises sans eux", valeur: 0 },
      { label: "Un peu, de façon ponctuelle", valeur: 1 },
      { label: "Oui, via des éco-délégués ou un club informatique", valeur: 2 },
      { label: "Oui, ils participent activement à des projets numériques libres", valeur: 3 },
    ],
  },
  {
    id: "autonomie",
    pilier: "inclusion",
    texte: "Qui peut réparer, administrer ou faire évoluer vos outils numériques si un prestataire externe disparaît ?",
    options: [
      { label: "Personne en interne, tout dépend d'un prestataire", valeur: 0 },
      { label: "Une seule personne, sans doublure", valeur: 1 },
      { label: "Une petite équipe technique interne existe", valeur: 2 },
      { label: "Une communauté large (équipe + élèves + partenaires) est formée", valeur: 3 },
    ],
  },
];
