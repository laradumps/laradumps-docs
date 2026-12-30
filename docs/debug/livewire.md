# Livewire & Volt

<div class="ld-scopes">
  <span class="ld-scope is-brand">LaraDumps Lens</span>
  <span class="ld-scope">Livewire 3 / 4</span>
  <span class="ld-scope">Volt</span>
</div>

Inspect every Livewire and Volt component rendered on the current page from the **Livewire** tab inside [LaraDumps Lens](/debug/lens).

<LensShowcase tab="livewire" />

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
- **Live DOM outline:** Hover over a component in the tree to highlight its bounding box on the actual page.

## Component tree

The tab lists the Livewire components on the page as a tree, nested the way they are in the page. Each component shows its last action (`mount`, `update`, `call`) and how many times it ran; a dot marks the components updated by the latest request.

Click a component to open its drawer: its current state and every request that touched it, with the calls and dispatched events of each. Press <kbd>Esc</kbd> or × to close it. Filter the tree by name with the search field.

![The Livewire tab with the component tree and a component's drawer](/lens/lens-livewire-tree.webp)

## Livewire 3

On Livewire 3 the tab shows the component tree, the outline on the page, the state each component loaded with and, in the drawer, its current state. It does not record what happens after that: the calls, changed properties and dispatched events of each update need Livewire 4.

::: info Upgrading from v4?
The legacy `#[Ds]` PHP attribute for Livewire 3 was removed in v5. Use the **Livewire** tab instead, which is on by default, or call `ds($this->state)` directly inside lifecycle hooks.
:::
