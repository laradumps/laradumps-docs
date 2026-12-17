# Introduction

<div class="ld-scopes">
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope is-brand">LaraDumps Lens</span>
  <span class="ld-scope">PHP 8.3+</span>
  <span class="ld-scope">Laravel</span>
</div>

LaraDumps sends debug dumps, SQL queries, logs, mail, jobs, Livewire components, Inertia visits, and Brain workflows to a dedicated desktop app and an in-browser Lens drawer — without stopping your application.

Replace `dd()` with `ds()` and keep your page rendering normally.

<DumpPreview code="ds($user->only('id', 'name'));" file="UserController.php:24" type="dump" />

## Why `ds()` instead of `dd()`

| | `dd()` / `var_dump()` | `ds()` |
|---|---|---|
| Page response | Stops execution or breaks JSON/HTML | Renders normally |
| Output location | Mixed into HTML or terminal | Dedicated Desktop App + LaraDumps Lens |
| Loops & requests | Exits on first hit | Captures every iteration |
| Structure & SQL | Plain dump text | Searchable tree, copy as PHP, `EXPLAIN` |

## Two ways to inspect

- **[LaraDumps Lens](/debug/lens):** Zero-config drawer inside your local Laravel pages (`Alt+Shift+L`). Shows 18 request tabs including Dumps, Queries with N+1 and `EXPLAIN`, Timeline, Livewire components, Inertia visits, Brain workflows, Auth, Cache, and Artisan commands.
- **[The Desktop App](/get-started/the-app):** Receives dumps from Laravel, Core PHP, JavaScript, Go, Docker, WSL, and SSH tunnels. Includes multiple screens, Xdebug step debugging, the `xhprof` flame-graph profiler, and a built-in MCP server for AI coding agents.

## Community & Credits

- Article: [Free open-source debugging tool — Amit Merchant](https://www.amitmerchant.com/free-open-source-alternative-spatie-ray/)

LaraDumps is open source and inspired by [Spatie Ray](https://github.com/spatie/ray). Created by [Luan Freitas](https://github.com/luanfreitasdev), logo by [Vitor S. Rodrigues](https://github.com/vs0uz4).
