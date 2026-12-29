# Updating

<div class="ld-scopes">
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope">Composer</span>
</div>

Keep the Desktop App (`v5`), `laradumps/laradumps` (`^6`), and `laradumps/laradumps-core` (`^5`) aligned so `/v5/ingest` payloads stay compatible.

## Update the Desktop App

Until v5.0.0 ships, download the newest v5 build (`v5.0.0-beta.rc.1` or later) from [GitHub Releases](https://github.com/laradumps/app/releases) and install it over the old one, as in [Installation](/get-started/installation). Homebrew still ships v4. The Snap updates itself; to move it from v4 to v5, run `sudo snap refresh laradumps --candidate`.

## Update the PHP package

:::tabs
== Minor / patch update
```bash
composer update laradumps/laradumps
```

== Upgrading to Desktop App v5
```bash
composer require laradumps/laradumps:6.x-dev laradumps/laradumps-core:5.x-dev --dev -W
```

Until v5.0.0 ships, the packages come from their development branches; after that, this becomes `composer require laradumps/laradumps:^6 --dev -W`.

Then run `vendor/bin/laradumps migrate` or see the full [Upgrade Guide](/news-coverage/upgrade-guide).
:::
