# Rick and Morty Random Character Generator

[![CI](https://github.com/JhonZuluaga007/rick-and-morty-random/actions/workflows/ci.yml/badge.svg)](https://github.com/JhonZuluaga007/rick-and-morty-random/actions/workflows/ci.yml)

A small single-page app that fetches a random character from the [Rick and Morty GraphQL API](https://rickandmortyapi.com/) and displays it, keeping a session history of every character you've generated so you can jump back to a previous one.

## Tech stack

- [React 18](https://react.dev/) with function components and hooks
- [TypeScript](https://www.typescriptlang.org/) (strict mode)
- [Vite](https://vitejs.dev/) as the build tool and dev server
- [Apollo Client](https://www.apollographql.com/docs/react/) for the GraphQL request (`useLazyQuery`)
- [styled-components](https://styled-components.com/) for styling
- [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for testing

## Requirements

- Node.js 22 (pinned in [`.nvmrc`](./.nvmrc); run `nvm use` to switch automatically if you use [nvm](https://github.com/nvm-sh/nvm))
- npm (bundled with Node)

## Getting started

```bash
git clone git@github.com:JhonZuluaga007/rick-and-morty-random.git
cd rick-and-morty-random
nvm use
npm install
cp .env.example .env
npm run dev
```

The dev server starts on the port Vite prints in the terminal (defaults to `http://localhost:5173`).

## Environment variables

Copy `.env.example` to `.env` and adjust if needed:

| Variable       | Description                         | Example                               |
| -------------- | ----------------------------------- | ------------------------------------- |
| `VITE_API_URL` | Rick and Morty GraphQL API endpoint | `https://rickandmortyapi.com/graphql` |

The app fails fast at startup with a clear error if `VITE_API_URL` is missing (see `src/apollo/client.ts`).

## Available scripts

| Script                  | Description                                                                            |
| ----------------------- | -------------------------------------------------------------------------------------- |
| `npm run dev`           | Start the Vite dev server with hot reload                                              |
| `npm run build`         | Bundle a production build to `dist/` (does not type-check; run `typecheck` separately) |
| `npm run preview`       | Serve the production build locally                                                     |
| `npm run lint`          | Run ESLint over the whole project                                                      |
| `npm run typecheck`     | Run `tsc --noEmit` to check types without emitting output                              |
| `npm run test`          | Run the Vitest suite once                                                              |
| `npm run test:watch`    | Run the Vitest suite in watch mode                                                     |
| `npm run test:coverage` | Run the suite once and print a coverage report                                         |
| `npm run format`        | Format the codebase with Prettier                                                      |
| `npm run format:check`  | Check formatting without writing changes                                               |
| `npm run deploy`        | Build and publish `dist/` to GitHub Pages via `gh-pages`                               |

## Project structure

Production code lives entirely under `src/`; all tests live under a separate top-level `tests/` directory that mirrors `src/`'s folder structure 1:1.

```
src/
├── apollo/         GraphQL client and query definitions
├── App/            Root component and its useRandomCharacter hook
├── components/     Shared, reusable UI components
├── views/          Feature views (character generator, history)
└── theme/          styled-components theme

tests/
└── ...             Same structure as src/, one *.test.{ts,tsx} per source file
```

## Testing

The suite uses Vitest with jsdom and React Testing Library, plus Apollo's `MockedProvider` to simulate GraphQL responses (both success and error) without hitting the real API. Run `npm run test:coverage` for a full run with a coverage report.

## Continuous integration

Every pull request and push to `main` runs lint, format check, typecheck, build, and the test suite with coverage — see [`.github/workflows/ci.yml`](./.github/workflows/ci.yml).

## Deployment

The app is deployed to GitHub Pages from the `dist/` folder. `npm run deploy` builds the project (`predeploy`) and publishes it with [`gh-pages`](https://github.com/tschaub/gh-pages). The `homepage` field in `package.json` controls the published URL and the `base` path Vite builds against.
