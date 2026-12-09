# Lens plugins

A plugin adds what [Lens](/debug/lens) records for one package. It runs only when that package is installed and its key in `laradumps.yaml` is on, so a project without the package pays nothing for it.

## Official plugins

LaraDumps ships two plugins. Both are on by default and wake up only when their package is in `composer.lock`:

| Plugin | Package | Key | Shows |
|---|---|---|---|
| Brain | [`r2luna/brain`](https://github.com/r2luna/brain) | `app.observers.brain` | **Brain** tab: the workflows, actions and tasks a request ran, with their payloads. See [Brain Workflows](/debug/brain) |
| Livewire | [`livewire/livewire`](https://livewire.laravel.com) | `lens.observers.livewire` | **Livewire** tab: components, state, changes and calls. See [Livewire & Volt](/debug/livewire) |

The Livewire plugin runs in the browser: it adds a small script to pages that contain a Livewire component and reads them there, without extra PHP work per request.

```yaml
app:
  observers:
    brain: true
lens:
  observers:
    livewire: true
```

::: info
When `laradumps.yaml` moves to format 4, both keys are set to `true`, even when they were `false` in your file. Turn one off again with `php artisan lens:install` or by setting its key to `false`.
:::

## Turn plugins on and off

```bash
php artisan lens:install                       # pick from a list
php artisan lens:install --plugins=livewire    # only Livewire on, every other plugin off
php artisan lens:install --plugins=            # every plugin off
php artisan lens:install --list                # id, package, status and key of each plugin
php artisan lens:install --list --json         # the same, plus the Lens API version, as JSON
```

`--plugins` takes a comma-separated list of ids. The plugins you list are turned on and the others are turned off. Without `--plugins`, the command asks. With `--no-interaction` it keeps the official plugins as they are and turns on the other plugins whose package is installed.

`php artisan ds:init` offers to run `lens:install` at the end, and the desktop app asks the same question when it sets up a project. Changes apply from the next request; reload the page once after turning on Livewire.

## Write a plugin

A plugin is a class that implements `LaraDumps\LaraDumps\Lens\LensPlugin`. Its `register()` runs once, after every service provider has booted, and only while the plugin is active. Use it to add a [custom screen](/debug/lens#custom-screens-adapter) or to listen to your package's events:

```php
use LaraDumps\LaraDumps\Lens\{Lens, LensPlugin, LensScreen};

final class InertiaPlugin implements LensPlugin
{
    public function id(): string
    {
        return 'inertia';
    }

    public function label(): string
    {
        return 'Inertia';
    }

    public function detects(): array
    {
        return ['inertiajs/inertia-laravel'];
    }

    public function register(): void
    {
        Lens::extend('inertia', function (LensScreen $screen) {
            $screen->label('Inertia')->icon('layers')
                ->kv(['Component' => 'Checkout/Show']);
        });
    }
}
```

Register it in the `boot()` method of a service provider:

```php
use LaraDumps\LaraDumps\Lens\Lens;

public function boot(): void
{
    if (class_exists(Lens::class)) {
        Lens::plugin(new InertiaPlugin());
    }
}
```

Then turn it on, with `php artisan lens:install --plugins=livewire,inertia` or in `laradumps.yaml`:

```yaml
lens:
  observers:
    inertia: true
```

The rules:

- `id()` is the plugin's key: lowercase letters, digits, `-` and `_` only. It becomes `lens.observers.<id>`. `brain` and `livewire` are taken.
- `detects()` lists Composer packages. The plugin runs when any of them is installed. Return `[]` to run in every project.
- A plugin you write is off until its key is `true`.
- Keep `register()` cheap: it runs on every boot of the app. Check for optional classes with `class_exists()` before you use them.
- Lens never reads `.env`, `$_ENV`, `getenv()` or `env()` while it builds a screen, whatever the plugin does. Values that look like secrets are masked as `[env]`.

### Lens API version

Lens has an API version, `Lens::API_VERSION` (now `1`). A plugin that depends on it implements `LaraDumps\LaraDumps\Lens\LensVersionedPlugin` and returns the versions it supports:

```php
use LaraDumps\LaraDumps\Lens\{LensPlugin, LensVersionedPlugin};

final class InertiaPlugin implements LensPlugin, LensVersionedPlugin
{
    public function apiVersion(): string
    {
        return '>=1 <2';
    }

    // ...
}
```

Use `>=`, `>`, `<=`, `<` and `=` with whole numbers, separated by spaces. A plugin outside the range does not run, and `lens:install --list` says which version it needs.
