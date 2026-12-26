# Falcoon

## Run locally

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If you need to create a local `.env`, copy `.env.example` first and set the appropriate values. Do not commit `.env`.

## Build and test

Run `npm test` to build the production app and smoke-test sitemap routes, checkout and utility pages, metadata, robots rules, and the social-preview image. See [GITHUB_ACTIONS.md](./GITHUB_ACTIONS.md) for the automated check and step-by-step GitHub setup.
