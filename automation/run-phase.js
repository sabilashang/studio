#!/usr/bin/env node
/**
 * Run a named automation phase. Extend `PHASES` as the app grows.
 *
 * Usage: node automation/run-phase.js <phase> [-- ...extra args forwarded to the command]
 *
 * Examples:
 *   node automation/run-phase.js lint
 *   node automation/run-phase.js apk -- --non-interactive
 */

const { spawnSync } = require("child_process");
const path = require("path");

const root = path.resolve(__dirname, "..");

/** @type {Record<string, { cmd: string; args: string[] }>} */
const PHASES = {
  lint: { cmd: "npm", args: ["run", "lint"] },
  typecheck: { cmd: "npm", args: ["run", "typecheck"] },
  screenshots: { cmd: "node", args: [path.join(__dirname, "capture-screenshots.js")] },
  qa: { cmd: "node", args: [path.join(__dirname, "run-qa.js")] },
  apk: { cmd: "node", args: [path.join(__dirname, "build-apk.js")] },
  /** Formatted phase completion message → Telegram */
  "phase-telegram": { cmd: "node", args: [path.join(__dirname, "phase-telegram.js")] },
};

function main() {
  const argv = process.argv.slice(2);
  const sep = argv.indexOf("--");
  const phaseArgs = sep === -1 ? argv : argv.slice(0, sep);
  const forwarded = sep === -1 ? [] : argv.slice(sep + 1);

  const phase = phaseArgs[0];
  if (!phase) {
    console.error(
      `Usage: node ${path.relative(root, __filename)} <phase> [-- ...args]\n` +
        `Phases: ${Object.keys(PHASES).join(", ")}`
    );
    process.exit(1);
  }

  const spec = PHASES[phase];
  if (!spec) {
    console.error(`Unknown phase "${phase}". Known: ${Object.keys(PHASES).join(", ")}`);
    process.exit(1);
  }

  const result = spawnSync(spec.cmd, [...spec.args, ...forwarded], {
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
