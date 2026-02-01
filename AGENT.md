# 🤖 AGENT.md: Instructions for AI Coding Assistants

This file provides strict architectural boundaries, data schemas, and workflow rules for AI agents (Cursor, Copilot, Windsurf, etc.) working on Recallr.

## 🎯 Core Directive: Local-First & Privacy

**Recallr is a private staging area.**

1. **No Data Leakage**: Never write code that sends raw logs or "evidence" to external servers.
2. **Local LLMs**: Preference for Ollama/local inference. If OpenAI/Anthropic are used, only send _summarized_ and _anonymized_ metadata, never raw PII.
3. **PII Sanitization**: Before processing, strictly filter out PII from window titles (e.g., remove email addresses, specific file paths like `/Users/name/`, or private URLs).

---

## 🏗 Architectural Boundaries

### 1. Frontend (React + Tailwind)

- **Styling**: Use Tailwind CSS exclusively. No custom CSS files unless requested.
- **State**: Local React state for UI; **React Query** for all communication with the Rust backend.
- **Calendar**: Built with `FullCalendar` or `react-big-calendar`.
- **Logic**: "Snapping" (15m increments) and "Merging" logic must reside in pure, testable TypeScript functions in `src/lib/`.

### 2. Backend (Rust / Tauri)

- **Async**: All `#[tauri::command]` handlers must be `async`.
- **Errors**: Use `anyhow` for internal error handling, but return serialized, user-friendly JSON errors to the frontend.
- **Persistence**: `sqlx` with a local **SQLite** database.

### 3. Extension Communication (The 2121 Bridge)

- The app hosts a local server at `http://localhost:2121`.
- **Payload Rules**:
  - **App → Extension**: Send ONLY "Approved Blocks" (Title, Duration, Project/Ticket ID).
  - **Privacy Guard**: The `evidence` array (raw logs) is for the user's eyes only. **Never** include it in the payload sent to the browser extension.

---

## 🧪 Testing & Selectors

To prevent brittle tests, use `data-testid` attributes for all interactive elements:

- `data-testid="calendar-block-{id}"`
- `data-testid="btn-approve-block"`
- `data-testid="btn-commit-day"`

**Mocking**: When writing Playwright tests in `tests/e2e`, mock the ActivityWatch API responses. Do not depend on a running AW instance.

---

## 📝 Workflow & Commits

- **Gatekeeper**: All PRs must target the `auto` branch. Direct pushes to `main` will fail.
- **Commits**: Strictly follow [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat(scope): ...`
  - `fix(scope): ...`
  - `docs(scope): ...`
- **Scope**: Use scopes like `ui`, `backend`, `parser`, or `ext`.

---

## 🛠 Data Structures (Reference)

```json
// Example Approved Block (Shared with Extension)
{
  "id": "uuid",
  "title": "Fix: Authentication Middleware",
  "startTime": "ISO8601",
  "endTime": "ISO8601",
  "ticketId": "PROJ-123"
}
```

_(The `evidence` field containing raw window titles must be stripped before this leaves the local database)._
