# Human in the Loop

This file tracks blockers or architectural decisions that require human intervention.

## Blockers

## Decisions

- Using `reqwest` for the AW API calls in Rust.
- SQLite via `sqlx` for local storage of ingested events.

- [x] **ActivityWatch Connection**: The ingestion logic assumes AW is running on `http://localhost:5600`. If it's on a different port or not installed, ingestion will fail.
      THIS IS OK FOR V1. FOR MVP this is acceptable.

- [x] **Tauri Setup**: The repository currently only has documentation. A full `cargo tauri init` hasn't been run yet. I will scaffold the essential files, but a full build environment check is needed.
      sry, i have simple no clue about taure. please try to create from best practice.

## Update Feb 1, 2026
- Scaffolded `tauri.conf.json` with basic security permissions (allowing localhost:5600 access).
- Implemented `src-tauri/src/main.rs` with `fetch_aw_events` command.
- Initialized `src-tauri/src/db.rs` for SQLite schema management.
- Added `package.json` with React, Tailwind, and Tauri dependencies.
- Added `src/lib/store.ts` for frontend-backend bridge.
