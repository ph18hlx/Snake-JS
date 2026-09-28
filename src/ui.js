import { formatTime } from "./timer.js";

/**
 * Affiche le classement dans la liste HTML fournie.
 *
 * @param {HTMLElement} listElement - L'élément <ul> qui reçoit le classement.
 * @param {Array<{score: number, time: number}>} scores - Les scores à afficher.
 */
export function renderLeaderboard(listElement, scores) {
  listElement.replaceChildren();

  if (scores.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Aucun score pour le moment";
    listElement.appendChild(empty);
    return;
  }

  scores.forEach((entry, index) => {
    const item = document.createElement("li");
    item.textContent = `${index + 1}. ${entry.score} pts — ${formatTime(entry.time)}`;
    listElement.appendChild(item);
  });
}

/**
 * Affiche (ou efface) un message d'état sous le canvas.
 *
 * @param {HTMLElement} element - L'élément qui reçoit le message.
 * @param {string} message - Le message à afficher (chaîne vide pour effacer).
 */
export function setStatus(element, message) {
  element.textContent = message;
}
