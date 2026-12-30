# Quick Start

<div class="ld-scopes">
  <span class="ld-scope is-brand">Laravel</span>
  <span class="ld-scope is-brand">LaraDumps Lens</span>
  <span class="ld-scope">Core PHP</span>
</div>

Send your first dump, inspect the request inside LaraDumps Lens, and watch Livewire or Brain in under two minutes.

## 1. Send your first dump

Add `ds()` anywhere in your PHP code:

```php{2}
Route::get('/', function () {
    ds('Home page accessed!');
    return view('welcome');
});
```

Open the page in your browser. The app stays running and LaraDumps receives the dump immediately.

<DumpPreview code="ds('Home page accessed!');" file="routes/web.php:2" type="dump" output="(string) Home page accessed!" />

::: tip
`ds` stands for **d**ump**s** — one key away from `dd()`. To halt execution like `dd()`, call `dsd($value)` or chain `->die()`.
:::

## 2. Open LaraDumps Lens

In Laravel projects, LaraDumps automatically injects a lightweight pill into local pages whenever `APP_DEBUG=true` on `localhost`, `127.0.0.1`, `.test`, or `.localhost` hosts. List any other host, such as `shop.local`, under [`lens.hosts`](/debug/lens#when-it-shows).

Click the pill — or press `Alt+Shift+L` (`Option+Shift+L` on macOS) — to open the Lens drawer on that page:

- **Home & Timeline:** Overall duration, memory peak, `Server-Timing`, and status.
- **Queries:** Every SQL statement on that request, duplicate N+1 badges, and one-click `EXPLAIN`.
- **Dumps:** Every `ds()` payload triggered while building that response.

See [LaraDumps Lens](/debug/lens) for every tab, keyboard shortcuts, and Artisan commands.

## 3. Watch Livewire and Brain (optional)

Livewire and Brain are on by default when their package is installed. Set a key to `false` in `laradumps.yaml` to turn it off:

```yaml
app:
  observers:
    queries: false   # Desktop App: SQL queries
    brain: true      # Desktop App: Brain Workflows & Actions

lens:
  observers:
    livewire: true   # LaraDumps Lens: Livewire & Volt components
```

- Inspect live component trees and DOM outlines in [Livewire & Volt](/debug/livewire).
- Trace Workflows and Actions in [Brain Workflows](/debug/brain).

## Next step

Explore all [PHP Helpers](/debug/php) or browse the full [Cheat Sheet](/debug/reference-sheet).
