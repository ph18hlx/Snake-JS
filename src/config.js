/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Chargement asynchrone de la configuration (config.json).
 *
 * @module  config
 * @author  Thibaud Blasco Dias
 */

/** Valeurs utilisées si config.json est introuvable ou invalide. */
const DEFAULT_CONFIG = { box: 20, gameSpeed: 200 };

/**
 * Charge de manière asynchrone la configuration du jeu depuis `config.json`.
 *
 * Le fichier est servi à la racine par Vite (dossier `public/`). En cas d'erreur
 * (fichier absent, JSON invalide...), les valeurs par défaut sont utilisées.
 *
 * @returns {Promise<{box: number, gameSpeed: number}>} - La configuration du jeu.
 */
export const loadConfig = async () => {
  try {
    const response = await fetch("/config.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const config = await response.json();
    return { ...DEFAULT_CONFIG, ...config };
  } catch (error) {
    console.error("config.json illisible, valeurs par défaut utilisées :", error);
    return { ...DEFAULT_CONFIG };
  }
};
