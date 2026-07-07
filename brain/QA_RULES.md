# QA rules

## Always (every phase)

- Run **lint** and **typecheck** from your app dir (`apps/<your-app>/`) when scripts exist.
- Phase does not close with known failures in files touched in that phase.
- Screenshots: `screenshots/<phase>/`; QA summaries: `reports/`.

## Phase 0 — Setup + Navigation + Scaffold

- App boots with `expo start` from `apps/<your-app>/`.
- Expo Router routes compile; navigation between scaffold screens works.
- Folder structure matches plan; screens are empty placeholders only.

## Phase 1 — UI Shell

- Design system applied consistently.
- Clear hierarchy; premium tap targets.
- Capture screenshots for primary screens.

## Phase 2 — Core features

- Flows work end-to-end locally (no AI/API).
- Empty states and validation verified.

## Phase 3 — AI/API integration

- Auth happy path + failures tested.
- AI guardrails; safe fallbacks.

## Phase 4 — UX polish

- Motion respects reduced motion.
- Accessibility pass before close.

## Phase 5 — Build + release

- EAS build completes for target platforms.
- Release checklist complete.
