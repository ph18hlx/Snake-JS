/**
 * ETML
 *
 * Auteur initial : Thibaud Blasco Dias
 * Date initiale : 29.08.2024
 * Description : Tests unitaires du classement.
 *
 * @module  ranking.test
 * @author  Thibaud Blasco Dias
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { insertScore, MAX_SCORES } from "../src/ranking.js";

test("trie le classement par score décroissant", () => {
  const { scores } = insertScore([{ score: 3, time: 5000 }], { score: 7, time: 9000 });
  assert.deepEqual(scores.map((entry) => entry.score), [7, 3]);
});

test("à égalité de score, le temps le plus court passe devant", () => {
  const { scores } = insertScore([{ score: 5, time: 20000 }], { score: 5, time: 15000 });
  assert.deepEqual(scores.map((entry) => entry.time), [15000, 20000]);
});

test("ne conserve que les 5 meilleurs scores", () => {
  const existingScores = [10, 9, 8, 7, 6].map((score) => ({ score, time: 1000 }));
  const { scores, added } = insertScore(existingScores, { score: 8, time: 500 });
  assert.equal(scores.length, MAX_SCORES);
  assert.equal(added, true);
  assert.ok(!scores.some((entry) => entry.score === 6));
});

test("refuse un score plus faible que le 5e d'un top complet", () => {
  const existingScores = [10, 9, 8, 7, 6].map((score) => ({ score, time: 1000 }));
  const { scores, added } = insertScore(existingScores, { score: 2, time: 500 });
  assert.equal(added, false);
  assert.equal(scores.length, MAX_SCORES);
});

test("accepte tout score tant que le top n'est pas complet", () => {
  const { scores, added } = insertScore([], { score: 1, time: 500 });
  assert.equal(added, true);
  assert.equal(scores.length, 1);
});
