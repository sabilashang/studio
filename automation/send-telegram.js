#!/usr/bin/env node
/**
 * Send a Telegram message via Bot API (env secrets; never commit tokens).
 *
 * Env:
 *   TELEGRAM_BOT_TOKEN — from @BotFather
 *   TELEGRAM_CHAT_ID   — channel or user id
 *
 * Usage:
 *   node automation/send-telegram.js "Title" "body line"
 *   echo "log tail" | node automation/send-telegram.js "Build failed"
 */

const https = require("https");

const MAX_MESSAGE = 3900; // below 4096 limit with margin for entities

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/** @param {string} text */
async function sendTelegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    throw new Error("Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID");
  }

  const body = JSON.stringify({
    chat_id: chatId,
    text: text.length > MAX_MESSAGE ? text.slice(0, MAX_MESSAGE) + "\n…(truncated)" : text,
    disable_web_page_preview: true,
  });

  const path = `/bot${token}/sendMessage`;

  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await new Promise((resolve, reject) => {
      const req = https.request(
        {
          hostname: "api.telegram.org",
          method: "POST",
          path,
          headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) },
        },
        resolve
      );
      req.on("error", reject);
      req.write(body);
      req.end();
    });

    /** @type {Buffer[]} */
    const chunks = [];
    for await (const c of res) chunks.push(c);
    const raw = Buffer.concat(chunks).toString("utf8");

    if (res.statusCode === 429) {
      const retryAfter = Number(res.headers["retry-after"] || 3);
      await sleep(Math.min(60, retryAfter) * 1000);
      continue;
    }

    if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
      return JSON.parse(raw);
    }

    throw new Error(`Telegram API ${res.statusCode}: ${raw}`);
  }

  throw new Error("Telegram send failed after retries");
}

async function main() {
  const argv = process.argv.slice(2);
  let title = argv[0];
  let rest = argv.slice(1).join("\n");

  if (!title && !process.stdin.isTTY) {
    const stdin = await readStdin();
    const lines = stdin.trim().split("\n");
    title = lines[0] || "Notification";
    rest = lines.slice(1).join("\n");
  }

  if (!title) {
    console.error(
      'Usage: node automation/send-telegram.js "Title" "optional body…"\n' +
        "Or pipe: echo $LOG | node automation/send-telegram.js"
    );
    process.exit(1);
  }

  const ts = new Date().toISOString();
  const text = [title, rest && rest.trim() ? rest : undefined, ts].filter(Boolean).join("\n\n");

  await sendTelegram(text);
  console.error("Telegram message sent.");
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (c) => (data += c));
    process.stdin.on("end", () => resolve(data));
    process.stdin.on("error", reject);
  });
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
