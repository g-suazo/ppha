# Pay Per Head Agents Website

The public marketing website for **Pay Per Head Agents (PPHA)**, a sportsbook, casino, and horse-racing management platform. It is a responsive React application with CMS-driven content, light and dark themes, installable web-app support, protected lead forms, and visual regression tests.

![PPHA home page on desktop](public/screenshots/home-wide.png)

## What is included

- Product pages for sportsbook, casino, horse racing, and pay-per-head services
- Contact, demo-request, and multi-step registration forms
- Content loaded from a configurable CMS API with a 24-hour browser cache fallback
- Responsive layouts with light and dark themes
- SEO metadata, sitemap, robots configuration, and Google Tag Manager
- Progressive Web App manifest, icons, offline page, and service worker
- Playwright visual tests for desktop/mobile pages and both themes
- A PHP form handler with validation, CSRF protection, honeypots, and rate limiting

## Tech stack

- React 19 and React Router
- Vite 7
- Bootstrap, React Bootstrap, and Sass
- Axios for CMS requests
- GSAP and Lenis for motion and smooth scrolling
- Playwright for visual regression testing
- PHP for production form delivery

## Quick start

### Requirements

- Node.js 20 or newer
- npm

### Installation

```bash
git clone <repository-url>
cd ppha-semantic-theme
npm install
```

Create your local environment file from the safe template:

```bash
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Update `.env` with the CMS connection values, then start the development server:

```bash
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173`.

> `.env` is intentionally ignored by Git. Commit only `.env.example`, which contains placeholder values.

## Environment variables

| Variable | Purpose | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL for the content API | `https://www.example.com:8443` |
| `VITE_CMS_BRAND_NAME` | Brand name sent to CMS endpoints | `Name` |
| `VITE_CMS_BRAND_ID` | Brand identifier used for page requests | `NumberID` |
| `VITE_CMS_LANGUAGE` | Requested CMS language | `en` |

All client-side `VITE_*` variables are included in the browser bundle. Do not put passwords, API secrets, or private tokens in them.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run test:visual` | Run Playwright visual regression tests |
| `npm run test:visual:update` | Replace the stored visual snapshots |

Run the main checks before opening a pull request:

```bash
npm run lint
npm run build
npm run test:visual
```

## Project structure

```text
.
|-- docs/                    # Deployment and operational documentation
|-- public/                  # Static files, PWA assets, and PHP form endpoint
|   |-- api/send-form.php
|   `-- screenshots/
|-- src/
|   |-- api/                 # CMS and form request helpers
|   |-- assets/              # Images and video
|   |-- components/          # Shared and feature components
|   |-- content/             # CMS context, hooks, and normalization utilities
|   |-- hooks/               # UI behavior hooks
|   |-- pages/               # Route-level pages
|   `-- scss/                # Theme tokens and component/page styles
|-- tests/visual/            # Playwright tests and reference snapshots
|-- .env.example             # Safe environment-variable template
`-- vite.config.js
```

Routes are defined in `src/main.jsx`. Shared page chrome lives in `src/App.jsx`, while page content and components are organized under `src/pages` and `src/components`.

## Forms and production deployment

The Contact, Request Demo, and Get Started forms submit to `/api/send-form.php`. Vite's development server does not execute PHP, so complete email delivery must be tested on a PHP-enabled server.

For cPanel requirements, build/FTP instructions, mail configuration, security controls, and troubleshooting, see the [form handling and deployment guide](docs/FORM_HANDLING_IT.md).

Create a production bundle with:

```bash
npm run build
```

Deploy the contents of `dist/` to the web root. The server must support PHP sessions and `mail()`, and it must route frontend URLs back to `index.html` while preserving `/api/send-form.php`.

## Visual testing

Playwright starts the site automatically on port `4173` and compares supported routes against the committed snapshots in `tests/visual/themes.spec.js-snapshots/`.

When an intentional design change causes failures, inspect the generated differences before updating snapshots:

```bash
npm run test:visual:update
```

Snapshot filenames include `win32`; results can differ across operating systems because browser font rendering is platform-specific.

## Security notes

- Never commit the real `.env` file.
- Treat every `VITE_*` value as public.
- Keep production recipient and sender configuration in the server-side PHP handler.
- Review the form handler and deployment guide before changing validation or mail behavior.
