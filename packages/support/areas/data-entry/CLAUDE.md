# `@areas/data-entry`

Lists the forms assigned to the agency the user is logged into, and mounts a **blank, editable** catalog form to
enter data into. The whole package exists to answer one question: *given an ethos form configuration, which
`@forms/catalog` form renders it?*

Module dependencies: `WorkbenchModule`, `ReportViewerModule`, `FormCatalogModule`.

Registered at `/data-entry` (icon `pencil-square`), plus `/data-entry/:formConfigurationId`.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `DataEntryModule`. Registers `DataEntryService`, the area, and the per-configuration route. |
| [src/services/data-entry.ts](src/services/data-entry.ts) | `IDataEntryService` — `getForms()` / `getForm(id)`. The matching, the alias table and the agency scoping all live here. |
| [src/models/data-entry-form.ts](src/models/data-entry-form.ts) | `IDataEntryForm` — the configuration (id, title, version) paired with its **optional** `IFormCatalogItem`. |
| [src/components/data-entry.tsx](src/components/data-entry.tsx) | The list — `CAsyncLoader` over `getForms()`, one card per assigned form. |
| [src/components/form/data-entry-form-preview.tsx](src/components/form/data-entry-form-preview.tsx) | The card, with its "Enter Data" button disabled when there is no catalog item. |
| [src/components/form/data-entry-form-loader.tsx](src/components/form/data-entry-form-loader.tsx) | Mounts `ReportViewerPanel` with `data: undefined` — a blank form. |

## Resolving a configuration to a catalog form

Ethos and the form catalog are **separate registries that do not agree on what a form is called**, so matching is
deliberate rather than a lookup:

1. Every catalog form's latest version is keyed by its **normalized** name — lowercased, non-alphanumerics stripped
   (`normalizeName`).
2. A configuration is tried on **both** the names it carries, `title` first and then `name`.
3. Each is looked up directly, then through `catalogAliases` — a small `ReadonlyMap` at the top of the service
   holding only the pairs the two systems genuinely disagree about
   (`coplogicpubliccontactorwarningsc` → `scform432publiccontactwarning`).
4. No match leaves `catalogItem` **undefined**, and the configuration is still listed.

That last point is the design decision worth preserving: a form the catalog is missing shows as a visible row with
a disabled button, not an absent one, so the gap is obvious instead of silent. Both the card and the loader handle
the undefined case explicitly.

**Adding a form to the catalog usually needs no change here** — normalization alone matches most names. Add an
alias entry only when the two names cannot be reconciled by punctuation and casing.

## Agency scoping is applied client-side

`getAssignedFormConfigurationIds()` is asked for the assigned ids **without** narrowing by role agency, so
`isAssignedToAgency` filters the fetched configurations against `userSession.agencyOri` here:

```ts
configuration.roleAgencies.length === 0        // published to every agency
    || configuration.agencyOri === agencyOri
    || configuration.roleAgencies.includes(agencyOri)
```

An empty `roleAgencies` means published everywhere — that is not a missing value, do not treat it as "no agencies".

## Load and cache shape

`getForms()` resolves the whole set at once: the catalog map and every configuration are fetched in parallel
(`Promise.all`), then filtered and cached in a `Map` keyed by `formConfigurationId`. `getForm(id)` reads that cache
and, on a miss, calls `getForms()` rather than fetching the one configuration — **whether a configuration belongs to
this agency at all is only knowable from the assignment list**, so a single-id fetch could not be scoped.

The cache is agency-scoped and cleared on `onSessionChanged` when the session goes away, per the convention in
[../../CLAUDE.md](../../CLAUDE.md).

## Mounting the form

```tsx
<ReportViewerPanel
    data={undefined}
    options={{ name, version, isReadOnly: false, showOptions: true }} />
```

`data: undefined` is what makes this data *entry* rather than viewing — the panel resolves the catalog item from the
identity and mounts a fresh form with no mapper populate step. The version is passed explicitly (the catalog item's
own), so the mounted form is the one that was matched, not whatever is latest at click time.

Saving is the report viewer's `registerDataWriter` seam, and **nothing registers one for this area yet** — see
[packages/forms/report-viewer/CLAUDE.md](../../../forms/report-viewer/CLAUDE.md). Until one is, the save option is
gated off by `canSaveForm`.

## Gotchas

- `getForms()` throws if any single configuration fetch fails, taking the whole list with it.
- The version shown on the card is the **configuration's** `major.minor`, while the version in parentheses next to
  the form name is the **catalog item's**. They are different numbers and both are meant to be visible.
- `normalizeName` strips everything outside `[a-z0-9]`, so names differing only by punctuation collide; a collision
  in `getCatalogItemsByName` silently keeps the last one written.
