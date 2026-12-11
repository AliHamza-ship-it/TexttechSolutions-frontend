# Text Tech Ai innovations — Frontend (`texttech-frontend`)

Standalone **Next.js App Router** frontend replicating `https://texttechsolutions.com/` with 100% original visual fidelity, complete route coverage, accessible typography (`Manrope`, `Inter`, `JetBrains Mono`, `Noto Naskh Arabic`), floating Text Tech Genie assistant, and secure `HttpOnly` cookie session handling via Next.js BFF Route Handlers.

## Key Capabilities

- **Full Brand & Page Replication**: Preserves all routes (`/`, `/services/`, `/services/web-development/`, `/language-ai/`, `/industries/`, `/products/`, `/products/petroa/`, `/products/martbook-ledger/`, `/products/an1-crm/`, `/products/twinly/`, `/products/extracto/`, `/about/`, `/blog/`, `/blog/category/*`, `/blog/*`, `/contact/`, `/start-a-project/`, `/feedback/`, `/privacy-policy/`, `/terms/`, `/terms/petroa/`, `/terms/martbook/`), including SVG artwork, RTL Urdu/Sindhi script sections, and interactive web portfolio previews.
- **Secure BFF Session Architecture**: Zero tokens in `localStorage`, `sessionStorage`, or `IndexedDB`. Next.js `/api/auth/*` and `/api/proxy/*` Route Handlers communicate with the FastAPI backend (`BACKEND_URL`) and manage `HttpOnly`, `SameSite=Lax`, `Secure` (production) cookies cleanly.
- **Interactive Client Forms**: React Hook Form + Zod validation on Contact, Start a Project, Feedback, Product Waitlists, Newsletter Double Opt-In, Login, Registration, Forgot/Reset Password, and Email Verification.
- **Protected Portal & Admin UI**: Role-aware `/account/` (profile + personal enquiry history) and `/admin/` (RBAC dashboard for enquiries, subscribers, user roles, articles, and SMTP delivery logs).

## Local Development

```bash
npm install
cp .env.example .env.local
# Ensure BACKEND_URL points to your running FastAPI server (default http://localhost:8000)
npm run dev
```

## Build & E2E Tests

```bash
npm run typecheck
npm run build
npm run test:e2e
```

## Deployment (Vercel)

Set `BACKEND_URL` and `NEXT_PUBLIC_SITE_URL` in Vercel Project Environment Variables and deploy directly via Git or `vercel`.
