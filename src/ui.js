/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Affichage du classement et des messages d'état dans la page.
 *
 * @module  ui
 * @author  Thibaud Blasco Dias
 */

import { formatTime } from "./timer.js";

/**
 * Affiche le classement dans la liste HTML fournie.
 *
 * @param {HTMLElement} listElement - L'élément <ul> qui reçoit le classement.
 * @param {Array<{score: number, time: number}>} scores - Les scores à afficher.
 */
export const renderLeaderboard = (listElement, scores) => {
  listElement.replaceChildren();

  if (scores.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "Aucun score pour le moment";
    listElement.appendChild(emptyItem);
    return;
  }

  scores.forEach((entry, index) => {
    const item = document.createElement("li");
    item.textContent = `${index + 1}. ${entry.score} pts — ${formatTime(entry.time)}`;
    listElement.appendChild(item);
  });
};

/**
 * Affiche (ou efface) un message d'état sous le canvas.
 *
 * @param {HTMLElement} element - L'élément qui reçoit le message.
 * @param {string} message - Le message à afficher (chaîne vide pour effacer).
 */
export const setStatus = (element, message) => {
  element.textContent = message;
};
