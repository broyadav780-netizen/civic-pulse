# CivicPulse

Responsive citizen portal prototype for reporting and tracking civic issues.

**Try the public demo on a phone or laptop:** [Open CivicPulse](https://broyadav780-netizen.github.io/civic-pulse/#/)
The GitHub Pages demo uses seeded sample reports and a demo citizen account. No email is sent, and reports are not sent to a city service. Changes exist only in the current browser session.

## Features

- Responsive citizen home, report form, report list, and issue detail views
- Searchable navigation, issue status and priority badges, and progress timelines
- Sample data with an in-memory API seam in `src/services/issuesApi.js`
- Optional local server flow for email verification using SMTP
- Hash-based routing for the public GitHub Pages demo; normal browser routing in local development

This is a prototype. The server keeps accounts and verification codes in memory, and the demo's citizen identity is only a local UI convenience. Do not enter sensitive or real resident information. The report classification and priority shown in seeded data are illustrative; no AI model, identity provider, database, or city service is connected.

## Run locally

Requires Node.js 22 or newer and pnpm 10.5.2.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. For the SMTP account flow, configure the values in `.env.example`, then run `pnpm server` in another terminal. The SMTP server is optional and is not used by the public demo.

## Build

```sh
pnpm build
GITHUB_PAGES=true VITE_CIVICPULSE_DEMO=true pnpm build
```

The second command checks the GitHub Pages build mode. GitHub Actions deploys the `dist/` output when changes reach `main`.

## Project structure

- `src/pages/`: citizen-facing routes
- `src/services/issuesApi.js`: mock service boundary for issue data
- `src/mock/issues.json`: illustrative issue records
- `server/index.js`: optional SMTP-backed email-verification prototype
- `.github/workflows/`: build and Pages deployment workflows
