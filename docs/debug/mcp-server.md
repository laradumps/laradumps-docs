# MCP Server

<div class="ld-scopes">
  <span class="ld-scope is-brand">AI Agents</span>
  <span class="ld-scope">Desktop App</span>
</div>

The desktop app has a built-in [MCP](https://modelcontextprotocol.io) server. AI clients such as Claude Code, Cursor and OpenCode use it to read your dumps and logs.

## The server is on by default

Since `5.0.0-beta.24` the server is on, at port `3002`, for programs on this machine only. The update turns it on once, also for who had it off. To turn it off for good, or to change the port, open **Settings → MCP Server**.

**Payload limit** sets the most dumps and logs returned to an agent at once. The default is `10`.

## Connect a client

The endpoint is `http://127.0.0.1:3002/mcp`. Use your own port if you changed it.

:::tabs
== Claude Code
Install the [LaraDumps plugin](https://github.com/laradumps/claude-plugin). It connects the MCP server and adds a skill that finds N+1 queries and slow pages with [Lens](/debug/lens):

```bash
claude plugin marketplace add laradumps/claude-plugin
claude plugin install laradumps@laradumps
```

If you changed the port, run `/plugin configure laradumps@laradumps` in Claude Code and set the URL.

To connect only the MCP server, without the plugin:

```bash
claude mcp add laradumps http://127.0.0.1:3002/mcp --transport http
```

== Cursor
```json
{
  "mcpServers": {
    "laradumps": {
      "url": "http://127.0.0.1:3002/mcp"
    }
  }
}
```

== OpenCode
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "LaraDumps": {
      "type": "remote",
      "url": "http://127.0.0.1:3002/mcp"
    }
  }
}
```
:::

Restart the client. The LaraDumps tools, such as `get_logs` and `get_dumps`, should appear in a new chat.

For clients that launch a process, the **Stdio command** field in the same settings tab shows a ready-to-copy command: `node <app path>/dist/mcp-server.js --port=<port>`. When the first of your [ports](/get-started/configuration#ports) is not `9191`, the command also carries `--app-port=<port>`: copy it again after you change it.

## Tools

Tools that take a `limit` return the latest items, up to that number.

| Tool | Description |
|---|---|
| `get_dumps` | Captured dumps. A dump with [`trace()`](/debug/php#trace) lists who called it. |
| `get_logs` | Captured logs: id, level, message, context, date. |
| `get_log_details` | One log, by `log_id`. |
| `summarize_logs` | The latest logs, up to 50 and never more than **Payload limit**. |
| `get_project_info` | Current project information. |
| `analyze_profiler` | Slowest profiler entries. Filter with `route`, `min_total_ms` and `limit`. |
| `lens_requests` | Requests, jobs, commands and tests [Lens](/debug/lens) recorded, newest first: status, ms, queries, N+1 and issues. Filter with `issues`, `route`, `kind` and `limit`. |
| `lens_request` | One Lens request by `id` (or `latest`): errors, failed queries, queries grouped by shape with N+1, duplicate and slow flags, HTTP calls, jobs, mail, logs, dumps, timeline and, when the profiler ran, where the time went. |
| `toggle_env` | `enable`, `disable` or `toggle` a watcher (`logs`, `profiler`). |
| `clear_dumps`, `clear_logs` | Clear captured data. |

Every answer hides values under keys like `password`, `token`, `secret`, `cookie` and `authorization`, the same as `php artisan lens:context`.

## Laravel Boost

If your app uses [Laravel Boost](https://laravel.com/docs/boost), run `php artisan boost:install` and pick `laradumps/laradumps`. Your agent gets a short guideline: read what LaraDumps recorded before log files.

## Prompts

- `analyze_last_exception`: sends the latest `error`, `critical`, `emergency` or `alert` log to the AI and asks for a fix.

## Lens

The `lens_requests` and `lens_request` tools read what [Lens](/debug/lens) recorded in the project selected in the app. The app reads Lens files from `storage/framework/laradumps/lens` in the project folder, so it works with Docker and Sail too, as long as that folder is on your machine.

- Lens records while `APP_DEBUG=true` and keeps each page 10 minutes after its last request.
- Each request is capped at 16,000 characters. For everything, run `php artisan lens:context {id}`.

## Example requests

| You ask | Used |
|---|---|
| "What caused the last error?" | `get_logs`, `analyze_last_exception` |
| "Who called this with a negative total?" | `get_dumps` |
| "Which routes are slow?" | `analyze_profiler` |
| "Is there an N+1 on the orders page?" | `lens_requests`, `lens_request` |
| "Stop watching logs." | `toggle_env` |

## Troubleshooting

If the client cannot connect:

- Check that the app is running and the MCP server is enabled.
- Check that the port in the client matches **Settings → MCP Server**.
- Check that the URL ends in `/mcp`.
- Restart the client and start a new chat.

Test the endpoint with `curl http://127.0.0.1:3002/mcp`. A `400` response means the server is up, because it expects an MCP `initialize` request.

If tools return empty data, check that your app is sending data and that the matching watcher is enabled.

::: warning
The server listens on `127.0.0.1` only and rejects requests whose `Host` header is not localhost. It has no authentication, so do not expose the port.
:::
