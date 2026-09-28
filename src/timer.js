/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Chronomètre de partie avec gestion de la pause.
 *
 * @module  timer
 * @author  Thibaud Blasco Dias
 */

const MS_PER_TENTH = 100;
const TENTHS_PER_SECOND = 10;
const SECONDS_PER_MINUTE = 60;
const TIMER_COLOR = "black";
const TIMER_FONT = "20px Arial";
const TIMER_MARGIN_RIGHT = 10;
const TIMER_POSITION_Y = 20;

let startTime = 0; // instant du dernier (re)démarrage
let elapsedBeforePause = 0; // temps cumulé avant la dernière pause (en ms)
let isRunning = false;

/** Remet le chronomètre à zéro et le démarre. */
export const resetTimer = () => {
  elapsedBeforePause = 0;
  startTime = performance.now();
  isRunning = true;
};

/** Suspend le chronomètre (sans effet s'il est déjà en pause). */
export const pauseTimer = () => {
  if (!isRunning) return;
  elapsedBeforePause += performance.now() - startTime;
  isRunning = false;
};

/** Relance le chronomètre après une pause (sans effet s'il tourne déjà). */
export const resumeTimer = () => {
  if (isRunning) return;
  startTime = performance.now();
  isRunning = true;
};

/**
 * Retourne le temps écoulé depuis le début de la partie, pauses exclues.
 *
 * @returns {number} - Le temps écoulé en millisecondes.
 */
export const getElapsedTime = () =>
  isRunning ? elapsedBeforePause + (performance.now() - startTime) : elapsedBeforePause;

/**
 * Formate une durée au format mm:ss.d (d = dixièmes de seconde).
 *
 * @param {number} durationMs - La durée en millisecondes.
 * @returns {string} - La durée formatée, par exemple "01:05.4".
 */
export const formatTime = (durationMs) => {
  const totalTenths = Math.floor(durationMs / MS_PER_TENTH);
  const tenths = totalTenths % TENTHS_PER_SECOND;
  const totalSeconds = Math.floor(totalTenths / TENTHS_PER_SECOND);
  const seconds = String(totalSeconds % SECONDS_PER_MINUTE).padStart(2, "0");
  const minutes = String(Math.floor(totalSeconds / SECONDS_PER_MINUTE)).padStart(2, "0");
  return `${minutes}:${seconds}.${tenths}`;
};

/**
 * Dessine le chronomètre en haut à droite du canvas.
 *
 * @param {CanvasRenderingContext2D} ctx - Le contexte de rendu 2D du canvas.
 * @param {HTMLCanvasElement} canvas - L'élément canvas représentant la surface de jeu.
 * @param {number} elapsedMs - Le temps écoulé en millisecondes.
 */
export const drawTimer = (ctx, canvas, elapsedMs) => {
  ctx.save();
  ctx.fillStyle = TIMER_COLOR;
  ctx.font = TIMER_FONT;
  ctx.textAlign = "right";
  ctx.fillText(formatTime(elapsedMs), canvas.width - TIMER_MARGIN_RIGHT, TIMER_POSITION_Y);
  ctx.restore();
};
