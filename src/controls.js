/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Gestion des touches directionnelles.
 *
 * @module  controls
 * @author  Thibaud Blasco Dias
 */

/**
 * Gère le changement de direction du serpent en fonction de l'entrée de l'utilisateur.
 *
 * Cette fonction est appelée chaque fois qu'une touche directionnelle est pressée.
 * Elle vérifie que la nouvelle direction n'est pas opposée à la direction actuelle
 * (pour éviter que le serpent se retourne sur lui-même) et retourne la nouvelle direction
 * si elle est valide.
 *
 * @param {KeyboardEvent} event - L'événement clavier qui contient les informations sur la touche pressée.
 * @param {string} currentDirection - La direction actuelle du serpent (peut être "UP", "DOWN", "LEFT", ou "RIGHT").
 * @returns {string} - La nouvelle direction du serpent après traitement, ou la direction actuelle si le changement n'est pas valide.
 */
export const handleDirectionChange = (event, currentDirection) => {
  if (event.key === "ArrowLeft" && currentDirection !== "RIGHT") return "LEFT";
  if (event.key === "ArrowRight" && currentDirection !== "LEFT") return "RIGHT";
  if (event.key === "ArrowUp" && currentDirection !== "DOWN") return "UP";
  if (event.key === "ArrowDown" && currentDirection !== "UP") return "DOWN";
  return currentDirection;
};
