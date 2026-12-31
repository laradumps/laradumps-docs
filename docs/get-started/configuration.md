# Configuration

<div class="ld-scopes">
  <span class="ld-scope is-brand">laradumps.yaml</span>
  <span class="ld-scope">Format v4</span>
</div>

LaraDumps reads `laradumps.yaml` from your project root. Create it with `php artisan ds:init` (Laravel) or `vendor/bin/laradumps init` (Core PHP).

## Minimal example

```yaml
version: 4
app:
  host: 127.0.0.1
  port: 9191
  observers:
    dump: false
    original_dump: true
lens:
  enabled: true
  slow_query_ms: 100
```

Settings you toggle inside the Desktop App or CLI are saved straight back into this file.

## Connection & Project (`app` / `project`)

| Key | Default | Meaning |
|---|---|---|
| `app.host` | `127.0.0.1` | Host where the Desktop App listens. Use `host.docker.internal` inside Docker on macOS/Windows. |
| `app.fallback_host` | `host.docker.internal` | Secondary host tried when `app.host` cannot be reached. |
| `app.port` | `9191` | HTTP port used by `/v5/ingest`. It must be one of the [ports](#ports) the app listens on. |
| `app.token` | `'123456'` | Server token sent as `X-LaraDumps-Token` (Settings → Integrations → Server token). The default `123456` works only from this machine and from containers (Docker bridges, WSL2, Docker Desktop), never from a browser page that is not on a local host. Homestead, other VMs and other computers need your own token in the app and here. |
| `app.in_testing` | `false` | Keep dumps enabled while Pest or PHPUnit runs. |
| `project.path` | — | Local project directory so editor links map cleanly from containers or VMs. |
| `project.workdir` | — | Container working directory mapped to `project.path`. Set to `/var/www/html/` when the file is created inside Docker. |
| `project.wsl` | — | WSL distro identifier (e.g. `wsl+Ubuntu`) when running PHP inside WSL on Windows. |

```yaml
project:
  path: /Users/taylor/code/acme-shop
  workdir: /var/www/html
```

::: info WSL on Windows
Run `wsl -l -v` to list your distro name and `pwd` inside your project folder. `project.path` is the Linux path, as `pwd` prints it:
```yaml
project:
  path: /home/taylor/code/acme-shop
  wsl: wsl+Ubuntu
```
:::

## Share the file with your team

To commit `laradumps.yaml`, leave `project.path` empty and let each developer set their own path in `.env`:

```dotenv
LARADUMPS_PROJECT_PATH=/Users/taylor/code/acme-shop/
```

The variable wins over the file. Before you commit, remove `laradumps.yaml` from `.gitignore` and check that `app.token` is still the default one.

[Xdebug](/debug/xdebug) does not read the variable: it still needs `project.path` in the file.

## Ports

The app listens on port `9191`. When another program uses it, or when you want one port per project, open **Settings → Integrations → Ports** and type the ports separated by commas, for example `9191, 9292`. The app receives on all of them at once, with no restart, and tells you when one of them is in use.

Then set the port in the `laradumps.yaml` of each project that should not use `9191`:

```yaml
app:
  port: 9292
```

## UI & Payload Limits (`ui`)

| Key | Default | Meaning |
|---|---|---|
| `ui.raise_app` | `false` | Bring the Desktop App to the foreground on every dump. Skip it for one dump with [`dsq()`](/debug/php#quiet-dump). |
| `ui.auto_launch` | `false` | macOS: launch the Desktop App automatically if closed when `ds()` runs. |
| `ui.sleep` | `0` | Seconds to pause PHP after sending each dump. |
| `ui.grouped_dumps` | `false` | Combine `ds($a, $b)` into a single dump entry instead of one per argument. |
| `ui.color_in_screen` | `false` | Route `info()`, `success()`, `danger()`, and `warning()` to matching screen tabs. |
| `ui.group_repeats` | `true` | Group the same dump or log sent again into one row with a `×N` count. |
| `ui.max_items` | `2500` | Maximum array items or object properties serialized per dump. |
| `ui.max_string` | `50000` | Maximum characters kept per string before truncation. |
| `ui.code_snippet.above` / `below` | `7` / `3` | Lines of source context attached around each `ds()` call. |

## Desktop App Observers (`app.observers`)

Control what Laravel events are forwarded straight to the Desktop App:

| Key | Default | Meaning |
|---|---|---|
| `app.observers.dump` | `false` | Forward Laravel's built-in `dump()` and `dd()` calls to the Desktop App. |
| `app.observers.original_dump` | `true` | Keep standard `dump()` output in the browser or terminal alongside LaraDumps. |
| `app.observers.queries` | `false` | Stream executed SQL queries to the Desktop App. |
| `app.observers.jobs` | `false` | Stream queued jobs (`Processing`, `Processed`, `Failed`) to the Desktop App. |
| `app.observers.mail` | `false` | Capture sent mailables in the Desktop App. |
| `app.observers.brain` | `true` | Capture `Brain\Workflows` and `Brain\Actions` events, when `r2luna/brain` is installed. See [Lens plugins](/debug/lens-plugins). |
| `app.observers.http` | `false` | Capture outgoing Laravel `Http` client requests in the Desktop App. |
| `app.observers.logs.*` | enabled, except `alert` and `boost_info` | Filter Laravel log levels forwarded to the Desktop App (`info`, `warning`, `error`, `debug`, `critical`, `notice`, `emergency`, `alert`, `vendor`, `deprecated_message`, `boost_info`). |
| `app.observers.profiler.*` | disabled | Profiler switches and `capture.*` categories. See [Profiler](/debug/profiler#settings). |

## LaraDumps Lens (`lens`)

Lens records **Dumps**, **Queries**, **Logs**, **Jobs**, **Mail**, **Brain**, and **HTTP** automatically when `lens.enabled` is `true`. **Livewire** and **Inertia** are on too when their package is installed. Enable the remaining observers individually:

| Key | Default | Meaning |
|---|---|---|
| `lens.enabled` | `true` | Turn off Lens injection globally with `false`. `LARADUMPS_LENS=false` in your `.env` does it on your machine only, and wins over this key. |
| `lens.hosts` | `[]` | Extra local hostnames allowed to render Lens (e.g. `acme-shop.local`). |
| `lens.slow_query_ms` | `100` | Threshold in milliseconds for flagging slow queries. |
| `lens.max_entries` | `50` | Max entries stored per tab per request (up to `1000`). |
| `lens.max_total_entries` | `300` | Max entries stored across all tabs per request (up to `5000`). |
| `lens.dev_tab` | `true` | Add a `lens` tab running [`lens:watch`](/debug/lens#watch-it-live) to `php artisan dev` (Laravel 13). Set `false` to leave it out. |
| `lens.observers.queries` | `true` | Record SQL queries in the **Queries** tab. With `false`, Lens still records them while `app.observers.queries` is on. |
| `lens.observers.gate` | `false` | Record authorization checks in the **Auth** tab. |
| `lens.observers.cache` | `false` | Record cache hits, misses, and writes in the **Cache** tab. |
| `lens.observers.commands` | `false` | Record Artisan commands in the **Artisan** tab. |
| `lens.observers.scheduled_commands` | `false` | Record scheduled tasks in the **Artisan** tab. |
| `lens.observers.livewire` | `true` | Record Livewire and Volt state in the **Livewire** tab, when `livewire/livewire` is installed. See [Lens plugins](/debug/lens-plugins). |
| `lens.observers.inertia` | `true` | **Inertia** tab, when `inertiajs/inertia-laravel` is installed. A missing key counts as `true`. See [Inertia](/debug/inertia). |
| `lens.observers.eloquent` | `false` | Record model hydrations and saves in the **Models** tab. |
| `lens.observers.events` | `false` | Record dispatched Laravel events in the **Events** tab. |
| `lens.observers.views` | `false` | Record rendered Blade views in the **Views** tab. |
| `lens.observers.notifications` | `false` | Record dispatched notifications in the **Notifications** tab. |
| `lens.observers.request` | `false` | Record full request headers, payload, and session in the **Request** tab. |

## Git worktrees

In a linked git worktree (one made with `git worktree add`), LaraDumps turns itself off, so several worktrees running side by side do not each record Lens pages and run every observer:

- the automatic observers (queries, logs, jobs and the rest) do not run;
- [Lens](/debug/lens) records nothing, and `php artisan dev` gets no `lens` tab;
- `lens:requests`, `lens:queries`, `lens:compare`, `lens:context` and `lens:watch` say that LaraDumps is off and exit with `1`;
- explicit `ds()` calls still reach the desktop app.

The main checkout is not affected. `php artisan ds:check` shows a **Git worktree** line when the app runs in one.

To turn LaraDumps on in one worktree, set this in that worktree's `.env`:

```dotenv
LARADUMPS_WORKTREE=true
```

The `debug-using-lens` skill for AI agents tells them to leave it off and to ask you instead.

## Migrating from Format 1 or 2

Upgrade legacy config files automatically:

```bash
vendor/bin/laradumps migrate
```

The command backs up your old file to `laradumps.yaml.bak` (and adds it to `.gitignore`) while converting top-level `observers.*`, `logs.*`, and `profiler.*` blocks into format 4. A format 3 file (`version: 3`) changes in one place only: the official [Lens plugins](/debug/lens-plugins) are turned on, so `app.observers.brain` and `lens.observers.livewire` become `true`, even when they were `false`. Turn one off again with `php artisan lens:install`.

| Previous Key | Format 4 Key |
|---|---|
| `app.primary_host` / `app.secondary_host` | `app.host` / `app.fallback_host` |
| `app.project_path` / `app.workdir` / `app.wsl_config` | `project.path` / `project.workdir` / `project.wsl` |
| `config.*` (`sleep`, `macos_auto_launch`, `grouped_dumps`, `color_in_screen`) | `ui.*` |
| `observers.auto_invoke_app` | `ui.raise_app` |
| `observers.enabled_in_testing` | `app.in_testing` |
| `slow_queries.threshold_in_ms` | `lens.slow_query_ms` |
| `logs.*` / `profiler.*` | `app.observers.logs.*` / `app.observers.profiler.*` |
| `observers.gate`, `cache`, `commands`, `scheduled_commands`, `livewire` | `lens.observers.*` |
| `observers.dump`, `original_dump`, `jobs`, `mail` | `app.observers.*` |
| `observers.queries`, `slow_queries`, `http`, `brain` | Not copied. `app.observers.queries` and `http` start off, `brain` starts on |
