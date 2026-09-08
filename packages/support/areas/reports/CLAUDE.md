# `@areas/reports`

Search for a report and open it in a **tabbed inspector**: what ethos holds, what the downstream state system holds,
and a read-only rendering of the report in the form it was written on. The largest support area, and the only one
with a plugin-style registry of its own.

Module dependencies: `WorkbenchModule`, `ReportViewerModule`. Also depends on `@forms/core`, `@forms/s438` and
`@forms/public-contact-or-warning` for their data contracts, and on `@support/workbench` for the zod schemas of the
raw serialized record.

Registered at `/reports` (icon `journals`), plus `/report/:stateAbbreviation/:uniqueIdentifier`.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `ReportModule`. Registers the services, the area, the report route, **and every tab** — the whole tab layout is declared here. |
| [src/options.ts](src/options.ts) | `IReportOptions` — SCUTTIES and SCION urls/credentials. Declared but **not bound** (the `settings.bindToOptions` call is commented out). |
| [src/services/nav-tab.ts](src/services/nav-tab.ts) | `INavTabService` — the tab registry, the currently loaded report, and `resolveTabs`. |
| [src/services/report.ts](src/services/report.ts) · [search.ts](src/services/search.ts) | Thin pass-throughs to `IEthosClientService`. |
| [src/services/tabs/tab.ts](src/services/tabs/tab.ts) | `ITabService<TModel>`, `ICreateModelResult`, `ITabError`, `ErrorLevel` — the contract every tab service implements. |
| [src/services/tabs/ethos.ts](src/services/tabs/ethos.ts) | The ethos tab: report metadata, companion reports, and the user's IndexedDB data. The richest tab service. |
| [src/services/tabs/report-viewer.ts](src/services/tabs/report-viewer.ts) | Picks the data mapper for the report's state and produces `IReportViewerData`. |
| [src/services/tabs/south-carolina.ts](src/services/tabs/south-carolina.ts) | SCUTTIES report status, and the status options the tab can set. |
| [src/services/tabs/scion.ts](src/services/tabs/scion.ts) | Parses the S438 record for its master record number, then extracts from SCION. |
| [src/services/tabs/florida.ts](src/services/tabs/florida.ts) · [illinois.ts](src/services/tabs/illinois.ts) · [oklahoma.ts](src/services/tabs/oklahoma.ts) | Empty models so the tabs render. Their tabs are registered `disabled: true`. |
| [src/services/tabs/report-data-mappers/](src/services/tabs/report-data-mappers/) | `DataMapper` base + one mapper per state; South Carolina fans out to per-form mappers. |
| [src/models/tabs/](src/models/tabs/) | One `Model<T>` per tab. |
| [src/components/index.tsx](src/components/index.tsx) | The search page — search panel beside results. |
| [src/components/report-loader.tsx](src/components/report-loader.tsx) | Validates the route params, fetches the report, registers it, resolves the tabs. |
| [src/components/report-details.tsx](src/components/report-details.tsx) | Renders the resolved pairs in a `CNavTab`. |
| [src/components/tabs/](src/components/tabs/) | One folder per tab pane. |
| [src/utils/](src/utils/) | `toIsoDate`, `isUuidV4`, `getStateFromOri`, `isNumeric`, US states, `Mutable`. |

## The nav-tab registry

Tabs are registered **by state abbreviation**, and `"default"` is the set every report gets:

```ts
navTabService.registerTabs("default", [ethosTab, reportViewerTab]);
navTabService.registerTabs("sc", [southCarolinaTab, scionTab]);
navTabService.registerTab("ok", oklahomaTab);
```

`getTabs(name)` returns `[...defaultTabs, ...stateTabs]`, so the default tabs always lead and a state adds to them
rather than replacing them. The state comes from the **route**, and the route's state comes from the agency ori —
`getStateFromOri` is the first two characters, lowercased.

Adding a state is: a tab service implementing `ITabService`, a pane component, a `registerTabs("<st>", ...)` call in
`configure`, and — if the report should render — a data mapper (below).

`registerTabs` **replaces** whatever was registered under a name; it does not append. Register a state's tabs in one
call.

## How a report page loads

