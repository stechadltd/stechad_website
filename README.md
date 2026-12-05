# Stechad Website

Stechad is a React and TypeScript website for Stechad's IT services, industry solutions, case studies, consultations, sales resources, careers, and customer contact flows. The frontend is a Vite-powered single-page application with React Router. An Express application provides the local development server and the API handlers used by the website.

## Features

- Responsive marketing website with a crimson, white, and slate visual system.
- Home page with featured IT services, consultation calls to action, industry sectors, and case studies.
- Service, sector, and case-study directories with detail pages.
- About, projects, sales, careers, contact, consultation, customer cabinet, and privacy pages.
- Legacy Stechad URL aliases for services, sectors, and case studies.
- Lazy-loaded route pages and the Stechad AI Advisor for smaller initial bundles.
- Interactive motion and 3D presentation using Motion, GSAP, Three.js, and custom components.
- Contact, consultation, newsletter, career application, sales whitepaper, and AI advisor API flows.
- Optional Gemini AI responses and SMTP email delivery.
- Submission persistence to local storage during development and temporary serverless storage on Vercel.

## Technology stack

- React 19 and TypeScript
- Vite 8 with Rolldown
- React Router 7
- Tailwind CSS 4 through `@tailwindcss/vite`
- Express 4 and `tsx`
- Google Gemini through `@google/genai`
- Nodemailer, PDFKit, Three.js, GSAP, Motion, Lucide React
- Vercel for production hosting and serverless API deployment

## Requirements

- Node.js `20.19.0+` or `22.12.0+`.
- npm. `package-lock.json` is committed and should be used for reproducible installs.

The Vite version locked in `package-lock.json` does not support Node 18 or Node 20.11. If your local Node version is older, upgrade it before running the build.

Check your versions with:

```bash
node --version
npm --version
```

## Run locally

1. Clone the repository and enter the project directory.

