# Studio — phase-driven mobile app harness

A Cursor-agent harness for building premium React Native (Expo) apps in phases — without shipping product code in this repo.

## Quick start

1. Clone this repo and open it in Cursor.
2. Add your product spec to `templates/` (`proposal.md`, `spec.md`).
3. Scaffold your app under `apps/<your-app>/` (Expo + Expo Router).
4. Fill `brain/PRD.md`, `brain/CURRENT_PHASE.md`, and `brain/TASK_QUEUE.md`.
5. Run phases via `node automation/run-phase.js` and agent rules in `.cursor/rules/`.

## Layout

| Path | Role |
| ---- | ---- |
| `apps/` | Your mobile app root(s) — **not included in this template** |
| `brain/` | Single source of truth: phase, queue, state, PRD, architecture |
| `skills/` | Agent playbooks (UI, navigation, Zustand, QA, APK, etc.) |
| `automation/` | Phase runners, QA, screenshots, Telegram, APK build helpers |
| `templates/` | Your proposal + spec (add your own) |
| `.cursor/rules/` | Cursor agent execution rules |

## Brain files (fill these in)

- `brain/CURRENT_STATE.md` — lifecycle, wait state, last completed work
- `brain/CURRENT_PHASE.md` — active phase id and scope
- `brain/TASK_QUEUE.md` — tasks mapped to the active phase only
- `brain/PRD.md` — product definition and feature list

Agents read these before every execution (see `.cursorrules`).

## Phases

| Phase | Scope |
| ----- | ----- |
| 0 | Scaffold + navigation + empty screens |
| 1 | UI shell + design system |
| 2 | Core features (local-first) |
| 3 | AI / API / auth integration |
| 4 | UX polish + motion |
| 5 | Build + release (EAS/APK) |

See `brain/CURRENT_PHASE.md` for definitions.
