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

## Put this on GitHub, step by step

A **repository** is your project's folder on GitHub. A **commit** is a saved
version with a short description. A **push** uploads local commits to GitHub.

The easiest first upload does not require Git commands:

1. Sign in to GitHub and click **New repository**.
2. Name it `name-similarity-checker`.
3. Choose **Public** (anyone can read the code) or **Private** (restricted access).
4. Click **Create repository**.
5. Choose **uploading an existing file** (or **Add file → Upload files**).
6. Upload these files from this folder:
   `index.html`, `style.css`, `script.js`, `similarity.js`,
   `similarity.test.js`, `README.md`, and `.gitignore`.
7. Enter `Add name similarity checker` as the commit message and save the commit.

Only these small standalone files are needed. Do not upload `node_modules`,
`.env` files, credentials, or the larger Replit scaffolding.

### Optional: use Git commands instead

Run these in a folder containing only the standalone files listed above.
Create an **empty** GitHub repository first (do not initialize it with a README).
Replace `YOUR_USERNAME` with your GitHub username:

```sh
git init
git add .
git commit -m "Add name similarity checker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/name-similarity-checker.git
git push -u origin main
```

GitHub may ask you to sign in. Never put a password or token in the code.

## Optional: make the site live with GitHub Pages

Uploading code does not automatically host the website. For a public repository:
open **Settings → Pages**, select **Deploy from a branch**, select **main**
and **/ (root)**, then save. GitHub will display the site's address once ready.
