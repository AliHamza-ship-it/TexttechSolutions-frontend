# `texttech-frontend` — Plain-English File Guide

Every file inside `texttech-frontend` is summarized below in everyday language.

## Configuration & Project Files

- **`package.json`**: Lists React, Next.js, Tailwind CSS, TanStack Query, React Hook Form, Zod, Framer Motion, and Playwright dependencies along with build and test scripts.
- **`tsconfig.json`**: Configures strict TypeScript compilation and the `@/*` import shortcut.
- **`next.config.ts`**: Configures trailing-slash URLs matching `texttechsolutions.com` plus permanent redirects for `/products/petroos/` and `/terms-of-use/`.
- **`postcss.config.mjs`**: Connects Tailwind CSS v4 to Next.js.
- **`.env.example`**: Documents `BACKEND_URL` and `NEXT_PUBLIC_SITE_URL` safely without real credentials.
- **`.gitignore`**: Prevents `node_modules`, `.next` build output, and `.env.local` files from entering Git.
- **`vercel.json`**: Instructs Vercel how to build and run the Next.js site.
- **`playwright.config.ts`**: Configures Playwright end-to-end browser tests against localhost port 3000.
- **`README.md`**, **`files.md`**, **`functions.md`**: Setup guide and plain-English maps of all files and functions.

## Styles, Data & Shared Libraries (`src/styles/`, `src/data/`, `src/lib/`)

- **`src/app/globals.css`**: Loads Tailwind CSS and imports the extracted design tokens and layouts.
- **`src/styles/tt-design-system.css`**: Exact CSS palette, spacing, dark hero radial gradients, RTL typography support, animations, and responsive rules from Text Tech Ai innovations.
- **`src/data/verified-pages.json`**: Verified HTML copy, tables, FAQs, image paths (`/images/...`), and RTL regional language sections for every site page.
- **`src/data/verified-blog.json`**: Complete verified index and full article bodies for all 7 blog posts.
- **`src/lib/icons.ts`**: Holds Lucide SVG icon paths, animated hero illustrations (`services`, `products`, `industries`, `about`, `contact`, `start`, `blog`), and portfolio browser preview color themes.
- **`src/lib/validators.ts`**: Zod validation rules checking emails, passwords, phone numbers, required project details, feedback ratings, and CSRF cookie lookup.
- **`src/lib/auth-context.tsx`**: Keeps the signed-in user's profile in React memory via TanStack Query—never storing any JWT in browser storage.
- **`src/lib/bff.ts`**: Server-only Next.js helper reading `BACKEND_URL` and setting or clearing `HttpOnly` authentication cookies.

## Next.js BFF Route Handlers (`src/app/api/`)

- **`src/app/api/auth/login/route.ts`**: Sends credentials to FastAPI and attaches `HttpOnly` login cookies on success.
- **`src/app/api/auth/register/route.ts`**: Forwards account signups to FastAPI and asks users to verify their email.
- **`src/app/api/auth/logout/route.ts`**: Signs out on the backend and removes all session cookies.
- **`src/app/api/auth/refresh/route.ts`**: Refreshes an expired access session silently using the `HttpOnly` refresh cookie.
- **`src/app/api/auth/me/route.ts`**: Reads or updates the signed-in user's profile safely without exposing tokens to client JavaScript.
- **`src/app/api/auth/forgot-password/route.ts` & `reset-password/route.ts`**: Requests recovery emails and submits new passwords.
- **`src/app/api/auth/verify-email/route.ts`**: Completes email confirmation using the OTP token hash from the verification link.
- **`src/app/api/proxy/[...path]/route.ts`**: Same-origin BFF proxy forwarding API calls (`/contact`, `/projects`, `/newsletter/*`, `/feedback`, `/genie/chat`, `/admin/*`) cleanly to FastAPI with the user's cookie token attached server-side.

## UI Components (`src/components/`)

- **`src/components/Providers.tsx`**: Wraps the app in TanStack Query and the Auth state provider.
- **`src/components/Header.tsx`**: Renders the fixed header with the `Ti` mark, Services/Products/Blog dropdowns, mobile drawer, `Start a Project`, WhatsApp CTA, and `Sign In` / `Account` links.
- **`src/components/Footer.tsx`**: Renders the dark footer brand lockup, social icons, 3 link columns, legal links, and dynamic year.
- **`src/components/NewsletterSection.tsx`**: Renders the double opt-in newsletter signup card.
- **`src/components/WhatsAppFloat.tsx`**: Displays the floating bottom-left WhatsApp quick-chat button.
- **`src/components/GenieAssistant.tsx`**: Powers the animated floating Text Tech Genie mascot, suggestion chips, and Q&A drawer.
- **`src/components/Forms.tsx`**: Implements interactive Contact, Start a Project, Client Feedback, and Product Waitlist forms.
- **`src/components/VerifiedPageView.tsx`**: Renders each verified page layout, populates `<i data-i>` icons and hero SVGs, builds the Web Development portfolio filter/mockups, and mounts live React forms into form slots.
- **`src/components/BlogViews.tsx`**: Renders category-filtered blog archives, instant article search, featured article showcase, and full article reader views.

## Pages & Routes (`src/app/`)

- **`src/app/layout.tsx` & `not-found.tsx`**: Shared typography (`Inter`, `Manrope`, `JetBrains Mono`, `Noto Naskh Arabic`), persistent navigation chrome, and custom 404 page.
- **`src/app/sitemap.ts` & `robots.ts`**: Generates dynamic XML sitemap and crawler directives.
- **Public Company Pages**: `page.tsx` (`/`), `services/page.tsx`, `services/web-development/page.tsx`, `language-ai/page.tsx`, `industries/page.tsx`, `products/page.tsx`, `products/petroa/page.tsx`, `products/petroos/page.tsx`, `products/martbook-ledger/page.tsx`, `products/twinly/page.tsx`, `products/extracto/page.tsx`, `products/an1-crm/page.tsx`, `about/page.tsx`, `contact/page.tsx`, `start-a-project/page.tsx`, `feedback/page.tsx`, `privacy-policy/page.tsx`, `terms/page.tsx`, `terms-of-use/page.tsx`, `terms/petroa/page.tsx`, `terms/martbook/page.tsx`.
- **Blog & Newsletter Pages**: `blog/page.tsx`, `blog/category/[category]/page.tsx`, `blog/[slug]/page.tsx`, `newsletter/confirm/page.tsx`, `newsletter/unsubscribe/page.tsx`.
- **Authentication & Portals**: `login/page.tsx`, `register/page.tsx`, `forgot-password/page.tsx`, `reset-password/page.tsx`, `verify-email/page.tsx`, `account/page.tsx`, `admin/page.tsx`.

## Media & Tests (`public/images/`, `tests/`)

- **`public/images/*`**: Local copies of all 26 official product screenshots, icons, logos, and social cards from `texttechsolutions.com`.
- **`tests/e2e.spec.ts`**: End-to-end Playwright browser tests verifying home UI, service/product pages, blog archive/detail views, and protected route redirects.
