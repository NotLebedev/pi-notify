import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";
import { loadConfig } from "./config.js";
import { dispatch } from "./dispatch.js";
import { sessionTitle } from "./message.js";

const questionTools = new Set(["ask_user_question", "ask_user", "question"]);

export default function (pi: ExtensionAPI) {
  const send = async (ctx: any, body: string) => dispatch(await loadConfig(), { title: sessionTitle(ctx), body });

  pi.on("agent_settled", async (_event, ctx) => {
    if ((await loadConfig()).events?.agent_settled !== false) await send(ctx, "Ready for input");
  });

  pi.on("tool_execution_start", async (event: any, ctx: any) => {
    const cfg = await loadConfig();
    if (cfg.events?.input_needed === false || !questionTools.has(event.toolName)) return;
    const input = event.args ?? event.input ?? {};
    const question = input.question || input.prompt || input.title;
    await send(ctx, question ? `Pi is waiting for your answer: ${question}` : `Pi is waiting for input from ${event.toolName}`);
  });
}
