/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Règles de classement du top 5 (score, puis temps en cas d'égalité).
 *
 * @module  ranking
 * @author  Thibaud Blasco Dias
 */

/** Nombre de scores conservés dans le classement. */
export const MAX_SCORES = 5;

/**
 * Compare deux entrées du classement : le score le plus élevé passe devant ;
 * à égalité de score, le temps le plus court passe devant.
 *
 * @param {{score: number, time: number}} firstEntry - Première entrée.
 * @param {{score: number, time: number}} secondEntry - Seconde entrée.
 * @returns {number} - Valeur négative si `firstEntry` est mieux classée que `secondEntry`.
 */
export const compareEntries = (firstEntry, secondEntry) =>
  secondEntry.score - firstEntry.score || firstEntry.time - secondEntry.time;

/**
 * Insère une entrée dans le classement et ne conserve que les meilleures.
 *
 * @param {Array<{score: number, time: number}>} scores - Le classement actuel.
 * @param {{score: number, time: number}} entry - La nouvelle entrée (`time` en ms).
 * @returns {{scores: Array<{score: number, time: number}>, added: boolean}} - Le nouveau classement et un booléen indiquant si l'entrée y figure.
 */
export const insertScore = (scores, entry) => {
  const updatedScores = [...scores, entry].sort(compareEntries).slice(0, MAX_SCORES);
  return { scores: updatedScores, added: updatedScores.includes(entry) };
};
