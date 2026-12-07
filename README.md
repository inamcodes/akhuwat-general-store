# Akhuwat General Store

A one-page React storefront in English, Urdu, and Sindhi for Akhuwat General Store in Sukkur.

## Run locally

Use Node.js 22.12+ or Node.js 24 LTS. Open a terminal in this folder.

```bash
npm ci
npm run dev
```

Open the local URL printed in the terminal.

## Publish

```bash
npm run build
npm run preview
```

Use the preview command to check the production build locally. Publish the contents of the generated `dist` folder to a static host. On Vercel or Netlify, set the build command to `npm run build` and the output directory to `dist`. The site requires no server, database, API keys, or environment variables.

## Update the store details

Edit the translations and Google Maps link in `src/store.js`. The store logo is in `src/assets`. Colors and layout are in `src/styles.css`.
