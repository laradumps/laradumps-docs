# JavaScript & Go SDKs

<div class="ld-scopes">
  <span class="ld-scope is-brand">JavaScript / TypeScript</span>
  <span class="ld-scope is-brand">Go</span>
  <span class="ld-scope">Desktop App</span>
</div>

Both official client libraries talk directly to the LaraDumps v5 desktop app on `http://127.0.0.1:9191/v5/ingest` (with automatic fallback for legacy `/api/dumps`).

## JavaScript & TypeScript (`laradumps-js`)

Works in the browser, Node.js, Vite, React, and React Native.

:::tabs
== Install
```bash
npm install -D @laradumps/laradumps-js
```
== Basic Usage
```ts
import { ds } from '@laradumps/laradumps-js';

ds('Hello from Node or the browser');
ds({ id: 42, status: 'paid' }).label('Order').info();
ds('Something went wrong').danger();
```
== CDN (Browser)
```html
<script src="https://unpkg.com/@laradumps/laradumps-js"></script>
<script>
  ds('Ready in browser');
</script>
```
:::

For React/React Native and Vite plugin setup options, see the [laradumps-js repository](https://github.com/laradumps/laradumps-js).

## Go (`laradumps-go`)

Install the Go SDK into your module:

```bash
go get github.com/laradumps/laradumps-go
```

```go
package main

import "github.com/laradumps/laradumps-go/ds"

func main() {
    ds.Ds("Order created", map[string]any{
        "id":    42,
        "total": 199.90,
    })

    ds.Label("SQL check").Ds("SELECT * FROM orders")
    ds.Table(users, "Users")
}
```

Use standard Go build tags (`//go:build dev`) around debug calls so production builds strip them completely. See the [laradumps-go repository](https://github.com/laradumps/laradumps-go) for full client options.
