---
name: apk-build-process
description: Use when producing Android APKs/AABs from an Expo project, configuring EAS credentials, signing, versioning, or troubleshooting Gradle/build failures.
---

## Purpose

Produce Android builds via **EAS** with correct profiles, signing, and traceable artifacts.

## When to use

- Producing Android APKs/AABs, configuring EAS credentials, signing, versioning, or troubleshooting Gradle/build failures.

## Rules

- Use **EAS Build** with `eas.json` profiles (`preview`, `production`, etc.) matching team naming.
- **AAB** for Play Store uploads; **APK** for sideloading/internal QA when required.
- Let EAS manage keystores when that is the team standard; otherwise document keystore location, alias, and env wiring without committing secrets.
- Bump **android.versionCode** (and user-facing version) per release policy.
- `expo doctor` / dependency alignment per project docs before cloud build.
- Clean Android build folder only when necessary; capture full error logs on failure.
- Store output binaries with clear names (app, profile, git sha, date).
- Attach build logs to the QA report or Telegram summary when automation posts status.
- Gradle errors: read the **first** actionable error block; avoid random plugin upgrades unrelated to the failure.
- Proguard/R8: only enable shrinking when configured with keep rules for reflection-heavy libs.

## Anti-patterns

- Committing keystores, passwords, or service credentials to git.
- Bumping unrelated dependencies mid-debug without isolating the Gradle error.

## QA checklist

- [ ] Profile and versionCode align with release intent.
- [ ] Build logs captured on failure and summarized for the team.
- [ ] Artifact naming includes enough context to find the build later.
