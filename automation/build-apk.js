#!/usr/bin/env node
/**
 * Android APK/AAB build via EAS (see skills/apk-build-process.md).
 *
 * Env:
 *   EAS_PROFILE — eas.json profile name (default: preview)
 *
 * Usage:
 *   node automation/build-apk.js [-- extra eas-cli args]
 */

const { spawnSync } = require("child_process");
const path = require("path");

const root = path.resolve(__dirname, "..");

function main() {
  const profile = process.env.EAS_PROFILE || "preview";
  const extra = process.argv.slice(2);

  const args = ["eas", "build", "--platform", "android", "--profile", profile, ...extra];

  const result = spawnSync("npx", args, {
    cwd: root,
    stdio: "inherit",
    env: process.env,
    shell: false,
  });

  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  process.exit(result.status ?? 1);
}

main();
