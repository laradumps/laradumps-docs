# Upgrade guide

## From version 4

Version 5 of the Desktop App changes how packages talk to it. Upgrade the app and the Composer packages together: `laradumps/laradumps:^6` and `laradumps/laradumps-core:^5` target Desktop App v5 (`/v5/ingest`), and will not work with Desktop App v4.

### 1. Update the desktop app

Install the latest [desktop app](/get-started/installation) first. See [Updating LaraDumps](/get-started/updating-laradumps).

### 2. Update the packages

:::tabs
== Laravel
```bash
composer require laradumps/laradumps:6.x-dev laradumps/laradumps-core:5.x-dev --dev -W
```

== PHP agnostic
```bash
composer require laradumps/laradumps-core:5.x-dev --dev -W
```
:::

Until v5.0.0 ships, the packages come from their development branches. After that, use `laradumps/laradumps:^6` and `laradumps/laradumps-core:^5`.

A plain `composer update` keeps your existing major constraint in `composer.json`. Use `require` above to move to `^6` (Laravel) or `^5` (Core PHP).

If the app is still on version 4, the package writes this line to the PHP error log once per app version, and the dumps are not shown:

```
LaraDumps: the desktop app is older than this package (no /v5/ingest). Update the app to see dumps.
```

### 3. Server token (Docker, VMs, other hosts)

The app now asks for a token from any client that is not on the same machine. Projects that run on your machine do not need it.

Nothing to do for Docker, Sail and WSL2: the app and the package both start with the token `123456`, and the package sends it even when `laradumps.yaml` has no `app.token`. That default works only from this machine and its containers.

Homestead, other VMs and other computers need your own token. Regenerate it in the app (Settings → Integrations → Server token) and set it in `laradumps.yaml`:

```yaml
app:
  token: 3f9c… # Settings → Integrations → Server token
```

