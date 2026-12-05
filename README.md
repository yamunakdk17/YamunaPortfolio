# Yamuna Khadka — Portfolio

Full-stack portfolio built with the Next.js App Router. The public site, admin area, API, and server-side MySQL access live in this app; there is no separate Express service.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Redux Toolkit + RTK Query · MySQL (`mysql2`) · Zod 4 · Nodemailer · jose (signed session cookie) · Tailwind CSS v4

Feature and admin UI styling uses Tailwind utilities in the component files. `src/app/globals.css` is the Tailwind entry point and contains shared theme tokens, browser-level defaults, and the few animations used by components. Geist, Outfit, Syne, and Yellowtail are bundled under `src/app/fonts` and loaded with `next/font/local`; no remote font service is required.

## Structure

```text
src/
├── app/                 routes only (thin): (public)/, admin/, api/, uploads/
├── features/
│   ├── hero, about, stack, resume, achievements/   section components
│   ├── projects/        components, api.ts (client), schemas.ts, types.ts, server/repository.ts
│   ├── portfolio/       content types, schemas, server/{repository,service}.ts, tools.ts
│   ├── contact/         form, schemas, server/{repository,mail}.ts
│   ├── auth/            login form, schemas, server/session.ts
│   ├── admin/           admin shell, collection editor, dashboard
│   └── site/            static identity/section copy (config.ts), theme + Customize provider
├── components/          ui/ (Reveal, Icons, ...) and layout/ (Nav, Footer, Background, ...)
├── lib/                 db (MySQL + dev JSON store), http helpers, uploads, Redux store and RTK Query API
└── middleware.ts        protects /admin and /api/admin
```

Public pages are Server Components that read the database directly. Client components are limited to interactivity: navigation highlight, theme, background canvas, scroll UI, reveal animation, project card tilt, contact form, and the admin editors.

## Setup

```bash
npm install
npm run typecheck
```

Create `.env.local` from `.env.example` if it does not exist, then set your local secrets. The checked-in example contains placeholders only.

```powershell
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev              # http://localhost:3000
npm run build && npm start
```

### Environment variables (all server-only)

| Variable | Purpose |
| --- | --- |
| `DB_HOST` `DB_PORT` `DB_NAME` `DB_USER` `DB_PASSWORD` | MySQL connection. Tables are created and legacy `projects` tables migrated on first connect. |
| `ADMIN_EMAIL` `ADMIN_PASSWORD` | Bootstrap credentials used to create the first admin row in `users`; the password is stored as a scrypt hash. Existing hashed admin rows can sign in without these values. |
| `AUTH_SECRET` | At least 32 random characters; signs the admin session cookie. |
| `UPLOAD_DIR` | Where uploaded images and the CV PDF are stored (default `./uploads`). Served at `/uploads/<file>`. |
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASSWORD` `SMTP_FROM` `CONTACT_RECEIVER_EMAIL` | SMTP notification settings. Port 465 uses implicit TLS; port 587 uses STARTTLS. Legacy `MAIL_*` names remain supported. Contact messages and delivery status are stored separately. |

### Admin

Sign in at `/admin/login`. The first successful bootstrap login creates a scrypt-hashed admin in MySQL. Sessions use an HttpOnly cookie (12 hours). Middleware and each admin route handler check the session. Login attempts and contact submissions have per-process rate limits; use a shared limiter for multi-instance deployments.

## API

Public:

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | MySQL connection and table check |
| GET | `/api/portfolio` | Published portfolio content |
| GET | `/api/projects` | Published projects |
| GET | `/api/projects/:slug` | Published project by slug |
| POST | `/api/contact` | Validate, save, and email a contact message |

Admin routes require the session cookie:

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Start a session |
| POST | `/api/auth/logout` | End a session |
| GET / PUT | `/api/admin/hero` | Read or update profile and hero fields |
| GET / PUT | `/api/admin/about` | Read or update About content |
| GET / PUT | `/api/admin/{stack,experience,education,achievements}` | Read or replace an admin-managed feature collection; the admin UI implements item create, edit, and delete by updating the collection |
| GET / POST | `/api/admin/projects` | List or create projects |
| PUT / DELETE | `/api/admin/projects/:id` | Update or delete a project |
| PATCH | `/api/admin/projects/:id/publish` | Change publish status |
| GET | `/api/admin/messages` | List saved contact messages |
| PUT / DELETE | `/api/admin/messages/:id` | Mark read/unread or delete a message |
| GET / POST / DELETE | `/api/admin/cv` | Read, upload, or remove the CV |
| POST | `/api/admin/uploads` | Upload a JPG, PNG, or WEBP image |

Client API requests use the centralized RTK Query API and feature tags for profile, portfolio collections, projects, messages, and CV. Public pages continue to read MySQL in Server Components. Database credentials and repositories stay server-only.

## Verification and deployment

Run `npm run typecheck`, `npm run build`, and inspect `/api/health` after configuring MySQL. Configure SMTP separately to verify real inbox delivery. Production uploads need a persistent disk or a cloud object-storage adapter; the default local `uploads/` directory is intended for a persistent host volume.

## Notes

- Profile, hero, and admin-managed portfolio collections come from MySQL. The Services cards are static in `src/features/about/components/ServicesSection.tsx`; section headings, marquee copy, and decorative skill-ring copy live in `src/features/site/config.ts`.
- Projects store four image paths: the existing `image` column remains the main card image, and startup migrations add `image_2`, `image_3`, and `image_4` for the detail gallery.
- Existing files in `uploads/` are the images and CV from the previous project.
- Customize panel (Ctrl/Cmd + Shift + E, `?edit`, or double-click the footer copyright) keeps the browser-only look and feature toggles.
