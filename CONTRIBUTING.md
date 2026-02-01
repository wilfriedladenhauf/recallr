# Contributing to Recallr

Thank you for your interest in contributing to Recallr! To maintain the quality and privacy standards of this local-first tool, we use a structured workflow.

## 🛡 The Gatekeeper Workflow
Recallr uses a **Strict Gatekeeper** workflow.
1. **No Direct Pushes to `main`**: The `main` branch is protected.
2. **Feature Branches**: Create a branch for your work (e.g., `feat/drag-and-drop`).
3. **Target `auto`**: Submit your Pull Request against the `auto` branch.
4. **CI Validation**: Our GitHub Actions must pass on the `auto` branch before a maintainer merges the code into `main`.

## 📂 Project Structure
- `src-tauri/`: Rust backend (OS hooks, file system, SQLite).
- `src/`: React frontend.
- `src/components/calendar/`: The "Shadow Calendar" visual logic.
- `src/lib/parsers/`: Logic for converting raw ActivityWatch logs into blocks.
- `tests/`: Playwright E2E tests.

## 🧪 Testing
Before submitting a PR, ensure all tests pass locally.
- **Unit Tests**: For pure logic (parsers, time math).
- **E2E Tests**: If you modify UI logic, you MUST update or add a Playwright test in `tests/e2e`.

## 📝 Coding Standards

### Commit Messages
We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Formatting, missing semi-colons, etc.
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to the build process or auxiliary tools

*Example: `feat(calendar): add support for drag-and-drop merging`*

### AI Agents
If you are using an AI coding assistant (Cursor, Copilot, Windsurf), please reference [AGENT.md](AGENT.md). It contains the specific data structures and JSON schemas required to keep the App and Browser Extension in sync.

## 🐛 Found a Bug?
Please open an issue in the GitHub repository. Include:
- OS (macOS/Windows/Linux)
- ActivityWatch version
- Steps to reproduce
- (Optional) Relevant logs from the Tauri console
