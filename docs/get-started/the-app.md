# The Desktop App

<div class="ld-scopes">
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope">macOS</span>
  <span class="ld-scope">Linux</span>
  <span class="ld-scope">Windows</span>
</div>

The LaraDumps Desktop App runs on port `9191`, organizes dumps across named screens, and includes dedicated views for SQL queries, logs, jobs, mail, HTTP requests, Brain workflows, Xdebug, and profiling.

<AppPreview screen="home" />

## Core Workspace

- **Screens:** Switch between `Home` and custom screens created with `ds()->toScreen('orders')` or `s()`.
- **Search & Global Search:** Filter visible dumps on the current screen or press `Ctrl+Shift+F` / `Cmd+Shift+F` to search across all projects and screens.
- **Saved Dumps:** Pin important payloads so they survive `Clear` operations.
- **Pause:** Freeze incoming payloads while inspecting a complex trace.
- **Observers Menu:** Toggle `queries`, `jobs`, `mail`, `http`, `brain`, `logs`, and `dump` directly per project — changes sync with `laradumps.yaml`.
- **Tail Log:** Stream any `.log` file directly inside the app without leaving your project.

::: info Desktop App & LaraDumps Lens together
**Queries**, **Jobs**, **Mail**, **HTTP Client**, and **Brain** are recorded inside [LaraDumps Lens](/debug/lens) automatically, and can also be streamed live into the Desktop App via the Observers menu or `app.observers.*` in `laradumps.yaml`.
:::

## Settings Reference

Open **Settings** from the top-right gear icon:

| Section | What it configures |
|---|---|
| **Layout** | Theme, font size, dump order (newest first/last), reverse scroll, collapse state, and `Open in editor` IDE target (`vscode`, `phpstorm`, `cursor`, `zed`, etc.). |
| **Limited Dumps** | Retention caps per screen so long sessions stay fast. |
| **Shortcuts** | Global and local keybindings for clearing screens, toggling focus, or opening search. |
| **Servers** | Local listening port (`9191`), optional token, and SSH tunnel connections ([SSH Tunneling](/get-started/ssh)). |
| **Integrations** | Built-in [MCP Server](/debug/mcp-server) (`127.0.0.1:3002/mcp`) for AI coding assistants. |
