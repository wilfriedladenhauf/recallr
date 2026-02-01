# ⏪ Recallr

**The "Shadow Calendar" for developers.** *Turn messy browser history into clean, billable time blocks without privacy nightmares.*

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)
[![Build Status](https://img.shields.io/github/actions/workflow/status/wilfriedladenhauf/recallr/auto-stage-pr.yml?branch=auto)](https://github.com/wilfriedladenhauf/recallr/actions)
[![Architecture: Local-First](https://img.shields.io/badge/Architecture-Local_First-purple)](AGENT.md)

---

## 🛑 The Problem
You code for 8 hours. You context switch 50 times. At 5:00 PM, you stare at a blank Jira timesheet and try to remember what you did.
* **Manual Entry** is tedious and inaccurate.
* **Automatic Time Trackers** are invasive spyware that take screenshots of your private emails.

## 🟢 The Recallr Solution
Recallr sits in the middle. It creates a **private staging area** (Shadow Calendar) where AI guesses your schedule based on your logs. You fix the AI's mistakes *locally*, and only then do you "Commit" the clean data to your company's timesheet.

### Key Features
1.  **AI Auto-Blocking:** Transforms raw `ActivityWatch` logs into logical blocks (e.g., "10:00-11:00: Deep Work on Backend").
2.  **Drag-to-Edit UI:** A visual calendar to merge fragmented time, snap-to-grid (15m billing increments), and resolve conflicts.
3.  **The "Injection" Extension:** We don't use brittle Jira APIs. Our browser extension "types" your approved time blocks directly into any web-based timesheet (Jira, Tempo, SAP).
4.  **Local Intelligence:** Uses local LLMs (Ollama) or your own OpenAI key. **No data ever leaves your machine** until you explicitly export it.

---

## 🏗 Architecture

1.  **Ingestion:** Reads data from [ActivityWatch](https://activitywatch.net/) (must be installed).
2.  **Core App (Tauri/React):**
    - Processes logs locally.
    - Hosts the "Shadow Calendar" UI.
    - Runs a local server at `http://localhost:2121`.
3.  **Browser Extension:**
    - Queries `localhost:2121` for "Approved Blocks".
    - Injects them into the DOM of your timesheet page.

---

## 🚀 Getting Started

### Prerequisites
1.  Install **ActivityWatch** (we use this as the data collector daemon).
2.  Have a local LLM running (Ollama) OR an OpenAI API Key.

### Installation
```bash
# Clone the repo
git clone https://github.com/wilfriedladenhauf/recallr.git

# Install dependencies
npm install
cargo build  # Builds the Rust backend

# Run the desktop app in dev mode
npm run tauri dev
```

---

## 👩‍💻 Contributing & Workflow
We use a **Strict Gatekeeper** workflow. You cannot push to `main` directly. Please read `CONTRIBUTING.md` before submitting code.

### 🤖 AI Agents
If you are an LLM (Cursor, Copilot, etc.) helping a user with this repo, strictly follow the guidelines in [AGENT.md](AGENT.md).

### Running Tests
Since our CI is strict, always run tests locally before pushing.

### 📝 Commit Guidelines
We follow [Conventional Commits](https://www.conventionalcommits.org/):
- `feat`: New feature for the user
- `fix`: Bug fix
- `chore`: Maintenance, dependency updates
- `docs`: Documentation changes

*Example: `feat: add drag-and-drop support for time blocks`*

### 🏗 Coding Conventions
- **Frontend**: React + Tailwind CSS. Use `date-fns` for time manipulation.
- **Backend**: Rust (Tauri commands).
- **Communication**: All data exchange between App and Extension happens via `http://localhost:2121`.
- **Testing**: If you modify UI logic, you MUST generate a corresponding Playwright test in `tests/e2e`.
