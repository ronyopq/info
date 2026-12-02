# Nure Alam Siddiqi — Personal Portfolio

A responsive, accessible personal CV and professional portfolio built with React, TypeScript, Vite, Tailwind CSS and Three.js. The public site is a static website designed for GitHub Pages.

## Live site

After the GitHub Pages workflow succeeds, the site will be available at:

- https://ronyopq.github.io/info/

## Features

- Responsive CV and portfolio sections
- Light / dark theme toggle, plus optional Paper and Midnight themes
- Interactive programme showcases and professional case notes
- Accessible navigation, keyboard command palette and reduced-motion support
- Downloadable three-page PDF CV generated during the build
- Static, privacy-first deployment: no visitor analytics, database, server or public admin panel

## Tech stack

- React 19 + TypeScript
- Vite 7 + Tailwind CSS 4
- Three.js + React Three Fiber for the optional hero visual
- GitHub Actions + GitHub Pages

## Update portfolio content

1. Edit `src/content/default-content.json`.
2. Update the PDF content in `scripts/generate-resume.mjs` if the CV itself changes.
3. Commit and push the changes to `main`.
4. GitHub Actions builds and publishes the new static site.

Do not add private credentials, identity documents or private reference details to this public repository. Review contact details before publishing.

## Run locally

Requires Node.js 22 or a compatible supported Node release.

```bash
npm ci
node scripts/generate-resume.mjs
npm run build
npm run dev
```

The production output is written to `dist/`. Preview it with `npm run preview`.

## GitHub Pages setup

1. Create a public repository named exactly `ronyopq.github.io` under the `ronyopq` account.
2. Upload or push this project to the repository's `main` branch.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. The workflow in `.github/workflows/deploy.yml` will build and publish the site after each push to `main`.

GitHub Pages hosts static files only. This edition intentionally has no public admin panel, backend, database or visitor analytics. Portfolio updates are made in the source files and deployed through GitHub Actions.

GitHub Pages source: GitHub Actions. The site is published from this repository's `main` branch.
