import { readFile } from "node:fs/promises";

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

export async function loadConfig(cwd: string): Promise<NotifyConfig> {
  try {
    const raw = JSON.parse(await readFile(`${cwd}/.pi/agent/pi-notify.json`, "utf8"));
    return {
      ...defaults, ...raw,
      native: { ...defaults.native, ...raw.native },
      telegram: { ...defaults.telegram, ...raw.telegram },
      events: { ...defaults.events, ...raw.events },
    };
  } catch {
    return defaults;
  }
}
