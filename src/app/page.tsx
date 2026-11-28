import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12">
      <section className="text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
          David contre Goliath, Astérix contre l&apos;Empire numérique
        </p>
        <h1 className="mb-4 text-3xl font-extrabold sm:text-4xl">
          Face au Goliath numérique, votre établissement peut devenir
          un village résistant
        </h1>
        <p className="mx-auto max-w-2xl text-xl font-medium text-stone-800 dark:text-stone-100">
          En 8 questions, obtenez un plan d&apos;action concret et priorisé pour réduire la
          dépendance numérique de votre établissement.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-stone-600 dark:text-stone-300">
          Matériel rendu obsolète, licences coûteuses, données hébergées hors UE,
          écosystèmes fermés… La démarche <strong>NIRD</strong> (Numérique Inclusif,
          Responsable et Durable) aide les établissements scolaires à reprendre la
          main, progressivement et sans tout changer d&apos;un coup.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/diagnostic"
            className="rounded-lg bg-emerald-600 px-8 py-4 text-lg font-bold text-white shadow-md transition hover:bg-emerald-700 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            Commencer le diagnostic →
          </Link>
          <Link
            href="/a-propos"
            className="rounded-lg border border-stone-300 px-6 py-4 font-medium text-stone-700 hover:border-emerald-500 dark:border-stone-700 dark:text-stone-200"
          >
            Découvrir la démarche NIRD
          </Link>
        </div>
        <p className="mt-3 text-xs text-stone-500 dark:text-stone-400">
          Gratuit, sans compte, sans donnée envoyée à un serveur — 3 minutes.
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        <CarteEtape
          numero="1"
          titre="Diagnostic"
          description="8 questions sur votre matériel, vos logiciels et vos pratiques pour situer votre établissement sur les 3 piliers NIRD."
        />
        <CarteEtape
          numero="2"
          titre="Plan de transition"
          description="Un plan d'actions priorisé et progressif, relié à de vraies ressources NIRD pour passer à l'action."
        />
        <CarteEtape
          numero="3"
          titre="Contribution"
          description="Préparez un retour d'expérience structuré à partager avec la communauté NIRD."
        />
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
        <h2 className="mb-2 text-xl font-bold">Les trois piliers de la démarche NIRD</h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          <li>
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">Inclusion</p>
            <p className="text-sm text-stone-600 dark:text-stone-300">
              Des outils accessibles à tous, et des équipes/élèves associés aux choix numériques.
            </p>
          </li>
          <li>
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">Responsabilité</p>
            <p className="text-sm text-stone-600 dark:text-stone-300">
              Des données et logiciels maîtrisés, moins de dépendance aux abonnements et au cloud hors UE.
            </p>
          </li>
          <li>
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">Durabilité</p>
            <p className="text-sm text-stone-600 dark:text-stone-300">
              Réemploi du matériel, lutte contre l&apos;obsolescence programmée, usage de Linux.
            </p>
          </li>
        </ul>
      </section>
    </div>
  );
}

function CarteEtape({
  numero,
  titre,
  description,
}: {
  numero: string;
  titre: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
      <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
        {numero}
      </div>
      <h3 className="mb-1 font-bold">{titre}</h3>
      <p className="text-sm text-stone-600 dark:text-stone-300">{description}</p>
    </div>
  );
}
