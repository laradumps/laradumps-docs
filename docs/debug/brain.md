# Brain Workflows

<div class="ld-scopes">
  <span class="ld-scope is-brand">Laravel</span>
  <span class="ld-scope is-brand">LaraDumps Lens</span>
  <span class="ld-scope">Desktop App</span>
</div>

LaraDumps traces [Brain](https://github.com/r2luna/brain) Workflows and standalone Actions automatically so you can inspect every step, payload, metadata entry, and status transition without cluttering logs.

<LensShowcase tab="brain" />

## Enable tracking

Brain is a [Lens plugin](/debug/lens-plugins): `app.observers.brain` is on by default when `r2luna/brain` is installed. To turn it off, set the key to `false` or deselect Brain in `php artisan lens:install`.

- **In LaraDumps Lens:** Recorded while both `lens.enabled` and `app.observers.brain` are `true` — open the **Brain** tab in the Lens drawer.
- **In the Desktop App:** Turn on `app.observers.brain` in `laradumps.yaml` or pick **Brain** in the app, in **+ Tab** beside the tabs (**Views** on Linux):

```yaml
app:
  observers:
    brain: true
```

## What is captured

LaraDumps listens to both workflow and action lifecycle events (`Brain\Workflows\Events\*` and `Brain\Actions\Events\*`):

| Field | Description |
|---|---|
| **Workflow / Action Class** | Resolved class name of the running workflow or standalone action. |
| **Run ID** | Workflow run identifier (`runWorkflowId`), or a correlated run ID for standalone actions (`Processing` through completion/error). |
| **Status** | Event short name (`Processing`, `Processed`, `Error`, `Cancelled`, etc.). |
| **Payload & Meta** | Encoded action payload (with `WireEncoder`) and event metadata array. |
| **Origin Frame** | Closest user-land file and line number outside `Brain\Workflow` and `Brain\Action` internals. |

::: tip Standalone Actions
When an Action runs outside a Workflow, LaraDumps correlates `Processing` with its finishing event automatically so the start and completion stay grouped together.
:::
