/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Initialisation, déplacement et affichage du serpent.
 *
 * @module  snake
 * @author  Thibaud Blasco Dias
 */

const HEAD_COLOR = "#1b5e20"; // vert foncé : la nourriture est rouge
const BODY_COLOR = "#4caf50";
const START_CELL_INDEX = 9; // colonne et ligne de départ du serpent (en nombre de cases)

/**
 * Initialise le serpent au début du jeu.
 *
 * Cette fonction crée le serpent en tant que tableau contenant un seul segment,
 * positionné à une position de départ définie sur la grille.
 *
 * @param {number} box - La taille d'une case de la grille en pixels.
 * @returns {Array<{x: number, y: number}>} - Un tableau contenant un objet représentant la position du premier segment du serpent.
 */
export const initSnake = (box) => [{ x: START_CELL_INDEX * box, y: START_CELL_INDEX * box }];

/**
 * Déplace le serpent dans la direction actuelle.
 *
 * Cette fonction calcule la nouvelle position de la tête du serpent en fonction
 * de la direction actuelle (gauche, haut, droite, bas). Le reste du corps du serpent
 * suit la tête. La fonction retourne un objet représentant la nouvelle position de la tête du serpent.
 *
 * @param {Array<{x: number, y: number}>} snakeSegments - Le tableau représentant le serpent, où chaque élément est un segment avec des coordonnées `x` et `y`.
 * @param {string} direction - La direction actuelle du mouvement du serpent ("LEFT", "UP", "RIGHT", ou "DOWN").
 * @param {number} box - La taille d'une case de la grille en pixels, utilisée pour déterminer la distance de déplacement du serpent.
 * @returns {{x: number, y: number}} - Un objet représentant les nouvelles coordonnées `x` et `y` de la tête du serpent après le déplacement.
 */
export const moveSnake = (snakeSegments, direction, box) => {
  const head = snakeSegments[0];
  let newX = head.x;
  let newY = head.y;

  switch (direction) {
    case "LEFT":
      newX -= box;
      break;
    case "RIGHT":
      newX += box;
      break;
    case "UP":
      newY -= box; // l'axe Y du canvas est orienté vers le bas
      break;
    case "DOWN":
      newY += box;
      break;
  }

  return { x: newX, y: newY };
};

/**
 * Dessine le serpent sur le canvas.
 *
 * Cette fonction parcourt chaque segment du serpent et le dessine sur le canvas en utilisant
 * un rectangle coloré. La tête du serpent est dessinée dans une couleur différente des autres segments
 * pour la distinguer visuellement. Chaque segment est dessiné à sa position actuelle sur la grille,
 * avec une taille déterminée par la valeur de `box`.
 *
 * @param {CanvasRenderingContext2D} ctx - Le contexte de rendu 2D du canvas utilisé pour dessiner.
 * @param {Array<{x: number, y: number}>} snakeSegments - Un tableau représentant le serpent, où chaque élément est un segment avec des coordonnées `x` et `y`.
 * @param {number} box - La taille d'une case de la grille en pixels, utilisée pour déterminer la taille de chaque segment du serpent.
 */
export const drawSnake = (ctx, snakeSegments, box) => {
  snakeSegments.forEach((segment, index) => {
    ctx.fillStyle = index === 0 ? HEAD_COLOR : BODY_COLOR;
    ctx.fillRect(segment.x, segment.y, box, box);
  });
};
