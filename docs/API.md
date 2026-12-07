# API Reference

DevReview exposes three layers of APIs:

1. **Server Actions** – for mutations and data fetching from Client Components.
2. **Services** – the data access layer, used by Server Actions and Server Components.
3. **Route Handlers** – for Auth.js only.

---

## Server Actions

### Quiz Actions (`src/server/actions/quiz.actions.ts`)

#### `fetchQuizQuestions(input: { count: number; category?: QuestionCategory })`

Fetches a random set of questions from both the database and static JSON banks.

- **Input**: `count` (1-100), optional `category`.
- **Returns**: `{ success: true, data: QuizQuestion[] }` or `{ success: false, error: string }`.
- **Behavior**: Calls `questionService.findRandomWithStatic()`, which merges static questions from `src/data/questions/` with dynamic questions from MongoDB, shuffles them, and returns the requested count.

#### `fetchCategories()`

Returns categories with question counts (database + static).

- **Returns**: `{ success: true, data: { category: string; count: number }[] }`.
- **Behavior**: For each category, calls `questionService.count({ category })`, which sums database count and static count.

#### `fetchQuestionById(input: { id: string })`

Fetches a single question by ID from the database.

- **Input**: `id` (non-empty string).
- **Returns**: `{ success: true, data: Question }` or `{ success: false, error: string }`.
- **Behavior**: Calls `questionService.findById()`. Static questions are not returned by this action (they are only used in the quiz engine).

### Admin Actions (`src/server/actions/admin.actions.ts`)

All admin actions require an authenticated session. They return `{ success: true }` or `{ success: false, error: string }`.

#### `createQuestionAction(input: unknown)`

- **Validation**: Uses `createQuestionSchema` from `@/lib/validations/question`.
- **Auth**: Calls `auth()` and rejects if no session exists.
- **Behavior**: Calls `questionService.create(parsed.data)`, then revalidates `/admin/questions` and `/admin`.

#### `updateQuestionAction(id: string, input: unknown)`

- **Validation**: Uses `updateQuestionSchema`.
- **Auth**: Same as above.
- **Behavior**: Calls `questionService.update(id, parsed.data)`, then revalidates.

#### `deleteQuestionAction(id: string)`

- **Auth**: Same as above.
- **Behavior**: Calls `questionService.delete(id)`, then revalidates.

---

## Services

Services are the single source of truth for data access. They are used by Server Actions and Server Components.

### `QuestionService` (`src/server/services/question.service.ts`)

| Method                                   | Description                                                                                                                         |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `findById(id: string)`                   | Returns a single question from the database, or `null`.                                                                             |
| `findMany(filters?)`                     | Returns all questions from the database, optionally filtered by `category` and/or `difficulty`. Ordered by `createdAt` descending.  |
| `findRandom(count, category?)`           | Returns a random sample of database questions (shuffled with Fisher-Yates).                                                         |
| `findRandomWithStatic(count, category?)` | Returns a random sample from **both** static JSON banks and database questions. Maps both sources to `QuizQuestion` (unified type). |
| `create(data: CreateQuestionData)`       | Creates a question in the database.                                                                                                 |
| `update(id, data: UpdateQuestionData)`   | Updates a question in the database.                                                                                                 |
| `delete(id)`                             | Deletes a question from the database.                                                                                               |
| `count(filters?)`                        | Returns the **total** number of questions (database + static), optionally filtered by `category` and/or `difficulty`.               |
| `findAll()`                              | Returns all database questions ordered by `createdAt` descending. Used by the admin table.                                          |

### `StatsService` (`src/server/services/stats.service.ts`)

| Method                | Description                                                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `getDashboardStats()` | Returns `{ totalQuestions, categoryCounts, difficultyCounts }` for the admin dashboard. Uses Prisma `count` and `groupBy`. |

**Note**: `StatsService` counts **only database questions**, not static ones. Static questions are not managed by the admin and do not appear in the admin dashboard stats.

---

## Route Handlers

### `GET/POST /api/auth/[...nextauth]`

Handled by Auth.js. Supports:

- `GET /api/auth/session` – retrieve the current session.
- `POST /api/auth/callback/credentials` – sign in with credentials.
- `POST /api/auth/signout` – sign out.
- Other Auth.js internal endpoints.

---

## Authentication

All admin actions check `auth()` from `@/auth`. If no session exists, they return `{ success: false, error: "Unauthorized" }`.

The `auth()` function reads the JWT from cookies, validates it with `AUTH_SECRET`, and returns the session object (with `user.id` and `user.role`).

---

## Static Question Banks

Static questions are stored in `src/data/questions/` as JSON files. They are merged with database questions at runtime by `QuestionService.findRandomWithStatic()`. Each static question must conform to the `QuizQuestion` interface in `src/lib/quiz/types.ts`:

```typescript
interface QuizQuestion {
  id: string;
  text: string;
  codeSnippet: string | null;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  difficulty: string;
}
```

To add a new bank:

1. Create a JSON file (e.g., `src/data/questions/sudheerj.json`) with the same structure as `lydia.json`.
2. Import it in `src/data/questions/index.ts`:
   ```typescript
   import sudheerjQuestions from "./sudheerj.json";
   export const staticQuestions = [...lydiaQuestions, ...sudheerjQuestions];
   ```
3. Update `question.service.ts` to import from `@/data/questions` instead of `@/data/questions/lydia.json`.

---

## Environment Variables

The following variables are validated at runtime by `src/lib/env/schema.ts` (Zod):

| Variable              | Required       | Description                                               |
| --------------------- | -------------- | --------------------------------------------------------- |
| `DATABASE_URL`        | Yes            | MongoDB connection string.                                |
| `AUTH_SECRET`         | Yes            | Secret for JWT signing (32+ characters).                  |
| `NEXT_PUBLIC_APP_URL` | Yes            | Public URL of the app (default: `http://localhost:3000`). |
| `ADMIN_EMAIL`         | Yes (for seed) | Email for the seed admin user.                            |
| `ADMIN_PASSWORD`      | Yes (for seed) | Password for the seed admin user (12+ characters).        |
