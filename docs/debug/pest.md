# Pest

<div class="ld-scopes">
  <span class="ld-scope is-brand">Pest</span>
  <span class="ld-scope">PHPUnit</span>
  <span class="ld-scope">LaraDumps Lens</span>
</div>

LaraDumps adds `ds()` to Pest expectations and test responses.

## Enable in tests

Dumps are off while tests run. Turn on **Enabled in testing** in the app's project settings, or set it in `laradumps.yaml`:

```yaml
app:
  in_testing: true
```

## Failing tests in Lens

[Lens](/debug/lens#failing-tests) can keep each failing test with the queries, logs and dumps it ran. Add the extension to `phpunit.xml`:

```xml
<extensions>
    <bootstrap class="LaraDumps\LaraDumps\Lens\LensTests"/>
</extensions>
```

A failed test shows its message and the line that failed. Passing tests are not stored; add `<parameter name="all" value="true"/>` inside `bootstrap` to keep the passing tests too. Leave it off on a large suite: Lens keeps the last 100 records.

## Expectations

Chain `ds()` in an expectation to dump its value. The dump is labeled `Pest Expectation`.

```php{3}
test('calculates the total', function () {
    expect(Order::total($items))
        ->ds()
        ->toBe(150);
});
```

## Test responses

Chain `ds()` on a test response to dump its status, headers, data and exceptions. The dump is labeled `Test Response`.

```php{4}
test('shows the order', function () {
    livewire(ShowOrder::class)
        ->call('refresh')
        ->ds()
        ->assertSeeInOrder(['Order #1', 'Paid']);
});
```

## Architecture test

Production code should not contain debug calls. Use Pest [architecture testing](https://pestphp.com/docs/arch-testing) to fail when they appear.

```php
arch('does not use debug functions')
    ->expect(['ds', 'dsd', 'dsq', 'dd', 'ddd', 'dump', 'die', 'var_dump', 'sleep', 'exit'])
    ->not->toBeUsed();
```
