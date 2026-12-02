// Names are case-insensitive. Keep accents and punctuation meaningful.
export function normalizeName(name) {
  return name.normalize("NFC").trim().replace(/\s+/gu, " ").toLowerCase();
}

// Minimum number of single-character insertions, deletions, and replacements.
export function levenshtein(first, second) {
  const a = Array.from(first);
  const b = Array.from(second);
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);

  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
}

// Standard Jaro–Winkler: prefix scaling 0.1, at most four prefix characters.
// Apply the prefix bonus only when Jaro similarity exceeds 0.7.
export function jaroWinkler(first, second) {
  if (first === second) return 1;
  const a = Array.from(first);
  const b = Array.from(second);
  if (!a.length || !b.length) return 0;

  const window = Math.max(0, Math.floor(Math.max(a.length, b.length) / 2) - 1);
  const aMatched = Array(a.length).fill(false);
  const bMatched = Array(b.length).fill(false);
  let matches = 0;

  for (let i = 0; i < a.length; i++) {
    const start = Math.max(0, i - window);
    const end = Math.min(b.length, i + window + 1);
    for (let j = start; j < end; j++) {
      if (bMatched[j] || a[i] !== b[j]) continue;
      aMatched[i] = true;
      bMatched[j] = true;
      matches++;
      break;
    }
  }
  if (!matches) return 0;

  const matchedA = a.filter((_, i) => aMatched[i]);
  const matchedB = b.filter((_, i) => bMatched[i]);
  const transpositions = matchedA.filter((letter, i) => letter !== matchedB[i]).length / 2;
  const jaro = (matches / a.length + matches / b.length + (matches - transpositions) / matches) / 3;

  let prefixLength = 0;
  while (prefixLength < Math.min(4, a.length, b.length) &&
    a[prefixLength] === b[prefixLength]) {
    prefixLength++;
  }
  return jaro > 0.7 ? jaro + prefixLength * 0.1 * (1 - jaro) : jaro;
}

// Compare each pair once: A–B, A–C, B–C (not B–A or A–A).
export function compareNames(text) {
  const names = text.split(/\r?\n/u).map((name) => name.trim()).filter(Boolean);
  if (names.length < 2) throw new Error("Enter at least two names, one per line.");
  if (names.length > 50) throw new Error("Please compare no more than 50 names at a time.");
  if (names.some((name) => Array.from(name).length > 100)) {
    throw new Error("Each name must be 100 characters or fewer.");
  }

  const normalized = names.map(normalizeName);
  const results = [];
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      results.push({
        nameA: names[i],
        nameB: names[j],
        distance: levenshtein(normalized[i], normalized[j]),
        similarity: jaroWinkler(normalized[i], normalized[j]),
      });
    }
  }
  return results;
}
