import { initSnake, moveSnake, drawSnake } from "./snake.js";
import { generateFood, drawFood } from "./food.js";
import { handleDirectionChange } from "./controls.js";
import { checkCollision, checkWallCollision } from "./collision.js";
import { drawScore } from "./score.js";
import { loadConfig } from "./config.js";
import { resetTimer, pauseTimer, resumeTimer, getElapsedTime, drawTimer, formatTime } from "./timer.js";
import { fetchScores, submitScore } from "./leaderboard.js";
import { renderLeaderboard, setStatus } from "./ui.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const restartBtn = document.getElementById("restartBtn");
const leaderboardList = document.getElementById("leaderboardList");
const statusMessage = document.getElementById("status");

// Paramètres chargés depuis config.json au démarrage
let box;
let gameSpeed;

let snake;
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
function startGame() {
  clearInterval(gameInterval);
  snake = initSnake(box);
  food = generateFood(box, canvas, snake);
  direction = "RIGHT";
  lastDirection = "RIGHT";
  score = 0;
  isPaused = false;
  isGameOver = false;
  setStatus(statusMessage, "");

  resetTimer();
  gameInterval = setInterval(draw, gameSpeed); // Stockage de l'identifiant de l'intervalle
}

/** Met le jeu en pause ou le reprend (touche Espace). */
function togglePause() {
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
}

/** Fait avancer le jeu d'un pas : déplacement, nourriture, collisions puis affichage. */
function draw() {
  const newHead = moveSnake(snake, direction, box);
  lastDirection = direction;

  const ateFood = newHead.x === food.x && newHead.y === food.y;

  snake.unshift(newHead);

  if (ateFood) {
    score++;
    food = generateFood(box, canvas, snake);
  } else {
    snake.pop();
  }

  if (checkWallCollision(newHead, canvas, box) || checkCollision(newHead, snake)) {
    gameOver();
    return;
  }

  render();
}

/** Redessine l'image complète du jeu. */
function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawFood(ctx, food, box);
  drawSnake(ctx, snake, box);
  drawScore(ctx, score);
  drawTimer(ctx, canvas, getElapsedTime());
}

/**
 * Dessine un texte centré horizontalement sur le canvas.
 *
 * @param {string} text - Le texte à afficher.
 * @param {number} fontSize - La taille de la police en pixels.
 * @param {number} y - L'ordonnée du texte.
 */
function drawCenteredText(text, fontSize, y) {
  ctx.save();
  ctx.fillStyle = "black";
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = "center";
  ctx.fillText(text, canvas.width / 2, y);
  ctx.restore();
}

/** Affiche le message "PAUSE" par-dessus l'image figée du jeu. */
function drawPause() {
  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
  drawCenteredText("PAUSE", 40, canvas.height / 2);
}

/** Termine la partie : arrêt du jeu, message de défaite puis enregistrement du score. */
function gameOver() {
  clearInterval(gameInterval);
  isGameOver = true;
  pauseTimer();
  const finalTime = getElapsedTime();

  ctx.clearRect(0, 0, canvas.width, canvas.height); // efface le serpent et tout le reste
  drawCenteredText("LOOSE", 40, canvas.height / 2);
  drawCenteredText(`Score : ${score}`, 20, canvas.height / 2 + 40);
  drawCenteredText(`Temps : ${formatTime(finalTime)}`, 20, canvas.height / 2 + 70);
  restartBtn.style.display = "inline-block";

  if (score > 0) {
    saveScore({ score, time: Math.round(finalTime) });
  }
}

/**
 * Envoie le score au serveur et met à jour l'affichage du top 5.
 *
 * @param {{score: number, time: number}} entry - Le résultat de la partie (`time` en ms).
 */
async function saveScore(entry) {
  setStatus(statusMessage, "Enregistrement du score...");
  try {
    const scores = await submitScore(entry);
    renderLeaderboard(leaderboardList, scores);
    setStatus(statusMessage, "");
  } catch (error) {
    console.error(error);
    setStatus(statusMessage, `Score non synchronisé : ${error.message}`);
  }
}

/** Charge et affiche le top 5 enregistré sur le serveur. */
async function loadLeaderboard() {
  try {
    renderLeaderboard(leaderboardList, await fetchScores());
  } catch (error) {
    console.error(error);
    setStatus(statusMessage, `Classement indisponible : ${error.message}`);
  }
}

/** Point d'entrée : charge la configuration (asynchrone) puis lance le jeu. */
async function init() {
  const config = await loadConfig();
  box = config.box;
  gameSpeed = config.gameSpeed;

  startGame();
  loadLeaderboard();
}

init();