With a wrong token, the app rejects the request and shows the IP that was rejected. See [Configuration](/get-started/configuration#connection-project-app-project).

### 4. Let `laradumps.yaml` move to format 4

`laradumps.yaml` has a new layout (`version: 4`). The package rewrites your file on the first dump, and the app does it when it opens the project. To do it yourself:

```bash
vendor/bin/laradumps migrate
```

The old file stays as `laradumps.yaml.bak` and is added to `.gitignore`. The new file has no comments, and the command lists every key it dropped. `slow_queries.threshold_in_ms` is copied to `lens.slow_query_ms`.

The app's v4 history (queries, jobs, mail) is not migrated into Lens: Lens starts empty and records new requests.

### 5. Check your code for the changes below

Most projects only call `ds()` and need no code change. Read on if you call `toScreen()` with two arguments, build your own payloads, or use other clients.

## Breaking changes in version 5

### `laradumps.yaml` format 4

Settings are grouped into `app`, `project`, `ui` and `lens`, and some keys were renamed (`app.primary_host` is now `app.host`, `config.sleep` is now `ui.sleep`, and so on). What Laravel sends to the app lives in `app.observers`, next to what Lens records in `lens.observers`. Old files are migrated for you. If you set keys by hand or in scripts, see the [full key mapping](/get-started/configuration#migrating-from-format-1-or-2).

### Observers that moved to Lens

The gate, cache, Artisan command, scheduled command and Livewire observers no longer send to the app. Their keys move to `lens.observers.*` when `laradumps.yaml` is migrated, off by default, except Livewire, which is a [Lens plugin](/debug/lens-plugins) and is turned on. Gates (**Auth** tab), cache (**Cache** tab), commands and scheduled commands (**Artisan** tab) and Livewire show in [Lens](/debug/lens).

These helpers are removed: `gateOn()`, `gateOff()`, `cacheOn()`, `cacheOff()`, `commandsOn()`, `commandsOff()`, `scheduledCommandOn()`, `scheduledCommandOff()`. Calling one is now a fatal error (undefined method), so search your code for them and remove the calls. Turn the matching `lens.observers.*` key on in `laradumps.yaml` instead:

```yaml
lens:
  observers:
    gate: true
    cache: true
    commands: true
    scheduled_commands: true
```

### Queries, jobs, mail, HTTP and Brain observers

[LaraDumps Lens](/debug/lens) now captures queries, slow queries, jobs, mail and HTTP client calls automatically per request when `lens.enabled` is `true`, and Brain workflows while `app.observers.brain` is `true` too (the default). If you also want them streamed to the Desktop App, enable them under `app.observers.*` (`queries`, `jobs`, `mail`, `http`, `brain`) in `laradumps.yaml` or in the app, in **+ Tab** beside the tabs (**Views** on Linux).

These imperative helpers are removed: `queriesOn()`, `queriesOff()`, `httpOn()`, `httpOff()`. Calling one throws an undefined method error, so remove those calls from application code. `User::query()->ds()` still sends an individual builder's SQL straight to the app.

Legacy MCP tools `get_queries`, `get_problematic_queries`, `get_jobs`, `get_mails`, `get_mail`, `get_brains`, `clear_jobs`, `clear_mails` and the `optimize_latest_query` prompt were replaced by the [MCP tools](/debug/mcp-server#lens) `lens_requests` and `lens_request`, and by the Lens commands (`php artisan lens:requests`, `php artisan lens:queries`, `php artisan lens:compare`).

### `raiseIn` removed from `toScreen()`

`toScreen()` takes only the screen name.

```php
// Before
ds($order)->toScreen('orders', 2);

// After
ds($order)->toScreen('orders');
```

### Label, color and screen go with the dump

`label()`, `color()` and `toScreen()` chained on `ds()` are now part of the same dump. Before, each one sent its own request.

```php
ds($order)->label('Order')->danger()->toScreen('orders'); // one dump, one request
```

A dump you keep in a variable is sent when the variable goes away, so later `ds()` calls can arrive first. Call `flush()` to send it right away. Changes after that update the dump already in the app:

```php
$dump = ds($order);
$dump->flush(); // sent now
// ...
$dump->danger(); // updates the dump already in the app
```

### Default screens come from the app

Each dump type has a default screen (logs go to Logs, jobs to Jobs, and so on). That default now lives in the app, not in the package. Call `toScreen()` only when you want a different screen.

### Removed classes

These classes are gone from `laradumps/laradumps-core`:

- `LaraDumps\LaraDumpsCore\Payloads\Screen`
- `LaraDumps\LaraDumpsCore\Payloads\Label`
- `LaraDumps\LaraDumpsCore\Actions\IdeHandle`
- `LaraDumps\LaraDumpsCore\Payloads\LabelPayload`
- `LaraDumps\LaraDumpsCore\Payloads\ColorPayload`
- `LaraDumps\LaraDumpsCore\Payloads\ScreenPayload`
- `LaraDumps\LaraDumpsCore\Payloads\TableV2Payload`
- `LaraDumps\LaraDumpsCore\Payloads\PhpInfoPayload`
- `LaraDumps\LaraDumpsCore\Actions\Dumper`: use `LaraDumps\LaraDumpsCore\Actions\WireEncoder::encode()` (it replaces `tree()` and `dump()`)
- `LaraDumps\LaraDumpsCore\Actions\ConvertArrayToPhpSyntax`
- `LaraDumps\LaraDumpsCore\Actions\Table`

Use `->label()`, `->color()` and `->toScreen()` on `ds()` instead. The file and line of each dump are sent by the package; there is nothing to build by hand.

### Custom payloads

Update custom payloads to the v5 API. If you send your own `Payload` subclass with `ds()->send()`:

- `content()` is the body of the dump. Return an array.
- `toScreen()` is now `screen(): ?string`. Return `null` to use the default screen of the type.
- `withLabel()` is now `label(): ?string`. Return `null` for no label.
- `type()` must be a type the app knows. Unknown types are rejected.
- `screen()` and `label()` are optional now: drop them if they returned the defaults.
- `setDumpId()`, `setOriginalContent()`, `getOriginalContent()` and `ideHandle()` are gone.
- `parseFrame()` and `setFrame()` use `LaraDumps\LaraDumpsCore\Support\Frame` instead of `Spatie\Backtrace\Frame`. If you passed a Spatie `Frame` to `setFrame()`, pass an array with `file` and `line`. `parseFrame()` takes the list from `Frame::ofApp(appBasePath())` instead of a Spatie `Backtrace`, and the `Frame` it returns has `file`, `line`, `class` and `function`.
- LaraDumps no longer installs `spatie/backtrace`. If your own code uses it, add it to your `composer.json`.

```php
// Before
class OrderPayload extends Payload
{
    public function type(): string { return 'table'; }

    public function content(): array { /* ... */ }

    public function toScreen(): array|Screen { return new Screen('orders'); }

    public function withLabel(): array|Label { return new Label('Order'); }
}

// After
class OrderPayload extends Payload
{
    public function type(): string { return 'table'; }

    public function content(): array { /* ... */ }

    public function screen(): ?string { return 'orders'; }

    public function label(): ?string { return 'Order'; }
}
```

If you set the file and line of a payload yourself:

```php
// Before
$payload->setFrame($spatieFrame);

// After
$payload->setFrame(['file' => $spatieFrame->file, 'line' => $spatieFrame->lineNumber]);
```

### Lens

Lens is new. Its **Cache**, **Artisan** and **Auth** tabs replace the old cache, command and gate observers. Each stays off until you turn on `lens.observers.cache`, `lens.observers.commands` (and `scheduled_commands`) or `lens.observers.gate`. See [Lens](/debug/lens#turn-on-everything).

### For tools that read or send payloads

Only matters if you call the app from your own code, read raw payloads, or use another client.

- Packages send to `POST /v5/ingest` on port `9191`. The old `/api/dumps` answers `426` and the app shows a notice to update `laradumps/laradumps` to `6.x` or `laradumps/laradumps-core` to `5.x`.
- `ds()` values are sent as a structured tree, not Symfony VarDumper HTML. The app can still copy a value as PHP.
- The `table_v2` type is gone. HTTP and benchmark rows have their own types.
- **Clients on v4:** Packages on `/v5/ingest` replace the legacy `/api/dumps` endpoint. Update [laradumps-js](https://github.com/laradumps/laradumps-js) and [laradumps-go](https://github.com/laradumps/laradumps-go) to their latest v5-compatible releases so they send to `/v5/ingest`.

## From version 2

Update the Composer dependency for your setup.

:::tabs
== Laravel
```bash
composer require laradumps/laradumps --dev -W
```

== PHP agnostic
```bash
composer require laradumps/laradumps-core --dev -W
```
:::

Then install the latest [desktop app](/get-started/installation).
