<div align="center">

# DevReview

> An enterprise-grade, open-source technical assessment platform for mastering JavaScript internals, web architecture, accessibility, and networking.

[![CI](https://github.com/MucahidTech/DevReview/actions/workflows/ci.yml/badge.svg)](https://github.com/MucahidTech/DevReview/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue.svg)](https://www.typescriptlang.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

<br />

<p align="center">
  <img src="./docs/screenshots/demo.gif" alt="DevReview End-to-End Demo" width="100%" />
  <br />
  <em>End-to-end demo: browse categories, take a quiz, answer questions, and see your results.</em>
</p>

</div>

---

**DevReview** is a community-driven platform for developers who want to master the depths of web engineering. It combines a **public quiz engine** with a **protected admin dashboard**, backed by a robust database and a curated bank of classic interview questions.

Whether you're preparing for a technical interview, refreshing your knowledge of JavaScript quirks, or exploring system design trivia, DevReview offers a focused, distraction-free environment.

---

## ✨ Key Features

### For Learners

- 🎯 **Curated Question Banks** — Classic JavaScript questions from [Lydia Hallie's repository](https://github.com/lydiahallie/javascript-questions), merged with dynamically created questions.
- 🧠 **Deep Explanations** — Every question comes with a thorough technical explanation, not just a correct answer.
- 📊 **Progress Tracking** — Your high scores are saved locally, so you can track your improvement over time.
- 🎨 **Syntax Highlighting** — Code snippets are rendered with Shiki, making them easy to read.
- 🌓 **Dark/Light Mode** — System-aware theme switching.

### For Administrators

- 🔐 **Protected Dashboard** — Auth.js v5 with credentials provider.
- ✏️ **Full CRUD** — Create, edit, and delete questions from a clean, accessible UI.
- 📈 **Live Stats** — See the total number of questions, categories, and difficulty distribution.
- 🔍 **Search & Filter** — Find questions by category or difficulty.

### For Contributors

- 🧪 **Layered Testing** — Unit, component, integration, E2E, and a11y tests.
- 🛡️ **Quality Gates** — ESLint, Prettier, TypeScript strict mode, Husky, and commitlint.
- 🚀 **CI/CD** — GitHub Actions runs lint, type-check, tests, and E2E on every PR.

---

## 📸 Screenshots

<p align="center">
  <img src="./docs/screenshots/landing-page.png" alt="Landing Page" width="100%" />
  <br />
  <em>Landing page with hero section and category cards showing live question counts.</em>
</p>

<p align="center">
  <img src="./docs/screenshots/quiz-question.png" alt="Quiz Question" width="100%" />
  <br />
  <em>Interactive question card with Shiki syntax highlighting and instant feedback.</em>
</p>

<p align="center">
  <img src="./docs/screenshots/quiz-results.png" alt="Quiz Results" width="70%" />
  <br />
  <em>Quiz results screen with score and restart option.</em>
</p>

<p align="center">
  <img src="./docs/screenshots/admin-dashboard.png" alt="Admin Dashboard" width="100%" />
  <br />
  <em>Admin dashboard with live stats (total questions, categories, difficulties).</em>
</p>

<p align="center">
  <img src="./docs/screenshots/admin-questions.png" alt="Admin Questions Table" width="100%" />
  <br />
  <em>Admin questions table with edit and delete actions.</em>
</p>

<p align="center">
  <img src="./docs/screenshots/admin-add-question.png" alt="Admin Add Question" width="80%" />
  <br />
  <em>Question creation form with validation and code snippet support.</em>
</p>

---

## 🏗️ Architecture & Tech Stack

```
src/
├── app/                    # Next.js App Router
│   ├── (admin)/            # Protected admin route group
│   ├── api/                # Auth.js route handlers
│   ├── quiz/               # Public quiz engine
│   └── sign-in/            # Authentication
├── components/             # React components
│   ├── admin/              # Admin UI
│   ├── landing/            # Landing page
│   ├── quiz/               # Quiz UI
│   └── ui/                 # Shadcn primitives
├── data/questions/         # Static question banks (Lydia Hallie, etc.)
├── lib/                    # Pure utilities (quiz logic, validations, env)
├── server/                 # Server-only code
│   ├── actions/            # Server Actions
│   └── services/           # Prisma services
└── types/                  # TypeScript augmentations
```

| Layer      | Technology                                                     |
| ---------- | -------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack)                             |
| Language   | TypeScript (strict mode)                                       |
| Database   | MongoDB Atlas + Prisma ORM                                     |
| Auth       | Auth.js v5                                                     |
| Validation | Zod                                                            |
| Styling    | Tailwind CSS v4 + Shadcn UI                                    |
| Testing    | Vitest (unit, component, integration) + Playwright (E2E, a11y) |
| CI/CD      | GitHub Actions                                                 |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** `>= 20.0.0`
- **npm** `>= 10.0.0`
- **MongoDB Atlas** (or local MongoDB)

### Installation

```bash
git clone https://github.com/MucahidTech/DevReview.git
cd DevReview
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

Required variables:

- `DATABASE_URL`: MongoDB connection string.
- `AUTH_SECRET`: A random string (32+ characters). Generate with `openssl rand -base64 32`.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`: Credentials for the seed admin user.

### Database Setup

```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

### Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🧪 Testing

DevReview uses a layered testing strategy:

| Command                    | What it runs                                 |
| -------------------------- | -------------------------------------------- |
| `npm run test:unit`        | Unit tests (pure functions, components)      |
| `npm run test:integration` | Integration tests (Prisma + Server Actions)  |
| `npm run test:e2e`         | E2E tests (full user journeys) + a11y audits |
| `npm run test:coverage`    | All tests with coverage report               |
| `npm run type-check`       | TypeScript compiler                          |
| `npm run lint`             | ESLint                                       |
| `npm run format:check`     | Prettier check                               |

---

## 📖 Documentation

- [Architecture Guide](docs/ARCHITECTURE.md) — Folder structure, data flow, and key decisions.
- [API Reference](docs/API.md) — Server Actions, Services, and Route Handlers.
- [Contributing Guide](CONTRIBUTING.md) — How to contribute.
- [Security Policy](SECURITY.md) — How to report vulnerabilities.

---

## 📜 License

This project is licensed under the **MIT License**. See [LICENSE](./LICENSE) for details.

---

<div align="center">

**Built with ❤️ by [MucahidTech](https://github.com/MucahidTech)**

</div>
