# LaraDumps Lens

<div class="ld-scopes">
  <span class="ld-scope is-brand">Laravel</span>
  <span class="ld-scope is-brand">In-Browser Panel</span>
</div>

Lens is a panel inside your Laravel pages. It shows what each request of the page did — dumps, queries, logs, jobs, mail, HTTP calls, [Brain workflows](/debug/brain), [Livewire components](/debug/livewire), and [Inertia visits](/debug/inertia) — without switching windows.

Queries, jobs, mail, HTTP client calls, and Brain workflows are recorded automatically in Lens, and can also be streamed to the Desktop App via `app.observers.*` in `laradumps.yaml`.

<LensShowcase tab="home" />

Lens ships with the [Laravel package](/get-started/installation). There is nothing extra to install: it runs locally on your machine whenever `APP_DEBUG` is on.

## Turn on everything

Most tabs are off until you enable their observer. Livewire and Inertia are already on when their package is installed. To record everything, set all of these and turn on Dumps:

```yaml
app:
  observers:
    dump: true
lens:
  observers:
    gate: true
    cache: true
    commands: true
    scheduled_commands: true
    eloquent: true
    events: true
    views: true
    notifications: true
    request: true
```

Each key is explained in [Configuration](/get-started/configuration#laradumps-lens-lens). Run `php artisan ds:check` to see which ones are on.

## When it shows

Lens is on when all of these are true:

- `APP_DEBUG=true`;
- the request comes from a browser, not from the console or a test;
- the response is an HTML page with a `</body>` tag;
- the app is not running in a linked git worktree (see [Git worktrees](/get-started/configuration#git-worktrees)).

Lens answers only pages opened on `localhost`, `127.0.0.1`, `*.test` or `*.localhost`, only when `APP_URL` is one of those hosts too, and never requests that came through a proxy (`X-Forwarded-*` headers). Checking `APP_URL` keeps a public site that left `APP_DEBUG` on from opening Lens to anyone who sends `Host: localhost`. The request must also come from this machine or a private network, such as Docker. To use it on another host name, list it under `lens.hosts`:

```yaml
lens:
  hosts:
    - shop.local
```

On a page with a Content Security Policy, Lens loads only when the policy allows scripts from `'self'` or the response has a nonce.

## Turn it off

```yaml
lens:
  enabled: false
```

To turn it off on your machine only, set `LARADUMPS_LENS=false` in your `.env`.

To hide only the pill, double-click it: it comes back when you reload the page. Hold `Shift` and double-click to hide it for the browser session.

## Open, dock and close

- **Pill**: the button in the bottom-left corner opens Lens. Drag it to move it. A dot on it means a failed query or an N+1. To see the dump and query counts too, turn on **Show request summary on the button** in **Settings**.
- **Dock to the bottom**: keeps the page beside the panel.
- **Minimize** (`Esc`) folds the docked panel to a bar.
- **Open in a new tab**: open the **More (`⋯`)** menu in the top bar and choose **Open in a new tab** (or navigate to `/_laradumps/lens/tab`) to run Lens in a dedicated full-page browser tab. While the tab is open, the in-page drawer stays hidden automatically and restores when you close the tab.
- **Install as a PWA**: from the standalone `/_laradumps/lens/tab` view in Chromium browsers (Chrome, Edge, Brave, Arc), click the install button in the address bar to install Lens as a standalone app window with its own Dock/taskbar icon (`manifest.webmanifest` + local service worker).
- **Requests**: the list on the right holds the requests of the page: the page itself, AJAX, Livewire and Inertia. `↑` and `↓` move between them. Drag its edge to resize it; double-click the edge to reset.
- **HTTP, Background, All**: the row above the list picks what it shows. **HTTP** (the default) lists what this browser did. **Background** lists queued jobs, Artisan and scheduled commands, tests and requests made without a page (see [Outside the page](#outside-the-page)). **All** lists both in the order they ran. Each shows how many records it holds, and Lens remembers your choice.
- **Pause** on a tab (for example Queries) stops new requests from recording that tab, so the list stops piling up. What is already there stays. On screens that do not record by themselves (Home, Timeline, Inspect, Compare, History), the same button pauses Lens in this browser.

Lens reads nothing while the tab is in the background, even when the page keeps sending AJAX. One read catches up when you come back.

Each page response carries its Lens request id in the `X-LaraDumps-Request` header.

## Tabs

| Tab | What it shows |
|---|---|
| **Home** | Counts for the requests of the page (queries, dumps, Livewire, logs, jobs, mail), **Needs attention** (error responses, failed queries and jobs, error logs, N+1, duplicate and slow queries) and the slowest requests. Records from outside the page (Artisan, workers, API calls) stay in the request list and are left out of Home, unless the page has no requests of its own. **Copy for AI** puts everything on Home (the requests, every issue, the counts and both charts) on the clipboard as Markdown, to paste into an AI chat |
| **Dumps** | The `ds()` calls of the request |
| **Logs** | Log entries written during the request |
| **Queries** | Each SQL statement in the order it ran, with time, source and its flags (see below) |
| **Jobs** | Jobs the request queued, and the queries each job ran in the worker |
| **Mail** | Mail sent, with headers, attachments and a preview at phone, tablet or desktop width |
| **HTTP** | Calls made with Laravel's `Http` client, each with its response. See [HTTP client](#http-client) |
| **Brain** | [Brain](https://github.com/r2luna/brain) workflows the request ran, with each action and its payload |
| **Livewire** | The components of the request, with their state and earlier updates of the same component, shown as a tree of the components on the page. Hover a component to outline it on the page; click it to open its state and history. On by default when `livewire/livewire` is installed (`lens.observers.livewire`). Calls, changes and events need Livewire 4: see [Livewire 3](/debug/livewire#livewire-3) |
| **Inertia** | The page visits of the request: first load, visits, partial reloads and prefetches, with component, props and their sizes, what changed since the last visit to the same component, validation errors and timing. The tab shows the page's Vue or React components as a tree; the page component holds the visits. Needs Inertia 2. On by default when `inertiajs/inertia-laravel` is installed (`lens.observers.inertia`). See [Inertia](/debug/inertia) |
| **Auth** | Gate and policy checks: ability, result and where it was called. Needs `lens.observers.gate` |
| **Cache** | Cache reads and writes of the request. Needs `lens.observers.cache` |
| **Artisan** | Artisan commands and scheduled commands, with their output. Needs `lens.observers.commands` or `lens.observers.scheduled_commands` |
| **Models** | Eloquent models retrieved, created, updated and deleted per class during the request. Needs `lens.observers.eloquent` |
| **Events** | Application events dispatched during the request, listener count and payload. Needs `lens.observers.events` |
| **Views** | Blade views and components rendered during the request and their data keys. Needs `lens.observers.views` |
| **Notifications** | Notifications sent across channels and queued broadcasts dispatched during the request. Needs `lens.observers.notifications` |
| **Request** | Matched route, action, middleware, parameters, headers and session data. Needs `lens.observers.request` |
| **Profiler** | Off by default: turn it on in **Settings** (`lens.observers.profiler: true`). Where the time of the request went: queries, events, views and your own code on one timeline, with a filter by type. The time Lens itself takes is left out of the total |
| **Timeline** | Unified waterfall of Laravel phases, queries, HTTP calls, cache ops, mails, events, your own spans and Browser Web Vitals |
| **History** | Off by default: turn it on in **Settings** (`lens.observers.history: true`). Past requests kept on disk for 7 days, searchable by route, path or method, status and time. Click one to open it, or clear them all |
| **Compare** | The latest run against a saved baseline. Shows once a baseline exists |

```yaml
lens:
  observers:
    gate: true
    cache: true
    commands: true
    scheduled_commands: true
    eloquent: true
    events: true
    views: true
    notifications: true
    request: true
```

## Queries

<LensShowcase tab="queries" />

- Each query is one row, in the order it ran. Its shape is the SQL with the values replaced by `?`; `lens:queries` groups the rows by shape.
- **N+1**: one shape run with different values from the same place is flagged, with the relation to load when Lens can tell (`Try ->with('product')`).
- **Duplicates**: identical queries, values included, that ran more than once are flagged too.
- **Failed**: a query that throws is flagged when its exception reaches Laravel's exception handler, uncaught or passed to `report()`. A query whose exception your code catches and swallows does not show.
- **Slow**: queries slower than `lens.slow_query_ms` (100 ms by default) are flagged.
- **Limit**: each tab keeps the first 50 entries of a request. The rest are counted, with their time. Raise `lens.max_entries` in `laradumps.yaml` to keep more.
- **EXPLAIN**: open a query and click **Run EXPLAIN** to see the database plan.
- Each query links to the file and line that ran it.

## HTTP client

Requests made with Laravel's `Http` client show in the **HTTP** tab, one row per call with its status, time and response. Filter by status, faked or pending calls, sort by the slowest, or copy a call as cURL. Authorization headers, tokens, passwords, cookies and API keys are replaced with `[redacted]` before they are stored.

## Outside the page

Lens also records work that has no page of its own. These records show under **Background** (and **All**) in the request list the next time Lens reads (when you open it, focus the tab or the page makes a request):

- **Artisan commands** you run, with what they did. Long-running commands (`queue:work`, `horizon`, `schedule:work`, `serve`, `octane:*`, `reverb:start`, `tinker` and similar) are left out.
- **Queued jobs** a worker runs, also when no page queued them. A job queued by a command shows under that command.
- **Requests without a page**, such as API calls, SPA requests or `curl`.
- **Failing tests**, when you add the extension below.

Lens keeps the last 100 of these records. See [Limits](#limits).

### APIs without a page

An app that only serves JSON has no page to open Lens on. Open `/_laradumps/lens/tab` instead: the tab lists the requests made without a page. Each of those responses carries an `X-LaraDumps-Lens` header with the link to the tab, opened on that request.

### Failing tests

Add the extension to `phpunit.xml`. Lens then keeps each test that fails or errors, with the queries, logs and dumps it ran. Passing tests are not stored.

```xml
<extensions>
    <bootstrap class="LaraDumps\LaraDumps\Lens\LensTests"/>
</extensions>
```

A failed test shows its message and the file and line that failed above every tab. **Needs attention** on Home lists it: click it to open the test.

Lens keeps the last 100 of these records, so on a large suite only the last 100 failures stay.

To keep the passing tests too, add the `all` parameter. Leave it off on a large suite: passing tests would push the failures out.

```xml
<extensions>
    <bootstrap class="LaraDumps\LaraDumps\Lens\LensTests">
        <parameter name="all" value="true"/>
    </bootstrap>
</extensions>
```

## Spans

Mark a part of your code to see it as a bar in the **Timeline** waterfall, next to the queries and HTTP calls it ran:

```php
use LaraDumps\LaraDumps\Lens\Lens;

$rows = Lens::span('Import CSV', fn () => $importer->run($file));

$stop = Lens::span('Build report');
// ...
$stop();
```

With a callback, `Lens::span()` returns what the callback returns. Without one, it returns a function that ends the span.

## Baseline and compare

Measure a change before you ship it.

1. Open a request of the route and click **Baseline**. Name it, for example `main`.
2. Change the code, or switch branch, and load the page again.
3. Open **Compare**: query count, shapes and time of the latest run against the baseline.
4. **Copy as Markdown** puts the report in your clipboard for an issue, a PR or an AI chat.

To remove a baseline, open it from the **Baseline** button and click **Remove**.

## From the terminal

Lens keeps what it records in `storage/framework/laradumps/lens`, so you can read it with Artisan as well:

```bash
php artisan lens:requests                      # newest first
php artisan lens:requests --issues             # N+1, failed query, error status, 50+ queries or 1 s+
php artisan lens:requests --route="GET /orders"
php artisan lens:requests --max=50             # how many to list (default 20)
php artisan lens:queries {id}                  # the queries of one request, by shape
php artisan lens:queries {id} --full           # the whole SQL of long statements
php artisan lens:queries {id} --shape=3 --explain
php artisan lens:compare "GET /orders"         # latest run against its baseline, as Markdown
php artisan lens:context {id}                  # everything recorded for one request, as one redacted Markdown report
php artisan lens:context {id} --item={item}    # the same, with one item first and in full
```

**Copy for AI**, in a request's menu and on each dump, query, log and Livewire row, copies a short summary and the `lens:context` line that loads the rest, so an AI agent with a shell can read the full report. On a Livewire row it also saves the component's state for that request (with `APP_ENV=local` only), and `lens:context` prints it redacted.

`lens:compare` exits with `2` while the latest run is worse than the baseline, so a script or CI step can stop on it. Add `--json` for JSON.

With [Laravel Boost](https://github.com/laravel/boost) installed, `php artisan boost:install` adds the `debug-using-lens` skill, which teaches your AI agent to find N+1 queries and regressions with these commands.

### Watch it live

`lens:watch` follows Lens in your terminal as requests come in, next to your server:

```bash
php artisan lens:watch
```

It opens a full screen with four tabs:

| Tab | What it shows |
|---|---|
| **Requests** | Each request with time, route, status, duration, query count and its alerts |
| **Queries** | Query shapes of the latest requests added up, the most repeated first, with the file and line that ran them |
| **Jobs** | Queued jobs with status, duration and the request that queued them |
| **Dumps** | The `ds()` calls, with the file and line |

The pane under the list shows the selected row in detail. A request is marked when it has an N+1, a failed query, a 5xx status, 50 or more queries, or took 1 s or more. A failed job is marked too.

| Key | Action |
|---|---|
| `1` to `4`, `Tab`, `←` `→` | Switch tabs |
| `↑` `↓` (or `k` `j`), `Page Up`, `Page Down` | Move through the list |
| `Enter` | On a request, open its queries. `Esc` goes back |
| `/` | Search the list. `Enter` keeps the search, `Esc` clears it |
| `p` | Show only the marked rows |
| `c` | Copy `php artisan lens:context {id}` for the selected row, so an AI agent with a shell can read the full report. It uses the terminal's clipboard (OSC 52), so it also works over SSH |
| `q`, `Ctrl+C` | Quit |

When the output is not a terminal, `lens:watch` prints one line per request instead, with the `lens:context` line for each one that has an alert. You can also ask for that:

```bash
php artisan lens:watch --lines         # one line per request
php artisan lens:watch --once          # print what is new and exit
php artisan lens:watch --interval=1000 # read every second (default 500 ms)
```

#### In `php artisan dev`

On Laravel 13, `php artisan dev` gets a `lens` tab that runs `lens:watch` in line mode, so each request shows beside your server, queue and Vite output. The tab is there only when Lens can record (`APP_DEBUG=true`, `lens.enabled` not `false`, and not in a [git worktree](/get-started/configuration#git-worktrees)). To leave it out:

```yaml
lens:
  dev_tab: false
```

`lens:watch` uses [Laravel Prompts](https://laravel.com/docs/prompts), which `laradumps/laradumps` now requires (`^0.3`).

## Shortcuts

- `Alt+Shift+L` (`Option+Shift+L` on macOS) opens and closes the drawer.
- `Ctrl+K` (`Cmd+K`) focuses the request filter.

## Settings

The gear in the panel opens **Settings**:

- **Theme** (`Appearance`): Auto (follows the system), Lens Dark, Lens Light, Slate Indigo, Warm Stone or Sixteen 98.
- **Glass** (`Appearance`): makes the panel translucent, so the page shows through it, blurred. The slider sets how much, from Off to 100%. It applies to the docked panel, not to the dedicated tab view.

  ![Lens with Glass on, the page blurred behind the panel](/lens/lens-glass.webp)

- **Panel**: dock to the bottom, flag new requests in the tab title while using the dedicated tab view, or toggle icons on tabs.
- **Visible tabs**: hides selected tabs from the top bar and Home cards (browser-saved, across ports on the same host). Requests still keep recording them — if a request has entries for a hidden tab, a **`+N hidden`** chip appears at the end of the bar so you can jump straight into it.
- **Plugins**: turns [Lens plugins](/debug/lens-plugins) (Brain, Livewire, Inertia, Permissions and your own) on or off. Reload the page once after turning on Livewire or Inertia.
- **Observers**: turns `lens.observers.*` (`queries`, `cache`, `gate`, `commands`, `scheduled_commands`, `eloquent`, `events`, `views`, `notifications`, `request`, `history`, `profiler`) on or off. Both are saved in `laradumps.yaml` and apply from the next request.

## Limits

Lens keeps its work small so a page stays fast:

- Each tab keeps up to 50 items per request, and a request keeps up to 300 in total, so a burst of queries cannot push dumps or logs out. When a tab is over its limit, the tab says how many were left out.
- A payload larger than 256 KB is shortened and marked with a **truncated** badge.
- A page stops recording at 2 MB, and the drawer says so.
- Records live until 10 minutes after the last request of their page. The store holds up to 10 MB; past that, the oldest pages go first.
- While the drawer is open, Lens reads new records every 5 seconds.
- **History**, once turned on, keeps every request in `storage/framework/laradumps/lens/history.ndjson` for 7 days and up to 16 MB; past that it drops the oldest half. A search shows the newest 200 matches. **Clear history** in the tab deletes the file.

## Cookies

Lens sets cookies on your local host, only while `APP_DEBUG=true` and Lens is on:

| Cookie | Lifetime | Purpose |
|---|---|---|
| `laradumps_lens_browser` | 1 year | Identifies your browser. |

Lens also keeps small cookies for its own state, such as `laradumps_lens_off` (paused) and `laradumps_lens_mute` (muted tabs). Responses carry a `Server-Timing` header with the time spent in Laravel and in Lens, which you can read in your browser's network tab. Nothing leaves your machine.

## Plugins

Brain, Livewire and Inertia come as [Lens plugins](/debug/lens-plugins): on by default, active only when their package is installed. `php artisan lens:install` turns them on and off, and a package can ship its own plugin.

## Custom screens (Adapter)

Packages and applications can add their own dynamic tabs to Lens without rebuilding the frontend. Lens renders `kv`, `table`, `timeline` and `tree` blocks automatically, with search filtering and expandable row details.

### Push data during a request

```php
use LaraDumps\LaraDumps\Lens\Lens;

Lens::screen('billing', label: 'Billing', icon: 'credit-card')
    ->kv([
        'Customer' => $user->email,
        'Plan' => 'Enterprise',
    ], 'Account')
    ->row(
        cells: ['invoice.paid', '$49.00'],
        detail: $invoicePayload,
        badge: 'success',
        duration: 12.4,
        columns: ['Event', 'Amount'],
    );
```

Available blocks on `LensScreen`:

- `kv(array $items, ?string $title = null)`: key-value pairs (objects/arrays render as expandable trees).
- `table(string $title, array $columns, array $rows)` / `row(...)`: searchable table with optional `badge` (`info`, `success`, `warning`, `error`), `duration` (ms) and clickable `detail`.
- `timeline(string $title, array $entries)`: chronological list with `label`, `tag`, `badge`, `ms` and `detail`.
- `dump(string $title, mixed $value)`: renders any value with the dump tree.
- `live(string $title, string $event, ?string $path = null, array $columns = [], ?string $request = null)`: a block the drawer fills from a browser event while it is open, for values that only exist in the page (timers, players, client state). Lens listens to `$event` on `window`, reads `event.detail` at `$path`, and shows a list as a table or an object as key/value rows. When `$request` is set, Lens dispatches that event every second so the page can answer. A column can be a label or `['label' => 'Time', 'format' => 'duration']` (`duration` for seconds, `datetime`).

```php
$screen->live('Time on page', 'tracker-data-update', 'trackers', [
    'timeSpentSeconds' => ['label' => 'Time', 'format' => 'duration'],
    'url' => 'URL',
], request: 'get-tracker-data');
```

The page answers with `window.dispatchEvent(new CustomEvent('tracker-data-update', { detail: { trackers: [...] } }))`. Request handlers (`get-tracker-data`) only fire while the Lens drawer or tab is open and visible, and must be read-only (never mutate host app state). Live blocks need the drawer in the page: a popped-out window does not receive page events.

### Register an adapter in a ServiceProvider

For reusable packages, implement `LaraDumps\LaraDumps\Lens\LensScreenAdapter` (or pass a closure) to `Lens::extend()`. It runs once per recorded request:

```php
use LaraDumps\LaraDumps\Lens\{Lens, LensScreen, LensScreenAdapter};

class InertiaAdapter implements LensScreenAdapter
{
    public function id(): string
    {
        return 'inertia';
    }

    public function build(LensScreen $screen): void
    {
        $screen->label('Inertia')->icon('layers')
            ->kv(['Component' => 'Checkout/Show'])
            ->dump('Props', ['cart' => 3]);
    }
}

Lens::extend('inertia', InertiaAdapter::class);
```

An adapter runs after the response is ready. `$screen->request()` and `$screen->response()` return them (`null` for jobs, commands and tests), and a closure gets them as its second and third arguments:

```php
use Illuminate\Http\Request;
use LaraDumps\LaraDumps\Lens\{Lens, LensScreen};
use Symfony\Component\HttpFoundation\Response;

Lens::extend('response', function (LensScreen $screen, ?Request $request, ?Response $response) {
    if ($request === null || $response === null) {
        return;
    }

    $screen->label('Response')->kv([
        'Route' => $request->route()?->getName(),
        'Status' => $response->getStatusCode(),
        'Type' => $response->headers->get('Content-Type'),
    ]);
});
```
