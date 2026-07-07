# Screenshots

Store visual QA artifacts under **per-phase folders**, for example:

- `screenshots/1/` — after Phase 1 UI work
- `screenshots/2/` — after Phase 2, etc.

When `PHASE` is set, `automation/capture-screenshots.js` defaults output to `screenshots/<PHASE>/` unless `SCREENSHOT_OUT` overrides it.
