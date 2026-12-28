import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getAgentDir } from "@earendil-works/pi-coding-agent";

export interface NotifyConfig {
  enabled?: boolean;
  native?: { enabled?: boolean; command?: string };
  telegram?: { enabled?: boolean; botToken?: string; chatId?: string };
  events?: {
    agent_settled?: boolean;
    input_needed?: boolean;
    permission_request?: boolean;
    mcp_server_error?: boolean;
  };
}

const defaults: Required<Pick<NotifyConfig, "enabled" | "native" | "telegram" | "events">> = {
  enabled: true,
  native: { enabled: true, command: "notify-send" },
  telegram: { enabled: false },
  events: { agent_settled: true, input_needed: true, permission_request: false, mcp_server_error: false },
};

async function readConfig(): Promise<NotifyConfig> {
  let raw: NotifyConfig = {};
  try {
    raw = JSON.parse(await readFile(join(getAgentDir(), "pi-notify.json"), "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      console.warn("pi-notify: malformed config; using defaults.");
    }
  }

  return {
    ...defaults, ...raw,
    native: { ...defaults.native, ...raw.native },
    telegram: { ...defaults.telegram, ...raw.telegram },
    events: { ...defaults.events, ...raw.events },
  };
}

let configPromise: Promise<NotifyConfig> | undefined;

export function loadConfig(): Promise<NotifyConfig> {
  return (configPromise ??= readConfig());
}
