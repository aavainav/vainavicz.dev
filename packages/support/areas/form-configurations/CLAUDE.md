# `@areas/form-configurations`

The **formio** form configurations assigned to the agency, inspected as two treeviews: the component model and the
validation rules defined across it. Read-only.

This area works on the *configuration json* ethos stores for a form. It is not the form catalog and it does not
render forms — that is [../data-entry/](../data-entry/), which resolves the same configurations to catalog forms.

Registered at `/forms` (icon `window-stack`), plus `/form/configuration/:formConfigurationId`.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `FormConfigurationModule`. Registers the three services, the area, and the detail route. |
| [src/services/configuration.ts](src/services/configuration.ts) | `IFormConfigurationService` — fetch, parse and cache configurations, and build the detail page's tabs. |
| [src/services/treeview.ts](src/services/treeview.ts) | `ITreeviewService` — walks a formio component tree into `ICTreeviewNode`s, and into flat validation rows. All the real logic in the package. |
| [src/services/form.ts](src/services/form.ts) | `IFormService` — empty. **Shadows the workbench's `IFormService`**; see the gotcha below. |
| [src/models/configuration.ts](src/models/configuration.ts) | `IFormConfiguration<TConfig>` — a plain interface (not a `Model`), generic over the parsed config shape. |
| [src/models/form.ts](src/models/form.ts) | `FormModel` — id only. Unreferenced. |
| [src/schemas/form-configuration.ts](src/schemas/form-configuration.ts) | `formConfigurationSchema` — a **`zod.looseObject`** requiring only `name`, `path` and `title`. |
| [src/components/form-configurations.tsx](src/components/form-configurations.tsx) | The list — `CAsyncLoader` over `getConfigurations()`, one preview card per configuration. |
| [src/components/configuration/configuration-loader.tsx](src/components/configuration/configuration-loader.tsx) · [configuration-details.tsx](src/components/configuration/configuration-details.tsx) · [configuration-preview.tsx](src/components/configuration/configuration-preview.tsx) | Loader, tabbed detail page, list card. |
| [src/components/configuration/tabs/model.tsx](src/components/configuration/tabs/model.tsx) · [validation.tsx](src/components/configuration/tabs/validation.tsx) | The two tab panes, each rendering a `CTreeview` built by `ITreeviewService`. |

## Loose parsing is the point

A form configuration's json is authored in formio and is not under this repo's control, so the schema is a
`looseObject` that keeps every key it does not name. `FormConfigurationService.toFormConfiguration` parses
`response.configurationFiles[0].data` through `@common/zod`'s `createParser` and **throws** if the file is missing
or the parse fails — a configuration that cannot be understood is an error, not an empty page.

Whether the parsed config is actually renderable is a separate, softer question, decided in `getConfigurationTabs`:

```ts
Array.isArray(config?.components) ? { success: true, ... } : { success: false, ..., errors: [warning] }
```

so a configuration with no component tree shows a warning inside its tabs rather than failing the page.

## The tabs are built by the service, not the component

`getConfigurationTabs(configuration)` returns the `{ tab, pane }` pairs `CNavTab` renders, with `pane.content` a
`React.lazy` import and the same `IFormConfigurationPaneProps` handed to both panes. Adding a tab is an entry in
that array plus a component under [src/components/configuration/tabs/](src/components/configuration/tabs/) — the
detail component just renders whatever it is given.

## Walking a formio tree

`ITreeviewService` is where formio's shape is absorbed. Two things it handles that hand-rolled walks get wrong:

- **A table row is a bare array**, not a component object, so both walks recurse into arrays as well as into
  `component.components` and `component.columns`.
- A node's label falls back `label` → `key` → `type` → `"component"`, and its id falls back to `key` or a
  parent-derived index, so components without keys still get stable, unique nodes.

Validation rules are read off `component.validations`, skipping empty objects. `buildValidationTree` produces the
nested treeview (each rule a leaf carrying an `IValidationRuleRow` in `data`) and `buildValidationRows` the flat
list for CSV export — **two walks over the same rule extraction**, so a change to what counts as a rule belongs in
`getComponentValidationRules`, which both share.

## Gotchas

- **`IFormService` here is not the workbench's `IFormService`.** They are distinct DI identities
  (`area-form-service` vs `workbench-form-service`) but the same exported name, so importing from
  `../services` and `@support/workbench` in one file will collide. Import the workbench one directly if you need
  `useEditableForm`. The local one is empty and can go.
- The list renders "No configurations were found." when `configurations.length` is **not greater than 1** — a single
  configuration shows the empty message.
- `getConfigurations()` fetches every assigned configuration in parallel and any one failure rejects the whole page;
  it also short-circuits on `this.configurations.size > 0`, so a partially populated cache (from visiting a detail
  page first) is returned as if it were the whole list.
- `configurationFiles[0]` is assumed to be the only file, with a comment noting the assumption.
