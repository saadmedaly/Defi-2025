"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { calculerScores, libellePilier, scoreGlobal, ScorePiliers } from "@/lib/scoring";
import { genererPlan } from "@/lib/plan";
import { chargerProfil, chargerReponses } from "@/lib/storage";
import { Profil } from "@/lib/types";
import ProfilSelector from "@/components/ProfilSelector";

const ICONES_RESSOURCE: Record<string, string> = {
  site: "🌐",
  video: "🎬",
  article: "📰",
  podcast: "🎙️",
};

export default function PlanPage() {
  // Rendu initial identique serveur/navigateur : on ne lit le localStorage
  // qu'après l'hydratation, pour éviter un Hydration failed.
  const [etat, setEtat] = useState<{
    pret: boolean;
    scores: ScorePiliers | null;
    profil: Profil;
  }>({ pret: false, scores: null, profil: "enseignant" });
  const { pret, scores, profil } = etat;

  function setProfil(p: Profil) {
    setEtat((e) => ({ ...e, profil: p }));
  }

  useEffect(() => {
    const reponses = chargerReponses();
    const scoresCharges =
      reponses && Object.keys(reponses).length > 0 ? calculerScores(reponses) : null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture du localStorage, indisponible côté serveur
    setEtat({ pret: true, scores: scoresCharges, profil: chargerProfil() ?? "enseignant" });
  }, []);

  if (!pret) {
    return (
      <div className="mx-auto max-w-xl text-center text-stone-500 dark:text-stone-400">
        Chargement du diagnostic…
      </div>
    );
  }

  if (!scores) {
    return (
      <div className="mx-auto max-w-xl text-center">
        <h1 className="mb-4 text-2xl font-bold">Aucun diagnostic trouvé</h1>
        <p className="mb-6 text-stone-600 dark:text-stone-300">
          Répondez d&apos;abord au diagnostic pour obtenir votre plan de transition personnalisé.
        </p>
        <Link
          href="/diagnostic"
          className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          Faire le diagnostic
        </Link>
      </div>
    );
  }

  const { actions: plan, estGenerique } = genererPlan(scores);
  const global = scoreGlobal(scores);

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="mb-1 text-2xl font-bold">Votre plan de transition NIRD</h1>
        <p className="mb-4 text-stone-600 dark:text-stone-300">
          Adaptez l&apos;affichage à votre rôle :
        </p>
        <ProfilSelector profil={profil} onChange={setProfil} />
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold">Indicateur d&apos;autonomie numérique</h2>
          <span className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
            {global.toFixed(1)} / 3
          </span>
        </div>
        <p className="mb-4 text-xs text-stone-500 dark:text-stone-400">
          ⚠️ Cet indicateur est un repère pédagogique propre à ce projet, pas une note officielle
          NIRD. Il est calculé comme la moyenne de vos réponses (0 = très dépendant des Big Tech,
          3 = très autonome) sur chacun des 3 piliers, puis moyenné sur l&apos;ensemble.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <BarrePilier label={libellePilier("inclusion")} valeur={scores.inclusion} />
          <BarrePilier label={libellePilier("responsabilite")} valeur={scores.responsabilite} />
          <BarrePilier label={libellePilier("durabilite")} valeur={scores.durabilite} />
        </div>
      </section>

      <section>
        <h2 className="mb-1 text-xl font-bold">
          {estGenerique
            ? "Pistes générales pour continuer à progresser"
            : "Actions prioritaires, de la plus urgente à la plus avancée"}
        </h2>
        {estGenerique && (
          <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">
            ℹ️ Votre diagnostic ne déclenche aucune alerte précise : votre établissement semble
            déjà autonome sur les 3 piliers. Les 3 pistes ci-dessous sont des suggestions
            générales de poursuite, pas des actions priorisées par vos réponses.
          </p>
        )}
        <ol className="flex flex-col gap-4">
          {plan.map((action, i) => {
            const premiere = i === 0 && !estGenerique;
            return (
            <li
              key={action.id}
              className={`rounded-xl border p-5 ${
                premiere
                  ? "border-emerald-600 bg-emerald-50/60 ring-1 ring-emerald-600 dark:bg-emerald-950/40"
                  : "border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
              }`}
            >
              {premiere && (
                <p className="mb-2 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  👉 Commencez par cette action
                </p>
              )}
              <div className="mb-1 flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                    {libellePilier(action.pilier)}
                  </p>
                  <h3 className="font-bold">{action.titre}</h3>
                </div>
              </div>
              <p className="mb-2 ml-10 text-stone-600 dark:text-stone-300">{action.description}</p>
              {!estGenerique && (
                <p className="mb-3 ml-10 text-xs text-stone-500 dark:text-stone-400">
                  Déclenchée par vos réponses sur le pilier{" "}
                  <strong>{libellePilier(action.pilier)}</strong> (score {scores[action.pilier].toFixed(1)}
                  /3, seuil de déclenchement : {action.seuil}/3).
                </p>
              )}
              {action.parProfil[profil] && (
                <p className="mb-3 ml-10 rounded-lg bg-emerald-50 p-3 text-sm dark:bg-emerald-950">
                  <strong>Pour vous :</strong> {action.parProfil[profil]}
                </p>
              )}
              {action.ressources.length > 0 && (
                <ul className="ml-10 flex flex-wrap gap-2">
                  {action.ressources.map((r) => (
                    <li key={r.url}>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-stone-300 px-3 py-1 text-xs hover:border-emerald-500 dark:border-stone-700"
                      >
                        <span aria-hidden>{ICONES_RESSOURCE[r.type]}</span> {r.titre}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            );
          })}
        </ol>
      </section>

      <section className="rounded-xl border border-dashed border-emerald-400 p-5 text-center">
        <p className="mb-3">Prêt à partager où vous en êtes avec la communauté NIRD ?</p>
        <Link
          href="/contribuer"
          className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          Préparer ma contribution
        </Link>
      </section>
    </div>
  );
}

function BarrePilier({ label, valeur }: { label: string; valeur: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span>{valeur.toFixed(1)} / 3</span>
      </div>
      <div className="h-2 w-full rounded-full bg-stone-200 dark:bg-stone-800">
        <div
          className="h-2 rounded-full bg-emerald-600"
          style={{ width: `${(valeur / 3) * 100}%` }}
        />
      </div>
    </div>
  );
}
