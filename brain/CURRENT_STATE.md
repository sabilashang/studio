# Current state (single source of truth)

## Harness

Phase-driven **mobile app build harness** (not the shipped app). Your app lives under **`apps/<your-app>/`**.

## Layout (reference)

| Path | Role |
| ---- | ---- |
| `automation/` | `run-phase.js`, `run-qa.js`, `capture-screenshots.js`, `build-apk.js`, `send-telegram.js`, `phase-telegram.js` |
| `brain/` | Spec, architecture, phase, queue, state, QA rules, feedback, decisions |
| `skills/` | Playbooks (UI, navigation, Zustand, forms, QA, Telegram, APK, etc.) |
| `apps/<your-app>/` | **React Native app root** (Expo / Metro / EAS) |
| `screenshots/` | Per-phase QA (`PHASE=<n>` → `screenshots/<n>/`) |
| `.cursor/rules/` | Agent rules |
| `reports/` | QA reports from `run-qa.js` |

## Execution snapshot

| Field | Value |
| ----- | ----- |
| **Lifecycle** | `NOT_STARTED` |
| **Current phase** | _(see `brain/CURRENT_PHASE.md`)_ |
| **Wait state** | `READY_FOR_PHASE_0` |
| **Active app dir** | _(set when app is scaffolded, e.g. `apps/my-app/`)_ |

After each major agent run that changes app or phase scope, update this file and `brain/TASK_QUEUE.md` / `brain/CURRENT_PHASE.md`.

## Last completed

_(none yet)_

## Blockers / notes

_(none)_
