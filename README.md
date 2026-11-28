# Le Village Numérique Résistant

Candidature **Équipe CodeNuit** pour le sujet national 2025 « Le Village Numérique Résistant :
Comment les établissements scolaires peuvent tenir tête aux Big Tech ? » (démarche
[NIRD](https://nird.forge.apps.education.fr/) — Numérique Inclusif, Responsable et Durable),
traité en répétition pour la Nuit de l'Info 2026.

Application Next.js en français qui permet à un établissement de :

1. **Faire un diagnostic** (8 questions sur les 3 piliers NIRD : Inclusion, Responsabilité,
   Durabilité) ;
2. **Obtenir un plan de transition progressif**, priorisé selon les réponses, relié à de vraies
   ressources NIRD (voir [CREDITS.md](./CREDITS.md)) ;
3. **Préparer une contribution** (retour d'expérience) à partager avec la communauté NIRD,
   exportable en Markdown ou par e-mail — rien n'est publié automatiquement.

Un sélecteur de profil (élève / enseignant·e / famille / collectivité) adapte le conseil concret
affiché pour chaque action du plan.

## Stack technique

- [Next.js](https://nextjs.org/) 16 (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/) 4
- Aucune base de données externe : les réponses au diagnostic et le profil choisi sont
  conservés uniquement dans le `localStorage` du navigateur (rien n'est envoyé à un serveur).
- Aucun service payant, aucune clé d'API, aucune carte bancaire requise.

## Installation et lancement

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

## Build de production

```bash
npm run build
npm run start
```

## Qualité

```bash
npm run lint
```

## Déploiement (à faire vous-même)

Ce projet est prêt pour un déploiement gratuit sur [Vercel](https://vercel.com/) (créateur de
Next.js, offre gratuite sans carte bancaire pour les projets personnels) :

**Option A — en ligne de commande :**

```bash
npx vercel
```

Suivre les instructions (connexion à un compte Vercel gratuit, puis `npx vercel --prod` pour
publier). La commande affichera l'URL publique une fois le déploiement terminé.

**Option B — depuis le tableau de bord Vercel :**

1. Pousser ce dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com/), cliquer sur "Add New Project" et importer le dépôt.
3. Laisser les réglages par défaut (Next.js est détecté automatiquement) et cliquer sur
   "Deploy".

Cette étape n'a pas été exécutée automatiquement : seul le porteur du projet, avec son propre
compte, peut l'effectuer.

## Licence

Ce projet est distribué sous licence [MIT](./LICENSE). Voir [CREDITS.md](./CREDITS.md) pour la
liste des ressources externes citées.
