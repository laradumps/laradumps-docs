# PHP Helpers

<div class="ld-scopes">
  <span class="ld-scope is-brand">Core PHP</span>
  <span class="ld-scope">Laravel</span>
  <span class="ld-scope">Desktop App</span>
</div>

These tools are framework agnostic and work in any PHP project. For framework-specific tools, see [Laravel](/debug/laravel) and [Livewire](/debug/livewire). For tests, see [Pest](/debug/pest).

## Dump

Pass one or more values to `ds()`. Execution continues.

```php
$name    = 'Taylor';
$country = ['code' => 'US', 'name' => 'United States'];

ds($name);
ds($name, $country);
```

<DumpPreview code="ds($name, $country);" file="routes/web.php:5" type="dump" :output="'(string) Taylor\n\narray:2 [\n  &quot;code&quot; => &quot;US&quot;\n  &quot;name&quot; => &quot;United States&quot;\n]'" />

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

The code also goes on when the timeout passes (1 hour at most) or when the app is closed or stops answering, so a forgotten pause never holds a request. It never pauses in tests, and only the app on your machine can pause: dumps sent to LaraDumps Cloud do not.

A web request that waits counts against your server's timeouts (PHP-FPM, Nginx, a queue worker's `--timeout`), so keep pauses for local debugging.

## Quiet dump

By default the app stays where it is when a dump arrives. If you set `ui.raise_app: true` (see [App behavior](/get-started/configuration#app-behavior)), the app comes to the front on every dump, and `dsq()` dumps without bringing it forward.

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

```php
ds($creator)->label('Creator of LaraDumps');
ds($other)->label('Creator of Laravel');
```

Chained modifiers travel with the dump: `ds($user)->label('User')->danger()->toScreen('auth')` sends one dump. Calling a modifier on a dump you kept in a variable updates the dump already in the app:

```php
$dump = ds($order)->label('Order');
// ...
$dump->danger();
```

## Screens

`toScreen()` and its alias `s()` send a dump to a named screen. Screens group related dumps.

```php
ds('Default screen');
ds('Checkout')->toScreen('checkout');
ds('Checkout')->s('checkout');
```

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

To clear one screen, click the `×` on its tab in the app.

## Color tag

Mark a dump with a color. Each color has an alias.

| Method | Alias | Color |
|---|---|---|
| `info()` | `blue()` | Blue |
| `success()` | `green()` | Green |
| `danger()` | `red()` | Red |
| `warning()` | `orange()` | Orange |
| `dark()` | `black()` | Black |

```php
ds('Payment received')->success();
ds('Payment failed')->danger();
```

When `ui.color_in_screen` is `true` in `laradumps.yaml`, `info()`, `success()`, `danger()` and `warning()` send the dump to a screen of the same name instead.

## Time

Wrap code in `time()` and `stopTime()`. Use the same reference string in both.

```php
ds()->time('import');

foreach ($rows as $row) {
    // ...
}

ds()->stopTime('import');
```

## Table

`table()` shows data in a table with a search bar. It takes an iterable or object, and an optional name.

```php
$users = [
    ['id' => 1, 'name' => 'David', 'email' => 'david@example.com'],
    ['id' => 2, 'name' => 'Julia', 'email' => 'julia@example.com'],
];

ds()->table($users, 'users');
```

## JSON

`isJson()` validates a string and shows it as formatted JSON. Use it for API and front-end payloads.

```php
ds($response->body())->isJson();  // valid: formatted
ds('{"name: Luan}')->isJson();    // invalid: reported as invalid
```

## Contains

`contains()` checks whether a string appears in the dump. Use it on long strings. The result shows under the dump: a green dot when the text is found, a red one when it is not.

```php
$html = '<select><option>Choice 1</option><option>Choice 3</option></select>';

ds($html)->contains('Choice 3')->label('Should contain');
ds($html)->contains('Choice 29')->label('Should not contain');
```

Both options default to `false`:

```php
$json = '{"name":"Mariana","country":"Brazil"}';

ds($json)->contains('brazil', caseSensitive: true); // no match
ds($json)->contains('Maria', wholeWord: true);      // no match
```

## PHPInfo

`phpinfo()` shows the current PHP settings in a [table](#table).

```php
ds()->phpinfo();
```

## Benchmark

`benchmark()` runs closures and dumps the start time, end time, total time and result of each. The fastest closure is flagged. Pass closures as arguments or as an array.

```php
ds()->benchmark(
    function () {
        sleep(2);
        return 'First';
    },
    function () {
        sleep(1);
        return 'Second';
    }
);
```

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
