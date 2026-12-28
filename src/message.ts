import { hostname } from "node:os";

export interface NotifyMessage {
  title: string;
  body: string;
}

export function sessionTitle(ctx: any): string {
  const host = hostname();
  const name = ctx?.sessionManager?.getSessionName?.();
  const id = ctx?.sessionManager?.getSessionId?.();
  return `${host} - ${name || id || "session"}`;
}
