/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Point d'entrée du jeu : initialise la partie, gère la boucle de jeu, la pause et la fin de partie.
 *
 * @module  main
 * @author  Thibaud Blasco Dias
 */

import { initSnake, moveSnake, drawSnake } from "./snake.js";
import { generateFood, drawFood } from "./food.js";
import { handleDirectionChange } from "./controls.js";
import { checkCollision, checkWallCollision } from "./collision.js";
import { drawScore } from "./score.js";
import { loadConfig } from "./config.js";
import { resetTimer, pauseTimer, resumeTimer, getElapsedTime, drawTimer, formatTime } from "./timer.js";
import { fetchScores, submitScore } from "./leaderboard.js";
import { renderLeaderboard, setStatus } from "./ui.js";

const INITIAL_DIRECTION = "RIGHT";
const TEXT_COLOR = "black";
const TITLE_FONT_SIZE = 40;
const INFO_FONT_SIZE = 20;
const SCORE_LINE_OFFSET_Y = 40;
const TIME_LINE_OFFSET_Y = 70;
const PAUSE_OVERLAY_COLOR = "rgba(255, 255, 255, 0.7)";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const restartBtn = document.getElementById("restartBtn");
const leaderboardList = document.getElementById("leaderboardList");
const statusMessage = document.getElementById("status");

// Paramètres chargés depuis config.json au démarrage
let box;
let gameSpeed;

let snakeSegments;
let food;
let direction;
let lastDirection; // direction réellement utilisée au dernier déplacement (évite le demi-tour rapide)
let score;
let gameInterval; // Variable pour stocker l'identifiant de l'intervalle
let isPaused = false;
let isGameOver = true; // vrai tant qu'aucune partie n'est en cours

document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault(); // empêche le défilement de la page
    if (!event.repeat) togglePause();
    return;
  }

  if (event.key.startsWith("Arrow")) {
    event.preventDefault();
  }

  if (isPaused || isGameOver) return;
  direction = handleDirectionChange(event, lastDirection);
});

restartBtn.addEventListener("click", () => {
  restartBtn.style.display = "none";
  startGame();
});

/** Initialise une nouvelle partie et démarre la boucle de jeu. */
const startGame = () => {
  clearInterval(gameInterval);
  snakeSegments = initSnake(box);
  food = generateFood(box, canvas, snakeSegments);
  direction = INITIAL_DIRECTION;
  lastDirection = INITIAL_DIRECTION;
  score = 0;
  isPaused = false;
  isGameOver = false;
  setStatus(statusMessage, "");

  resetTimer();
  gameInterval = setInterval(draw, gameSpeed); // Stockage de l'identifiant de l'intervalle
};

/** Met le jeu en pause ou le reprend (touche Espace). */
const togglePause = () => {
  if (isGameOver) return;

  isPaused = !isPaused;
  if (isPaused) {
    clearInterval(gameInterval);
    pauseTimer();
    drawPause();
  } else {
    resumeTimer();
    render(); // efface le message "PAUSE" immédiatement
    gameInterval = setInterval(draw, gameSpeed);
  }
};

/** Fait avancer le jeu d'un pas : déplacement, nourriture, collisions puis affichage. */
const draw = () => {
  const newHead = moveSnake(snakeSegments, direction, box);
  lastDirection = direction;

  const ateFood = newHead.x === food.x && newHead.y === food.y;

  snakeSegments.unshift(newHead);

  if (ateFood) {
    score++;
    food = generateFood(box, canvas, snakeSegments);
  } else {
    snakeSegments.pop();
  }

  if (checkWallCollision(newHead, canvas, box) || checkCollision(newHead, snakeSegments)) {
    gameOver();
    return;
  }

  render();
};

/** Redessine l'image complète du jeu. */
const render = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawFood(ctx, food, box);
  drawSnake(ctx, snakeSegments, box);
  drawScore(ctx, score);
  drawTimer(ctx, canvas, getElapsedTime());
};

/**
 * Dessine un texte centré horizontalement sur le canvas.
 *
 * @param {string} text - Le texte à afficher.
 * @param {number} fontSize - La taille de la police en pixels.
 * @param {number} positionY - L'ordonnée du texte.
 */
const drawCenteredText = (text, fontSize, positionY) => {
  ctx.save();
  ctx.fillStyle = TEXT_COLOR;
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = "center";
  ctx.fillText(text, canvas.width / 2, positionY);
  ctx.restore();
};

/** Affiche le message "PAUSE" par-dessus l'image figée du jeu. */
const drawPause = () => {
  ctx.save();
  ctx.fillStyle = PAUSE_OVERLAY_COLOR;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
  drawCenteredText("PAUSE", TITLE_FONT_SIZE, canvas.height / 2);
};

/** Termine la partie : arrêt du jeu, message de défaite puis enregistrement du score. */
const gameOver = () => {
  clearInterval(gameInterval);
  isGameOver = true;
  pauseTimer();
  const finalTime = getElapsedTime();

  ctx.clearRect(0, 0, canvas.width, canvas.height); // efface le serpent et tout le reste
  drawCenteredText("LOOSE", TITLE_FONT_SIZE, canvas.height / 2);
  drawCenteredText(`Score : ${score}`, INFO_FONT_SIZE, canvas.height / 2 + SCORE_LINE_OFFSET_Y);
  drawCenteredText(`Temps : ${formatTime(finalTime)}`, INFO_FONT_SIZE, canvas.height / 2 + TIME_LINE_OFFSET_Y);
  restartBtn.style.display = "inline-block";

  if (score > 0) {
    saveScore({ score, time: Math.round(finalTime) });
  }
};

/**
 * Envoie le score au serveur et met à jour l'affichage du top 5.
 *
 * @param {{score: number, time: number}} entry - Le résultat de la partie (`time` en ms).
 */
const saveScore = async (entry) => {
  setStatus(statusMessage, "Enregistrement du score...");
  try {
    const scores = await submitScore(entry);
    renderLeaderboard(leaderboardList, scores);
    setStatus(statusMessage, "");
  } catch (error) {
    console.error(error);
    setStatus(statusMessage, `Score non synchronisé : ${error.message}`);
  }
};

/** Charge et affiche le top 5 enregistré sur le serveur. */
const loadLeaderboard = async () => {
  try {
    renderLeaderboard(leaderboardList, await fetchScores());
  } catch (error) {
    console.error(error);
    setStatus(statusMessage, `Classement indisponible : ${error.message}`);
  }
};

/** Point d'entrée : charge la configuration (asynchrone) puis lance le jeu. */
const init = async () => {
  const config = await loadConfig();
  box = config.box;
  gameSpeed = config.gameSpeed;

  startGame();
  loadLeaderboard();
};

init();
