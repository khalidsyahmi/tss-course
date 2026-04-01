# TanStack Start Course — Project Plan

## Overview

Full-stack web application built with the TanStack ecosystem. This is a course starter template demonstrating authentication, database management, type-safe routing, and server state management.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack React Start (SSR) + React 19 |
| Routing | TanStack React Router (file-based) |
| Server State | TanStack React Query |
| Database | Drizzle ORM + MySQL |
| Auth | Better Auth (email/password) |
| Styling | Tailwind CSS 4 + Base UI + shadcn |
| Build | Vite 7 + Nitro |
| Language | TypeScript 5.7 |

## Project Structure

```
src/
├── routes/                  # File-based routing
│   ├── __root.tsx           # Root layout (providers, devtools, theme)
│   ├── index.tsx            # Home page (/)
│   ├── about.tsx            # About page (/about)
│   ├── posts/
│   │   ├── route.tsx        # Posts layout (/posts)
│   │   ├── index.tsx        # Posts listing (/posts/)
│   │   └── $id/edit.tsx     # Edit post (/posts/$id/edit)
│   └── api/auth/$.ts        # Better Auth catch-all handler
│
├── components/
│   ├── Header.tsx           # App header with auth UI and theme toggle
│   ├── Footer.tsx
│   ├── ThemeToggle.tsx      # Light/dark/auto switcher
│   ├── web/navbar.tsx       # Nav with auth-aware buttons
│   └── ui/                  # Reusable UI primitives
│       ├── button.tsx       # CVA variants
│       ├── input.tsx
│       ├── card.tsx
│       ├── sonner.tsx       # Toast config
│       └── ...
│
├── integrations/
│   ├── tanstack-query/      # QueryClient + devtools
│   └── better-auth/        # User profile header component
│
├── lib/
│   ├── auth.ts              # Better Auth server instance
│   ├── auth-client.ts       # Better Auth browser client
│   └── utils.ts             # cn() class helper
│
├── db/
│   ├── schema.ts            # Drizzle schema (todos table)
│   └── index.ts             # Drizzle + MySQL connection
│
├── router.tsx               # Router setup
├── routeTree.gen.ts         # Auto-generated route tree
└── styles.css               # Tailwind + CSS variables
```

## Database Schema

**todos**
- `id` — int, PK, auto-increment
- `title` — text, not null
- `createdAt` — timestamp, default now()

## Environment Variables

```env
DATABASE_URL=mysql://user:pass@host:port/db
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=<generate with: pnpm dlx @better-auth/cli secret>
```

## Dev Commands

```bash
pnpm dev           # Start dev server (port 3000)
pnpm build         # Production build
pnpm test          # Vitest
pnpm check         # Format + lint (auto-fix)
pnpm typecheck     # TypeScript check
pnpm db:push       # Push schema to DB
pnpm db:studio     # Drizzle Studio GUI
pnpm db:generate   # Generate migrations
pnpm db:migrate    # Run migrations
```

## Key Features

### Authentication
- Email/password via Better Auth
- `authClient.useSession()` for reactive auth state
- Auth-aware Navbar (Login/Get Started vs Logout/Dashboard)
- API routes: `/api/auth/*` → Better Auth handler

### Theming
- Three modes: `light` | `dark` | `auto`
- Persisted in localStorage; falls back to system preference
- CSS custom properties using oklch color space
- Applied via `data-theme` attribute and class on `<html>`

### Routing
- File-based routes, fully type-safe via generated route tree
- Nested layouts: `__root` → `posts/route` → `posts/index`
- Dynamic segments: `/posts/$id/edit`

### UI System
- **Base UI** headless primitives for accessibility
- **CVA** for variant composition
- **tailwind-merge** + **clsx** via `cn()` utility
- Sonner toasts, Radix primitives, Lucide + HugeIcons
- Fonts: Geist (default), Manrope (body), Fraunces (display)

## Course Milestones

- [ ] Project setup and environment configuration
- [ ] Database schema and migrations
- [ ] Authentication flow (sign up / sign in / sign out)
- [ ] Protected routes and session handling
- [ ] Posts CRUD with server functions
- [ ] React Query integration and caching patterns
- [ ] UI polish and theme system
- [ ] Testing with Vitest
- [ ] Production build and deployment
