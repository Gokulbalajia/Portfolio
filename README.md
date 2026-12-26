# Animated Aura Forge — Portfolio

A personal portfolio website built with React, Vite, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion.

> **Backend Status:** This repository is a **frontend-only** single-page application (SPA). There is **no Python / FastAPI backend** in this repository. The Contact page sends form submissions directly to an external HTTP endpoint configured via `VITE_FORMSPREE_ENDPOINT` (e.g., [Formspree](https://formspree.io/)).

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5
- **Routing:** React Router DOM (`BrowserRouter`)
- **UI & Styling:** Tailwind CSS, shadcn/ui (Radix UI), Lucide React
- **Animations & Effects:** Framer Motion, tsParticles / React Particles, Three.js (`@react-three/fiber`, `@react-three/drei`)
- **Forms:** React Hook Form
- **Hosting:** Vercel (configured via [`vercel.json`](./vercel.json))

---

## Project Structure

```text
animated-aura-forge-11/
├── public/                 # Static assets (profile.jpg, favicons, apple-touch-icon, projects/)
├── src/
│   ├── components/         # Navigation, SwipeNavigation (mobile), animations, particles, shadcn/ui
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility helpers
│   ├── pages/              # Route pages (Hero, CTA, Resume, Projects, Skills, Contact, Profiles)
│   ├── App.tsx             # Routes and providers
│   ├── main.tsx            # Entry point
│   └── vite-env.d.ts       # Vite & environment variable types
├── .env.example            # Template for environment variables
├── .gitignore              # Excludes .env files, node_modules, dist, .vercel, etc.
├── package.json            # Scripts and dependencies
├── vercel.json             # Vercel SPA rewrites, build config, and headers
└── vite.config.ts          # Vite configuration
```

---

## Local Development

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)
- npm (included with Node.js)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env.local
# On Windows PowerShell:
# Copy-Item .env.example .env.local

# 3. Edit .env.local with your actual Formspree endpoint and email

# 4. Start the development server (runs at http://localhost:8080)
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `8080` |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the repository |

---

## Environment Variables

Only variables prefixed with `VITE_` are exposed to the frontend bundle. **Never commit `.env` or `.env.local` files to Git.**

| Variable | Required | Example | Purpose |
| --- | --- | --- | --- |
| `VITE_FORMSPREE_ENDPOINT` | Optional | `https://formspree.io/f/your-form-id` | Custom form endpoint for contact submissions (no `localhost` URLs in production). If omitted, the Contact form sends directly via [FormSubmit](https://formsubmit.co/) to `VITE_CONTACT_EMAIL` (one-time email activation required on first submission). |
| `VITE_CONTACT_EMAIL` | Optional | `gokulb858@gmail.com` | Public contact email displayed on the Contact page. |

> **Security Note:** Do not put private API keys, SMTP passwords, or database credentials in `VITE_*` variables—they are embedded in the public client-side bundle.

---

## Vercel Deployment Configuration

[`vercel.json`](./vercel.json) is pre-configured for this Vite SPA:

- Sets `framework: "vite"`, `buildCommand: "npm run build"`, and `outputDirectory: "dist"`.
- Rewrites client-side routes (`/cta`, `/resume`, `/projects`, `/skills`, `/contact`, `/profiles`) to `/index.html` so refreshing or directly visiting any route works without a 404.
- Excludes `/api/*` from the SPA rewrite (`/((?!api/).*)`) so serverless API functions can be added cleanly in the future without being shadowed.
- Adds immutable caching for hashed `/assets/*` files and standard security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).

---

## GitHub Upload Instructions

If you are pushing this project to a GitHub repository:

```bash
# Navigate to the project directory
cd animated-aura-forge-11

# Check if a remote origin is already configured
git remote -v

# If no remote exists, initialize (if needed) and add your GitHub repo:
# git init
# git remote add origin https://github.com/<your-username>/<your-repo-name>.git

# Verify .env files and node_modules are NOT staged
git status

# Stage, commit, and push
git add .
git commit -m "Configure project for Vercel deployment"
git branch -M main
git push -u origin main
```

Before pushing, double-check that `.env` and `.env.local` do **not** appear in `git status`. Only `.env.example` should be committed.

---

## Deploying to Vercel

### Option 1: Vercel Dashboard (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import your GitHub repository (`animated-aura-forge-11`).
3. Verify the Build & Output settings (automatically picked up from `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. If the repository contains this app inside a subfolder rather than the repo root, set **Root Directory** to `animated-aura-forge-11`.
5. Expand **Environment Variables** and add:
   - `VITE_FORMSPREE_ENDPOINT` = `https://formspree.io/f/<your-real-form-id>`
   - `VITE_CONTACT_EMAIL` = `gokulb858@gmail.com`
   - Select **Production** (and optionally **Preview** / **Development**).
6. Click **Deploy**.
7. After deployment, test every route directly (e.g. `https://<your-app>.vercel.app/projects`, `/resume`, `/contact`) and refresh the page to confirm SPA routing works.

### Option 2: Vercel CLI

```bash
# Install Vercel CLI globally (once)
npm i -g vercel

# From inside animated-aura-forge-11/
vercel

# Add production environment variables
vercel env add VITE_FORMSPREE_ENDPOINT production
vercel env add VITE_CONTACT_EMAIL production

# Deploy to production
vercel --prod
```

---

## Backend / FastAPI Serverless Notes (If Added Later)

This repository does **not** currently contain a backend. If you add a Python/FastAPI backend in the future:

- **Vercel Python Functions (Supported):** Stateless REST APIs (e.g., `/api/contact`, `/api/projects`, database-backed endpoints using external managed databases/APIs) can live under `api/index.py` with a `requirements.txt` at the project root. Because `vercel.json` already excludes `/api/*` from the SPA rewrite, those routes will work alongside the frontend on the same domain—and the frontend can call relative `/api/...` URLs with no hardcoded `localhost` URLs.
- **Not Supported on Vercel Serverless (Host Separately):**
  - Persistent WebSockets or Server-Sent Events running indefinitely
  - Long-running background tasks/threads, cron daemons, or queues (use a managed worker or external host)
  - Writing persistent files to the local filesystem (serverless filesystem is ephemeral/read-only except `/tmp`)
  - Heavy ML/AI libraries or large binaries exceeding serverless bundle size and cold-start limits
  - If you need any of these, deploy the FastAPI service separately on **Render**, **Railway**, **Fly.io**, or a cloud VM, and point the frontend to it using a `VITE_API_URL` environment variable set in Vercel.

---

## Troubleshooting

- **404 on page refresh (e.g., `/projects` or `/resume`):** Confirm `vercel.json` is in the Vercel **Root Directory** and deployed.
- **Contact form shows "Contact Form Not Configured":** Set `VITE_FORMSPREE_ENDPOINT` in Vercel Environment Variables (remember to **redeploy** after changing `VITE_*` variables because Vite injects them at build time).
- **Changes to env vars not reflected:** Vite inlines `VITE_*` variables during `npm run build`. Trigger a new deployment in Vercel after updating environment variables.
