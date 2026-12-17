# Release notes

<div class="ld-scopes">
  <span class="ld-scope is-brand">v5</span>
  <span class="ld-scope">Desktop App</span>
  <span class="ld-scope">LaraDumps Lens</span>
</div>

Major highlights across the LaraDumps ecosystem. For full changelogs, check each repository on [GitHub](https://github.com/laradumps).

## Version 5

A major update across the desktop app, Laravel package, and core PHP SDK, introducing **LaraDumps Lens**, unified JSON ingestion over `/v5/ingest`, and built-in **Brain** and **MCP** workflows. Upgrading from v4? Read the [Upgrade Guide](/news-coverage/upgrade-guide).

### LaraDumps Lens

An 18-tab in-browser inspector built directly into `laradumps/laradumps` for local Laravel requests (`APP_DEBUG=true`) — zero browser extensions required.

| Feature | What it covers |
|---|---|
| **Overview & Timeline** | Total request duration, `Server-Timing` metrics, memory peak, HTTP status, and exception badges. |
| **SQL & N+1 Detection** | Duplicate query grouping, slow-query alerts, bindings, and instant `EXPLAIN` straight from the drawer. |
| **Livewire & Volt** | Live component tree, public state values, event traces, and hover DOM outline. |
| **Brain Workflows** | Workflow and Action step lifecycle with status, payloads, metadata, and caller frames. |
| **Baselines & Terminal** | Save route baselines and inspect queries or regressions via `lens:requests`, `lens:queries`, and `lens:compare`. |
| **Failed Tests (`LensTests`)** | Capture failing PHPUnit and Pest tests alongside their full request SQL and dumps. |

### Protocol, Performance & Tooling

- **Unified `/v5/ingest` protocol:** Structured value trees replace HTML dump blobs — 2x–7x lower latency across simple strings, large arrays, and Eloquent models.
- **Format v3 `laradumps.yaml`:** Clean `app`, `project`, `ui`, and `lens` sections with automatic migration (`vendor/bin/laradumps migrate`).
- **Built-in MCP Server:** Streamable HTTP (`127.0.0.1:3002/mcp`) and stdio transport for Claude Code, Cursor, and OpenCode.
- **JS & Go v5 Support:** Both [laradumps-js](https://github.com/laradumps/laradumps-js) and [laradumps-go](https://github.com/laradumps/laradumps-go) speak `/v5/ingest`.
- **Desktop App Improvements:** Dedicated project screens, configurable observers (`queries`, `jobs`, `mail`, `http`, `brain`, `logs`, `dump`), global search, tail logs, Xdebug step debugger, and `xhprof` flame-graph profiler.

## Version 4

- Unified `laradumps.yaml` configuration replacing `.env` overrides.
- Built-in Xdebug step debugger inside the Desktop App.
- XHProf-powered flame-graph profiler.
- Laravel Boost & Herd integration.

## Earlier Releases

Earlier changelogs are archived on [GitHub Releases](https://github.com/laradumps/app/releases).
