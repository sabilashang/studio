---
name: mobile-navigation
description: Use when adding routes, stacks, tabs, modals, deep links, or auth gates in an Expo app; when navigation types, layouts, or back behavior need fixing.
---

## Purpose

Define **consistent, type-safe navigation** for Expo apps (Expo Router and/or React Navigation) built under this harness.

## When to use

- New routes, stacks, tabs, or modal flows.
- Auth vs public grouping, deep links, or back-stack fixes.

## Rules

- Prefer **Expo Router** file-based routes when the project already uses `app/` layouts; keep route segments small and composable.
- **Auth vs public:** One source of truth—split layouts (`(auth)`, `(app)`) or the equivalent pattern already used in-repo; do not duplicate guards on every screen.
- **Stacks:** Root stack for modal presentation; nested stacks only when back behavior must differ.
- **Tabs:** Concise labels; lazy-load heavy tab subtrees where supported.
- **Deep links:** Align scheme/host with `app.json` / `app.config` and document required paths in project docs the team maintains.
- **Type safety:** Generated or hand-maintained **param lists** for `href` and dynamic segments; avoid `any` route params.
- After route changes: run project **typecheck** and fix broken imports/links.

## Anti-patterns

- Duplicating auth checks on every screen instead of layout-level grouping.
- Untyped or `any` route params for user-facing paths.
- Shipping deep links without cold-start verification.

## QA checklist

- [ ] Cold start into a deep-linked URL reaches the correct screen without double redirects.
- [ ] Hardware back (Android) and swipe-back (iOS) behave correctly for stacks and modals.
- [ ] Typecheck passes after navigation changes.
