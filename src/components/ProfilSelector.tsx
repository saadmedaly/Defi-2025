"use client";

import { Profil } from "@/lib/types";
import { sauvegarderProfil } from "@/lib/storage";

const PROFILS: { id: Profil; label: string }[] = [
  { id: "eleve", label: "Élève" },
  { id: "enseignant", label: "Enseignant·e" },
  { id: "famille", label: "Famille" },
  { id: "collectivite", label: "Collectivité" },
];

export default function ProfilSelector({
  profil,
  onChange,
}: {
  profil: Profil;
  onChange: (p: Profil) => void;
}) {
  return (
    <fieldset className="flex flex-wrap gap-2" aria-label="Choisir votre profil">
      <legend className="sr-only">Je suis…</legend>
      {PROFILS.map((p) => {
        const actif = p.id === profil;
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={actif}
            onClick={() => {
              onChange(p.id);
              sauvegarderProfil(p.id);
            }}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              actif
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-stone-300 bg-white text-stone-700 hover:border-emerald-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
            }`}
          >
            {p.label}
          </button>
        );
      })}
    </fieldset>
  );
}
