<h1 align="center">MindCare – AI-Powered Mental Health Platform</h1>

![Demo App](/public/project-1.png)
![Demo App](/public/mindcare.png)


Highlights:
 # MindCare

MindCare is a Next.js application that combines an AI conversational assistant with appointment booking and an admin dashboard for managing therapists and sessions. It supports English and Swahili, integrates Clerk for authentication, Prisma + Neon for data persistence, and a VAPI-based assistant for conversational support.

This README provides focused setup, development, and deployment instructions tailored to this repository.

---

## Table of contents

- [Key features](#key-features)
- [Tech stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Local setup](#local-setup)
- [Environment variables](#environment-variables)
- [Database (Prisma + Neon)](#database-prisma--neon)
- [Development commands](#development-commands)
- [Troubleshooting & common fixes](#troubleshooting--common-fixes)
- [Deployment notes](#deployment-notes)
- [Contributing](#contributing)
- [Extras you can add](#extras-you-can-add)

---

## Key features

- Conversational AI assistant (English & Swahili) for mental health guidance.
- User authentication and profile sync with Clerk.
- Appointment booking and management (users & admin).
- Admin dashboard to add/edit therapists and monitor recent sessions.
- Email notifications for appointments via Resend.
- Reusable Tailwind UI components and accessible controls.

## Tech stack

- Next.js (App Router)
- TypeScript
- Prisma (ORM)
- PostgreSQL (Neon)
- Clerk (Authentication)
- Tailwind CSS
- VAPI (AI assistant integration)
- Resend (email service)

## Prerequisites

- Node.js 18+ (recommended)
- npm (or pnpm)
- A PostgreSQL database (Neon recommended)
- Clerk project and API keys
- VAPI assistant ID & API key

## Local setup

1. Clone the repo and install dependencies:

```powershell
git clone <repo-url> mindcare
cd mindcare
npm install
```

2. Create `.env` in the project root (see next section for keys).

3. Generate Prisma client and push schema to the database:

```powershell
npx prisma generate
npx prisma db push
```

4. Start the dev server:

```powershell
npm run dev
```

Visit http://localhost:3000. Sign in using Clerk (use your Clerk test keys in `.env`).

## Environment variables

Create a `.env` file in the project root and set these variables (examples shown in the repo):

- `DATABASE_URL` — Postgres connection string (Neon recommended)
- `NEXT_PUBLIC_VAPI_ASSISTANT_ID` — VAPI assistant id
- `NEXT_PUBLIC_VAPI_API_KEY` — VAPI public key 
- `RESEND_API_KEY` — API key for Resend email
- `NEXT_PUBLIC_APP_URL` — e.g. `http://localhost:3000` in development  or  your web app url in the production
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` — Clerk publishable key
- `CLERK_SECRET_KEY` — Clerk secret key

Keep secrets out of version control and configure them in your deployment environment as well.

## Database (Prisma + Neon)

- Prisma schema: `prisma/schema.prisma`.
- Common commands:

```powershell
npx prisma generate          # regenerate the client
npx prisma db push           # apply schema without migration history
npx prisma migrate dev --name init  # create and apply a migration (dev only)
npx prisma studio            # explore data in Prisma Studio
```

Notes:
- Neon is recommended. For serverless deployments, follow Neon’s connection pooling guidance or use Prisma Data Proxy to avoid connection exhaustion.

## Development commands

- `npm run dev` — start development server
- `npm run build` — generate Prisma client then build
- `npm run start` — run production server (after build)
- `npm run lint` — run Biome linter
- `npm run format` — format code with Biome
- `npx tsc --noEmit` — TypeScript typecheck

Project layout highlights:
- `src/app` — Next.js app routes and pages
- `src/components` — shared UI components and admin features
- `src/lib` — helpers, prisma client, vapi prompt and integrations
- `src/hooks` — data fetching hooks for appointments and doctors

## Troubleshooting & common fixes

- "table does not exist": run `npx prisma db push` or `npx prisma migrate dev`.
- "Cannot find module 'react-icons/fa'": run `npm install react-icons`.
- "Cannot find name 'Metadata'": add `import type { Metadata } from 'next'` in `src/app/layout.tsx`.
- DB connectivity errors: verify `DATABASE_URL`, network/firewall, and hosting provider settings.

If runtime DB errors occur on the server but not locally, ensure your deployment environment has `DATABASE_URL` set and that it’s reachable from the hosting platform.

## Deployment notes

- Add all `.env` variables to your hosting provider (Vercel, etc.) for Preview and Production.
- Ensure `DATABASE_URL` is available at runtime (not only build-time).
- For Vercel: set environment variables, then deploy; consider Prisma Data Proxy or Neon pooling for connection stability.

## 🤝Contributing

- Fork, create a branch, open a PR with a clear description.
- Run `npx tsc --noEmit` and `npm run lint` before submitting.

## 📞 Contact
 - For support or inquiries, reach out to ibrahndagiwe300@gmail.com  - - Or phone number +255748412022

## Extras you can add 

- A seed script to populate sample therapists & appointments.
- GitHub Actions CI for `tsc` and `lint` on PRs.
- `CONTRIBUTING.md` and PR templates.

---

