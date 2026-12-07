# Contributing to DevReview

First off, thank you for considering contributing to DevReview! It's people like you that make open source such a great community.

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md). Please read it before contributing.

## How Can I Contribute?

### Reporting Bugs

Before creating a bug report, please check the [existing issues](https://github.com/MucahidTech/DevReview/issues) to avoid duplicates.

When creating a bug report, include:

- **A clear title** (e.g., "Quiz page crashes when category has no questions").
- **Steps to reproduce** the behavior.
- **Expected behavior** vs. **actual behavior**.
- **Screenshots** (if applicable).
- **Your environment** (OS, Node version, browser).

### Suggesting Features

Feature suggestions are welcome! Please open an issue with:

- **A clear title** (e.g., "Add difficulty filter to quiz selection").
- **A detailed description** of the proposed feature.
- **Why it would be useful** to other users.
- **Any implementation ideas** you have.

### Pull Requests

We follow a **fork-and-pull** workflow:

1. **Fork** the repository.
2. **Clone** your fork locally.
3. **Create a branch** for your changes:
   ```bash
   git checkout -b feat/your-feature-name
   ```
4. **Make your changes** and commit them using [Conventional Commits](https://www.conventionalcommits.org/):
   ```bash
   git commit -m "feat(quiz): add difficulty filter"
   ```
5. **Push** to your fork:
   ```bash
   git push origin feat/your-feature-name
   ```
6. **Open a Pull Request** against the `develop` branch.

### Branch Naming

Use one of the following prefixes:

| Prefix      | Purpose                            |
| ----------- | ---------------------------------- |
| `feat/`     | New feature                        |
| `fix/`      | Bug fix                            |
| `docs/`     | Documentation                      |
| `test/`     | Tests                              |
| `chore/`    | Maintenance (dependencies, config) |
| `refactor/` | Code refactoring                   |

### Commit Messages

We use **Conventional Commits**. Examples:

- `feat(quiz): add category filter`
- `fix(auth): resolve redirect loop on sign-in`
- `docs: update API reference`
- `test(admin): add integration tests for CRUD`
- `chore: update dependencies`

The `pre-commit` hook (Husky + lint-staged + commitlint) will enforce this.

### Code Style

- **TypeScript strict mode** is enabled. No `any` unless absolutely necessary.
- **ESLint** and **Prettier** run automatically on commit.
- **File structure:** Follow the existing pattern (see [ARCHITECTURE.md](./docs/ARCHITECTURE.md)).
- **Testing:** Every new feature or bug fix must include tests (unit, integration, or E2E).

### Running Tests

Before submitting a PR, make sure all tests pass:

```bash
npm run type-check
npm run lint
npm run test:unit
npm run test:integration
npm run test:e2e
```

### Pull Request Checklist

- [ ] My code follows the project's code style.
- [ ] I have added tests for my changes.
- [ ] All tests pass locally.
- [ ] I have updated the documentation (if needed).
- [ ] My commit messages follow Conventional Commits.
- [ ] I have read the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Development Setup

See the [README](./README.md#-quick-start) for setup instructions.

## Questions?

If you have questions, feel free to open an issue with the `question` label, or reach out to the maintainer directly.

Thank you for contributing! 🎉
