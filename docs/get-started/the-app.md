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
- **Repeats:** The same dump or log sent again groups into one row with a `×N` count. `ui.group_repeats: false` in `laradumps.yaml` turns it off.
- **Pause from code:** `ds()->pause()` shows a card with a countdown and a **Continue** button. See [Pause](/debug/php#pause).
- **Observers Menu:** Toggle `queries`, `jobs`, `mail`, `http`, `brain`, `logs`, and `dump` directly per project — changes sync with `laradumps.yaml`.
- **Tail Log:** Stream any `.log` file directly inside the app without leaving your project.

::: info Desktop App & LaraDumps Lens together
**Queries**, **Jobs**, **Mail**, **HTTP Client**, and **Brain** are recorded inside [LaraDumps Lens](/debug/lens) automatically, and can also be streamed live into the Desktop App via the Observers menu or `app.observers.*` in `laradumps.yaml`.
:::

## Settings Reference

Open **Settings** with `Cmd+,` on macOS or `Ctrl+,` on Windows and Linux:

| Section | What it configures |
|---|---|
| **Appearance** | Interface font (Geist by default, Inter, Plus Jakarta Sans or System; the code font follows it), font size, app icon, window opacity. |
| **Themes** | LaraDumps by default, LaraDumps Light, System (follows macOS or Windows) and more. |
| **App** | Language, launch at login and menu bar mode. |
| **Capture & retention** | Dump order (newest first/last), scroll direction, how many dumps each view keeps, memory guard and Tail Log size. |
| **Shortcuts** | Global and local keybindings for clearing screens, toggling focus, or opening search. |
| **Servers** | Local listening port (`9191`), optional token, and SSH tunnel connections ([SSH Tunneling](/get-started/ssh)). |
| **Integrations** | `Open in editor` IDE target (`vscode`, `phpstorm`, `cursor`, `zed`, etc.). |
| **MCP Server** | Built-in [MCP Server](/debug/mcp-server) (`127.0.0.1:3002/mcp`) for AI coding assistants. |
