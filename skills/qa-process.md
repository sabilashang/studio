---
name: qa-process
description: Use when validating a phase before merge, producing QA reports, capturing screenshots, or following release gates after feature work in this repo.
---

## Purpose

Validate phase work against **`brain/TASK_QUEUE.md`**, **`brain/CURRENT_PHASE.md`**, and **`brain/QA_RULES.md`** before closing a phase.

## When to use

- After completing tasks for the current phase, before Telegram / state updates.
- When producing QA reports or screenshot evidence.

## Rules

- Execute only work for the **current phase** per **`brain/TASK_QUEUE.md`**; read **`brain/`**, **`brain/CURRENT_STATE.md`**, and **`skills/premium-ui.md`** (and `.cursor/rules/premium-ui.mdc`) before testing.
- After a phase or meaningful change:
  - Run **lint**
  - Run **typecheck**
  - Run the **Expo app** on target platforms
  - Capture **screenshots** for visual checks (set `PHASE` so outputs land under `screenshots/<PHASE>/` unless `SCREENSHOT_OUT` is set)
  - Update **`brain/CURRENT_STATE.md`** (lifecycle / wait state as appropriate)
  - Produce a **QA report** (store under `reports/` or team convention)
- **Happy paths** for new flows; **edge cases** for inputs, offline/slow network, and permission denials.
- **Auth/session** boundaries if the feature touches protected data.
- **Regression** on adjacent screens when navigation or global state changed.
- QA report includes: scope tested, environment, pass/fail with repro steps, screenshots/links, open risks, and follow-ups.

## Anti-patterns

- Redesigning completed approved screens during QA unless explicitly requested as a new task.
- Closing a phase with failing lint/typecheck in files you modified.
- Skipping documentation of what was tested when screenshots are not automated.

## QA checklist

- [ ] Lint and typecheck run (or explicitly N/A with reason).
- [ ] Scope matches **`brain/TASK_QUEUE.md`** for the phase.
- [ ] **`brain/CURRENT_STATE.md`** reflects test outcome before handoff.
- [ ] Report filed under `reports/` when automation or team convention requires it.
