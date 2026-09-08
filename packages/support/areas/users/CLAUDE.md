# `@areas/users`

The user list for the agency, and the page for adding or editing one. Same list → loader → details shape as
[../agencies/](../agencies/), but this is the one where the round trip actually works end to end — read it as the
worked example of that pattern.

Registered at `/users` (icon `people`), plus `/user/new` and `/user/:userId` sharing one loader.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `UserModule`. Registers `UserService`, the area, and the two `/user/*` routes. |
| [src/services/user.ts](src/services/user.ts) | `IUserService` — `user`, `getUser`, `getUsers`, `saveUser`, `setUser`. Caches by numeric user id, cleared on logout. |
| [src/models/user.ts](src/models/user.ts) | `UserModel` — the full ethos user (name, email, username, badge/officer id, phone, roles, agencies, status). Requires first and last name. |
| [src/components/users.tsx](src/components/users.tsx) | The list — `useDataTable` over `getUsers()`, ordered by first name, plus "Add User". |
| [src/components/user/user-loader.tsx](src/components/user/user-loader.tsx) | Validates `:userId` is numeric, fetches, and builds the `UserModel`. |
| [src/components/user/user-details.tsx](src/components/user/user-details.tsx) | The editable form. |

## Route param validation belongs in the loader

Before any hooks run, the loader parses the route param and bails with a `CAlert` if it is malformed:

```ts
const userLoaderParamsSchema = zod.object({ userId: zod.string().regex(/^\d+$/, "Must be a number") });
```

Then `!userId || userId === "new"` decides create-vs-edit, so both routes reach the same component. Do the same for
any new detail route — a bad param should produce a message, not a failed api call.

## The model ↔ api boundary

`IUser` from `@api/ethos` and `UserModel` are **different shapes** and the mapping is written out by hand twice: the
loader maps the api record into `UserModel.create({...})`, and the details page maps `data.getSnapshot()` back into
the `IUser` it saves. There is no generic mapper, and adding a field means editing both lists plus the model's
interface trio. Keep the two lists in the same order so a missed field is visible in one diff.

After a successful save the details page calls `userService.setUser(data)` so the service's current model matches
what was persisted.

## Gotchas

- `saveUser` sends `id: 0` with a TODO — the ethos user id is not round-tripped, so saving an existing user is not
  proven out.
- `UserService.getUser` returns `this._user` when it is set; `_user` is `readonly` and never initialized, so in
  practice the first call falls through to the fetch. Assignments go through the `Mutable<T>` cast.
- `UserModel.create()` fills in a default `additionalInfo` block (`hasStateLevelAccess`, `hideHistoricNCICResponses`,
  `isNotifyNewReleased`, `subscribeToNotificationEmails`) with a TODO — a new user gets those defaults whether or
  not the page shows them.
- `middleName` and `suffix` are on the model but the loader does not map them from the api record.
- The list shows only first and last name; the columns array is built by `push` rather than as a literal, matching
  the agencies list.
