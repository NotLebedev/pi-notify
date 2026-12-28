# pi-notify

A small Pi extension that sends notifications when an agent run settles and when known question tools request input.

## Install

Load `src/extension.ts` with Pi (for example, from `.pi/extensions/` or with `pi -e`). The extension uses `notify-send` by default and optionally sends Telegram messages.

## Configuration

Create `.pi/agent/pi-notify.json`:

```json
{
  "native": { "enabled": true, "command": "notify-send" },
  "telegram": { "enabled": false, "botToken": "...", "chatId": "..." },
  "events": {
    "agent_settled": true,
    "input_needed": true,
    "permission_request": false,
    "mcp_server_error": false
  }
}
```

`permission_request` is intentionally disabled: Pi does not expose a universal permission event, and this prototype only recognizes known question tools (`ask_user_question`, `ask_user`, and `question`).
