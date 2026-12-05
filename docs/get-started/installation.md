# Installation

<div class="ld-scopes">
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope">Laravel</span>
  <span class="ld-scope">Core PHP</span>
</div>

Install the desktop app on your machine, add the PHP package to your project, and run the init command.

## 1. Install the Desktop App

Download the desktop app from the [latest release](https://github.com/laradumps/app/releases/latest) or install it with your package manager.

:::tabs
== macOS
Install via Homebrew or download the `.dmg` for Apple Silicon or Intel:

```bash
brew install --cask laradumps/app/laradumps
```

== Linux
Install via Snap or download the `.AppImage` from GitHub releases:

```bash
sudo snap install laradumps
```

== Windows
Download and run the `.exe` installer from the [latest release](https://github.com/laradumps/app/releases/latest).
:::

## 2. Install in your project

:::tabs
== Laravel
Install LaraDumps as a dev dependency:

```bash
composer require laradumps/laradumps --dev
```

Generate `laradumps.yaml` in your project root:

```bash
php artisan ds:init
```

If you use Laravel Sail or Docker, pass `host.docker.internal` or `127.0.0.1` as the host when prompted. Inside the desktop app settings, set the **Project Path** so `Open in editor` links jump straight to your local files.

== Core PHP
For plain PHP or non-Laravel frameworks, install `laradumps-core`:

```bash
composer require laradumps/laradumps-core --dev
```

Generate `laradumps.yaml`:

```bash
vendor/bin/laradumps init
```

== JavaScript & Go
LaraDumps v5 also receives dumps from JavaScript/TypeScript (`laradumps-js`) and Go (`laradumps-go`) via `POST /v5/ingest`. See [JS & Go SDKs](/debug/js-and-go).
:::

## 3. Verify the setup

Run the built-in health check to confirm your PHP environment and `laradumps.yaml` are valid:

```bash
vendor/bin/laradumps check
```

::: tip
Keep `laradumps.yaml` in version control if you share settings across the team, or copy `laradumps.yaml` per machine. If `app.token` is generated for custom servers, keep secrets out of public repositories.
:::

## Next step

Send your first dump and open Browser Lens in [Quick Start](/get-started/quick-start).
