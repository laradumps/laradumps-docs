# Updating

<div class="ld-scopes">
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope">Composer</span>
</div>

Keep both the Desktop App and the Composer package on the same major version (`v5`) so `/v5/ingest` payloads stay aligned.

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

== Upgrading from v4 to v5
```bash
composer require laradumps/laradumps:^5 --dev -W
```

Then run `vendor/bin/laradumps migrate` or see the full [Upgrade Guide](/news-coverage/upgrade-guide).
:::
