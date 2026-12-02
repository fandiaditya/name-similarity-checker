// Name Similarity Checker - page logic.
// The math lives in similarity.js; this file only handles the page.
import { compareNames } from "./similarity.js";

const form = document.getElementById("name-form");
const input = document.getElementById("names-input");
const errorBox = document.getElementById("form-error");
const emptyState = document.getElementById("empty-state");
const resultsWrap = document.getElementById("results-wrap");
const resultsBody = document.getElementById("results-body");
const resultsCount = document.getElementById("results-count");

const EXAMPLE = ["Catherine", "Katherine", "Kathryn", "Jon", "John"].join("\n");

// Show or hide the error message.
function showError(message) {
  errorBox.textContent = message;
  errorBox.hidden = !message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

// Remove old results and show the friendly empty message.
function clearResults() {
  resultsBody.replaceChildren();
  resultsCount.textContent = "";
  resultsWrap.hidden = true;
  emptyState.hidden = false;
}

// Make one table cell with plain text.
function cell(text, className) {
  const td = document.createElement("td");
  td.textContent = text;
  if (className) td.className = className;
  return td;
}

// Draw the result rows.
function renderResults(pairs) {
  resultsBody.replaceChildren();
  pairs.forEach((pair, i) => {
    const row = document.createElement("tr");
    row.dataset.testid = `row-result-${i}`;
    row.style.animationDelay = `${Math.min(i, 12) * 30}ms`;
    const percent = (pair.similarity * 100).toFixed(1) + "%";
    row.append(
      cell(pair.nameA),
      cell(pair.nameB),
      cell(String(pair.distance), "num"),
      cell(percent, "num")
    );
    resultsBody.append(row);
  });
  const word = pairs.length === 1 ? "pair" : "pairs";
  resultsCount.textContent = `${pairs.length} ${word} compared`;
  emptyState.hidden = pairs.length > 0;
  resultsWrap.hidden = pairs.length === 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const pairs = compareNames(input.value);
    showError("");
    renderResults(pairs);
  } catch (err) {
    clearResults();
    showError(err.message);
    input.focus();
  }
});

// Editing makes old results stale, so clear them.
input.addEventListener("input", () => {
  showError("");
  clearResults();
});

document.getElementById("example-btn").addEventListener("click", () => {
  input.value = EXAMPLE;
  showError("");
  clearResults();
  input.focus();
});

document.getElementById("clear-btn").addEventListener("click", () => {
  input.value = "";
  showError("");
  clearResults();
  input.focus();
});
