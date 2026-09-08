# `@areas/code-lists`

The agency's code lists — the coded value sets ethos forms draw their dropdown options from. **The list page works;
the details page is scaffolding**: `CodeListModel` carries nothing but an id, and the details form has no fields and
a `save` that returns `true` without calling anything.

Registered at `/code-lists` (icon `card-list`), plus `/code-list/new` and `/code-list/:codeListId` sharing one loader.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `CodeListModule`. Registers `CodeListService` behind **two** interfaces via one `SingletonServiceFactory`, plus `CodeListValueService`, the area, and the `/code-list/*` routes. |
| [src/services/code-list.ts](src/services/code-list.ts) | `ICodeListService` (read) and `ICodeListManager` (write), both implemented by `CodeListService`. Caches by numeric id, cleared on logout. |
| [src/services/code-list-value.ts](src/services/code-list-value.ts) | `ICodeListValueService` — empty. |
| [src/models/code-list.ts](src/models/code-list.ts) | `CodeListModel` — id only. |
| [src/models/code-list-value.ts](src/models/code-list-value.ts) | `CodeListValueModel` — id only. Unreferenced. |
| [src/components/code-lists.tsx](src/components/code-lists.tsx) | The list — `useDataTable` over `getCodeLists()`, showing id, name and description. |
| [src/components/code-list/code-list-loader.tsx](src/components/code-list/code-list-loader.tsx) · [code-list-details.tsx](src/components/code-list/code-list-details.tsx) | The loader/details pair. |

## The read/write split

This is the one area that splits its service in two the way `@forms/catalog` and the workbench navigation service
do — one class, two `createService` identities, registered against a shared `SingletonServiceFactory`:

```ts
const codeListServiceFactory = new SingletonServiceFactory(CodeListService);
registration.registerSingleton<ICodeListManager, CodeListService>(ICodeListManager, codeListServiceFactory);
registration.registerSingleton<ICodeListService, CodeListService>(ICodeListService, codeListServiceFactory);
```

`ICodeListManager.registerCodeLists` exists so another module could seed the cache without being handed the read
API. Nothing outside the package uses it yet — `getCodeLists()` calls it on itself after fetching.

Note the two identities must resolve to the **same instance**, which is what the shared factory buys; registering
the class twice would give two caches.

## Building the details page out

The gap is the model, not the plumbing. `ICodeList` from `@api/ethos` has `id`, `name` and `description` (the list
page reads all three) while `CodeListModel` has only `id`, and `CodeListService.createModel` ignores the code list
it is passed and creates an empty model. To finish it:

1. Widen `ICodeList`/`ICreateCodeListOptions`/`ICodeListModel`/`CodeListModel` in
   [src/models/code-list.ts](src/models/code-list.ts) to carry name and description, and validate them.
2. Fix `createModel` to map the cached record onto the model.
3. Add the `CFormControl`/`CFormInput` rows to the details page (the imports are already there, commented out) and
   a real `save` calling a new ethos endpoint.
4. Code list **values** are a second level: `getCodeListValuesById` already exists on `IEthosClientService`, and
   `CodeListValueModel` plus the commented-out `/code-list-value/:codeListValueId` route in
   [src/module.ts](src/module.ts) are where that page would hang.

## Gotchas

- The details page's buttons are copied from users — their ids are `page-header-users-*`, Cancel navigates to
  `/users`, and the success alert says "The user has been successfully saved."
- Both buttons are disabled on `currentModel.isNew()`, so nothing on the page is currently clickable.
- The list's `getKey` parameter is named `user`.