`ReportLoader` ([src/components/report-loader.tsx](src/components/report-loader.tsx)):

1. Rejects a missing state/identifier, and an identifier that is not a v4 uuid (`isUuidV4`), with a `CAlert`.
2. `getReportByIdentifier(uniqueIdentifier)` — cached for 5 minutes by the ethos client service.
3. `navTabService.registerReport(result)` — **this is how tab services get the report**; they read
   `navTabService.report` rather than being passed it.
4. `navTabService.resolveTabs({ stateAbbreviation, uniqueIdentifier })` — awaits every pane's `resolveProps`
   (i.e. each tab service's `createModel()`) in parallel and returns the pairs with their props filled in.
5. `ReportDetails` renders them.

So **each tab fetches its own data before the page renders**, in parallel, and a tab that fails renders its own
errors rather than failing the page. That is what `ICreateModelResult` is for:

```ts
{ success: false, errors: [{ title, message, errorLevel }] }
```

The pane receives `success` and `errors` as props and renders alerts instead of content. `ErrorLevel.info` is the
level for "not supported yet" as opposed to "something went wrong".

A tab service holds its model in a `readonly _model` field assigned through the `Mutable<T>` cast, and the pane
reads it back off the service via `useService(...).model` — the props carry the *outcome*, the service carries the
*data*.

## The report data mappers

`ReportViewerTabService` owns a `Map` of state → `IDataMapper` and turns a report's raw serialized json into the
`IReportViewerData` the form catalog needs:

```
report.agencyOri → "sc" → SouthCarolinaDataMapper → formType → S438CitationDataMapper → IReportViewerData
```

`DataMapper` (the abstract base) supplies `parse(schema, report)` — which runs `@common/zod`'s parser over
`report.serializedData` and converts zod issues into `ITabError`s — and `notAvailable()`, the shared
"Report Viewer isn't available for this report type yet" result. A state with no mapper, and a form type a state
mapper does not recognize, both come back as `notAvailable()` rather than an error.

Two rules hold in the mappers, and they come from the forms library — see
[packages/forms/CLAUDE.md](../../../forms/CLAUDE.md):

- **Each form owns its data contract and the mapping is hand-written per form.** `S438CitationDataMapper` produces
  `IS438Data` from `@forms/s438`; it does not share a cross-form model with the Form 432 mapper.
- **A mapper class owns its mapping as private methods** rather than importing helpers from a shared utils barrel.
  `readText`, `readYesNo`, `readCodeValue` and friends are private to their mapper even where they look identical
  across two mappers.

The mapper also **stamps the catalog identity and the record's status** onto the data (`{ ...formData, name,
version, status, type }`) — a form's contract carries only the fields the form owns, so identity is added here.

Dates go through `toIsoDate` where the form parses them. The doc comment on that function explains why it matters:
an unparseable date renders verbatim *and* passes the form's date rules, so it looks valid while being wrong.

## Gotchas and rough edges

- `getTabs(name)` **throws** for a state with no registered tabs, so a report from an agency outside fl/il/ok/sc
  fails to load rather than showing only the default tabs.
- `EthosTabService.loadCompanions` returns `success: errors.length > 0` — inverted — and its per-companion branch
  falls through to an error result even when the fetch succeeded. Nothing currently reads the return value.
- `NavTabService.registerTabs`'s duplicate check compares each existing `tab.tab.name` against the **collection**
  name, so it never fires.
- `registerReport` is `async` but does no awaiting.
- The South Carolina tab is citation-only; a crash report returns an error result by design, and an unrecognized
  form type is treated as a crash.
- `ScionTabService` calls `IScionClientService.extract`, which is stubbed in the workbench and returns an empty
  response — the tab renders but the data is blank.
- `IReportOptions` is unbound, so the SCUTTIES/SCION settings in it are inert; the urls actually used come from
  `IWorkbenchOptions`.
- `models/error.ts` declares an `ErrorLevel`/`IError` pair that duplicates the one in `services/tabs/tab.ts`; the
  tab contract's copy is the one in use.
- [src/components/report-search.tsx](src/components/report-search.tsx) is an empty file; the search component lives
  at [src/components/search/search.tsx](src/components/search/search.tsx).
