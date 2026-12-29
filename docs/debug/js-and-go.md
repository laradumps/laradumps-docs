# JS & Go SDKs

LaraDumps also takes dumps from JavaScript and Go. Both clients post to the desktop app (v5 or later) at `http://127.0.0.1:9191`, the same address the PHP package uses.

::: warning Install the beta
The app v5 needs the beta of each client, as in the commands below. Without it, npm and Go install the client of the v4 app, and the app v5 refuses its dumps.
:::

## JavaScript

### Install

In the browser, add the script to your page:

```html
<script src="https://cdn.jsdelivr.net/npm/laradumps-js@beta/dist/laradumps.min.js"></script>
```

With Node.js, React, React Native or Vite, install the package:

::: code-group

```shell [npm]
npm install -D laradumps-js@beta
```

```shell [yarn]
yarn add -D laradumps-js@beta
```

:::

Import it once, for example in your Vite `bootstrap.js`. The import also registers `ds()` globally:

```js
import { ds } from 'laradumps-js'
```

### Usage

<<< @/../runtime/examples/js/usage.js

The Home screen, newest first. The third dump is on the `orders` screen:

<RuntimeOutput name="js-usage" />

Objects and JSON strings show as JSON. A dump takes the color methods (`info`, `success`, `warning`, `danger`, `red`, `blue`, `green`, `orange`, `dark`), `label()`, `toScreen()`, `isJson()`, `contains()`, and `time()` / `stopTime()` for a timer. `ds().clear()` clears the app screen, and `dsd()` dumps and then throws to stop the code.

### Configure

Pages served from `localhost`, `*.test` or `*.localhost` need no token. From another machine or a container, call `configure()` with the app's server token (Settings → Integrations):

```js
import { configure } from 'laradumps-js'

configure({ host: 'host.docker.internal', port: 9191, token: 'your-app-token' })
```

| option | default | what |
|---|---|---|
| `host` | `127.0.0.1` | app host; from Docker use `host.docker.internal` |
| `port` | `9191` | app port |
| `token` | empty | the app's server token |
| `application_path` | empty | project root sent with each dump |
| `workdir`, `wsl_config` | empty | path mapping for containers and WSL |
| `auto_invoke_app` | `false` | bring the app to the front on each dump |

Requests go out one at a time, in the order of the calls, so `ds(user).label('user').red()` always reaches the app after its dump. A failed request is logged to the console and never throws in your code. An app older than v5 gets one warning in the console and shows no dumps.

## Go

### Install

```shell
go get github.com/laradumps/laradumps-go@v0.3.0-beta.3
```

### Usage

<<< @/../runtime/examples/go/main.go

The Home screen, newest first. The struct is on the `users` screen:

<RuntimeOutput name="go-main" />

Maps, slices, arrays and structs show as JSON. A dump takes `Label`, `Screen`, `Color` and the color methods (`Info`, `Success`, `Warning`, `Danger`, `Red`, `Blue`, `Green`, `Orange`, `Black`). `ds.TableWithName` and `ds.TablePairs` name a table or send key/value pairs.

`Contains` and `IsJson` check the dump in the app, like `contains()` and `isJson()` in PHP:

```go
ds.Ds(body).Contains("order_id", false, false).IsJson()
```

The two flags are case sensitive and whole word. Time a block with a label:

```go
ds.Time("import")
importOrders()
ds.StopTime("import")
```

::: tip
`ds.Dsd` is gone since `v0.3.0-beta.1`: a dump never stops your program. Call `os.Exit` or `panic` yourself after `ds.Ds` if you need to.
:::

### Configure

Set environment variables, or call `ds.Configure` once at startup:

| variable | default | what |
|---|---|---|
| `LARADUMPS_HOST` | `http://127.0.0.1:9191` | app address; from Docker use `http://host.docker.internal:9191` |
| `LARADUMPS_FALLBACK_HOST` | `http://host.docker.internal:9191` | tried when `LARADUMPS_HOST` does not answer; once it answers, the client stays on it. Set it to the same value as `LARADUMPS_HOST` to turn it off |
| `LARADUMPS_APP_TOKEN` | empty | the app's server token (Settings → Integrations), needed when the app is not on this machine |
| `LARADUMPS_PROJECT_PATH` | empty | project root sent with each dump; leave it empty unless the folder has a `laradumps.yaml` |
| `LARADUMPS_WORKDIR`, `LARADUMPS_WSL` | empty | path mapping for containers and WSL |

```go
ds.Configure(ds.Config{Host: "http://host.docker.internal:9191", Token: "your-app-token"})
```

### Web servers (net/http)

Dumps are safe from many goroutines. Inside a handler, chain the label on the dump you sent (`ds.Ds(order).Label("order")`): the top-level `ds.Label` and `ds.Screen` change the last dump of the whole process, which may belong to another request.

Each dump is sent before `Ds` returns, so a dump is never lost when the program ends. When the app is not running, the call returns at once (connection refused); an address that does not answer waits up to 2 seconds per dump. When the fallback host does not answer either, it is tried again only after 5 seconds. With an app older than v5, the client logs one notice and no dump shows.

### Development only

Keep dumps out of production with a build tag. Put the real call in a file built only with `-tags dev`:

```go
//go:build dev

package main

import "github.com/laradumps/laradumps-go/ds"

func Ds(v ...any) {
    ds.Ds(v...)
}
```

And a no-op in the default build:

```go
//go:build !dev

package main

func Ds(v ...any) {}
```

Run `go run -tags dev .` to see dumps; `go run .` sends nothing.
