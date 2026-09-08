# `@areas/queues`

A placeholder area. The module, the sidebar entry, an empty service and an empty page exist; **there is no queue
functionality yet** — nothing here calls an api, and `QueueModel` is not used by anything.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `QueueModule`. Registers `QueueService` and the area at `/queues` (icon `stack`). |
| [src/services/index.ts](src/services/index.ts) | `IQueueService` — empty. |
| [src/models/index.ts](src/models/index.ts) | `QueueModel` — `id` + `name`, with validation. Unreferenced. |
| [src/components/index.tsx](src/components/index.tsx) | `Queue` — a `CPage` with an empty `CForm`. |

## Building it out

The shape to follow is [../ticket-numbers/](../ticket-numbers/) if queues turn out to be a paged, filterable list,
or [../agencies/](../agencies/) if they get a list-plus-details pair. In either case the work is:

1. Add the endpoints to `IEthosClientService` in
   [../../workbench/src/services/clients/ethos.ts](../../workbench/src/services/clients/ethos.ts) — areas never call
   a gateway client directly.
2. Give `IQueueService` real methods and inject `IEthosClientService`. If it caches anything agency-scoped, add the
   `onSessionChanged` clear described in [../../CLAUDE.md](../../CLAUDE.md).
3. Split `components/index.tsx` into a list component plus, if there is a details page, a `queue-loader.tsx` /
   `queue-details.tsx` pair and a `registerChildRoute("workbench", { path: "/queue/:queueId", ... })`.

Note the module's `readonly name` is `"queue"` (singular) while the area name and route are `"queues"` — the module
name is the DI identity and the area name is the url segment, and they do not have to match.
