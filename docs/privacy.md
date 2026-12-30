# Privacy Policy

<div class="ld-scopes">
  <span class="ld-scope is-brand">100% Local</span>
  <span class="ld-scope">Zero Telemetry</span>
</div>

Last updated: December 2026

This policy covers the LaraDumps Desktop App (including Store distributions) and LaraDumps Lens.

## Summary

- LaraDumps runs locally on your machine without an account.
- It collects zero telemetry, analytics, or advertising identifiers.
- Every dump, query, log, and profile stays on your computer, unless you connect an [AI client](#ai-clients) that reads them.

## What the app processes

LaraDumps receives debug payloads sent by your local applications over `127.0.0.1:9191` (`/v5/ingest`). Window state, shortcuts, editor preferences, and project paths are stored locally on your machine and never transmitted externally.

## Network access

- The Desktop App listens locally for incoming payloads from your projects and optional SSH tunnels you initiate.
- Store builds receive updates through the operating system store; GitHub builds may check GitHub Releases for newer versions.
- External documentation or GitHub links open in your default browser.

## LaraDumps Lens

LaraDumps Lens executes inside your local Laravel application only when `APP_DEBUG=true` on allowed hosts. It sets a local cookie that identifies your browser (`laradumps_lens_browser`), keeps small cookies for its own state, adds a `Server-Timing` header, and stores request traces inside your local `storage/` directory.

## AI clients

The desktop app has a local [MCP server](/debug/mcp-server), on by default, that lets AI clients such as Claude Code, Cursor and OpenCode read what LaraDumps recorded. It listens on `127.0.0.1` only. LaraDumps does not contact any AI service itself.

If you connect an AI client, it can read your dumps, logs, profiles and the requests Lens recorded, including their queries. An AI agent that runs the `php artisan lens:*` commands in your project reads the same Lens records. What the client reads may be sent to the AI provider you use, under that provider's privacy policy.

Values whose key name looks sensitive, such as `password`, `token`, `secret`, `cookie` or `authorization`, are replaced with `[redacted]` first. Other values are not hidden, for example a name or an e-mail address in a dump, or a secret dumped without a key.

To stop access through MCP, turn the server off in **Settings → MCP Server**.

## Contact

Questions? Open an issue at [`github.com/laradumps/app`](https://github.com/laradumps/app/issues).
