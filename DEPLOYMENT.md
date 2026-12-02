# GitHub Pages deployment

This project is configured as a **GitHub project site** for `https://ronyopq.github.io/info/info/`. Vite uses the `/info/` base path and the production build inlines the frontend assets. The generated CV PDF is copied into the Pages artifact.

## One-time GitHub setup

1. Use the existing **public** repository `ronyopq/info` under the `ronyopq` GitHub account.
2. Push the project to the `main` branch.
3. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and confirm that `Deploy portfolio to GitHub Pages` completes successfully.

## Build and publish

The workflow runs these steps on each push to `main`:

```bash
npm ci
npx tsc --noEmit
node scripts/generate-resume.mjs
npm run build
```

It then uploads `dist/` as a Pages artifact and deploys it.

## Local preview

```bash
npm ci
node scripts/generate-resume.mjs
npm run build
npm run preview
```

## Important hosting limitation

GitHub Pages is static hosting. The public deployment does not include a backend, database, server-side authentication, file uploads, admin accounts or live analytics. The static build makes no `/api` requests. Update `src/content/default-content.json` and `scripts/generate-resume.mjs`, then push to `main` to publish changes.

## Before making the repository public

Check the profile's email address, phone number, WhatsApp number, location and LinkedIn URL. The site and generated PDF are public once deployed. Never commit `.env` files, passwords, tokens, private CV versions or confidential documents.
