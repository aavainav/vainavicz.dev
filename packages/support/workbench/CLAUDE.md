# `@support/workbench`

The host app for the support workbench: the shrub module that boots it, the router, the session and authentication
stack, the api client services every area calls, the editable-form service, the modal/toast/alert services, and the
shell (sidebar + toolbar) the areas render inside. **Every other support package depends on this one and nothing
here depends on them** — an area is only reachable through the two registration seams below.

Module dependencies: `EthosModule`, `ReactModule`, `ReactRouterModule`, `ScuttiesModule`.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `WorkbenchModule` + `IWorkbenchConfiguration` (`registerArea`, `registerRoute`, `registerChildRoute`, `useClient`). Registers every service, the `workbench` (`/`) and `not-found` (`*`) routes, then creates the router and renders the app. |
| [src/bootstrapper.ts](src/bootstrapper.ts) | `WorkbenchBootstrapper.start` and `IModuleBootstrapper` — the two-phase boot that loads the session before the modules. |
| [src/options.ts](src/options.ts) | `IWorkbenchOptions`: `ethosUrl`, `scionUrl` (from `VITE_*` env), `sessionStateKey` (default `"session_state"`). |
| [src/gateways.ts](src/gateways.ts) | `configureGateways` — binds the `@api/ethos`, `@api/scion` and `@api/scutties` remote gateway clients to request clients carrying the interceptors. |
| [src/interceptors/](src/interceptors/) | `useAuthentication` (bearer header), `useAuthorization` (verify the jwt, redirect to `/login` when expired), `useScionAuthentication` (`ApiKey` header). |
| [src/services/session.ts](src/services/session.ts) | `ISessionService` (public), `ISessionManager` (`@internal`), `ISessionStateService` + `SessionStorageStateService`, and `IUserSession`. |
| [src/services/authentication.ts](src/services/authentication.ts) | `IAuthenticationService.authenticate` — ethos login, jwt verify, then `createSession`. |
| [src/services/authorization.ts](src/services/authorization.ts) | `IAuthorizationService` — empty; a placeholder. |
| [src/services/navigation.ts](src/services/navigation.ts) | `INavigationService` (`navigateTo`, `currentLocation`, `router`) / `INavigationRegistrationService` (`registerRoute`, `registerChildRoute`), and `IWorkbenchRoute`. One class behind both interfaces. |
| [src/services/area.ts](src/services/area.ts) | `IAreaService`, `IWorkbenchArea`, `IWorkbenchMenu` — the sidebar registry. |
| [src/services/clients/client.ts](src/services/clients/client.ts) | `IClientService` — generic GET/POST/PUT/PATCH/DELETE, `ResultCode`, opt-in response caching, and the 403/network alerts. |
| [src/services/clients/ethos.ts](src/services/clients/ethos.ts) | `IEthosClientService` — the api surface every area actually calls. The largest file in the package. |
| [src/services/clients/scion.ts](src/services/clients/scion.ts) | `IScionClientService.extract` — **stubbed**; the gateway call is commented out and a hard-coded empty `IExtractResponse` is returned. |
| [src/services/clients/scutties.ts](src/services/clients/scutties.ts) | `IScuttiesClientService` — SC DMV report status get/update, proxied through the ethos backend because SCUTTIES is SOAP. |
| [src/services/cache.ts](src/services/cache.ts) | `ICacheService` — in-memory `Map` with a 5-minute default expiration. |
| [src/services/form.ts](src/services/form.ts) | `IFormService` — `createEditableForm` / `createSubmitForm`, change tracking, the save-changes guard. |
| [src/services/modal.ts](src/services/modal.ts) | `IModalService` — `showModal`, `showSaveChangesModal`; max 3 concurrent. Re-exports the `@common/ui` modal types. |
| [src/services/alert.ts](src/services/alert.ts) · [toast.ts](src/services/toast.ts) | Event-only services; the UI listens. |
| [src/hooks/form.ts](src/hooks/form.ts) | `useEditableForm` / `useSubmitForm` — the React bindings for `IFormService`. |
| [src/hooks/events.ts](src/hooks/events.ts) | `useEvent` (auto-unsubscribing `IEvent` subscription, callback always latest) and `useEventEmitter`. |
| [src/components/workbench.tsx](src/components/workbench.tsx) | The shell: validates the session, then `ToastManager` + `ModalManager` + `Sidebar` + `Toolbar` + `<Outlet />`. |
| [src/components/workbench-loader.tsx](src/components/workbench-loader.tsx) | The `workbench` route loader — redirects to `/login` with no session. |
| [src/components/navigation/](src/components/navigation/) | `Sidebar` and `Sidebar.Item` — one icon link per registered area menu. |
| [src/components/toolbar/](src/components/toolbar/) · [settings/](src/components/settings/) | Agency name on the left, the settings gear (logout) on the right. |
| [src/components/modal/manager.tsx](src/components/modal/manager.tsx) · [toast/manager.tsx](src/components/toast/manager.tsx) | Subscribe to their service's events and render `CModal` / `CToast`. |
| [src/schemas/](src/schemas/) | zod schemas for the **raw serialized report json** ethos stores, per state and form. |

## The session stack — three services, one state

