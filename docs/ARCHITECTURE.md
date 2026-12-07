# Architecture Guide

DevReview is built as a **Modular Monolith** using Next.js 16 App Router. This document explains the folder structure, the data flow, and the key architectural decisions.

## Folder Structure

```
src/
├── app/ # Next.js App Router pages and layouts
│ ├── (admin)/ # Admin route group (protected)
│ ├── api/ # Route Handlers (Auth.js only)
│ ├── quiz/ # Public quiz engine
│ └── sign-in/ # Authentication page
├── components/ # React components
│ ├── admin/ # Admin-specific components
│ ├── landing/ # Landing page components
│ ├── quiz/ # Quiz components
│ └── ui/ # Shadcn UI primitives
├── data/ # Static reference data
│ └── questions/ # JSON question banks (Lydia Hallie, etc.)
├── hooks/ # Custom React hooks
├── lib/ # Framework-agnostic utilities
│ ├── auth/ # Auth helpers (proxy logic)
│ ├── env/ # Runtime environment validation (Zod)
│ ├── quiz/ # Pure quiz logic (scoring, shuffle, persistence, types)
│ └── validations/ # Zod schemas for forms
├── server/ # Server-only code
│ ├── actions/ # Server Actions (mutations and data fetching)
│ └── services/ # Prisma services (data access layer)
│ ├── question.service.ts
│ └── stats.service.ts
└── types/ # TypeScript augmentations (next-auth.d.ts)
```

## Data Flow

1. **User interaction** → Client Component (e.g., `QuizClient`, `QuestionForm`).
2. **Client** calls a **Server Action** (e.g., `fetchQuizQuestions`, `createQuestionAction`).
3. **Server Action** validates input with **Zod**, then calls a **Service**.
4. **Service** (e.g., `QuestionService`, `StatsService`) uses **Prisma** to query MongoDB, and/or reads from static JSON files.
5. **Response** flows back to the Client, which updates the UI.

Server Components (e.g., `AdminQuestionsPage`, `AdminDashboardPage`) can call Services directly, bypassing Server Actions for read-only operations.

## Key Decisions

### Why Server Actions instead of API Routes?

Server Actions provide end-to-end type safety without manual fetch calls. They are collocated with the components that use them, and they benefit from Next.js's built-in CSRF protection and caching mechanisms.

### Why Prisma Services?

Services isolate database logic from Next.js. They are easily testable (as shown in `stats.service.test.ts` and `question.service.test.ts`) and can be reused in different contexts (Server Components, Server Actions, scripts).

### Why `(admin)` Route Group?

The `(admin)` group allows the admin dashboard to have its own layout (sidebar, header) and its own `loading.tsx` / `error.tsx`, without affecting the public site. It also makes the route protection explicit: everything under `/admin` is wrapped in a layout that calls `auth()`.

### Why Zod Everywhere?

Zod schemas are the single source of truth for validation. They are used in:

- Server Actions (input validation)
- Forms (via `zodResolver` from `react-hook-form`)
- Seed scripts (to ensure data integrity)

### Why `z.coerce.number()` for `correctAnswer`?

Radio inputs return strings. `z.coerce.number()` converts the string to a number before validation, avoiding a mismatch between the form's input type and the Zod schema.

### Why Static Question Banks?

Some questions (e.g., Lydia Hallie's classic JavaScript questions) are **reference data** that rarely changes. Storing them in JSON files:

- Eliminates the need for a large seed script.
- Makes them version-controlled and reviewable in Git.
- Speeds up read operations (no database round-trip).
- Allows the admin to focus on creating **new** questions in the database.

The `QuestionService.findRandomWithStatic()` method merges both sources, ensuring users see a mix of static and dynamic questions. `StatsService` counts only database questions, as static questions are not managed by the admin.

## Testing Strategy

| Layer       | Tool                           | What is tested                                 |
| ----------- | ------------------------------ | ---------------------------------------------- |
| Unit        | Vitest                         | Pure functions (scoring, shuffle, Zod schemas) |
| Component   | Vitest + Testing Library       | React components in isolation                  |
| Integration | Vitest + mongodb-memory-server | Server Actions + Prisma                        |
| E2E         | Playwright                     | Full user journeys (public + admin)            |
| A11y        | Playwright + axe-core          | WCAG 2.1 AA compliance                         |
