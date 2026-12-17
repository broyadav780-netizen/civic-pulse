# CivicPulse

Responsive citizen portal prototype for reporting and tracking civic issues.

**Try the public demo on a phone or laptop:** [Open CivicPulse](https://broyadav780-netizen.github.io/civic-pulse/#/)
The GitHub Pages demo uses seeded example reports and a demo citizen account. New reports are saved in browser storage on the current device, scoped to the local demo identity, and remain after refresh. They do not sync to another browser or device. No email is sent and reports are not sent to a city service.

## Features

- Responsive citizen home, report form, private report list, and report detail views
- Browser-persisted reports with identity scoping and cross-tab list refresh
- Optional photo selection with image resizing before local storage
- Input validation, character guidance, accessible status messages, and empty states
- Clearly labeled sample issues that stay separate from citizen submissions
- Local repository adapter in `src/services/issuesApi.js`, ready to replace with a durable API
- Optional local server flow for email verification using SMTP
- Hash-based routing for the public GitHub Pages demo; normal browser routing in local development

This is a prototype. The optional server keeps accounts and verification codes in memory. The public demo identity is only a local UI convenience, and browser data can be lost if site storage is cleared. Do not enter sensitive or real resident information. Sample classification and priority are illustrative; a new report is left unassigned. No AI model, identity provider, durable database, or city service is connected.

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
