"use client";

import { useState } from "react";

interface FormulaireREX {
  nom: string;
  etablissement: string;
  contexte: string;
  essaye: string;
  resultats: string;
  difficultes: string;
}

const VIDE: FormulaireREX = {
  nom: "",
  etablissement: "",
  contexte: "",
  essaye: "",
  resultats: "",
  difficultes: "",
};

function genererMarkdown(f: FormulaireREX): string {
  const date = new Date().toLocaleDateString("fr-FR");
  return `# Retour d'expérience NIRD

- **Auteur·ice :** ${f.nom || "(non renseigné)"}
- **Établissement :** ${f.etablissement || "(non renseigné)"}
- **Date :** ${date}

## Contexte

${f.contexte || "_Non renseigné_"}

## Ce qui a été essayé

${f.essaye || "_Non renseigné_"}

## Résultats

${f.resultats || "_Non renseigné_"}

## Difficultés rencontrées

${f.difficultes || "_Non renseigné_"}

---
*Préparé avec l'application "Le Village Numérique Résistant" (Nuit de l'Info). Ce fichier n'a pas été publié automatiquement : partagez-le vous-même via le canal officiel NIRD.*
`;
}

export default function ContribuerPage() {
  const [form, setForm] = useState<FormulaireREX>(VIDE);
  const [prepare, setPrepare] = useState(false);

  function majChamp<K extends keyof FormulaireREX>(champ: K, valeur: string) {
    setForm((f) => ({ ...f, [champ]: valeur }));
  }

  function telecharger() {
    const contenu = genererMarkdown(form);
    const blob = new Blob([contenu], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = (form.etablissement || "retour-experience")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    a.href = url;
    a.download = `rex-nird-${slug || "retour-experience"}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setPrepare(true);
  }

  function envoyerParEmail() {
    const sujet = encodeURIComponent(`Retour d'expérience NIRD — ${form.etablissement || "établissement"}`);
    const corps = encodeURIComponent(genererMarkdown(form));
    window.location.href = `mailto:?subject=${sujet}&body=${corps}`;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-2 text-2xl font-bold">Préparer ma contribution</h1>
      <p className="mb-6 text-stone-600 dark:text-stone-300">
        Remplissez ce retour d&apos;expérience (REX) pour documenter votre démarche NIRD. Cette
        page ne publie rien automatiquement : elle prépare un fichier que{" "}
        <strong>vous choisissez vous-même</strong> de partager, par exemple sur le site officiel
        du collectif NIRD.
      </p>

      <div
        role="note"
        className="mb-6 rounded-lg border border-amber-400 bg-amber-50 p-4 text-sm dark:bg-amber-950"
      >
        <p className="mb-1 font-semibold">Comment partager réellement ce retour ?</p>
        <p>
          Cette application ne dispose pas d&apos;un accès automatisé à la Forge des communs
          numériques éducatifs. Une fois votre fichier téléchargé, partagez-le vous-même via{" "}
          <a
            className="underline"
            href="https://nird.forge.apps.education.fr/"
            target="_blank"
            rel="noreferrer"
          >
            le site officiel nird.forge.apps.education.fr
          </a>{" "}
          (nécessite généralement un compte de la Forge des communs numériques éducatifs ou un
          contact avec le collectif enseignant NIRD), ou envoyez-le par e-mail au collectif via le
          bouton ci-dessous.
        </p>
      </div>

      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          telecharger();
        }}
      >
        <Champ label="Votre nom (optionnel)" id="nom">
          <input
            id="nom"
            type="text"
            value={form.nom}
            onChange={(e) => majChamp("nom", e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </Champ>
        <Champ label="Établissement (optionnel)" id="etablissement">
          <input
            id="etablissement"
            type="text"
            value={form.etablissement}
            onChange={(e) => majChamp("etablissement", e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </Champ>
        <Champ label="Contexte" id="contexte" requis>
          <textarea
            id="contexte"
            required
            rows={3}
            value={form.contexte}
            onChange={(e) => majChamp("contexte", e.target.value)}
            placeholder="Quel était votre point de départ ?"
            className="w-full rounded-lg border border-stone-300 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </Champ>
        <Champ label="Ce que vous avez essayé" id="essaye" requis>
          <textarea
            id="essaye"
            required
            rows={3}
            value={form.essaye}
            onChange={(e) => majChamp("essaye", e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </Champ>
        <Champ label="Résultats" id="resultats">
          <textarea
            id="resultats"
            rows={3}
            value={form.resultats}
            onChange={(e) => majChamp("resultats", e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </Champ>
        <Champ label="Difficultés rencontrées" id="difficultes">
          <textarea
            id="difficultes"
            rows={3}
            value={form.difficultes}
            onChange={(e) => majChamp("difficultes", e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
          />
        </Champ>

        <div className="mt-2 flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            Télécharger mon REX (.md)
          </button>
          <button
            type="button"
            onClick={envoyerParEmail}
            className="rounded-lg border border-stone-300 px-6 py-3 font-semibold hover:border-emerald-500 dark:border-stone-700"
          >
            Envoyer par e-mail
          </button>
        </div>

        {prepare && (
          <p role="status" className="mt-2 text-sm text-emerald-700 dark:text-emerald-400">
            ✅ Fichier préparé et téléchargé localement. Rien n&apos;a été publié automatiquement —
            partagez-le vous-même via le canal NIRD ci-dessus.
          </p>
        )}
      </form>
    </div>
  );
}

function Champ({
  label,
  id,
  requis,
  children,
}: {
  label: string;
  id: string;
  requis?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label} {requis && <span aria-hidden className="text-red-600">*</span>}
      </label>
      {children}
    </div>
  );
}
