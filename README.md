# EarthOptics Dashboard

A React 17 and Material-UI 4 dashboard, built with [Vite](https://vite.dev/) and tested with [Vitest](https://vitest.dev/).

## Setup

Requires Node 22.22.2 or later in the 22 series, 24.15 or later in the 24 series, or 26 and up.

```bash
npm install
cp .env.example .env.local
```

Set `REACT_APP_SATELLITE_DATA_TOKEN` in `.env.local` to your Mapbox token. Production builds will not start without it.

Variables starting with `REACT_APP_` are embedded in the public JavaScript bundle, so never put secrets in them.

## Scripts

- `npm start` runs the app at [http://localhost:3000](http://localhost:3000) with hot reloading.
- `npm test` runs the tests in watch mode. Use `npm test -- --run` for a single run.
- `npm run lint` checks the code with ESLint. Add `-- --fix` to fix what it can automatically.
- `npm run build` builds the app for production into `build/`.
- `npm run preview` serves the production build locally.
