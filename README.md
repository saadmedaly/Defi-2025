# Le Village Numérique Résistant

🔗 **Version en ligne : [defi-2025.vercel.app](https://defi-2025.vercel.app/)**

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
   exportable en Markdown ou par e-mail — rien n'est publié automatiquement. La page affiche
   un exemple sourcé (lycée Carnot) et les canaux réels de partage (forum Tchap, e-mail,
   Mastodon) confirmés sur le site officiel NIRD.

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

## Conformité au sujet officiel 2025

| Exigence (réf. PDF) | Nature | Statut | Comment le jury vérifie |
|---|---|---|---|
| App en ligne à la fin de la Nuit (p.1, encadré « Important ! ») | Obligatoire | Validée | Ouvrir https://defi-2025.vercel.app/ |
| Licence libre de la production (p.1) | Obligatoire | Validée | [LICENSE](./LICENSE) (MIT) |
| Ressources libres de droit (p.1) | Obligatoire | Validée | [CREDITS.md](./CREDITS.md) — aucune image/photo, uniquement police Google Fonts et émojis |
| Expérience ludique/interactive, comprendre les 3 piliers NIRD (p.1, « Objectifs ») | Obligatoire (forme libre) | Validée | `/diagnostic` (8 questions taguées par pilier) → `/plan` (scores + plan priorisé) |
| Mettre en valeur les solutions NIRD (p.1) | Obligatoire | Validée | Chaque action du plan est reliée à une vraie ressource NIRD citée dans le sujet |
| Faciliter la contribution à la communauté, en interne et à l'extérieur (p.1) | Obligatoire | Partielle | `/contribuer` : export réel + canaux réels (Tchap, e-mail, Mastodon) ; publication effective dépend d'un service externe, hors contrôle de l'app |
| Publics multiples : élèves, enseignants, familles, collectivités (p.1) | Suggérée par le sujet | Validée | Sélecteur de profil sur `/plan`, conseil concret par rôle sur chaque action |
| Format libre (p.1) | Suggérée | Choix d'équipe : application web Next.js | — |
| Sélecteur de profil, jeu de questions, format Markdown du REX | — | Choix d'équipe, non exigés par le sujet | — |
| Barème officiel chiffré | — | Non trouvé dans le PDF | Aucune pondération n'est présentée comme officielle dans ce projet |

## Scénario de démonstration jury (90 secondes)

1. **Accueil** (`/`) — « Face à la fin de Windows 10, les établissements sont pris en étau entre
   matériel jeté trop tôt, licences coûteuses et données hors UE. » Cliquer sur **Commencer le
   diagnostic**.
2. **Diagnostic** (`/diagnostic`) — Répondre aux 8 questions sur les piliers Inclusion,
   Responsabilité, Durabilité. Montrer qu'une ligne de réponse entière est cliquable.
3. **Plan** (`/plan`) — Montrer l'indicateur (explicitement présenté comme pédagogique, pas
   officiel), puis l'action mise en avant « 👉 Commencez par cette action » et la phrase
   « Déclenchée par vos réponses sur le pilier X ». Changer de profil (élève/famille/etc.) pour
   montrer que le conseil concret change.
4. **Contribuer** (`/contribuer`) — Montrer l'exemple sourcé du lycée Carnot, remplir le
   formulaire, cliquer **Télécharger mon REX (.md)**, ouvrir le fichier téléchargé. Montrer les
   canaux réels de partage en bas de page (forum Tchap NIRD, e-mail du collectif, Mastodon).
5. Conclure : « Tout est gratuit, sans carte bancaire, sous licence MIT, et déployé sur Vercel. »

## Licence

Ce projet est distribué sous licence [MIT](./LICENSE). Voir [CREDITS.md](./CREDITS.md) pour la
liste des ressources externes citées.
