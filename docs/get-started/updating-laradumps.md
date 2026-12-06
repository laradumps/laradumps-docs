# Updating

<div class="ld-scopes">
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope">Composer</span>
</div>

Keep the Desktop App (`v5`), `laradumps/laradumps` (`^6`), and `laradumps/laradumps-core` (`^5`) aligned so `/v5/ingest` payloads stay compatible.

## Update the Desktop App

Download the latest release from [GitHub Releases](https://github.com/laradumps/app/releases/latest) or upgrade via Homebrew on macOS:

```bash
brew upgrade --cask laradumps/app/laradumps
```

## Update the PHP package

:::tabs
== Minor / patch update
```bash
composer update laradumps/laradumps
```

== Upgrading to Desktop App v5
```bash
composer require laradumps/laradumps:^6 --dev -W
```

Then run `vendor/bin/laradumps migrate` or see the full [Upgrade Guide](/news-coverage/upgrade-guide).
:::
