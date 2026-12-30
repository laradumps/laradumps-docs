# What's new in v5

<div class="ld-scopes">
  <span class="ld-scope is-brand">v5 RC</span>
  <span class="ld-scope">Desktop App</span>
  <span class="ld-scope">LaraDumps Lens</span>
</div>

LaraDumps v5 rebuilds how dumps reach the desktop app, adds **LaraDumps Lens** inside your Laravel pages, and gives the app a new look. It is a release candidate: see [Installation](/get-started/installation) to try it, and the [Upgrade Guide](/news-coverage/upgrade-guide) if you come from v4.

## Faster under load

The desktop app keeps up with a burst of dumps instead of falling behind. Measured on a MacBook with Apple M3 Pro: 10,000 dumps sent 8 at a time, each one request with a small array, the app on its default of 300 dumps on screen. LaraDumps 5 is the median of 3 runs; 4.20 the range of 2.

| | LaraDumps 4.20 | LaraDumps 5 |
|---|---|---|
| 10,000 dumps until the last is on screen | 44.7–45.8 s | 3.55 s |
| CPU time for the 10,000 | 54–55 s | 5.6 s |
| First dump on screen after launch | 0.86–1.95 s | 0.69 s |
| Memory after the burst | 501–505 MB | 395 MB |
| Memory at rest | 181–184 MB | 179 MB |
| macOS download (.dmg) | 225 MB (universal) | 123 MB (Apple Silicon; Intel has its own) |

Where it comes from: the server moved out of the window into the app's main process, dumps reach the screen once per frame instead of one by one, memory is collected when a burst ends, and the Mac build ships one architecture per download.

## LaraDumps Lens

Lens is a panel inside your Laravel pages. It shows what each request of the page did, without switching windows: dumps, queries, logs, jobs, mail, HTTP client calls, [Brain](/debug/brain) workflows and [Livewire](/debug/livewire) components. It ships with `laradumps/laradumps` and runs locally whenever `APP_DEBUG` is on. Nothing to install in the browser.

<LensShowcase tab="home" />

- **Home** sums up the request and lists what **needs attention**: error responses, failed queries and jobs, error logs, N+1 and slow queries.
- **Queries** lists each query in the order it ran and badges N+1, duplicate and slow ones. `lens:queries` groups them by shape. For an Eloquent N+1 it suggests the `->with(...)` to add. `EXPLAIN` runs from the panel.
- **Timeline** puts Laravel's phases, queries, HTTP calls, cache, mail and events on one waterfall, next to the browser's Web Vitals.
- **Every request of the page:** the page itself, AJAX, `fetch`, Livewire and Inertia requests. API clients such as `curl` show up as `api`.
- **More tabs when you need them:** Auth, Cache, Artisan, Models, Events, Views, Notifications and Request, each behind its own `lens.observers.*` switch.
- **Baseline and compare:** save a run of a route, change the code, and compare query count, shapes and time. Copy the report as Markdown.
- **From the terminal:** `lens:requests`, `lens:queries` and `lens:compare` read the same data. `lens:compare` exits with `2` on a regression, so CI can stop on it.
- **Live in the terminal:** `lens:watch` shows requests, queries, jobs and dumps as they happen, and on Laravel 13 adds a `lens` tab to `php artisan dev`.
- **Quiet in git worktrees:** in a worktree made with `git worktree add`, Lens and the automatic observers stay off and only `ds()` calls are sent, so parallel worktrees don't pile up work. `LARADUMPS_WORKTREE=true` in its `.env` turns them back on. See [Git worktrees](/get-started/configuration#git-worktrees).
- **Failing tests:** the queries and dumps of a failing Pest or PHPUnit test, next to the failure.

See [LaraDumps Lens](/debug/lens) for everything it does.

### Its own tab, or an app

Open Lens in a full browser tab from the **More (`⋯`)** menu, or go to `/_laradumps/lens/tab`. While that tab is open, the drawer stays out of your page.

In Chrome, Edge, Brave or Arc, install that tab as an app (PWA) from the address bar. Lens then gets its own window and its own Dock or taskbar icon.

## A new look

The desktop app follows your system: native-looking toolbars on macOS and Windows 11, and empty screens that show the line of code that fills them. The new **LaraDumps** theme is the default, with **LaraDumps Light** as its pair; **System** switches between them with your operating system. Dumps show their content first, with the file, the repeat count and the time in a quiet footer, and the actions on hover.

Pick the interface font in **Settings → Appearance**: Geist (default), Inter, Plus Jakarta Sans or System. The code font follows it.

### Icons

LaraDumps has a new icon, and you can pick the one the app shows in the Dock or taskbar in **Settings → Appearance → App icon**:

<div class="ld-icon-grid">
  <figure><img src="/whats-new/icon-classic.png" alt="Classic app icon" width="96" height="96"><figcaption>Classic</figcaption></figure>
  <figure><img src="/whats-new/icon-carbon.png" alt="Carbon app icon" width="96" height="96"><figcaption>Carbon</figcaption></figure>
  <figure><img src="/whats-new/icon-call.png" alt="ds() app icon" width="96" height="96"><figcaption>ds()</figcaption></figure>
  <figure><img src="/whats-new/icon-console.png" alt="Console app icon" width="96" height="96"><figcaption>Console</figcaption></figure>
</div>

Lens uses the Console mark, adapted to light and dark pages, in its pill, its tab and its app icon. Tabs in Lens show icons by default. Right-click a tab and choose **Open this tab by default on load** to start on it.

## In the desktop app

- **Pause from code:** `ds()->pause()` stops PHP at that line until you press **Continue** in the app. The card counts down to the timeout. See [Pause](/debug/php#pause).
- **Repeats:** the same dump or log sent again groups into one row with a `×N` count (`ui.group_repeats`).
- **Linux packages:** `.deb` and `.rpm` next to the AppImage. See [Installation](/get-started/installation).
- **MCP and Lens:** `lens_requests` and `lens_request` let your AI assistant read the Lens requests of your app. See [MCP Server](/debug/mcp-server).

## Under the hood

- **One protocol:** packages send to `POST /v5/ingest` on port `9191`. Values travel as structured trees instead of rendered HTML, and a PHP request's dumps go out together.
- **New package majors:** `laradumps/laradumps` 6.x and `laradumps/laradumps-core` 5.x. The [JS and Go SDKs](/debug/js-and-go) speak v5 too.
- **`laradumps.yaml` format 4:** `app`, `project`, `ui` and `lens` sections. `vendor/bin/laradumps migrate` converts an older file and keeps a `.bak`.
- **Health check:** `php artisan ds:check` checks `laradumps.yaml`, the connection to the app and Lens.
- **MCP server** in the app for AI coding assistants. See [MCP Server](/debug/mcp-server).

<style>
.ld-icon-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin: 16px 0 8px;
}
.ld-icon-grid figure {
  margin: 0;
  text-align: center;
}
.ld-icon-grid figcaption {
  margin-top: 6px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
