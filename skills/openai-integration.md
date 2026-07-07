---
name: openai-integration
description: Use when wiring OpenAI (or compatible) chat/completions, streaming, tool calls, retries, or error UX; when API keys, env separation, or token limits come up.
---

## Purpose

Wire OpenAI (or compatible) APIs with safe secrets, bounded retries, streaming UX, and clear fallbacks.

## When to use

- Chat/completions, streaming, tool calls, retries, or error UX; API keys, env separation, or token limits.

## Rules

- Read secrets from **environment** or secure runtime config—never commit keys; never log full prompts/responses containing secrets or PII.
- Separate **dev/staging/prod** keys and models where teams rely on cost controls.
- Prefer the official SDK or a single thin wrapper module in the repo so timeouts, retries, and tracing stay consistent.
- Set explicit **timeouts**; treat network failures and 429/5xx with bounded retries and backoff where appropriate.
- Stream tokens to UI incrementally; flush on completion and on error so the user never sees a stuck partial message without explanation.
- Cap **max tokens** and input length to match product limits; surface “too long” errors clearly.
- Validate tool/function arguments before side effects.
- For user-visible copy, keep a **fallback message** when the model is unavailable.

## Anti-patterns

- Committing API keys or logging full prompts/responses with PII.
- Unbounded retries on 429/5xx without backoff.
- Leaving streamed UI stuck with no completion or error flush.

## QA checklist

- [ ] Unit or integration tests mock the API; CI does not call live endpoints without explicit opt-in.
- [ ] Timeouts and token limits exercised for the main user paths.
- [ ] Tool/function side effects gated on validated arguments.
