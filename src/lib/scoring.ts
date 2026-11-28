import { QUESTIONS } from "./questions";
import { Pilier, Reponses } from "./types";

export interface ScorePiliers {
  inclusion: number;
  responsabilite: number;
  durabilite: number;
}

const PILIERS: Pilier[] = ["inclusion", "responsabilite", "durabilite"];

/**
 * Moyenne (0 à 3) des réponses par pilier.
 * Indicateur pédagogique du projet, pas une notation officielle.
 */
export function calculerScores(reponses: Reponses): ScorePiliers {
  const scores: ScorePiliers = { inclusion: 0, responsabilite: 0, durabilite: 0 };

  for (const pilier of PILIERS) {
    const questionsPilier = QUESTIONS.filter((q) => q.pilier === pilier);
    const total = questionsPilier.reduce((acc, q) => acc + (reponses[q.id] ?? 0), 0);
    scores[pilier] = questionsPilier.length > 0 ? total / questionsPilier.length : 0;
  }

  return scores;
}

export function scoreGlobal(scores: ScorePiliers): number {
  return (scores.inclusion + scores.responsabilite + scores.durabilite) / 3;
}

export function libellePilier(pilier: Pilier): string {
  switch (pilier) {
    case "inclusion":
      return "Inclusion";
    case "responsabilite":
      return "Responsabilité";
    case "durabilite":
      return "Durabilité";
  }
}
