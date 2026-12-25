import { test } from "node:test";
import assert from "node:assert/strict";
import {
  normalizeArabicAnswer,
  answersMatch,
  generateRoomCode,
  createTurnRotation,
  shuffle,
} from "../src/index.js";

test("normalizes alef, ta marbuta, diacritics and punctuation", () => {
  assert.equal(normalizeArabicAnswer("الإجابةُ الصحيحة!"), "الاجابه الصحيحه");
  assert.equal(normalizeArabicAnswer("مـــدرسة"), "مدرسه");
});

test("answersMatch ignores spelling variants", () => {
  assert.equal(answersMatch("أحمد", "احمد"), true);
  assert.equal(answersMatch("مدرسة", "مدرسه"), true);
  assert.equal(answersMatch("قط", "كلب"), false);
  assert.equal(answersMatch("", ""), false);
});

test("room code format is digits-dash-letters", () => {
  const code = generateRoomCode();
  assert.match(code, /^\d{4}-[A-Z]{2}$/);
});

test("turn rotation is fair and refills each round", () => {
  const turns = createTurnRotation(["a", "b", "c"]);
  assert.deepEqual([turns.next(), turns.next(), turns.next()], ["a", "b", "c"]);
  assert.equal(turns.next(), "a");
  turns.removePlayer("b");
  assert.deepEqual(turns.remainingThisRound(), ["c"]);
});

test("shuffle keeps every item exactly once", () => {
  const input = [1, 2, 3, 4, 5];
  assert.deepEqual(shuffle(input).sort(), input);
});
