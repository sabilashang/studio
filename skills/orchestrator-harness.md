---
name: orchestrator-harness
description: Use when working inside this repo as the phase-driven mobile harness (not the app product). Governs scope, QA gates, Telegram, and wait-for-human between phases.
---

## Purpose

Treat this repository as a **controlled execution environment** for building Expo/React Native apps under `apps/`, not as the product codebase unless work is explicitly inside an app folder.

## When to use

- Before starting or resuming harness-driven app work.
- After each phase when deciding whether to continue or wait for the human.

## Rules

1. Read `brain/*`, `skills/*`, `.cursor/rules/*`, **`brain/CURRENT_PHASE.md`**, **`brain/TASK_QUEUE.md`**, and **`brain/CURRENT_STATE.md`** before executing app work.
2. Confirm **Wait state** in **`brain/CURRENT_STATE.md`** allows execution (`EXECUTING` or initial planning from `AWAITING_SPEC`).
3. Only implement tasks in **`brain/TASK_QUEUE.md`** for the phase in **`brain/CURRENT_PHASE.md`**.
4. After each phase: run QA per `skills/qa-process.md` (lint, typecheck, navigation sanity, no broken states).
5. Capture screenshots when UI changed (`PHASE=<n>` for folder layout).
6. Build APK when the tree is EAS-ready (`skills/apk-build-process.md`).
7. Send Telegram per `skills/telegram-reporting.md` using `automation/phase-telegram.js` or `automation/send-telegram.js`.
8. Update **`brain/CURRENT_STATE.md`** (e.g. **Wait state** → `AWAITING_FEEDBACK`) and **do not** start the next phase until the human responds.

## Anti-patterns

- Implementing multiple phases in one pass without human direction.
- Redesigning completed phases outside a new scoped task.
- Large unrelated refactors in the harness tree during app work.

## QA checklist

- [ ] **`brain/CURRENT_STATE.md`** wait state matches reality after the phase.
- [ ] Telegram sent when required by the phase checklist.
- [ ] No advancement to the next phase while **Wait state** is `AWAITING_FEEDBACK`.
