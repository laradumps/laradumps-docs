# Profiler

<div class="ld-scopes">
  <span class="ld-scope is-brand">PHP</span>
  <span class="ld-scope">Laravel</span>
  <span class="ld-scope">Desktop App</span>
</div>

See where a request or a block of code spends its time. The app shows each profile in three views:

- **Timeline**: every span in order (controller, queries, Eloquent, views, events, cache, HTTP, jobs).
- **Hotspots**: the slowest spans and functions first.
- **Flame**: the call tree as a flame graph.

Laravel only.

## Profile a block

```php
$orders = ds()->profile(fn () => Order::with('items')->get(), 'Load orders');
```

`profile()` returns what the closure returns. Or start and stop it yourself:

```php
ds()->startProfile('Checkout');

// ...

ds()->stopProfile();
```

## Profile every request

```yaml
app:
  observers:
    profiler:
      enabled: true
      auto_middleware: true
```

Each HTTP request is sent as one profile, labeled with its method and path. The data is built after the response is sent, so the page is not slowed by it.

## Name your own spans

Inside a profile, wrap code in `measure()` to see it as its own span:

```php
ds()->measure('Price rules', fn () => $cart->applyRules());
```

`measure($name, $callback, $type = 'app', $metadata = [])` returns what the callback returns. Outside a profile it only runs the callback.

## Function times (xhprof)

With the [xhprof](https://pecl.php.net/package/xhprof) extension loaded, profiles also show how long each function of your app took.

```bash
pecl install xhprof
```

Set `app.observers.profiler.xhprof: false` to skip it.

## Settings

| Key | Default | Meaning |
|---|---|---|
| `app.observers.profiler.enabled` | `false` | Turn the profiler observer on. |
| `app.observers.profiler.auto_middleware` | `false` | Profile every HTTP request. |
| `app.observers.profiler.max_entries` | `300` | Most spans kept per profile. |
| `app.observers.profiler.xhprof` | `true` | Use xhprof when it is loaded. |
| `app.observers.profiler.capture.*` | `true` | Span types to record: `app`, `events`, `queries`, `eloquent`, `views`, `controller`, `http`, `cache`, `jobs`, `method`. |

AI agents can read profiles through the [MCP server](/debug/mcp-server).

## Advanced

- `ds()->captureProfileForTermination()` closes the timing now and leaves the payload to be built later, for example in a terminable middleware.
- `ds()->flushProfile()` builds and sends the profile closed by `captureProfileForTermination()`. It does nothing while a profile is still running.
