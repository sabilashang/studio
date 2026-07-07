#!/usr/bin/env node
/**
 * Capture QA screenshots. Wire your tool of choice (Maestro, Detox, Playwright, etc.).
 *
 * Env:
 *   SCREENSHOT_CMD — optional full shell command to run (cwd: repo root)
 *   SCREENSHOT_OUT   — optional directory for outputs (default: reports/screenshots)
 *
 * If SCREENSHOT_CMD is unset, prints guidance and exits 0 so CI can skip until configured.
 */

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

function main() {
  const phase = process.env.PHASE;
  const defaultOut = phase
    ? path.join(root, "screenshots", String(phase))
    : path.join(root, "reports", "screenshots");
  const outDir = process.env.SCREENSHOT_OUT || defaultOut;
  const cmd = process.env.SCREENSHOT_CMD;

  fs.mkdirSync(outDir, { recursive: true });

  if (!cmd) {
    console.log(
      "No SCREENSHOT_CMD set. Outputs go to " +
        path.relative(root, outDir) +
        " (set PHASE=n for screenshots/<n>/).\n" +
        "Example: PHASE=1 SCREENSHOT_CMD='npx maestro test .maestro/flow.yaml' node automation/capture-screenshots.js"
    );
    process.exit(0);
  }

  const result = spawnSync(cmd, {
    cwd: root,
    stdio: "inherit",
    shell: true,
    env: { ...process.env, SCREENSHOT_OUT: outDir },
  });

  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  process.exit(result.status ?? 1);
}

main();
