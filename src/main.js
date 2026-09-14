import { initSnake, moveSnake, drawSnake } from "./snake.js";
import { generateFood, drawFood } from "./food.js";
import { handleDirectionChange } from "./controls.js";
import { checkCollision, checkWallCollision } from "./collision.js";
import { drawScore } from "./score.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const restartBtn = document.getElementById("restartBtn");

const box = 20;
const gameSpeed = 200;
let snake;
let food;
let direction = "RIGHT";
let score = 0;
let gameInterval; // Variable pour stocker l'identifiant de l'intervalle

document.addEventListener("keydown", (event) => {
  direction = handleDirectionChange(event, direction);
});

restartBtn.addEventListener("click", () => {
  restartBtn.style.display = "none";
  startGame();
});

function startGame() {
  snake = initSnake(box);
  food = generateFood(box, canvas);
  direction = "RIGHT";
  score = 0;

  gameInterval = setInterval(draw, gameSpeed);
}

function draw() {
  const newHead = moveSnake(snake, direction, box);

  const ateFood = newHead.x === food.x && newHead.y === food.y;

  snake.unshift(newHead);

  if (ateFood) {
    score++;
    food = generateFood(box, canvas);
  } else {
    snake.pop();
  }

  if (checkWallCollision(newHead, canvas, box) || checkCollision(newHead, snake)) {
    clearInterval(gameInterval);
    gameOver();
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawFood(ctx, food, box);
  drawSnake(ctx, snake, box);
  drawScore(ctx, score);
}

function gameOver() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "black";
  ctx.font = "40px Arial";
  ctx.textAlign = "center";
  ctx.fillText("LOOSE", canvas.width / 2, canvas.height / 2);
  restartBtn.style.display = "inline-block";
  ctx.textAlign = "left";
}

startGame();
