#!/usr/bin/env node
/**
 * QA gate: lint, typecheck, screenshots hook (see skills/qa-process.md).
 * Produces a minimal report under reports/ when npm scripts exist.
 */

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

function run(label, cmd, args) {
  const r = spawnSync(cmd, args, { cwd: root, stdio: "inherit", env: process.env });
  return { label, ok: r.status === 0, status: r.status };
}

function hasNpmScript(script) {
  const pkgPath = path.join(root, "package.json");
  if (!fs.existsSync(pkgPath)) return false;
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    return !!(pkg.scripts && pkg.scripts[script]);
  } catch {
    return false;
  }
}

function main() {
  const reportDir = path.join(root, "reports");
  fs.mkdirSync(reportDir, { recursive: true });

  /** @type {{ label: string; ok: boolean; status?: number | null }[]} */
  const steps = [];

  if (hasNpmScript("lint")) {
    steps.push(run("lint", "npm", ["run", "lint"]));
  } else {
    console.log("Skip lint: no npm script `lint` in package.json");
  }

  if (hasNpmScript("typecheck")) {
    steps.push(run("typecheck", "npm", ["run", "typecheck"]));
  } else {
    console.log("Skip typecheck: no npm script `typecheck` in package.json");
  }

  const shot = spawnSync("node", [path.join(__dirname, "capture-screenshots.js")], {
    cwd: root,
    stdio: "inherit",
    env: process.env,
  });
  steps.push({ label: "screenshots", ok: shot.status === 0, status: shot.status });

  const lines = [
    `# QA report`,
    ``,
    `Date: ${new Date().toISOString()}`,
    ``,
    ...steps.map((s) => `- **${s.label}**: ${s.ok ? "pass" : `fail (exit ${s.status})`}`),
    ``,
    `Screenshots: reports/screenshots (if generated)`,
  ];

  const out = path.join(reportDir, `qa-${Date.now()}.md`);
  fs.writeFileSync(out, lines.join("\n"), "utf8");
  console.log(`Wrote ${path.relative(root, out)}`);

  const failed = steps.filter((s) => !s.ok);
  if (failed.length) {
    console.error(`QA failed: ${failed.map((f) => f.label).join(", ")}`);
    process.exit(1);
  }
}

main();
