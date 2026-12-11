# `texttech-frontend` — Plain-English Function Guide

This guide explains every major React component, helper function, and Next.js Route Handler in plain English.

## BFF Cookie & Auth Helpers (`src/lib/`)

- **`applySessionCookies()` & `clearSessionCookies()` (`src/lib/bff.ts`)**: Stores login tokens safely inside `HttpOnly` browser cookies that JavaScript cannot read, and clears them immediately on sign-out.
- **`readAccessTokenCookie()` & `readRefreshTokenCookie()` (`src/lib/bff.ts`)**: Reads session tokens strictly on the Next.js server during SSR or BFF API forwarding.
- **`AuthProvider` & `useAuth()` (`src/lib/auth-context.tsx`)**: Fetches the logged-in user's profile from `/api/auth/me` using TanStack Query so components know who is signed in without storing secrets in `localStorage`.
- **`renderHeroArtSvg()` (`src/lib/icons.ts`)**: Generates the animated vector hero illustrations for Services, Products, Industries, About, Contact, Start a Project, and Blog pages.

## BFF Route Handlers (`src/app/api/`)

- **`POST /api/auth/login`**: Validates credentials with FastAPI and issues secure `HttpOnly` cookies.
- **`POST /api/auth/register`**: Creates a new client account and triggers email verification.
- **`POST /api/auth/logout`**: Revokes the backend session and expires browser cookies.
- **`POST /api/auth/refresh`**: Trades the `HttpOnly` refresh cookie for a fresh access cookie.
- **`GET /api/auth/me` & `PATCH /api/auth/me`**: Fetches or updates the user's profile.
- **`forward()` (`src/app/api/proxy/[...path]/route.ts`)**: Proxies GET/POST/PATCH/PUT/DELETE requests to FastAPI while injecting the `HttpOnly` access token server-side.

## Interactive UI Components (`src/components/`)

- **`Header()`**: Controls scroll opacity, desktop megamenu dropdowns (`Services`, `Products`, `Blog`), mobile slide-down menu, and dynamic `Sign In` / `Account` / `Admin` buttons.
- **`NewsletterSection()`**: Validates first name and email, sends subscription requests to FastAPI, and displays inline confirmation guidance.
- **`GenieAssistant()`**: Opens the floating mascot drawer, renders quick-reply topic chips, calls `/api/proxy/genie/chat`, and falls back to verified local company answers if offline.
- **`ContactForm()`, `ProjectForm()`, `FeedbackForm()`, `ProductWaitlistForm()` (`src/components/Forms.tsx`)**: Enforce client-side Zod rules, include anti-spam honeypots, submit validated payloads through `/api/proxy/...`, and show confirmation banners.
- **`VerifiedPageView()`**: Renders verified page HTML, injects SVG icons, draws interactive web-portfolio frames and category filters on `/services/web-development/`, reveals sections smoothly on scroll, and attaches live React forms into `[data-tt-form-slot]` portals.
- **`BlogIndexView()` & `BlogDetailView()` (`src/components/BlogViews.tsx`)**: Filter the 7 verified articles by category slug or search keyword, spotlight the featured Sindhi corpus post, and display full prose alongside related articles.

## Account, Admin & Verification Pages (`src/app/`)

- **`LoginPage`, `RegisterPage`, `ForgotPasswordPage`, `ResetPasswordPage`, `VerifyEmailPage`**: Drive every step of authenticated access and email recovery cleanly.
- **`AccountPage()`**: Redirects signed-out users to `/login/`, lets authenticated clients update their company and phone details, and displays their past contact/project enquiries.
- **`AdminDashboardPage()`**: Enforces `role === "admin"`, displays live counts across all tables, updates enquiry statuses (`new`, `reviewed`, `replied`, `closed`), lists newsletter subscribers and users, publishes new blog articles, and shows SMTP email delivery logs.
