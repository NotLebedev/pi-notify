import { execFile } from "node:child_process";
import type { NotifyConfig } from "./config.js";
import type { NotifyMessage } from "./message.js";

const exec = (command: string, args: string[]) => new Promise<void>((resolve) => {
  execFile(command, args, () => resolve());
});

export async function dispatch(config: NotifyConfig, message: NotifyMessage): Promise<void> {
  if (config.enabled === false) return;
  const jobs: Promise<void>[] = [];
  if (config.native?.enabled !== false) {
    jobs.push(exec(config.native?.command || "notify-send", [message.title, message.body]));
  }
  const telegram = config.telegram;
  if (telegram?.enabled && telegram.botToken && telegram.chatId) {
    jobs.push(fetch(`https://api.telegram.org/bot${telegram.botToken}/sendMessage`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: telegram.chatId, text: `*${message.title}*\n${message.body}`, parse_mode: "Markdown" }),
    }).then(() => undefined).catch(() => undefined));
  }
  await Promise.all(jobs);
}
