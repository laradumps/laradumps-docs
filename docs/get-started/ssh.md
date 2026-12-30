# SSH Tunneling

<div class="ld-scopes">
  <span class="ld-scope is-brand">Desktop App</span>
  <span class="ld-scope">SSH</span>
  <span class="ld-scope">Staging / QA</span>
</div>

Send `ds()` calls from a staging VM or external server back to your local Desktop App over an encrypted SSH reverse tunnel — without exposing ports to the internet.

## 1. Install on the target server

Install the PHP package without `--dev` on the environment where you want `ds()` available:

```bash
composer require laradumps/laradumps:6.x-dev laradumps/laradumps-core:5.x-dev -W
```

Generate `laradumps.yaml` and point `app.host` to `127.0.0.1` on port `9191` (where the SSH reverse tunnel listens). With other [ports](/get-started/configuration#ports) in the app, the tunnel opens all of them on the server.

## 2. Configure the tunnel in the Desktop App

Click the **Connections** button (the plug) in the toolbar and choose **SSH → Add Connection**. On Linux, open the status bar menu (`Ctrl+K`) and choose **SSH**. Fill in your SSH credentials:

| Field | Example |
|---|---|
| **Name** | `Staging App` |
| **Host** | `staging.example.com` |
| **Port** | `22` |
| **Username** | `deploy` |
| **Authentication Type** | `Private Key` (`~/.ssh/id_ed25519`) or `Password` |

Connect the tunnel before running the request on the server. Set `project.path` and `project.workdir` in `laradumps.yaml` so source links open cleanly in your local editor.
