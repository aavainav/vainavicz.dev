# `@support/login`

The `/login` route: pick an agency, enter credentials, and create the session the rest of the workbench runs on.
Registered as a **top-level** route (`registerRoute`), not an area — it renders outside the workbench shell and has
no sidebar entry.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `LoginModule`. Registers `LoginService` and the `login` route at `/login`. |
| [src/services/login.ts](src/services/login.ts) | `ILoginService` — `agencies`, `loadAgencies()`, `login()`. Owns the mapping from `ResponseErrorMessage` to the text the user sees. |
| [src/models/login.ts](src/models/login.ts) | `LoginModel` — agency (name/ori pair), username, password, and the validation. |
| [src/components/login-loader.tsx](src/components/login-loader.tsx) | Loads the agency list before rendering the form; shows a spinner, then a `CAlert` if it fails. The component the route points at. |
| [src/components/login.tsx](src/components/login.tsx) | The form: searchable agency `CDropdownList`, username, password, submit. |

## How a login works

1. `LoginLoader` calls `loadAgencies()`, which calls `IEthosClientService.getAgencies()` — a **cached, unauthenticated**
   call (the ethos endpoint is asked with `userId: 0, applicationId: 0, agencyOri: ""`, since there is no session
   yet), and is a no-op once the list is populated.
2. `Login` validates the model client-side, then `ILoginService.login()` → `IAuthenticationService.authenticate()`,
   which hits ethos, verifies the returned jwt, and calls `ISessionService.createSession(...)`.
3. On success the component navigates to `/`; the workbench shell picks the session up from there.

The agency ori is validated as **two letters followed by seven digits** (`AB3999999`) — that regex lives in
`LoginModel.getValidation()`.

## Where the error text comes from

`IAuthenticationService` returns ethos's raw `ResponseErrorMessage` value as `error`. `LoginService.login` is the
layer that turns it into a sentence, through the `errorMessages` record keyed on that enum, falling back to
`"An unexpected error occurred. Please try again."`. **Add new ethos login failures to that record**, not to the
component — the component only displays whatever string it is handed.

## Gotchas

- `LoginService` is registered with `@Singleton`, so the agency list survives navigation away and back.
- `authenticate` hard-codes `middleName: ""` when building the `IUserSession`.
- `LoginModel.getSnapshot()` includes the password; it is only ever passed to `login()`, never persisted.
- The route is registered with `registerRoute`, so **it must not be given a sidebar menu** — a login page reachable
  from inside the shell would render inside the shell it is supposed to gate.
