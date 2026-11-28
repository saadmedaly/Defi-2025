import { ACTIONS } from "./actions";
import { ScorePiliers } from "./scoring";
import { Action } from "./types";

/**
 * Génère un plan priorisé : les actions dont le score du pilier est sous le seuil
 * sont déclenchées, triées par pilier le plus fragile (score le plus bas) en premier.
 */
export interface PlanResultat {
  actions: Action[];
  estGenerique: boolean;
}

export function genererPlan(scores: ScorePiliers): PlanResultat {
  const declenchees = ACTIONS.filter((a) => scores[a.pilier] <= a.seuil);

  const trie = [...declenchees].sort((a, b) => {
    const scoreA = scores[a.pilier];
    const scoreB = scores[b.pilier];
    if (scoreA !== scoreB) return scoreA - scoreB;
    return a.seuil - b.seuil;
  });

  // Si rien n'est déclenché (établissement déjà très autonome), on propose
  // tout de même des pistes générales pour continuer la progression —
  // ce ne sont pas des actions priorisées par le diagnostic, il faut le dire clairement.
  if (trie.length === 0) {
    const generique = [...ACTIONS]
      .sort((a, b) => scores[a.pilier] - scores[b.pilier])
      .slice(0, 3);
    return { actions: generique, estGenerique: true };
  }

  return { actions: trie, estGenerique: false };
}
