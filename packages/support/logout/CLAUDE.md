# `@support/logout`

The `/logout` route: tell ethos the session is over, clear session storage, and return to `/login`. Three files, one
service, one component. Registered as a **top-level** route (`registerRoute`), like login.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `LogoutModule`. Registers `LogoutService` and the `logout` route at `/logout`. |
| [src/services/index.ts](src/services/index.ts) | `ILogoutService.logout()` — calls `IEthosClientService.logout()` and flattens the response to `{ success, error? }`. The service *is* the barrel here; there is no `services/logout.ts`. |
| [src/components/index.tsx](src/components/index.tsx) | `Logout` — runs the logout on mount, then always clears the session and navigates. |

## The one thing to know

The navigation away is in a **`finally`**: whether ethos accepts the logout or throws, the component still calls
`ISessionService.clearSession()` and navigates to `/login` with `replace: true`. A failing server must not be able
to strand a user in a signed-in shell they can no longer make authorized calls from, and `replace` keeps the
logged-in page out of the history stack.

Clearing the session emits `onSessionChanged` with no current session, which is the signal every area service uses
to drop its cached agency data — see the cache-clearing convention in [../CLAUDE.md](../CLAUDE.md).

## Gotchas

- `loggingOut` is initialized `false` and only ever set `false`, so the "Logging out…" / error message never
  actually renders. The redirect is fast enough that this has not mattered.
- The user reaches this route from the settings gear in the workbench toolbar
  ([../workbench/src/components/settings/settings.tsx](../workbench/src/components/settings/settings.tsx)) — there
  is no sidebar entry.
