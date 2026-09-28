/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Lecture et sauvegarde du top 5 via l'API jsonbin.io.
 *
 * @module  leaderboard
 * @author  Thibaud Blasco Dias
 */

import { insertScore } from "./ranking.js";

const BIN_ID = import.meta.env.VITE_JSONBIN_BIN_ID;
const API_KEY = import.meta.env.VITE_JSONBIN_KEY;
const BIN_URL = `https://api.jsonbin.io/v3/b/${BIN_ID}`;

/**
 * Vérifie que les variables d'environnement jsonbin.io sont renseignées (fichier .env).
 *
 * @throws {Error} - Si l'identifiant du bin ou la clé API est manquant.
 */
const assertConfigured = () => {
  if (!BIN_ID || !API_KEY) {
    throw new Error("Fichier .env manquant ou incomplet (VITE_JSONBIN_BIN_ID, VITE_JSONBIN_KEY).");
  }
};

/**
 * Récupère le classement depuis l'API jsonbin.io.
 *
 * @returns {Promise<Array<{score: number, time: number}>>} - Les scores enregistrés (tableau vide si aucun).
 */
export const fetchScores = async () => {
  assertConfigured();

  const response = await fetch(`${BIN_URL}/latest`, {
  headers: {
    "X-Access-Key": API_KEY,
  },
});

  const data = await response.json();

  return Array.isArray(data.record?.scores)
    ? data.record.scores
    : [];
};

/**
 * Enregistre le classement sur l'API jsonbin.io.
 *
 * @param {Array<{score: number, time: number}>} scores - Le classement à sauvegarder.
 * @returns {Promise<void>}
 */
const saveScores = async (scores) => {
  assertConfigured();
  const response = await fetch(BIN_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-Access-Key": API_KEY,
    },
    body: JSON.stringify({ scores }),
  });
  if (!response.ok) {
    throw new Error(`Sauvegarde du classement impossible (HTTP ${response.status}).`);
  }
};

/**
 * Compare le score de la partie aux scores existants, l'ajoute au top 5 si nécessaire
 * puis synchronise le classement avec le serveur.
 *
 * @param {{score: number, time: number}} entry - Le résultat de la partie (`time` en ms).
 * @returns {Promise<Array<{score: number, time: number}>>} - Le classement à jour.
 */
export const submitScore = async (entry) => {
  const currentScores = await fetchScores(); // relecture : évite d'écraser un score récent
  const { scores, added } = insertScore(currentScores, entry);
  if (added) {
    await saveScores(scores);
  }
  return scores;
};
