# Livewire & Volt

<div class="ld-scopes">
  <span class="ld-scope is-brand">Browser Lens</span>
  <span class="ld-scope">Livewire 3 / 4</span>
  <span class="ld-scope">Volt</span>
</div>

Inspect every Livewire and Volt component rendered on the current page from the **Livewire** tab inside [Browser Lens](/debug/lens).

<LensShowcase tab="livewire" :allow-switch="false" />

## Enable the observer

Livewire is a [Lens plugin](/debug/lens-plugins): on by default when `livewire/livewire` is installed. Turn it off in `laradumps.yaml`:

```yaml
lens:
  observers:
    livewire: false
```

## What you see in Lens

- **Mounted components:** Class name, component ID, and hydrate/render timing.
- **Public properties:** Current state values inspected without adding extra `ds()` calls.
- **Updates & dispatched events:** Subsequent Livewire network round-trips update the drawer incrementally.
- **Live DOM outline:** Hover over a component row in Lens to highlight its bounding box on the actual page.

::: info Upgrading from v4?
The legacy `#[Ds]` PHP attribute for Livewire 3 was removed in v5. Enable `lens.observers.livewire: true` instead, or call `ds($this->state)` directly inside lifecycle hooks.
:::
