export interface NotifyMessage {
  title: string;
  body: string;
}

export function sessionTitle(ctx: any): string {
  const host = process.env.HOSTNAME || process.env.COMPUTERNAME || "Pi";
  const name = ctx?.sessionManager?.getSessionName?.();
  const id = ctx?.sessionManager?.getSessionId?.();
  return `${host} - ${name || id || "session"}`;
}
