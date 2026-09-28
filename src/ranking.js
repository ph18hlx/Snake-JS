/** Nombre de scores conservés dans le classement. */
export const MAX_SCORES = 5;

/**
 * Compare deux entrées du classement : le score le plus élevé passe devant ;
 * à égalité de score, le temps le plus court passe devant.
 *
 * @param {{score: number, time: number}} a - Première entrée.
 * @param {{score: number, time: number}} b - Seconde entrée.
 * @returns {number} - Valeur négative si `a` est mieux classée que `b`.
 */
export function compareEntries(a, b) {
  return b.score - a.score || a.time - b.time;
}

/**
 * Insère une entrée dans le classement et ne conserve que les meilleures.
 *
 * @param {Array<{score: number, time: number}>} scores - Le classement actuel.
 * @param {{score: number, time: number}} entry - La nouvelle entrée (`time` en ms).
 * @returns {{scores: Array<{score: number, time: number}>, added: boolean}} - Le nouveau classement et un booléen indiquant si l'entrée y figure.
 */
export function insertScore(scores, entry) {
  const updated = [...scores, entry].sort(compareEntries).slice(0, MAX_SCORES);
  return { scores: updated, added: updated.includes(entry) };
}
