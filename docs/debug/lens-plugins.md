# Lens plugins

A plugin adds what [Lens](/debug/lens) records for one package. It runs only when that package is installed and its key in `laradumps.yaml` is on, so a project without the package pays nothing for it.

## Official plugins

LaraDumps ships four plugins. Brain, Livewire and Inertia are on by default; Permissions is off until you turn it on. Brain, Livewire and Inertia wake up only when their package is in `composer.lock`:

| Plugin | Package | Key | Shows |
|---|---|---|---|
| Brain | [`r2luna/brain`](https://github.com/r2luna/brain) | `app.observers.brain` | **Brain** tab: the workflows, actions and tasks a request ran, with their payloads. See [Brain Workflows](/debug/brain) |
| Livewire | [`livewire/livewire`](https://livewire.laravel.com) | `lens.observers.livewire` | **Livewire** tab: components, state, changes and calls. See [Livewire & Volt](/debug/livewire) |
| Inertia | [`inertiajs/inertia-laravel`](https://inertiajs.com) | `lens.observers.inertia` | **Inertia** tab: page visits, props, changes and validation errors. See [Inertia](/debug/inertia) |
| Permissions | any Laravel app | `lens.observers.permissions` | **Permissions** tab: denied gate and policy checks, and the roles and permissions of the signed-in user |

The Livewire and Inertia plugins run in the browser: each adds a small script to the pages that use its package and reads them there, without extra PHP work per request. Brain, Livewire or Inertia count as on when their key is missing from `laradumps.yaml`.

```yaml
app:
  observers:
    brain: true
lens:
  observers:
    livewire: true
    inertia: true
```

::: info
When `laradumps.yaml` moves to format 4, `app.observers.brain` and `lens.observers.livewire` are set to `true`, even when they were `false` in your file. A missing `lens.observers.inertia` counts as `true`. Turn one off again with `php artisan lens:install` or by setting its key to `false`.
:::

## Gallery

### Brain

Every workflow, action and task of the request, in order, with its payload. Needs [`r2luna/brain`](https://github.com/r2luna/brain). On by default.

```bash
php artisan lens:install --plugins=brain,livewire
```

### Livewire

Each component on the page: its state, what changed and which methods ran, read in the browser. Needs `livewire/livewire`; changes and methods need Livewire 4. On by default. See [Livewire and Volt](/debug/livewire).

```bash
php artisan lens:install --plugins=brain,livewire
```

### Permissions

- **Denied ability**: each gate, policy or `can()` check that said no, with its arguments and the message of a `Response::deny()`. Every check, allowed or not, shows in the Auth tab when `lens.observers.gate` is on.
- **Signed in**: the user, the guard and, with [`spatie/laravel-permission`](https://spatie.be/docs/laravel-permission), the roles and direct permissions the request already loaded. The plugin runs no query of its own, so a relation the request did not load is not shown.

```bash
php artisan lens:install --plugins=brain,livewire,permissions
```

### Community plugins

Plugins from other authors carry the [`laradumps-lens-plugin`](https://packagist.org/search/?tags=laradumps-lens-plugin) keyword on Packagist. Install one with `--dev`, then turn it on with `lens:install`:

```bash
composer require acme/lens-environment --dev
php artisan lens:install --plugins=brain,livewire,environment
```

To start your own, read [Write a plugin](#write-a-plugin) below.

## Turn plugins on and off

```bash
php artisan lens:install                       # pick from a list
php artisan lens:install --plugins=livewire    # only Livewire on, every other plugin off
php artisan lens:install --plugins=            # every plugin off
php artisan lens:install --list                # id, package, status and key of each plugin
php artisan lens:install --list --json         # the same, plus the Lens API version, as JSON
```

`--plugins` takes a comma-separated list of ids. The plugins you list are turned on and the others are turned off. Without `--plugins`, the command asks. With `--no-interaction` it keeps the official plugins as they are and turns on the other plugins whose package is installed.

`php artisan ds:init` offers to run `lens:install` at the end, and the desktop app asks the same question when it sets up a project. Changes apply from the next request; reload the page once after turning on Livewire or Inertia.

## Write a plugin

A plugin is a class that implements `LaraDumps\LaraDumps\Lens\LensPlugin`. Its `register()` runs once, after every service provider has booted, and only while the plugin is active. Use it to add a [custom screen](/debug/lens#custom-screens-adapter) or to listen to your package's events:

```php
use LaraDumps\LaraDumps\Lens\{Lens, LensPlugin, LensScreen};

final class BillingPlugin implements LensPlugin
{
    public function id(): string
    {
        return 'billing';
    }

    public function label(): string
    {
        return 'Billing';
    }

    public function detects(): array
    {
        return ['acme/billing'];
    }

    public function register(): void
    {
        Lens::extend('billing', function (LensScreen $screen) {
            $screen->label('Billing')->icon('layers')
                ->kv(['Plan' => 'pro']);
        });
    }
}
```

List the class in `extra.laradumps.lens` of your package's `composer.json`. LaraDumps reads that key from every installed package, so you need no service provider:

```json
"extra": {
    "laradumps": {
        "lens": ["Acme\\LensInertia\\InertiaPlugin"]
    }
}
```

The list also takes a `LensScreenAdapter` class, which always runs. LaraDumps keeps the list in `bootstrap/cache/laradumps-lens.php` and reads `installed.json` again only after Composer changes it.

In an app, or a package that already has a service provider, register it in `boot()` instead:

```php
use LaraDumps\LaraDumps\Lens\Lens;

public function boot(): void
{
    if (class_exists(Lens::class)) {
        Lens::plugin(new BillingPlugin());
    }
}
```

Then turn it on, with `php artisan lens:install --plugins=livewire,inertia,billing` or in `laradumps.yaml`:

```yaml
lens:
  observers:
    billing: true
```

The rules:

- `id()` is the plugin's key: lowercase letters, digits, `-` and `_` only. It becomes `lens.observers.<id>`. `brain`, `livewire`, `inertia` and `permissions` are taken.
- `detects()` lists Composer packages. The plugin runs when any of them is installed. Return `[]` to run in every project.
- A plugin you write is off until its key is `true`.
- Keep `register()` cheap: it runs on every boot of the app. Check for optional classes with `class_exists()` before you use them.
- While Lens builds a screen, `$_ENV` and `env()` return nothing. `getenv()` still answers, so do not use it in a plugin. Values that look like secrets are masked as `[env]`.

### Lens API version

Lens has an API version, `Lens::API_VERSION` (now `1`). A plugin that depends on it implements `LaraDumps\LaraDumps\Lens\LensVersionedPlugin` and returns the versions it supports:

```php
use LaraDumps\LaraDumps\Lens\{LensPlugin, LensVersionedPlugin};

final class BillingPlugin implements LensPlugin, LensVersionedPlugin
{
    public function apiVersion(): string
    {
        return '>=1 <2';
    }

    // ...
}
```

Use `>=`, `>`, `<=`, `<` and `=` with whole numbers, separated by spaces. A plugin outside the range does not run, and `php artisan lens:install --list --json` says which version it needs.
