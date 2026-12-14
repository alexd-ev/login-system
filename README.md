# Login System
## Overview
A Next.js frontend + Firebase monorepo login system project. The basic login system includes authentication and authorisation with Firestore. See [`FIRESTORE-SCHEMA.md`](docs/FIRESTORE-SCHEMA.md). This is Typescript React 19 web application with Tailwind CSS. Also has an optional backend API with Firebase Cloud Functions.

For the full system architecture see [`ARCHITECTURE.md`](docs/ARCHITECTURE.md). For [Vercel](https://vercel.com) (free) frontend deployment see [`DEPLOY-TO-VERCEL.md`](docs/DEPLOY-TO-VERCEL.md), and for CI/CD setup see [`CI-CD.md`](docs/CI-CD.md).

Note: this repo's production deployment fails at the moment as there is no personal Firebase project.

## Technical Specification
[Node.js 22+](https://nodejs.org/en) and [pnpm](https://pnpm.io/) are required. If `npm` is already installed, can install `pnpm` globally by running this command in a terminal:
```bash
npm install -g pnpm
```
The [Firebase](https://firebase.google.com/) CLI is also required for deploying Firestore rules. This can be installed for this project specifically using:
```bash
npx firebase-tools
```
Run bootstrap which installs dependencies, creates the root [`.env`](.env) from [`.env.example`](.env.example) (only if missing), and generates the per-package env files. This also installs the `pre-commit` and conventional `commit-msg` git hooks from [`lefthook.yaml`](lefthook.yaml):
```bash
pnpm run bootstrap
```
Create a Spark plan (free) project at [console.firebase.google.com](https://console.firebase.google.com) with optional Google Analytics:
1. Go to: Security > Authentication. Enable Authentication (Email/Password + Google) and create a Firestore standard edition database. Choose Production mode.
2. Register a web app: Settings > General > Your apps > Web and copy each `firebaseConfig` value into the matching `NEXT_PUBLIC_FIREBASE_*` variable in `.env`.
3. Generate a service account key: Project settings > Service accounts > Generate new private key. This downloads a private key in JSON that needs to be base64-encoded:
#### macOS
```bash
# (BSD base64)
base64 -i service-account.json | tr -d '\n'
```
#### Linux
```bash
# (GNU base64)
base64 -w 0 service-account.json
```
#### Windows
```bash
[Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\path\to\service-account.json"))
```
Then set `FIREBASE_SERVICE_ACCOUNT_KEY_BASE64` in [`.env`](.env) with the terminal output for Firebase interactions. And can set `NEXT_PUBLIC_APP_NAME` with an application name. Finally set the same `NEXT_PUBLIC_FIREBASE_PROJECT_ID` in [`.env:25`](.env#L25) in [`.firebaserc:3`](.firebaserc#L3) `projects.default` so Firebase knows it is the project to use when calling the CLI. See [`ENV-VARS.md`](docs/ENV-VARS.md) for full variable reference.

Next deploy the Firestore rules:
```bash
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules
```
Then can run a local development server:
```bash
pnpm run dev
```
[`frontend/.env.local`](frontend/.env.local) and [`backend/.env`](backend/.env) are generated from it by `pnpm run dev`.

Can now access the app at [http://localhost:3000](http://localhost:3000). When creating an without Google, the verification email might be sent to the spam folder.

## Project Structure
```
login-system/
├── .github/
│   ├── workflows/
│   │   ├── ci.yaml                 - CI tasks
│   │   └── deploy.yaml             - CD Firestore rules
│   ├── dependabot.yaml             - Dependencies monitoring
│   └── pull_request_template.md    - Any pull request body template
├── backend/                        - Cloud Functions v2; Express fat-lambda
│   ├── node_modules/               - Generated project packages
│   ├── src/
│   │   ├── app.ts                  - Express app factory
│   │   ├── routes/                 - One file per resource
│   │   ├── middleware/             - auth (ID token -> req.user), errorHandler (RFC 9457)
│   │   └── lib/                    - firebase (Admin singleton), errors (HttpError), zodConverter
│   ├── tests/                      - Unit tests
│   ├── .prettierrc                 - Prettier formatting
│   ├── eslint.config.mjs           - Linting configuration
│   ├── package.json                - Backend dependencies and commands
│   ├── tsconfig.json               - Typescript configuration
│   ├── tsconfig.tsbuildinfo        - Generated typescript build files
│   └── vitest.config.ts            - Testing framework configuration
├── docs/                           - Guides and reference docs
├── firebase/
│   └── firestore.rules             - Firestore rules
├── frontend/                       - Next.js 16 App Router
│   ├── .next/                      - Next.js generated build files
│   ├── node_modules/               - Generated project packages
│   ├── scripts/
│   │   └── run-next.cjs            - Entrypoint script
│   ├── src/
│   │   ├── app/                    - Pages (route groups: (auth), (dashboard))
│   │   ├── components/             - UI components (layout, shared)
│   │   ├── features/               - Feature modules (one folder per business domain)
│   │   ├── lib/                    - Firebase client/admin (lazy init), validations, utils
│   │   ├── hooks/                  - Custom React hooks
│   │   ├── providers/              - React context providers
│   │   ├── actions/                - Next.js Server Actions
│   │   └── types/                  - TypeScript type definitions
│   ├── tests/                      - Unit tests
│   ├── .prettierignore             - Ignore formatting of build directories
│   ├── .prettierrc                 - Prettier formatting
│   ├── eslint.config.mjs           - Linting configuration
│   ├── next-env.d.ts               - Generated Next.js environment
│   ├── next-config.ts              - Next.js configuration
│   ├── package.json                - Frontend dependencies and commands
│   ├── postcss.config.mjs          - TailwindCSS setup
│   ├── tsconfig.json               - Typescript configuration
│   ├── tsconfig.tsbuildinfo        - Generated typescript build files
│   └── vitest.config.ts            - Testing framework configuration
├── node_modules/                   - Generated project packages
├── scripts/
│   ├── bootstrap.js                - Project bootstrapping script
│   ├── check-commit-msg.js         - Lefthook script
│   └── sync-env.js                 - Creates frontend and backend `.env` files
├── .env.example                    - Environment variables template
├── .firebaserc                     - Firebase default project configuration
├── .gitattributes                  - Checkout non-binary files as LF to git
├── .gitignore                      - Ignore node files
├── .npmrc                          - Node Package Manager configuration
├── firebase.json                   - Firebase script definitions
├── lefthook.yaml                   - Pre-commit and commit-msg git hooks
├── LICENSE                         - GPL-3.0 licence
├── package.json                    - Project developer dependencies and commands
├── pnpm-lock.yaml                  - Exact package versions
├── pnpm-workspace.yaml             - Monorepo definition
└── README.md                       - Documentation
```

## Testing Suite
Uses Vitest. Frontend unit tests and backend unit tests with mocked Firebase Admin:
```bash
pnpm run test:all
```

## Security
Security is enforced in independent layers: HTTP hardening (helmet/CORS/rate limits), token + session-cookie auth, Zod input validation, default-deny Firestore rules, and CI scanning. Run for manual scanning:
```bash
pnpm audit
```

## Documentation
| Topic | Link |
|-------|------|
| Architecture diagram | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Firestore schema | [docs/FIRESTORE-SCHEMA.md](docs/FIRESTORE-SCHEMA.md) |
| CI/CD | [docs/CI-CD.md](docs/CI-CD.md) |
| Vercel deployment | [docs/DEPLOY-TO-VERCEL.md](docs/DEPLOY-TO-VERCEL.md) |

# Author
`alexd-ev` (Alex Davidson)

Copyright Alex Davidson (c) 2026
