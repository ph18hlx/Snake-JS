let startTime = 0; // instant du dernier (re)démarrage
let elapsedBeforePause = 0; // temps cumulé avant la dernière pause (en ms)
let running = false;

/** Remet le chronomètre à zéro et le démarre. */
export function resetTimer() {
  elapsedBeforePause = 0;
  startTime = performance.now();
  running = true;
}

/** Suspend le chronomètre (sans effet s'il est déjà en pause). */
export function pauseTimer() {
  if (!running) return;
  elapsedBeforePause += performance.now() - startTime;
  running = false;
}

/** Relance le chronomètre après une pause (sans effet s'il tourne déjà). */
export function resumeTimer() {
  if (running) return;
  startTime = performance.now();
  running = true;
}

/**
 * Retourne le temps écoulé depuis le début de la partie, pauses exclues.
 *
 * @returns {number} - Le temps écoulé en millisecondes.
 */
export function getElapsedTime() {
  return running ? elapsedBeforePause + (performance.now() - startTime) : elapsedBeforePause;
}

/**
 * Formate une durée au format mm:ss.d (d = dixièmes de seconde).
 *
 * @param {number} ms - La durée en millisecondes.
 * @returns {string} - La durée formatée, par exemple "01:05.4".
 */
export function formatTime(ms) {
  const totalTenths = Math.floor(ms / 100);
  const tenths = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  return `${minutes}:${seconds}.${tenths}`;
}

/**
 * Dessine le chronomètre en haut à droite du canvas.
 *
 * @param {CanvasRenderingContext2D} ctx - Le contexte de rendu 2D du canvas.
 * @param {HTMLCanvasElement} canvas - L'élément canvas représentant la surface de jeu.
 * @param {number} elapsedMs - Le temps écoulé en millisecondes.
 */
export function drawTimer(ctx, canvas, elapsedMs) {
  ctx.save();
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.textAlign = "right";
  ctx.fillText(formatTime(elapsedMs), canvas.width - 10, 20);
  ctx.restore();
}
