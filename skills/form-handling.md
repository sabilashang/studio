---
name: form-handling
description: Use when building or fixing forms in React Native / Expo—validation, submission, accessibility, keyboard, and error presentation.
---

## Purpose

Deliver **accessible, resilient forms** that match premium UI expectations (calm errors, clear focus, no layout jump surprises).

## When to use

- Auth, onboarding, settings, or any multi-field input flow.
- Refactoring legacy forms with unclear validation or submit handling.

## Rules

- **Controlled inputs** for fields that participate in validation or submit payloads; align with the project’s form library if one exists.
- **Validate at the right time:** blur or submit for many fields; live validation only when it reduces error rate without noise.
- **Errors:** One clear message per field; keep copy short; associate errors with fields for screen readers (`accessibilityLabel` / hints per RN patterns in use).
- **Submit:** Disable double submit; show inline progress on the primary action; surface server errors near the relevant field or a summary region.
- **Keyboard:** Use `KeyboardAvoidingView` / scroll behavior consistent with the rest of the app; ensure primary actions remain reachable.

## Anti-patterns

- Silent validation failure with no inline feedback.
- Blocking the whole screen with a spinner for minor background validation.
- Tiny touch targets or overlapping hit areas on inputs and buttons.
- Clearing user-entered data on recoverable validation errors without explicit undo.

## QA checklist

- [ ] Required fields and formats enforced with clear messages.
- [ ] Submit works on slow network; no duplicate submissions.
- [ ] TalkBack / VoiceOver can complete the flow with sensible focus order.
- [ ] Keyboard open/close does not hide primary actions or primary fields.
