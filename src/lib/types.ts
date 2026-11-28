export type Pilier = "inclusion" | "responsabilite" | "durabilite";

export type Profil = "eleve" | "enseignant" | "famille" | "collectivite";

export interface Question {
  id: string;
  pilier: Pilier;
  texte: string;
  aide?: string;
  options: {
    label: string;
    // 0 = très dépendant des Big Tech, 3 = très autonome / NIRD
    valeur: 0 | 1 | 2 | 3;
  }[];
}

export interface Reponses {
  [questionId: string]: number;
}

export interface Action {
  id: string;
  titre: string;
  description: string;
  pilier: Pilier;
  // seuil de score (0-3) en dessous duquel cette action est déclenchée pour ce pilier
  seuil: number;
  ressources: Ressource[];
  parProfil: Partial<Record<Profil, string>>;
}

export interface Ressource {
  titre: string;
  url: string;
  type: "site" | "video" | "article" | "podcast";
}
