# Laravel & Blade

<div class="ld-scopes">
  <span class="ld-scope is-brand">Laravel</span>
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope">LaraDumps Lens</span>
</div>

These helpers need a Laravel app with the [LaraDumps Laravel package](/get-started/installation) installed.

## Routes

List your routes in a [table](/debug/php). Pass strings to skip routes whose URI contains them.

```php
ds()->routes();
ds()->routes('horizon', 'telescope');
```

## Eloquent models

Show a model's attributes and relationships. You can pass several models.

```php
ds()->model(User::first());
```

## Macros and Blade

Chain `ds()` on strings, collections and query builders. Each returns the original value, so the chain keeps working.

```php
Str::of('Hello')->append(' World')->ds();

collect(['hello', 'world'])
    ->ds('original input')
    ->map(fn ($string) => ucfirst($string))
    ->ds('capitalized');

User::query()->where('name', 'Luan')->ds()->get();
```

In Blade, use the `@ds()` directive:

```blade
@ds('Hello World')
```

## Table and Markdown

`table()` takes a model or any iterable, and an optional name. The app adds a search bar. `markdown()` renders Markdown as HTML.

```php
ds()->table(User::all(['id', 'name', 'email']), 'my users');

ds()->markdown('# hello world!');
```

## Observers

Observers dump Laravel events for you. Turn one on with its toggle in your project settings in the app, or in `laradumps.yaml`.

| Observer | `laradumps.yaml` key | Scoped methods |
|---|---|---|
| Queries | `app.observers.queries` | `User::query()->ds()` for single builders |
| Jobs | `app.observers.jobs` | None |
| Mail | `app.observers.mail` | `ds()->mailable($mailable)` for single mailables |
| HTTP Client | `app.observers.http` | None |
| Brain | `app.observers.brain` | See [Brain Workflows](/debug/brain) |
| Logs | `app.observers.logs` (on by default) | None |
| Profiler | `app.observers.profiler` | `startProfile()`, `stopProfile()`. See [Profiler](/debug/profiler) |

Observer dumps are buffered and sent together at the end of each HTTP request, job, or command (and flush every 100 dumps or 250 ms during busy runs). Your own `ds()` calls are sent right away.

Queries, slow queries, jobs, mail, HTTP client requests, and Brain workflows are also captured automatically in [LaraDumps Lens](/debug/lens) whenever `lens.enabled` is `true` — even if their `app.observers.*` switches are off. Gates, Cache, Artisan commands, Livewire, Eloquent models, Events, Views, Notifications, and Requests live in `lens.observers.*`.

To see the SQL of one query builder in the app, chain `ds()` on it:

```php
User::query()->where('id', 20)->ds()->get();
```

To hide queries from Lens, publish the config file and add patterns.

```bash
php artisan vendor:publish --tag=laradumps-config
```

```php
// config/laradumps.php
return [
    'queries' => [
        'ignore_sql_patterns' => [
            'select name from `flights`',
        ],
        'ignore_routes_patterns' => [
            'horizon/*',
            'telescope/*',
        ],
    ],
];
```

- `ignore_sql_patterns`: skips queries whose SQL contains the text. `*` works as a wildcard. Matching is case-insensitive.
- `ignore_routes_patterns`: skips queries run while serving a request whose path matches. `*` works as a wildcard, and the pattern must match the whole path.

## Logs

With `app.observers.logs` on (the default), `Log` entries appear in the app, with the request, the executed queries and, for exceptions, a code snippet. [Laravel Context](https://laravel.com/docs/context) is included.

```php
Log::info('Order shipped', ['order_id' => 42]);
Log::error('Payment failed', ['order_id' => 42]);
```

Choose which levels to receive under `app.observers.logs` in `laradumps.yaml`. All are `true` except `alert`.

```yaml
app:
  observers:
    logs:
      enabled: true
      error: true
      alert: false
      vendor: true
      deprecated_message: true
      boost_info: false
```

- `vendor`: only messages that contain "vendor".
- `deprecated_message`: only messages that contain "deprecated".
- `boost_info`: Laravel Boost browser logs, hidden by default.

## Mail

Preview a `Mailable` with its recipients and rendered HTML.

```php
ds()->mailable(new \App\Mail\OrderShipped());
```

Every mail your app sends shows in the **Mail** tab of [Lens](/debug/lens).

## Context

Dump [Laravel Context](https://laravel.com/docs/context), or only the keys you pass.

```php
Context::set('key', 'value');

ds()->withContext();
ds()->withContext('key');
```

The app shows it when **Show context** is on in its settings. To attach context to every dump, set `extra.context: true` in `laradumps.yaml`.

## Next step

Debug [Livewire](/debug/livewire) components.
