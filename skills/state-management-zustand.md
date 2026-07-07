---
name: state-management-zustand
description: Use when adding or refactoring global or feature-local client state with Zustand in React Native / Expo; when avoiding prop drilling or fixing stale store subscriptions.
---

## Purpose

Keep client state **predictable, minimal, and testable** using Zustand in Expo apps that follow the default stack for this harness.

## When to use

- Cross-screen state that is not server cache (use server/query libraries for remote data when the project already does).
- Feature flags, UI session, navigation-adjacent ephemeral state, or form wizards spanning steps.
- Replacing scattered `useState` + prop drilling when ownership is unclear.

## Rules

- **One store per bounded domain** (e.g. session UI, onboarding step); avoid a single mega-store unless the app already uses that pattern consistently.
- **Plain actions:** Prefer named actions on the store over mutating from arbitrary components.
- **Selectors:** Subscribe with narrow selectors so components re-render only when their slice changes.
- **Persistence:** Use explicit `persist` middleware only where needed; whitelist fields; never persist secrets or tokens against project security rules.
- **SSR / native:** Follow Zustand + React Native guidance for the project’s React version; avoid reading storage synchronously on first paint if it causes flash—match existing app patterns.

## Anti-patterns

- Duplicating the same entity in React state and the store without a single source of truth.
- Storing server-fetched entities in Zustand when the app already uses a query/cache layer—pick one strategy per data type.
- Impure getters that trigger side effects.
- Subscribing to the entire store in large screens when a small slice would do.

## QA checklist

- [ ] No unnecessary re-renders (spot-check with React devtools or logging during development).
- [ ] State resets or hydrates correctly on logout / cold start where applicable.
- [ ] No secrets or PII persisted against team policy.
- [ ] Typecheck passes for store shape and selectors.
