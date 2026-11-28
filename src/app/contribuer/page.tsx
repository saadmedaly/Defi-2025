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

  function preparerEmail() {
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

      <section
        aria-labelledby="exemple-titre"
        className="mb-8 rounded-xl border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-900"
      >
        <p className="mb-2 inline-block rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
          Exemple
        </p>
        <h2 id="exemple-titre" className="mb-2 text-lg font-bold">
          Le lycée Carnot (Bruay-la-Buissière, Hauts-de-France)
        </h2>
        <p className="mb-2 text-sm text-stone-600 dark:text-stone-300">
          La démarche NIRD est née dans ce lycée, où enseignant·es et élèves ont engagé une
          bascule progressive de leur parc informatique vers le logiciel libre. Les élèves ont
          eux-mêmes documenté et présenté la démarche, notamment dans une intervention filmée
          intitulée « Linux, c&apos;est facile ! ».
        </p>
        <p className="mb-2 text-sm font-medium">
          Ce qu&apos;un autre établissement peut reprendre : impliquer directement les élèves,
          par exemple via un club informatique, dans l&apos;installation et la présentation de
          Linux plutôt que de laisser la bascule aux seuls services techniques.
        </p>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          Source :{" "}
          <a
            className="underline"
            href="https://www.cafepedagogique.net/2025/04/27/bruay-labuissiere-voyage-au-centre-du-libre-educatif/"
            target="_blank"
            rel="noreferrer"
          >
            Café Pédagogique, 27/04/2025
          </a>
          .
        </p>
      </section>

      <div
        role="note"
        className="mb-6 rounded-lg border border-amber-400 bg-amber-50 p-4 text-sm dark:bg-amber-950"
      >
        <p className="mb-1 font-semibold">Comment partager réellement ce retour ?</p>
        <p>
          Cette application ne dispose d&apos;aucun accès automatisé à un service NIRD : rien
          n&apos;est jamais publié pour vous. Téléchargez votre fichier ci-dessous, puis
          utilisez l&apos;un des canaux réels listés en bas de page pour le partager vous-même.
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
            onClick={preparerEmail}
            className="rounded-lg border border-stone-300 px-6 py-3 font-semibold hover:border-emerald-500 dark:border-stone-700"
          >
            Préparer un e-mail
          </button>
        </div>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          « Préparer un e-mail » ouvre un brouillon dans votre messagerie, sans destinataire
          préencodé : c&apos;est à vous de choisir à qui l&apos;envoyer (voir les canaux réels
          ci-dessous).
        </p>

        {prepare && (
          <p role="status" className="mt-2 text-sm text-emerald-700 dark:text-emerald-400">
            ✅ Fichier préparé et téléchargé localement. Rien n&apos;a été publié automatiquement —
            partagez-le vous-même via l&apos;un des canaux ci-dessous.
          </p>
        )}
      </form>

      <section
        aria-labelledby="partage-titre"
        className="mt-10 rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
      >
        <h2 id="partage-titre" className="mb-3 text-lg font-bold">
          Où partager votre REX après téléchargement ?
        </h2>
        <p className="mb-4 text-sm text-stone-600 dark:text-stone-300">
          Ces canaux sont ceux réellement indiqués sur le site officiel{" "}
          <a
            className="underline"
            href="https://nird.forge.apps.education.fr/"
            target="_blank"
            rel="noreferrer"
          >
            nird.forge.apps.education.fr
          </a>{" "}
          — il n&apos;existe pas de page dédiée « contribuer » sur ce site, seulement les liens
          suivants.
        </p>
        <ul className="flex flex-col gap-3 text-sm">
          <li className="rounded-lg bg-emerald-50 p-3 dark:bg-emerald-950">
            <a
              className="font-semibold underline"
              href="https://edurl.fr/tchap-laforgeedu-nird"
              target="_blank"
              rel="noreferrer"
            >
              💬 Rejoindre le forum Tchap NIRD
            </a>
            <p className="mt-1 text-stone-600 dark:text-stone-300">
              Canal confirmé sur le site officiel NIRD. Le site précise qu&apos;il s&apos;adresse
              « dans un premier temps aux enseignantes et enseignants intéressés » ; aucune
              condition d&apos;accès (compte, adresse académique…) n&apos;est précisée sur le site
              officiel. Tchap est la messagerie sécurisée de l&apos;État français.
            </p>
          </li>
          <li className="rounded-lg border border-stone-200 p-3 dark:border-stone-800">
            <span className="font-semibold">✉️ Contact du collectif :</span>{" "}
            <a className="underline" href="mailto:demarche.nird@ldif.education.gouv.fr">
              demarche.nird@ldif.education.gouv.fr
            </a>
            <p className="mt-1 text-stone-600 dark:text-stone-300">
              Adresse e-mail publiée sur le site officiel NIRD pour contacter le collectif.
            </p>
          </li>
          <li className="rounded-lg border border-stone-200 p-3 dark:border-stone-800">
            <a
              className="font-semibold underline"
              href="https://mastodon.mim-libre.fr/@demarchenird"
              target="_blank"
              rel="noreferrer"
            >
              🐘 Compte Mastodon @demarchenird
            </a>
            <p className="mt-1 text-stone-600 dark:text-stone-300">
              Compte public du collectif, ouvert à toutes et tous sans condition d&apos;accès
              connue.
            </p>
          </li>
        </ul>
        <div className="mt-4 rounded-lg border border-dashed border-stone-300 p-3 text-sm dark:border-stone-700">
          <p className="font-semibold">Vous êtes élève, famille ou collectivité ?</p>
          <p className="mt-1 text-stone-600 dark:text-stone-300">
            Le forum Tchap s&apos;adresse d&apos;abord aux enseignant·es. Une action simple et
            réelle : partagez votre fichier téléchargé avec l&apos;enseignant·e ou le
            référent·e numérique de votre établissement, qui pourra le relayer sur le forum Tchap
            NIRD ou par e-mail au collectif.
          </p>
        </div>
      </section>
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
