# Installation

<div class="ld-scopes">
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope">Laravel</span>
  <span class="ld-scope">Core PHP</span>
</div>

Install the desktop app on your machine, add the PHP package to your project, and run the init command.

## 1. Install the Desktop App

::: warning Release candidate
LaraDumps v5 is a release candidate. Homebrew still installs v4, so download the v5 build from GitHub until v5.0.0 ships. On Linux you can also use the Snap.
:::

Download the newest v5 build (`v5.0.0-beta.rc.1` or later) for your system from [GitHub Releases](https://github.com/laradumps/app/releases). It uses the same port (`9191`) as v4, so quit the v4 app first.

:::tabs
== macOS
Download the `.dmg` (`arm64` for Apple Silicon, the other one for Intel) and drag LaraDumps to Applications. The app is not signed with an Apple certificate, so macOS blocks the first launch. To allow it:

1. Open LaraDumps once and close the warning.
2. Open **System Settings** → **Privacy & Security** and click **Open Anyway** next to LaraDumps.
3. Confirm when macOS asks again.

You only do this on the first install. Updates from inside the app are not blocked.

== Linux
Download the `.AppImage`, make it executable and run it:

```bash
chmod +x LaraDumps-*.AppImage
./LaraDumps-*.AppImage
```

`.deb` and `.rpm` packages are on the same page:

```bash
sudo apt install ./laradumps_*_amd64.deb
sudo dnf install ./laradumps-*.x86_64.rpm
```

Or use the Snap, where v5 is in the `candidate` channel until v5.0.0 ships:

```bash
sudo snap install laradumps --candidate
```

The Snap opens projects inside your home folder only.

The AppImage and the Snap update themselves. With a `.deb` or `.rpm`, the app opens the releases page when a new version is out.

== Windows
Download and run `LaraDumps-Setup-*.exe`. If SmartScreen stops it, choose **More info** → **Run anyway**.
:::

## 2. Install in your project

:::tabs
== Laravel
Install LaraDumps as a dev dependency:

```bash
composer require laradumps/laradumps:6.x-dev laradumps/laradumps-core:5.x-dev --dev -W
```

Until v5.0.0 ships, both packages come from their development branches. After that, this becomes `composer require laradumps/laradumps:^6 --dev`.

Generate `laradumps.yaml` in your project root:

```bash
php artisan ds:init
```

With Laravel Sail or Docker, dumps already reach the app through `app.fallback_host` (`host.docker.internal`). Pass the project folder on your machine, so `Open in editor` links open your local files:

```bash
./vendor/bin/sail artisan ds:init "$(pwd)"
```

== Core PHP
For plain PHP or non-Laravel frameworks, install `laradumps-core`:

```bash
composer require laradumps/laradumps-core:5.x-dev --dev -W
```

Generate `laradumps.yaml`:

```bash
vendor/bin/laradumps init
```

== JavaScript & Go
LaraDumps v5 also receives dumps from JavaScript/TypeScript (`laradumps-js`) and Go (`laradumps-go`) via `POST /v5/ingest`. See [JS & Go SDKs](/debug/js-and-go).
:::

::: details Composer cannot find `6.x-dev` or `5.x-dev`?
Packagist can take a while to serve new branches. Point Composer at the GitHub repositories and run the command again:

```bash
composer config repositories.laradumps vcs https://github.com/laradumps/laradumps
composer config repositories.laradumps-core vcs https://github.com/laradumps/laradumps-core
```
:::

## 3. Verify the setup

:::tabs
== Laravel
Check `laradumps.yaml`, the connection to the desktop app and Lens:

```bash
php artisan ds:check
```

== Core PHP
Send a dump and look for it in the desktop app:

```bash
php -r "require 'vendor/autoload.php'; ds('Hello from LaraDumps');"
```
:::

::: tip
Keep `laradumps.yaml` in version control if you share settings across the team, or copy `laradumps.yaml` per machine. If `app.token` is generated for custom servers, keep secrets out of public repositories.
:::

## Next step

Send your first dump and open LaraDumps Lens in [Quick Start](/get-started/quick-start).
