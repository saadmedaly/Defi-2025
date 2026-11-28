"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { QUESTIONS } from "@/lib/questions";
import { Reponses } from "@/lib/types";
import { chargerReponses, sauvegarderReponses } from "@/lib/storage";

export default function DiagnosticPage() {
  const router = useRouter();
  const [etape, setEtape] = useState(0);
  const [reponses, setReponses] = useState<Reponses>({});

  // On ne lit le localStorage qu'après l'hydratation pour que le HTML
  // initial soit identique serveur/navigateur (évite un Hydration failed).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture du localStorage, indisponible côté serveur
    setReponses((actuelles) => chargerReponses() ?? actuelles);
  }, []);

  const question = QUESTIONS[etape];
  const total = QUESTIONS.length;
  const repondu = reponses[question.id] !== undefined;
  const dernier = etape === total - 1;

  function choisir(valeur: number) {
    const maj = { ...reponses, [question.id]: valeur };
    setReponses(maj);
    sauvegarderReponses(maj);
  }

  function suivant() {
    if (dernier) {
      router.push("/plan");
    } else {
      setEtape((e) => e + 1);
    }
  }

  function precedent() {
    setEtape((e) => Math.max(0, e - 1));
  }

  return (
    <div className="mx-auto max-w-2xl">
      <p className="mb-2 text-sm font-medium text-stone-500 dark:text-stone-400">
        Question {etape + 1} sur {total}
      </p>
      <div
        className="mb-6 h-2 w-full rounded-full bg-stone-200 dark:bg-stone-800"
        role="progressbar"
        aria-valuenow={etape + 1}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div
          className="h-2 rounded-full bg-emerald-600 transition-all"
          style={{ width: `${((etape + 1) / total) * 100}%` }}
        />
      </div>

      <h1 className="mb-1 text-xl font-bold sm:text-2xl">{question.texte}</h1>
      {question.aide && (
        <p className="mb-5 text-sm text-stone-500 dark:text-stone-400">{question.aide}</p>
      )}

      <fieldset className="flex flex-col gap-3" aria-label={question.texte}>
        <legend className="sr-only">{question.texte}</legend>
        {question.options.map((opt) => {
          const selectionne = reponses[question.id] === opt.valeur;
          return (
            <label
              key={opt.valeur}
              className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border-2 p-4 transition focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-emerald-600 ${
                selectionne
                  ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950"
                  : "border-stone-200 bg-white hover:border-emerald-400 dark:border-stone-800 dark:bg-stone-900"
              }`}
            >
              <input
                type="radio"
                name={question.id}
                value={opt.valeur}
                checked={selectionne}
                onChange={() => choisir(opt.valeur)}
                className="mt-1 h-4 w-4 accent-emerald-600"
              />
              <span>{opt.label}</span>
            </label>
          );
        })}
      </fieldset>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={precedent}
          disabled={etape === 0}
          className="rounded-lg border border-stone-300 px-5 py-2 font-medium disabled:opacity-40 dark:border-stone-700"
        >
          ← Précédent
        </button>
        <button
          type="button"
          onClick={suivant}
          disabled={!repondu}
          className="rounded-lg bg-emerald-600 px-6 py-2 font-semibold text-white disabled:opacity-40 hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          {dernier ? "Voir mon plan de transition →" : "Suivant →"}
        </button>
      </div>
    </div>
  );
}
