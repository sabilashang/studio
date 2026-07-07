---
name: telegram-reporting
description: Use when sending build/QA summaries, alerts, or automated status updates through Telegram bots; when formatting messages, handling rate limits, or securing bot tokens.
---

## Purpose

Send build/QA summaries through Telegram reliably, safely, and readably.

## When to use

- Build/QA summaries, alerts, or automated status updates through Telegram bots; formatting messages, rate limits, or securing bot tokens.

## Rules

- Create a bot via **@BotFather**; store **token** in secrets manager or CI env—never in git.
- Prefer a dedicated channel or DM destination; capture **chat_id** once and store as configuration.
- Use HTTPS `api.telegram.org` from automation (CI, scripts, backend)—single module wraps `sendMessage`, errors, and retries.
- **Markdown / HTML**: pick one parse mode and escape dynamic content to avoid broken messages or injection surprises.
- Keep messages scannable: title, summary bullets, links to logs/artifacts, timestamp, environment.
- Truncate very long logs; link to full artifacts instead.
- Handle **429** and transient failures with backoff; dedupe alerts so flaky jobs do not spam.
- Tokens grant posting power; rotate on leak; restrict bot permissions to required scopes only.

## Anti-patterns

- Committing bot tokens or chat IDs into the repository.
- Posting unbounded raw logs that break message limits or leak secrets.
- Alert storms without dedupe or backoff on 429.

## QA checklist

- [ ] Message renders correctly in the target chat (parse mode + escaping verified for dynamic content).
- [ ] 429/backoff behavior exercised or documented for automated sends.
- [ ] Token storage matches team security policy (env/secret manager only).
