# hellomc.github.io

Portfolio site for Michelle Adea. React, Vite and TypeScript, deployed to GitHub Pages.
The spec is in [docs/SPEC.md](docs/SPEC.md).

## Run it

Needs the Node version in `.nvmrc`.

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npx playwright install   # once, downloads the test browsers
npm run test:e2e         # builds, then runs Playwright and axe at 390 and 1280 px
```

Every push and pull request runs these checks in CI. Pushes to `main` also deploy to https://hellomc.github.io.
