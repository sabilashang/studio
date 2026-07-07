#!/usr/bin/env node
/**
 * Phase-completion Telegram: forwards to send-telegram.js with optional body file / stdin.
 *
 * Usage:
 *   node automation/phase-telegram.js "Phase 1 complete — Core shell"
 *   node automation/phase-telegram.js "Phase 2" --body-file reports/phase-2-summary.md
 *   node automation/phase-telegram.js "Phase 1" < summary.md
 *
 * Body should include: features shipped, screenshot paths, APK link or "n/a", known issues, next phase.
 */

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");

function readStdin() {
  return new Promise((resolve, reject) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (c) => (data += c));
    process.stdin.on("end", () => resolve(data));
    process.stdin.on("error", reject);
  });
}

function parseArgs(argv) {
  const title = argv[0];
  const rest = argv.slice(1);
  let bodyFile = "";
  const parts = [];
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === "--body-file") {
      bodyFile = rest[++i] || "";
    } else {
      parts.push(rest[i]);
    }
  }
  return { title, bodyFile, inlineBody: parts.join("\n").trim() };
}

async function main() {
  const argv = process.argv.slice(2);
  const { title, bodyFile, inlineBody } = parseArgs(argv);

  if (!title) {
    console.error(
      `Usage: node ${path.relative(root, __filename)} "<title>" [--body-file path] [body text…]\n` +
        "Or pipe body on stdin when no --body-file and no trailing text."
    );
    process.exit(1);
  }

  let body = inlineBody;
  if (bodyFile) {
    const p = path.isAbsolute(bodyFile) ? bodyFile : path.join(root, bodyFile);
    body = fs.readFileSync(p, "utf8");
  } else if (!body && !process.stdin.isTTY) {
    body = (await readStdin()).trim();
  }

  const send = path.join(__dirname, "send-telegram.js");
  const r = spawnSync(process.execPath, [send, title, body || "(no body)"], {
    cwd: root,
    stdio: "inherit",
    env: process.env,
  });

  if (r.error) {
    console.error(r.error.message);
    process.exit(1);
  }
  process.exit(r.status ?? 1);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
