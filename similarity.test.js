import assert from "node:assert/strict";
import test from "node:test";
import { normalizeName, levenshtein, jaroWinkler, compareNames } from "./similarity.js";

test("Levenshtein counts insertions, deletions and replacements", () => {
  assert.equal(levenshtein("kitten", "sitting"), 3);
  assert.equal(levenshtein("", "abc"), 3);
  assert.equal(levenshtein("same", "same"), 0);
  assert.equal(levenshtein("ab", "ba"), 2);
  assert.equal(levenshtein("😀", ""), 1);
});

test("Jaro–Winkler matches standard examples", () => {
  assert.ok(Math.abs(jaroWinkler("MARTHA", "MARHTA") - 0.9611111111) < 1e-8);
  assert.ok(Math.abs(jaroWinkler("DIXON", "DICKSONX") - 0.8133333333) < 1e-8);
  assert.equal(jaroWinkler("a", "a"), 1);
  assert.equal(jaroWinkler("a", "b"), 0);
  assert.equal(jaroWinkler("", "abc"), 0);
  assert.equal(jaroWinkler("", ""), 1);
});

test("normalization ignores case and extra whitespace, not accents", () => {
  assert.equal(normalizeName("  JOHN   Smith "), "john smith");
  assert.equal(normalizeName("Jose\u0301"), "josé");
  assert.notEqual(normalizeName("José"), normalizeName("Jose"));
});

test("every unordered pair appears once and blanks are ignored", () => {
  const results = compareNames("John\nJon\n\nJOHN\r\n");
  assert.equal(results.length, 3);
  assert.equal(results[1].distance, 0);
  assert.equal(results[1].similarity, 1);
});

test("invalid inputs fail with readable errors", () => {
  assert.throws(() => compareNames("one"), /at least two/);
  assert.throws(() => compareNames(Array(51).fill("one").join("\n")), /50 names/);
  assert.throws(() => compareNames("a\n" + "b".repeat(101)), /100 characters/);
});
