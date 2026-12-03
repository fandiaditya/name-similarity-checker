# Name Similarity Checker

A small learning project made with **HTML, CSS, and JavaScript**. Enter names
(one per line) to compare every pair using Levenshtein distance and
Jaro–Winkler similarity. No login, database, or API key is needed.

## Use the app

Open **https://fandiaditya.github.io/name-similarity-checker/** in any modern
browser. No downloads, IDE, or installation are needed.

Enter one name per line and select **Compare names**.

The website is hosted on GitHub Pages from the `main` branch's root folder.
Changes committed to that branch are published automatically; allow a few
minutes for updates to appear. The repository and its source code are public.

## Run locally

Install [Node.js](https://nodejs.org/) if it is not already installed.
In this folder, run:

```sh
npx serve .
```

Open the local address printed in the terminal. A small local web server is
needed because the JavaScript files use modules; do not double-click `index.html`.

In the Replit project, use the app Preview instead.

## The files to learn from

| File | Purpose |
| --- | --- |
| `index.html` | The page and its form |
| `style.css` | Colors, spacing, and mobile layout |
| `script.js` | Reads input and displays results |
| `similarity.js` | The two comparison algorithms |
| `similarity.test.js` | Small automated checks |

The app itself has no third-party JavaScript dependencies.

## Understanding the results

- **Levenshtein distance:** the minimum number of character insertions,
  deletions, or replacements needed to change one name into another.
  **0 means identical. Lower is closer.**
- **Jaro–Winkler similarity:** compares matching characters and their order,
  with a small bonus for a shared beginning. It is displayed as a percentage.
  **100% means identical. Higher is closer.**
- Jaro–Winkler uses prefix scaling 0.1, a maximum prefix of four characters,
  and applies the prefix bonus when the Jaro score is greater than 0.7.
- Capitalization, leading/trailing whitespace, and repeated whitespace are
  ignored. Accents and punctuation remain meaningful.
- Blank lines are skipped. Duplicate entries are kept.
- For three names, there are three comparisons: A–B, A–C, and B–C.
- Maximum: 50 names, each up to 100 characters.

Names are processed in your browser only and are not saved. These are spelling
similarity scores, **not proof that two names belong to the same person**.

## Check the algorithms

With Node.js installed:

```sh
node --test similarity.test.js
```
