import { Profil, Reponses } from "./types";

const KEY_REPONSES = "nird_reponses";
const KEY_PROFIL = "nird_profil";

export function sauvegarderReponses(reponses: Reponses) {
  try {
    localStorage.setItem(KEY_REPONSES, JSON.stringify(reponses));
  } catch {
    // localStorage indisponible (navigation privée stricte) : on continue sans persister.
  }
}

export function chargerReponses(): Reponses | null {
  try {
    const raw = localStorage.getItem(KEY_REPONSES);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function sauvegarderProfil(profil: Profil) {
  try {
    localStorage.setItem(KEY_PROFIL, profil);
  } catch {
    // ignoré
  }
}

export function chargerProfil(): Profil | null {
  try {
    const raw = localStorage.getItem(KEY_PROFIL);
    return raw as Profil | null;
  } catch {
    return null;
  }
}
