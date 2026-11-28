export default function AProposPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="text-2xl font-bold">La démarche NIRD</h1>
      <p>
        <strong>NIRD</strong> signifie <strong>N</strong>umérique <strong>I</strong>nclusif,{" "}
        <strong>R</strong>esponsable et <strong>D</strong>urable. Portée par un collectif
        enseignant de la Forge des communs numériques éducatifs (projet soutenu par la Direction
        du numérique pour l&apos;éducation), elle est née au lycée Carnot de Bruay-la-Buissière et
        cherche à s&apos;étendre au plus grand nombre d&apos;établissements scolaires.
      </p>
      <p>
        Elle associe élèves et éco-délégués, enseignants, directions d&apos;établissement,
        techniciens réseau, associations partenaires, collectivités territoriales et services
        académiques autour de trois piliers : <strong>Inclusion</strong>,{" "}
        <strong>Responsabilité</strong>, <strong>Durabilité</strong>.
      </p>
      <p>
        Cette application a été réalisée dans le cadre de la Nuit de l&apos;Info, à partir du
        sujet officiel 2025 porté par le collectif enseignant NIRD et le Bureau de la Nuit de
        l&apos;Info. Elle ne remplace pas le site officiel du projet :
      </p>
      <p>
        <a
          className="font-semibold text-emerald-700 underline dark:text-emerald-400"
          href="https://nird.forge.apps.education.fr/"
          target="_blank"
          rel="noreferrer"
        >
          nird.forge.apps.education.fr
        </a>
      </p>

      <h2 className="mt-4 text-xl font-bold">Pour aller plus loin</h2>
      <ul className="list-inside list-disc space-y-1">
        <li>
          <a className="underline" href="https://video.echirolles.fr/w/hVykGUtRZqRen6eiutqRvQ" target="_blank" rel="noreferrer">
            Windows 11 : l&apos;alternative des logiciels libres
          </a>{" "}
          — reportage France 3 Alpes
        </li>
        <li>
          <a
            className="underline"
            href="https://www.radiofrance.fr/franceinter/podcasts/le-grand-reportage-de-france-inter/le-grand-reportage-du-mardi-14-octobre-2025-4136495"
            target="_blank"
            rel="noreferrer"
          >
            Mises à jour de Windows : le logiciel libre comme solution ?
          </a>{" "}
          — France Inter
        </li>
        <li>
          <a className="underline" href="https://www.youtube.com/watch?v=76T8oubek-c" target="_blank" rel="noreferrer">
            Logiciel obsolète : l&apos;État obligé de jeter des milliers d&apos;ordinateurs ?
          </a>{" "}
          — France Info
        </li>
        <li>
          <a className="underline" href="https://www.youtube.com/watch?v=S6GLqkhykmA" target="_blank" rel="noreferrer">
            L&apos;Ordinateur Obsolète
          </a>{" "}
          — Back Market
        </li>
        <li>
          <a
            className="underline"
            href="https://www.cafepedagogique.net/2025/04/27/bruay-labuissiere-voyage-au-centre-du-libre-educatif/"
            target="_blank"
            rel="noreferrer"
          >
            Bruay-la-Buissière, voyage au centre du libre éducatif
          </a>{" "}
          — Café Pédagogique
        </li>
        <li>
          <a
            className="underline"
            href="https://tube-numerique-educatif.apps.education.fr/w/3LXem3XK4asbwZa5R1qGkW"
            target="_blank"
            rel="noreferrer"
          >
            &quot;Linux, c&apos;est facile !&quot;
          </a>{" "}
          — élèves du lycée Carnot
        </li>
        <li>
          <a
            className="underline"
            href="https://tube-numerique-educatif.apps.education.fr/w/pZCnzPKTYX2iF38Qh4ZGmq"
            target="_blank"
            rel="noreferrer"
          >
            Le projet NIRD présenté en vidéo par les élèves du lycée Carnot
          </a>
        </li>
      </ul>

      <h2 className="mt-4 text-xl font-bold">Transparence</h2>
      <p className="text-sm text-stone-600 dark:text-stone-300">
        Les scores affichés dans l&apos;outil de diagnostic sont un indicateur pédagogique propre
        à ce projet étudiant, pas une notation officielle du collectif NIRD. Aucun barème officiel
        de la Nuit de l&apos;Info n&apos;a été identifié dans le sujet ; nous n&apos;en inventons
        aucun. Code source sous licence MIT — voir le dépôt du projet.
      </p>
    </div>
  );
}
