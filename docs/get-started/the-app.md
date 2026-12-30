# The Desktop App

<div class="ld-scopes">
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope">macOS</span>
  <span class="ld-scope">Linux</span>
  <span class="ld-scope">Windows</span>
</div>

The LaraDumps Desktop App runs on port `9191`, organizes dumps across named screens, and includes dedicated views for SQL queries, logs, jobs, mail, HTTP requests, Brain workflows, Xdebug, and profiling.

<AppPreview />

## Core Workspace

- **Screens:** Switch between `Home` and custom screens created with `ds()->toScreen('orders')` or `s()`.
- **Search:** Press `Ctrl+K` / `Cmd+K` and type to filter the dumps in every view of the project, or to jump to a screen or an action.
- **Saved Dumps:** Pin important payloads so they survive `Clear` operations.
- **Pause:** Freeze incoming payloads while inspecting a complex trace.
- **Repeats:** The same dump or log sent again groups into one row with a `×N` count. `ui.group_repeats: false` in `laradumps.yaml` turns it off.
- **Pause from code:** `ds()->pause()` shows a card with a countdown and a **Continue** button. See [Pause](/debug/php#pause).
- **Observers:** Click **+ Tab** beside the tabs (the **Views** button on Linux) to turn `queries`, `jobs`, `mail`, `http`, `brain`, `logs` and `profiler` on for that project. Closing a tab turns its observer off. Changes sync with `laradumps.yaml`.
- **Tail Log:** Stream any `.log` file directly inside the app without leaving your project.

::: info Desktop App & LaraDumps Lens together
**Queries**, **Jobs**, **Mail**, **HTTP Client**, and **Brain** are recorded inside [LaraDumps Lens](/debug/lens) automatically, and can also be streamed live into the Desktop App via **+ Tab** or `app.observers.*` in `laradumps.yaml`.
:::

## Several projects at once

Each project that sends a dump, or that you open from the project menu, gets a button in the bar on the left. The bar shows up with two projects or more. Each one keeps its own dumps, tabs and search while the app is open. A green dot means it has something new.

- **Switch**: click the project, or press `⌃1` to `⌃9` on macOS and `Alt+1` to `Alt+9` on Windows and Linux.
- **Reorder**: drag a project up or down, or press `⌥↑` / `⌥↓` (`Alt+↑` / `Alt+↓`) on it.
- **Hide the bar**: the button beside the project name shows only the current project. Click it again to bring the bar back.
- **Project info**: the `i` beside the project name shows where the project runs, its folder and the last entry. A yellow dot means an observer keeps sending and you did not open its tab for 30 minutes: open the `i` to turn it off.

## Arrange the window

- **Two tabs side by side**: drag a tab to an edge of the window. A preview shows where it lands.
- **Requests as a sidebar**: in Queries and HTTP, open the request list and click the sidebar button to keep the list on the right. It needs a window with room for it.
- **Filter by color**: `ds($order)->danger()` and the other colors add a dot to the top bar. Click a dot to see only the dumps with that color.
- **Reload**: reloading the window keeps your dumps, tabs and search. Closing the app clears them.

## Settings Reference

Open **Settings** with `Cmd+,` on macOS or `Ctrl+,` on Windows. On Linux, open the status bar menu (`Ctrl+K`) and choose **Settings**:

| Section | What it configures |
|---|---|
| **Appearance** | Interface font (Geist by default, Inter, Plus Jakarta Sans or System; the code font follows it), font size, app icon, window opacity. |
| **Themes** | LaraDumps by default, LaraDumps Light, System (follows your operating system) and more. |
| **App** | Language, launch at login (not in store builds) and menu bar mode (macOS). |
| **Capture & retention** | Dump order (newest first/last), scroll direction, how many dumps each view keeps, memory guard and Tail Log size. |
| **Shortcuts** | Keys for always on top, clear all screens, clear the current screen and global search. They work while the app window is focused. |
| **Integrations** | `Open in editor` IDE target (`vscode`, `phpstorm`, `cursor`, `zed`, etc.), the [ports](/get-started/configuration#ports) the app listens on (`9191`), the server token and the [SSH](/get-started/ssh) button. |
| **MCP Server** | Built-in [MCP Server](/debug/mcp-server) (`127.0.0.1:3002/mcp`) for AI coding assistants. |
