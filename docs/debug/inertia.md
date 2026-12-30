# Inertia

[Inertia](https://inertiajs.com) 2 page visits show in the **Inertia** tab of [Lens](/debug/lens). It is a [Lens plugin](/debug/lens-plugins), on by default when `inertiajs/inertia-laravel` is installed. Turn it off in `laradumps.yaml`:

```yaml
lens:
  observers:
    inertia: false
```

The plugin runs in the browser. Lens adds a small script to pages that carry an Inertia page object and reads each visit as Inertia applies it, with no extra PHP work per request. Reload the page once after turning it on.

The tab shows the page's components as a tree (see [Component tree](#component-tree)). Click the page component, marked `page`, to list its visits, newest first:

- **Kind**: `load` (the first page), `visit`, `partial` (a reload with `only` or `except`) or `prefetch`. A visit that failed shows `error` (validation errors), `invalid` (a response that is not Inertia), `exception` or `cancelled` instead.
- **Method, component and URL**, with the `only` and `except` keys of a partial reload.
- **HTTP status, time and size** of the page props.

Open a row to see:

- **Validation errors** the visit returned.
- **Changed**: the props that differ from the last visit to the same component.
- **Props** with their size, largest first, and the full page props (pages over 100 KB show sizes only).
- **Deferred and merge** props, the visit flags (`preserveState`, `preserveScroll`, `replace`, `async`, `encryptHistory`, `clearHistory`) and the asset version.

The page component lists every visit of the page, and each visit is linked to the request that served it. When Lens finds no Vue or React tree, the tab shows the visits as a list instead: pick a request in the request list to see only its visit.

## Component tree

The tree is read from Vue 3 or React in the browser. The page component is marked `page` with the number of its visits.

Hover a component to outline it on the page. Click it to open its drawer: the page component shows its visits, the others show their props and state. Press <kbd>Esc</kbd> or × to close it.

![The Inertia tab with the component tree and the page's visits](/lens/lens-inertia-tree.png)
