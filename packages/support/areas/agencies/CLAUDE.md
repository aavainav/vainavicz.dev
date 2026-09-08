# `@areas/agencies`

The agency list, and the page for adding or editing one. This is the **canonical list → loader → details area**;
users and code-lists are the same three components with a different entity.

Registered at `/agencies` (icon `buildings`), plus two child routes that share one loader:

```ts
workbench.registerChildRoute("workbench", { path: "/agency/new",        lazy: agencyLoaderComponent });
workbench.registerChildRoute("workbench", { path: "/agency/:agencyOri", lazy: agencyLoaderComponent });
```

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `AgencyModule`. Registers `AgencyService`, the area, and the two `/agency/*` routes. |
| [src/services/agency.ts](src/services/agency.ts) | `IAgencyService` — `agency`, `addAgency`, `getAgency`, `getAgencies`, `setAgency`. Caches the list in a `Map` keyed by ori. |
| [src/models/agency.ts](src/models/agency.ts) | `AgencyModel` — ori, name, address1/2, city, state, zip. Requires name and ori. |
| [src/components/agencies.tsx](src/components/agencies.tsx) | The list: `useDataTable` over `getAgencies()`, plus the "Add Agency" button. |
| [src/components/agency/agency-loader.tsx](src/components/agency/agency-loader.tsx) | Decides new-vs-existing from the route param, then hands a model to the details page. |
| [src/components/agency/agency-details.tsx](src/components/agency/agency-details.tsx) | The editable form, via `useEditableForm`. |

## The three-component pattern

**List** (`agencies.tsx`) — `useDataTable({ columns, orderBy, getKey, items })` where `items` is the service call.
The table fetches; the component does not hold the rows in state.

**Loader** (`agency-loader.tsx`) — owns the fetch and the three states the details page should never have to think
about: an error `CAlert`, an `isLoading` spinner, and "loaded but nothing found". It also decides new-vs-existing:
`!agencyOri || agencyOri === "new"` means create, so **both routes point at the same loader** and the details page
receives a model either way.

**Details** (`agency-details.tsx`) — takes the model as a prop and wraps it in `useEditableForm`. Every input is
`CFormControl` + `CFormInput` bound to `currentModel.<field>` / `currentModel.errors.<field>` /
`currentModel.hasError(...)`, writing through `agencyForm.update({ field: newValue })`. The save callback maps the
model's snapshot into the `@api/ethos` `IAgency` shape and returns `result.success` — returning `false` is what
tells the form service the save failed.

## Gotchas

- **`AgencyService` is half-wired.** `_agency` is declared `readonly` and never initialized, so `getAgency` falls
  through its `if (this._agency)` guard and returns a **fresh empty `AgencyModel`** for every ori; `createModel`
  ignores the agency it is handed and creates an empty model too. The loader works around this by creating the
  model itself and leaving the service call commented out. Editing an existing agency is therefore not implemented —
  only add is.
- The save/cancel buttons are disabled on `currentModel.isNew()`, which is true for a model the loader just created,
  so the buttons are disabled on the add page as written.
- Cancel navigates to `/users` rather than `/agencies`.
- The list uses `getAgencyList()` (full `IAgency` records) while login uses `getAgencies()` (name/ori pairs only) —
  two different ethos endpoints with confusingly similar names.
- `Mutable<T>` is redeclared at the top of the service; the repo has no shared copy for the areas.
