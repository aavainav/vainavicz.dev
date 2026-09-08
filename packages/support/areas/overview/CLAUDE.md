# `@areas/overview`

The workbench landing page — a greeting built from the current session. Five files and about forty lines of code,
which makes it **the template to copy when adding a new area**: it has one of everything and nothing else.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `OverviewModule`. Registers `OverviewService` and the area. |
| [src/bootstrapper.ts](src/bootstrapper.ts) | The one-line lazy module import. |
| [src/services/index.ts](src/services/index.ts) | `IOverviewService` — an empty marker service. |
| [src/components/index.tsx](src/components/index.tsx) | `Overview` — `CPage` with the user's name off `ISessionService`. |

## The index route

This is the only area registered as an **index** route rather than a path:

```ts
workbench.registerArea({
    name: "overview",
    menu: { icon: "house", title: "Overview", order: 1, route: { index: true, lazy: ... } }
});
```

Two things follow from that, and both are deliberate: `order: 1` puts it first in the sidebar (every other area
leaves `order` unset and sorts after it), and because an index route has no `path`, the sidebar link the workbench
builds from `menu.route.path` is empty — see the sidebar note in
[../../workbench/CLAUDE.md](../../workbench/CLAUDE.md). **There can only be one index child of `workbench`**, so a
second area must register a `path`.

## Recipe: a new area from this one

1. Copy the package, rename `@areas/overview` → `@areas/<name>` in `package.json`, and keep the same scripts.
2. Rename the module class and its `readonly name`, the service and its `createService` key (`area-<name>-service`),
   and the bootstrapper export in [src/index.ts](src/index.ts).
3. Give the menu a `path` and a [bootstrap icon](https://icons.getbootstrap.com/) name; drop `order` unless the area
   should be pinned near the top.
4. Add the bootstrapper to [packages/examples/01-support/src/main.tsx](../../../examples/01-support/src/main.tsx)
   and the dependency to that app's `package.json` — until then the area does not load.
5. Add a `CLAUDE.md`.
