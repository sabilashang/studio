# Current phase system (Phase 0 → Phase 5)

Execution is driven by `brain/TASK_QUEUE.md` and gated by `brain/CURRENT_STATE.md`.

## Phase definitions

| Phase | Name | Scope (high level) |
| ----- | ---- | ------------------ |
| Phase 0 | Setup + Navigation + Scaffold | App scaffold, navigation skeleton, folder structure, **empty** screens only |
| Phase 1 | UI Shell | Styled screens + reusable UI components; no real feature logic |
| Phase 2 | Core features | Core non-AI features and local-first flows |
| Phase 3 | AI/API integration | Backend + auth + AI touchpoints + orchestration |
| Phase 4 | UX polish + animations | Premium UX polish, motion, accessibility |
| Phase 5 | Build + APK + release | EAS builds, release checklist, store readiness |

## Active phase

| Field | Value |
| ----- | ----- |
| **Phase id** | `PHASE_0` |
| **Name** | `Phase 0 — Setup + Navigation + Scaffold` |

Execute **only** tasks listed for Phase 0 in `brain/TASK_QUEUE.md`.
