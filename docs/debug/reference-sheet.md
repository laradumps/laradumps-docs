# Cheat Sheet

<div class="ld-scopes">
  <span class="ld-scope is-brand">PHP</span>
  <span class="ld-scope">Laravel</span>
  <span class="ld-scope">Artisan</span>
  <span class="ld-scope">Pest</span>
</div>

Every helper and method, with a link to the page that explains it.

## PHP

| Call | Description | Details |
|---|---|---|
| `ds($a, $b)` | Dump one or more values | [Dump](/debug/php#dump) |
| `ds($a)->die()` | Dump and stop execution | [Dump and die](/debug/php#dump-and-die) |
| `dsd($a)` | Alias for dump and die | [Dump and die](/debug/php#dump-and-die) |
| `ds()->pause()` | Wait until you press Continue in the app | [Pause](/debug/php#pause) |
| `ds($a)->trace()`, `ds()->trace()` | Show who called this line | [Trace](/debug/php#trace) |
| `dsq($a)` | Dump without bringing the app forward | [Quiet dump](/debug/php#quiet-dump) |
| `->label('Name')` | Name the dump | [Label](/debug/php#label) |
| `->toScreen('name')` | Send to a screen | [Screens](/debug/php#screens) |
| `->s('name')` | Alias for `toScreen()` | [Screens](/debug/php#screens) |
| `->toScreenWindow('name')` | Send to a screen in a new window | [Screens](/debug/php#screens) |
| `->w('name')` | Alias for `toScreenWindow()` | [Screens](/debug/php#screens) |
| `ds()->clear()` | Clear all screens | [Clear screens](/debug/php#clear-screens) |
| `->info()` / `->blue()` | Blue tag | [Color tag](/debug/php#color-tag) |
| `->success()` / `->green()` | Green tag | [Color tag](/debug/php#color-tag) |
| `->danger()` / `->red()` | Red tag | [Color tag](/debug/php#color-tag) |
| `->warning()` / `->orange()` | Orange tag | [Color tag](/debug/php#color-tag) |
| `->dark()` / `->black()` | Black tag | [Color tag](/debug/php#color-tag) |
| `->color('red')` | Tag with a color by name | [Color tag](/debug/php#color-tag) |
| `ds()->time('ref')`, `ds()->stopTime('ref')` | Measure execution time | [Time](/debug/php#time) |
| `ds()->table($data, 'name')` | Show data in a searchable table | [Table](/debug/php#table) |
| `->isJson()` | Validate and format a JSON string | [JSON](/debug/php#json) |
| `->raw()` | Show a JSON string as plain text | [JSON](/debug/php#json) |
| `->contains('text', caseSensitive: false, wholeWord: false)` | Check if the dump contains a string; result shows under the dump | [Contains](/debug/php#contains) |
| `ds()->phpinfo()` | Show PHP settings | [PHPInfo](/debug/php#phpinfo) |
| `ds()->benchmark(...$closures)` | Time closures and flag the fastest | [Benchmark](/debug/php#benchmark) |

## Laravel

| Call | Description | Details |
|---|---|---|
| `ds()->routes()` | Show routes in a table | [Routes](/debug/laravel#routes) |
| `ds()->model($user)` | Show a model's attributes and relationships | [Eloquent models](/debug/laravel#eloquent-models) |
| `str('Hello')->ds()` | Dump a `Stringable` and keep chaining | [Macros and Blade](/debug/laravel#macros-and-blade) |
| `collect($items)->ds()` | Dump a collection and keep chaining | [Macros and Blade](/debug/laravel#macros-and-blade) |
| `User::query()->ds()` | Dump an Eloquent builder's query | [Macros and Blade](/debug/laravel#macros-and-blade) |
| `@ds($var)` | Dump from a Blade view | [Macros and Blade](/debug/laravel#macros-and-blade) |
| `ds()->markdown('# Hello')` | Render markdown as HTML | [Table and Markdown](/debug/laravel#table-and-markdown) |
| `ds()->mailable(new TestMail())` | Show mail details and an HTML preview | [Mail](/debug/laravel#mail) |
| `ds($value)->withContext('key')` | Show Laravel Context, optionally filtered by key | [Context](/debug/laravel#context) |
| `ds()->startProfile('label')`, `ds()->stopProfile()` | Start and stop a profile | [Profiler](/debug/profiler) |
| `ds()->profile($callback, 'label')` | Profile a closure and return its result | [Profile a block](/debug/profiler#profile-a-block) |
| `ds()->measure($name, $callback, $type, $metadata)` | Measure a closure inside a profile | [Name your own spans](/debug/profiler#name-your-own-spans) |
| `ds()->flushProfile()`, `ds()->captureProfileForTermination()` | Send or finalize the current profile data | [Advanced](/debug/profiler#advanced) |

## Artisan

| Command | Description | Details |
|---|---|---|
| `php artisan ds:init` | Create `laradumps.yaml` | [Installation](/get-started/installation) |
| `php artisan ds:check` | Check project connection and environment | [Installation](/get-started/installation) |
| `php artisan lens:requests` | List requests captured by LaraDumps Lens | [LaraDumps Lens](/debug/lens) |
| `php artisan lens:queries` | Inspect SQL shapes and run `EXPLAIN` | [LaraDumps Lens](/debug/lens) |
| `php artisan lens:compare` | Diff latest run against saved baseline | [LaraDumps Lens](/debug/lens) |
| `php artisan lens:watch` | Follow requests, queries, jobs and dumps live in the terminal | [LaraDumps Lens](/debug/lens#watch-it-live) |

## Pest

| Call | Description | Details |
|---|---|---|
| `expect($value)->ds()` | Dump an expectation value | [Expectations](/debug/pest#expectations) |
| `$response->ds()` | Dump a test response | [Test responses](/debug/pest#test-responses) |
