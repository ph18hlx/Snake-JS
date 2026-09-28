/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Tests unitaires du chronomètre.
 *
 * @module  timer.test
 * @author  Thibaud Blasco Dias
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { formatTime, resetTimer, pauseTimer, resumeTimer, getElapsedTime } from "../src/timer.js";

test("formatTime formate en mm:ss.d", () => {
  assert.equal(formatTime(0), "00:00.0");
  assert.equal(formatTime(65400), "01:05.4");
  assert.equal(formatTime(600000), "10:00.0");
});

test("le chronomètre n'avance pas pendant la pause", async () => {
  resetTimer();
  await new Promise((resolve) => setTimeout(resolve, 60));
  pauseTimer();
  const atPause = getElapsedTime();
  await new Promise((resolve) => setTimeout(resolve, 60));
  assert.equal(getElapsedTime(), atPause);

  resumeTimer();
  await new Promise((resolve) => setTimeout(resolve, 60));
  assert.ok(getElapsedTime() > atPause);
});
