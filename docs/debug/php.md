# PHP Helpers

<div class="ld-scopes">
  <span class="ld-scope is-brand">Core PHP</span>
  <span class="ld-scope">Laravel</span>
  <span class="ld-scope">Desktop App</span>
</div>

These tools are framework agnostic and work in any PHP project. For framework-specific tools, see [Laravel](/debug/laravel) and [Livewire](/debug/livewire). For tests, see [Pest](/debug/pest).

## Dump

Pass one or more values to `ds()`. Execution continues.

<<< @/../runtime/examples/dump.php

<RuntimeOutput name="dump" />

## Dump and die

`ds()->die()` or `dsd()` dumps, then stops execution. Both work like `dd()`.

```php
ds($order)->die();
dsd($order);
```

## Pause

`ds()->pause()` stops the code at that line until you press **Continue** on the card in the app. Dumps sent before it show while the code waits, so you can look at the state, then go on.

```php
ds($cart);
ds()->pause();      // waits up to 5 minutes
ds()->pause(60);    // waits up to 60 seconds
```

The code also goes on when the timeout passes (1 hour at most) or when the app is closed or stops answering, so a forgotten pause never holds a request. It never pauses in tests, and only the app on your machine can pause.

A web request that waits counts against your server's timeouts (PHP-FPM, Nginx, a queue worker's `--timeout`), so keep pauses for local debugging.

## Trace

`trace()` shows how your code reached a line: every call that led to it, newest first.

Chain it to a dump to see who called it. The dump gets a **Called from** row, and a click opens the whole path.

```php
ds($discount)->trace();
```

Call it alone when you only want the path.

```php
ds()->trace();
```

Calls from your project show the code around the line. Calls from `vendor` show only the file and line, folded into one row. Click a file to open it in your editor.

Repeated dumps are grouped only when they came through the same path, so in a loop you see each different caller.

`trace()` keeps the latest 200 calls and needs app and packages from the same LaraDumps release: an older app ignores `ds()->trace()`.

## Quiet dump

By default the app stays where it is when a dump arrives. If you set `ui.raise_app: true` (see [App behavior](/get-started/configuration#ui-payload-limits-ui)), the app comes to the front on every dump, and `dsq()` dumps without bringing it forward.

```php
foreach ($products as $product) {
    dsq('Checking product #' . $product['id']); // app stays in the background

    if ($product['price'] < 0) {
        ds('Invalid price in product #' . $product['id']); // app comes to the front
    }
}
```

`dsq()` has an effect only when `ui.raise_app` is `true`.

## Label

`label()` names a dump so you can find it among similar ones.

<<< @/../runtime/examples/label.php

<RuntimeOutput name="label" />

Chained modifiers travel with the dump: `ds($user)->label('User')->danger()->toScreen('auth')` sends one dump. A dump you keep in a variable is sent when the variable goes away. Call `flush()` to send it right away; modifiers after that update the dump already in the app:

```php
$dump = ds($order)->label('Order');
$dump->flush(); // sent now
// ...
$dump->danger();
```

## Screens

`toScreen()` and its alias `s()` send a dump to a named screen. Screens group related dumps.

<<< @/../runtime/examples/screens.php

The `checkout` screen, with the last two dumps:

<RuntimeOutput name="screens" />

Each dump type has a default screen (logs go to Logs, jobs to Jobs). Call `toScreen()` only to pick another one.

`toScreenWindow()` and its alias `w()` open the screen in a new window.

```php
ds($payment)->toScreenWindow('payments');
ds($payment)->w('payments');
```

## Clear screens

`clear()` removes all previous dumps from all screens.

```php
ds()->clear();
```

To clear one screen, open it in the app and click **Clear screen** (the trash button), or press `⌘L` (`Ctrl+L` on Windows and Linux). Closing the tab also turns off its observer.

## Color tag

Mark a dump with a color. Each color has an alias.

| Method | Alias | Color |
|---|---|---|
| `info()` | `blue()` | Blue |
| `success()` | `green()` | Green |
| `danger()` | `red()` | Red |
| `warning()` | `orange()` | Orange |
| `dark()` | `black()` | Black |

<<< @/../runtime/examples/color.php

<RuntimeOutput name="color" />

When `ui.color_in_screen` is `true` in `laradumps.yaml`, `info()`, `success()`, `danger()` and `warning()` send the dump to a screen of the same name instead.

## Time

Wrap code in `time()` and `stopTime()`. Use the same reference string in both.

<<< @/../runtime/examples/time.php

<RuntimeOutput name="time" />

## Table

`table()` shows data in a table with a search bar. It takes an iterable or object, and an optional name.

<<< @/../runtime/examples/table.php

<RuntimeOutput name="table" />

## JSON

`isJson()` validates a string and shows it as formatted JSON. Use it for API and front-end payloads.

<<< @/../runtime/examples/json.php

<RuntimeOutput name="json" />

`raw()` shows a JSON string as plain text, exactly as you passed it, instead of in the JSON viewer. Use it to read or copy a query.

```php
ds($json)->raw();
```

It works on strings that hold a JSON object or array. Call it before `isJson()` or `contains()`; after them it does nothing.

## Contains

`contains()` checks whether a string appears in the dump. Use it on long strings. The result shows under the dump: a green dot when the text is found, a red one when it is not.

<<< @/../runtime/examples/contains.php

<RuntimeOutput name="contains" />

Both options default to `false`:

<<< @/../runtime/examples/contains-options.php

<RuntimeOutput name="contains-options" />

## PHPInfo

`phpinfo()` shows the current PHP settings in a [table](#table).

```php
ds()->phpinfo();
```

## Benchmark

`benchmark()` runs closures and dumps the start time, end time, total time and result of each. The fastest closure is flagged. Pass closures as arguments or as an array.

<<< @/../runtime/examples/benchmark.php

<RuntimeOutput name="benchmark" />

Use array keys as labels:

```php
ds()->benchmark([
    'Query' => fn () => User::all(),
    'Cache' => fn () => Cache::get('users'),
]);
```

`benchmark()` returns the instance, so you can chain it with other tools:

```php
ds()->benchmark($first, $second)->table($users, 'users');
```

## Grouped dumps

With `ui.grouped_dumps: true` in `laradumps.yaml`, `ds($a, $b)` sends all arguments as one dump instead of one dump per argument.

## Next step

See the [Laravel tools](/debug/laravel), or scan the [reference sheet](/debug/reference-sheet).