2. Install dependencies:

   ```bash
   npm ci
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

   Add a valid `GEMINI_API_KEY` if you want to use the AI Advisor. SMTP variables are optional for local UI development; without them, submissions are persisted locally but are not delivered by email.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

`npm run start` starts the same Express entry point. During development, Express mounts Vite in middleware mode, so frontend changes are served with Vite's development behavior.

## Environment variables

Copy [.env.example](./.env.example) to `.env` for local configuration. Never commit `.env` or real credentials.

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | For AI Advisor | API key used by the server-side Gemini integration. |
| `APP_URL` | Platform-dependent | Public application URL used by the hosting environment. |
| `SMTP_HOST` | For email delivery | SMTP server hostname. |
| `SMTP_PORT` | Optional | SMTP port; defaults to `587`. |
| `SMTP_SECURE` | Optional | Set to `true` for secure SMTP or use port `465`. |
| `SMTP_USER` | For email delivery | SMTP username. |
| `SMTP_PASS` | For email delivery | SMTP password. |
| `SMTP_FROM` | Optional | Sender address; defaults to `no-reply@stechad.com`. |
| `SMTP_TO` | Optional | Main sales/contact recipient; defaults to `sales@stechad.com`. |
| `SMTP_HR_TO` | Optional | Careers recipient; defaults to `hr@stechad.com`. |
| `NODE_ENV` | Optional | Use `production` when serving the built `dist` directory. |
| `PORT` | Optional | Local Express port; defaults to `3000`. |

## Useful commands

```bash
npm run dev      # Start Express with Vite middleware on port 3000
npm run start    # Start the Express entry point
npm run build    # Create the production frontend in dist/
npm run preview  # Preview the Vite production output
npm run lint     # Run TypeScript checking without emitting files
npm run clean    # Remove dist/ and server.js
```

To serve the built frontend through Express locally:

```bash
npm run build
NODE_ENV=production npm run start
```

## Application structure

```text
.
├── api/index.ts             # Vercel serverless entry point
├── content/                 # Static content used by server features
├── public/                  # Static assets served by Vite
├── server.ts                # Local Express/Vite entry point
├── server/
│   ├── app.ts               # API routes, validation, storage, and email dispatch
│   ├── geminiService.ts     # Gemini AI Advisor integration
│   └── whitepaperService.ts # Whitepaper content and PDF generation
├── src/
│   ├── components/          # Shared navigation, forms, 3D, and UI components
│   ├── data/                # Services, sectors, case studies, and company data
│   ├── pages/               # Routed page components
│   ├── App.tsx              # Browser router and application shell
│   └── main.tsx             # Frontend entry point
├── vite.config.ts           # Vite, React, Tailwind, and alias configuration
├── vercel.json              # Vercel build, rewrite, function, and header settings
└── package.json              # Scripts and dependencies
```

The main content catalogue is in `src/data/stechadData.ts`. Keep its filename casing unchanged: the project is built and deployed on Linux, where import paths are case-sensitive.

## API endpoints

The frontend calls these endpoints relative to the current host:

- `GET /api/health` — runtime and SMTP configuration status.
- `GET /api/smtp/verify` — verifies the configured SMTP transport.
- `GET /api/submissions/summary` — reports persisted submission count and SMTP status.
- `POST /api/contact` — saves a contact inquiry and optionally sends email.
- `POST /api/consultation` — saves a consultation request and optionally sends email.
- `POST /api/newsletter` — subscribes an email address.
- `POST /api/careers/apply` — records a career application and optional CV data.
- `POST /api/sales/download` — records a sales whitepaper request.
- `GET /api/whitepaper/exposing-hidden-it-financial-pitfalls` — downloads the generated whitepaper PDF.
- `POST /api/chat/stream` — streams an AI Advisor response using Gemini.

All API routes are implemented in [server/app.ts](./server/app.ts). Vercel exposes the same Express application through [api/index.ts](./api/index.ts).

## Data and email behavior

Submission records are written to `data/submissions.json` when running locally. In a serverless environment, the application uses the operating system temporary directory instead. Temporary serverless storage should not be treated as durable production storage; use a persistent database or external storage if submissions must survive function lifecycles.

If the SMTP variables are missing, the API still attempts to persist the submission and reports that external email delivery is not configured. Configure all required SMTP variables in the hosting provider to enable live notifications.

## Production build and Vercel deployment

The repository is configured for Vercel with:

- Build command: `npm run build`
- Output directory: `dist`
- Framework: Vite
- API function: `api/index.ts`
- SPA fallback rewrite: all non-API paths to `index.html`

Before deploying, verify the production build locally:

```bash
npm ci
npm run clean
npm run lint
npm run build
```

Set the runtime secrets and SMTP configuration in the Vercel project settings rather than committing them to the repository. Ensure Vercel uses Node.js `20.19+` or `22.12+` to match the Vite requirement.

The `.vercelignore` file intentionally excludes only a root-level `/data` directory. Do not change that pattern to a bare `data` entry: a bare pattern can also exclude `src/data`, which contains the application's required catalogue and causes the production build to fail.

## Troubleshooting

### `Cannot resolve './data/stechadData'`

Confirm that `src/data/stechadData.ts` exists with the exact lowercase filename and that `.vercelignore` does not contain a broad `data` pattern. Linux and Vercel resolve import paths case-sensitively....

### Vite fails before compiling with a Node `node:util` error

Check `node --version`. Upgrade to Node `20.19.0+` or `22.12.0+`, reinstall dependencies with `npm ci`, and rerun `npm run build`.

### Forms save but no email arrives

Call `GET /api/health` or `GET /api/smtp/verify` and inspect the reported missing SMTP variables. Configure `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` at minimum, then verify the SMTP host, port, security mode, and recipient addresses.

### AI Advisor reports a missing or invalid key

Set `GEMINI_API_KEY` in the server environment. The key is read server-side and should not be exposed in frontend code.