| Service | Lifetime | For |
| --- | --- | --- |
| `ISessionService` | `@Transient` facade | **What areas use.** `currentSession`, `onSessionChanged`, `createSession`, `clearSession`. |
| `ISessionManager` | `@Singleton`, `@internal` | Holds the state. Adds `loadSession()` and `logout()`. Registered with `tryRegister` because the bootstrapper normally supplies the instance. |
| `ISessionStateService` | `@Transient` | Reads/writes `sessionStorage` under `IWorkbenchOptions.sessionStateKey`. |

`onSessionChanged` fires on create, clear **and** load. An area service holding agency-scoped data subscribes to it
and clears its cache when `currentSession` goes undefined — the workbench never tells an area to drop its data.

`IUserSession` carries `accessToken`/`refreshToken`, `userId`, `applicationId`, `agencyOri` and `agencyName`. The
ethos client services all read `userId`/`applicationId`/`agencyOri` off it and **throw** when there is no session,
so any call made before login fails loudly rather than silently sending an unscoped request.

## Calling an api

Areas do not call `IClientService` or the `@api/*` gateway clients directly — they inject `IEthosClientService`,
`IScuttiesClientService` or `IScionClientService`. Those return a uniform envelope rather than throwing:

```ts
interface IGetResult<TResult> { success: boolean; result?: TResult; error?: string }
```

Adding an endpoint is: a method on the `IEthosClientService` interface (alphabetical), the implementation reading
the session and mapping `ResponseStatus.error` into `{ success: false, error }`, and — where the data is worth
holding — a `cacheService.tryGet` / `set` pair around it keyed `` `${id}__${what}` `` (`getReportByIdentifier`,
`getReportHistoryById` and `getAgencies` do this; the rest go to the network every time).

Request authentication is not the client service's job: `configureGateways` wraps each gateway client with
`useAuthentication` (injects `Authorization: Bearer`) and `useAuthorization` (verifies the jwt, and on expiry
rejects the request *and* navigates to `/login`). Both no-op unless the request sets `requireAuthentication`.

## Editable forms

`IFormService` is the change-tracking layer behind every details page. Use the hook, not the service:

```ts
const { form, data } = useEditableForm<AgencyModel, boolean>(() => ({
    data: agency,
    disableAutoDispose: true,
    validate: data => toValidateResult(data.validate()),
    save: async data => { /* return false to block */ }
}));
```

- The options factory is called **once**, on mount; the hook keeps the latest reference but does not re-create the
  form, so the form does not reset when its inputs change.
- `data` is a fresh `cloneDeep` of what you passed in — the original model is never mutated.
- `update(partial)` merges over `Object.create(Object.getPrototypeOf(source))`, so a **class** model keeps its
  prototype and its methods survive the merge. Passing an updater function instead replaces the data outright.
- Change detection treats `undefined` and `false` as equal and ignores `undefined`-valued keys, so a value the
  server omits does not read as a pending change.
- `createEditableForm` guards closing: `close()` shows the save-changes modal when there are pending changes,
  unless `discardChanges` is passed. `createSubmitForm` has no guard.
- `validate` may return **different data** than it was given (that is how a validated model carrying `errors`
  replaces the current one), and the form adopts whatever comes back.

## The shell

`Workbench` re-validates the session on every location change and redirects to `/login` if it has gone. The sidebar
is built from `IAreaService.getMenus()` — sorted on `order`, and each item's link is **`menu.route.path`**. Two
consequences worth knowing: an area registered as an `index` route has no path and so gets an empty link
(`@areas/overview`), and `IWorkbenchMenu.href` and `subtitle` are declared but not read by the sidebar.

## Rough edges

- **`IAlertService` has no manager component.** `ClientService` raises alerts for 403 and network failures, and
  nothing renders them. `IToastService` is the one that reaches the screen (`ToastManager`), so use it.
- `IAreaService.getAreas()` throws `"Method not implemented."`.
- `IScionClientService.extract` returns a hard-coded empty response; the real gateway call is commented out.
- `ClientService.absoluteUrl` is `new URL(url, "")` with a TODO for the gateway base path.
- The `navigateTo` argument of `IEditableSaveForm.saveChanges` / `close` is accepted but the navigation is commented
  out — navigate from the component instead.
- `IEditableForm.dispose()` only flips a flag; there are no routing hooks or data watchers to detach yet, despite
  the doc comment.
- `NavigationService.asNavigationTo` drops `link.query` (it hard-codes `search: undefined`), so pass a string path
  when you need a query string.

## Recipe: expose something new to the areas

1. Add the service interface + class to `src/services/<name>.ts`, `createService<T>("workbench-<name>-service")`.
2. Export it from [src/services/index.ts](src/services/index.ts) (alphabetical) — that barrel is what
   [src/index.ts](src/index.ts) re-exports, and it is the whole public surface of the package.
3. Register it in `WorkbenchModule.configureServices` (alphabetical). Use `SingletonServiceFactory` when one class
   backs two interfaces, as `NavigationService` does for read and registration.
4. If it needs configuration from the outside, add a method to `IWorkbenchConfiguration` and wire it in
   `initialize` — that is the only way an area can hand something to the workbench.
