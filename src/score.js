/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Affichage du score sur le canvas.
 *
 * @module  score
 * @author  Thibaud Blasco Dias
 */

const SCORE_COLOR = "black";
const SCORE_FONT = "20px Arial";
const SCORE_POSITION_X = 10;
const SCORE_POSITION_Y = 20;

/**
 * Dessine le score sur le canvas.
 *
 * Cette fonction affiche le score actuel du jeu dans le coin supérieur gauche du canvas.
 * Le score est affiché en noir avec une police Arial de 20px.
 *
 * @param {CanvasRenderingContext2D} ctx - Le contexte de rendu 2D du canvas utilisé pour dessiner.
 * @param {number} score - Le score à afficher, qui est un entier.
 */
export const drawScore = (ctx, score) => {
  ctx.save();
  ctx.fillStyle = SCORE_COLOR;
  ctx.font = SCORE_FONT;
  ctx.textAlign = "left";
  ctx.fillText(`Score: ${score}`, SCORE_POSITION_X, SCORE_POSITION_Y);
  ctx.restore();
};
