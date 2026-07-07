---
name: supabase-auth
description: Use when implementing login, signup, session refresh, protected routes, RLS-sensitive queries, or debugging auth state with Supabase in a client or edge function.
---

## Purpose

Use Supabase for auth and data access with **one client**, predictable **session** behavior, and **RLS-aware** queries.

## When to use

- Login, signup, session refresh, protected routes, RLS-sensitive queries, or debugging auth state in a client or edge function.

## Rules

- Single Supabase client module (React Native / web) with URL and anon key from env; avoid creating clients per render.
- Subscribe to **`onAuthStateChange`** in one place; derive UI routing from session, not scattered `getSession()` calls.
- Persist session per platform guidance (secure storage on mobile); handle **refresh errors** by signing out to a known state.
- Never expose **service role** keys in client bundles.
- Assume **RLS is on**: every table policy must match product rules; test as both authenticated and anonymous roles.
- Parameterize filters; never concatenate SQL.
- Email magic links / OTP: verify redirect URLs match Supabase dashboard settings for each environment.
- OAuth: confirm callback routes and deep links are registered for Expo if applicable.

## Anti-patterns

- Creating a new Supabase client per render or screen without a shared module.
- Scattered `getSession()` calls driving navigation instead of a single auth listener.
- Client bundles containing service role keys or raw SQL concatenation.

## QA checklist

- [ ] Cold start restores session or routes to login predictably.
- [ ] Revoked/expired sessions surface a clear re-auth path without silent failures.
- [ ] RLS tested for both authenticated and anonymous roles where data access changed.
