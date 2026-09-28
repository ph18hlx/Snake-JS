/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Génération et affichage de la nourriture.
 *
 * @module  food
 * @author  Thibaud Blasco Dias
 */

const FOOD_COLOR = "red";

/**
 * Génère de manière aléatoire la position de la nourriture sur la grille du jeu.
 *
 * La nourriture est placée à une position aléatoire sur la grille, en s'assurant
 * que les coordonnées sont alignées sur la grille en fonction de la taille des cases (box).
 * La position générée est dans les limites du canvas, définies par sa largeur et sa hauteur,
 * et ne tombe jamais sur un segment du serpent.
 *
 * @param {number} box - La taille d'une case de la grille en pixels.
 * @param {HTMLCanvasElement} canvas - L'élément canvas représentant la surface de jeu.
 * @param {Array<{x: number, y: number}>} [snakeSegments=[]] - Les segments du serpent à éviter.
 * @returns {{x: number, y: number}} - Un objet contenant les coordonnées `x` et `y` de la nourriture générée.
 */
export const generateFood = (box, canvas, snakeSegments = []) => {
  let food;
  do {
    food = {
      x: Math.floor(Math.random() * (canvas.width / box)) * box,
      y: Math.floor(Math.random() * (canvas.height / box)) * box,
    };
  } while (snakeSegments.some((segment) => segment.x === food.x && segment.y === food.y));
  return food;
};

/**
 * Dessine la nourriture (une pomme rouge) sur le canvas à la position spécifiée.
 *
 * Cette fonction utilise le contexte de rendu 2D pour dessiner un rectangle représentant
 * la nourriture à l'emplacement indiqué par les coordonnées `x` et `y`. La taille du rectangle
 * est déterminée par la taille d'une case (box) sur la grille.
 *
 * @param {CanvasRenderingContext2D} ctx - Le contexte de rendu 2D du canvas utilisé pour dessiner.
 * @param {{x: number, y: number}} food - Un objet contenant les coordonnées `x` et `y` où la nourriture doit être dessinée.
 * @param {number} box - La taille d'une case de la grille en pixels, utilisée pour déterminer la taille de la nourriture.
 */
export const drawFood = (ctx, food, box) => {
  ctx.fillStyle = FOOD_COLOR;
  ctx.fillRect(food.x, food.y, box, box);
};
