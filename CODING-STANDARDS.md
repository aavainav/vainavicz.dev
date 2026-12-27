# Coding standards

How code in vainavicz.dev is written. The style is atom.forms', carried over to a React site built from
`@shrub/core` modules. Each package's `CLAUDE.md` says what that package does and why; this file says how any code
here is written.

There is no formatter or linter, so these rules are kept by hand. When a rule here and the code disagree, the code is
wrong; fix it in a change of its own.

Three of the shared packages copied from atom.forms (`@common/react`, `@common/react-router`, `@common/testing`) are
kept as copied. Don't restyle them to match this file. The fourth, `@common/event-emitter`, has been restyled to match
it, except that its `src/` still uses `any` and the non-null `!`.

## Contents

- [Formatting](#formatting)
- [Naming](#naming)
- [Laying out a file](#laying-out-a-file)
- [Interfaces and types](#interfaces-and-types)
- [Classes](#classes)
- [Services, modules and state](#services-modules-and-state)
- [React components](#react-components)
- [Styles](#styles)
- [Comments and documentation](#comments-and-documentation)
- [Tests](#tests)
- [Before a change is done](#before-a-change-is-done)

## Formatting

- Four-space indents, double quotes, semicolons.
- No trailing commas: not in objects, arrays, parameter lists or imports.
- Braces on every `if`, `else` and loop, even around one line. `} else {` stays on one line.
- An arrow function with one parameter takes no parentheses: `entries.map(entry => entry.name)`.
- `===` and `!==`, never `==`.
- There is no line limit. A statement stays on one line until splitting it reads better: a long import list, an
  object of several keys, JSX with children.
- A blank line follows an early return's block, and separates a test's setup, action and checks.

```ts
setTheme(theme: Theme): void {
    if (theme === this.current) {
        return;
    }

    this.current = theme;
    this.draw();
}
```

## Naming

| What | How | Example |
| --- | --- | --- |
| Files and folders | kebab-case | `status-bar.tsx`, `services/service-catalog.ts` |
| A service's file | Named for what it holds, without `-service` | `services/theme.ts` holds `ThemeService` |
| Interfaces | `I` and PascalCase | `IThemeService`, `IWorkbenchArea` |
| A component's props | `I<Component>Props` | `IEditorProps`, `IConstellationProps` |
| Unions and aliases | A `type` in PascalCase; never an `enum` | `Theme`, `PanelTab`, `StorageLocation` |
| A service's token | The interface's own name, keyed `<module>-<name>-service` | `createService<IThemeService>("workbench-theme-service")` |
| A module's configuration | `I<Module>Configuration` | `IWorkbenchConfiguration`, `IWorkspaceConfiguration` |
| An event | An `on…` getter over a private emitter, both named for what happened: `<thing>-<what happened>` | `onChanged` over `new EventEmitter<Theme>("theme-changed")`, `onReceived` over `"records-received"` |
| Private members | `private`, with no `#` or `_` | `private readonly storageKey = "theme";` |
| A project | The project's own name everywhere | `@projects/records-bot`, id `records-bot`, module `project-records-bot`, `RecordsBotProjectModule`, `RecordsBotProjectBootstrapper` |
| Element ids | `<area>-<element>__<part>` | `devtools-status__services` |
| CSS classes | BEM | `status-bar__toggle`, `theme-toggle__option--on` |

Names are whole words: `panelService`, `listener`, `module => module.default`. Don't use abbreviations or single
letters. The exceptions are coordinates (`x`, `y`) and a comparator's `(a, b)`.

## Laying out a file

A file runs top to bottom in this order:

1. Imports.
2. The service or configuration token: `export const IThemeService = createService<IThemeService>(...)`.
3. Interfaces and types, with a component's props interface among them.
4. Constants.
5. Helper functions.
6. The exported class or component, last.

A type inferred from a zod schema follows its schema, since it can't come first (`themeSchema`, then `Theme`).

### Imports

Imports come in this order. A blank line comes before the relative imports and before a stylesheet, and nowhere
else: not between third-party packages and ours, in a test as anywhere.

1. Third-party packages, alphabetical by name, ignoring a scope's `@`: `node:fs` in a test, `react`, `react-router`,
   `@shrub/core`, `vitest` in a test, `zod`. `@shrub/core` is one, as it is someone else's package, and so are
   Node's own modules (`node:fs`, `node:url`). `zod` is always `import * as zod from "zod";`.
2. Our packages, alphabetical by path: `@app/…`, `@areas/…`, `@common/…`, `@projects/…`.
3. Relative imports, alphabetical by path (`../` sorts before `./`).
4. A stylesheet, imported for what it does rather than for a name: `import "@common/ui/theme/_main.scss";`, last in
   the web app's `main.tsx`.

Inside the braces, lowercase names (functions, values) come first, then interfaces (`I` and a capital), then the
other capitalized names (classes, components, types), each group alphabetical: `{ lazy, useMemo, Suspense }`,
`{ IEvent, EventEmitter }`. A list too long for one line puts one name on each line.

```ts
import React, { useEffect, useState } from "react";
import { createService, IModule, IServiceRegistration, Singleton } from "@shrub/core";
import * as zod from "zod";
import { IStatusService } from "@app/devtools";
import { useService } from "@common/react";

import { IProject } from "../models/project";
import { IDraftService, ITabService } from "../services";
import { Code } from "./code";
```

- Another package is imported by its name (`@app/workbench`), never by a path into its folder.
- A package's `index.ts` lists its `export * from` lines by path, then its named re-exports
  (`export { bootstrapper as WorkspaceBootstrapper } from "./bootstrapper";`).
- A project's `index.ts` exports its bootstrapper and nothing else, so its module loads in a chunk of its own.

## Interfaces and types

- Every member has a `/** */` doc comment.
- Properties come first, `readonly`. Then a blank line, then the methods.
- A method is written as a function-typed property: `setTheme: (theme: Theme) => void;`, not
  `setTheme(theme: Theme): void;`.
- Any member whose type is a function counts as a method, loaders and callbacks included. It goes after the blank
  line, without `readonly`: `preview: () => Promise<IPreviewModule>;`, `onSelect: (tab: PanelTab) => void;`.
- Members are alphabetical within each group.
- An object type in a signature gets a named interface of its own: `Promise<IPreviewModule>`, not
  `Promise<{ default: ComponentType }>`.

```ts
/** Defines the service holding the site's theme. */
export interface IThemeService {
    /** Raised with the theme each time it changes. */
    readonly onChanged: IEvent<Theme>;
    /** The theme the site is drawn in. */
    readonly theme: Theme;

    /** Draws the site in the theme given, and remembers it for the visitor's next visit. */
    setTheme: (theme: Theme) => void;
    /** Switches to the other theme. */
    toggleTheme: () => void;
}
```

## Classes

A class's members come in this order, each group alphabetical:

1. Fields, private ones included.
2. The constructor.
3. Getters.
4. Public methods.
5. Private and protected methods.

A shrub module is the one exception. It lists `name` and `dependencies`, then its hooks in the order shrub calls them:
`initialize`, `configureServices`, `configure`.

- A getter that returns a field takes one line and no doc comment: `get theme(): Theme { return this.current; }`.
- Injected services are `private readonly` constructor parameters, starting on the line after `constructor(`:

  ```ts
  constructor(
      @IStorageService private readonly storageService: IStorageService) {
  ```

- A class's doc comment says what it holds and how. Its public members carry no doc comments of their own, because
  the interface it implements documents them. A private method, which no interface documents, may have a `/** */`
  saying what it is for.
- Every function and method declares its return type: `: void`, `: Promise<void>`, `: React.JSX.Element`.
- A promise that isn't awaited is marked with `void`: `void this.changed.emit(theme);`.
- `src/` has no `any` and no non-null `!`. Check or narrow the value instead.

## Services, modules and state

- **Behaviour lives in services.** A service is an interface, a token from `createService`, and a class decorated
  `@Singleton`, registered in its module's `configureServices`. Use `@Scoped` only when the service takes a scoped
  one, as `ServiceCatalogService` does.

  ```ts
  registration.register<IThemeService, ThemeService>(IThemeService, ThemeService);
  ```

- **No state at module scope.** Anything that holds or gathers values over time belongs in a service. A constant or a
  pure helper function is fine as a bare declaration.
- **Objects are not mutated.** A change builds a new one: `this.listed = [...this.listed, name];`.
- **Broadcasts go through `@common/event-emitter`**, never React context. Keep a private `EventEmitter` and expose it
  through an `on…` getter.
- **A generic lookup names its type arguments**, even where TypeScript would infer them, so the type shows at the
  call: `useService<IFooService>(IFooService)`, `services.get<IFooService>(IFooService)`,
  `config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration)`,
  `registerEvent<IPanelService, PanelTab | undefined>(...)`.
- **Anything read from outside the code is checked with zod**: storage, a URL, a message from a frame. A value that
  fails its schema gives `undefined` or a default, and never throws at the caller. Storage that is switched off or
  full doesn't throw either.
- **A module reaches another only through the configuration it offers**: `IWorkbenchConfiguration.registerArea`,
  `IWorkspaceConfiguration.registerProject`. Each module registers its own services' events with
  `IDevtoolsConfiguration.registerEvent` in its `configure`.
- **A bootstrapper names the module it imports**, as the module names itself, so the loader can show it loading, or
  failed, before it arrives; the loader fails a module whose name isn't the bootstrapper's:

  ```ts
  export const bootstrapper: IModuleBootstrapper = {
      name: "project-records-bot",
      load: () => import("./module").then(module => module.RecordsBotProjectModule)
  };
  ```

- **Every area's page is lazy**: its route's `load: () => import("./components/x")`, the page the module's default
  export.
- **New dependencies are kept to a minimum.** A package pins exact versions (`"zod": "4.6.7"`) and lists workspace
  packages at `1.0.0`.

## React components

- One component per file, with its props interface declared above it. A top-level component that is lazily loaded
  (a route's page, a project's preview) is the file's default export, so the lazy load takes `module.default`:
  `export default function Name({ ... }: INameProps): React.JSX.Element { ... }`. Every other component is a child: a
  named export, imported by name (`import { Orbits } from "./orbits";`), written
  `export const Name = ({ ... }: INameProps): React.JSX.Element => { ... };`.
- In the body: services first (`useService`), then state, refs and derived values, then effects, then the JSX.
- A component gets its services through `useService` and never constructs one.
- A subscription is made in an effect and removed in its cleanup. Read the current value again right after
  subscribing, so nothing raised in between is missed:

  ```tsx
  useEffect(() => {
      const listener = statusService.onChanged(setEntries);
      setEntries(statusService.entries);
      return () => listener.remove();
  }, [statusService]);
  ```

- A helper that turns data into what is shown is a plain function above the component, named `to…`:
  `toTally(tally)`, `toTime(at)`.
- Every `<button>` has a `type`. Use ARIA where a control's state or purpose isn't in its text: `aria-expanded`,
  `aria-controls`, `aria-label`, `aria-hidden` on a decorative glyph, `role="log"` on a live list.
- Ids are for tests and BEM classes are for styling. There are no inline styles.
- A two-way conditional is a ternary. A branch that is JSX goes in parentheses; a branch that is a value stays bare:
  `{open ? "▾" : "▴"}`. JSX comments are `{/* … */}`, lowercase like any other inline comment.

## Styles

- All styles live in `@common/ui`. A component's styles are one partial, `theme/components/_<component>.scss`,
  `@use`d from `_main.scss` in alphabetical order.
- Classes are BEM (`block__element--modifier`), and a modifier sits beside its block's class. Ids are never styled.
- **Everything that differs between light and dark lives in `_theme.scss`**, as a `(light, dark)` pair in `$colors`,
  read as `var(--ui-<name>)`. No partial has a `[data-theme]` selector of its own.
- A value the same in both themes is a Sass variable in `_variables.scss`, read through
  `@use "../variables" as v;` (`v.$accent`, `v.$font-mono`, `v.$line-width`).
- Properties are alphabetical within a rule.
- When a selector doesn't make a rule's purpose clear, a lowercase `//` comment above it says what it is for.
- Hex colours are in capitals: `#C7B8FF`.

## Comments and documentation

- **`/** */` on every exported declaration and every interface member**, never `//`. A doc comment is a sentence:
  capital letter, full stop. An interface's comment opens with "Defines …", and a class's says what it holds and how.
  A service or configuration token takes none: the interface of the same name carries it.
- **`//` inside a body**: lowercase, no closing full stop, on the line above what it explains. It says why, or what
  a block is for, never what the next line plainly does.

  ```ts
  // the theme service draws the page in the visitor's theme as it is made, so it is made before anything renders
  services.get<IThemeService>(IThemeService);
  ```

- Prose uses British spelling (colour, behaviour). Identifiers keep the platform's spelling (`color`, `$colors`), and
  a word in prose that names something in the code keeps the code's spelling: the service catalog, as
  `ServiceCatalogService` spells it.
- **Every package has a `CLAUDE.md`, updated in the same change as its code.** It covers:
  - what the package is
  - its module and package dependencies
  - a table of its exports or files
  - how it works
  - its element ids
  - what its tests cover

  Prose wraps at 120 columns; a table row stays on one line.
- `@shrub/core` is an outside dependency by its own author. Code comments, docs and the site's copy present it as one,
  never as this site's own work.

## Tests

- Tests use Vitest and live in the package's `test/` folder, never beside the source. `tsconfig.json` compiles
  `src/` into `dist/`, which other packages import, so a test placed in `src/` would ship.
- One file per subject, named for it: `theme-service.test.ts` for `ThemeService`, `status-bar.test.ts` for
  `StatusBar`. A helper shared by a package's tests sits beside them without `.test` (`draw-workspace.ts`).
- Test files are `.ts`. A component is built with `createElement` and drawn with `@common/testing`'s `mount`, inside
  `ServicesContext.Provider`.
- `describe` names what is tested: the class, component or function. Each `it` is a plain sentence saying what it does:
  `it("passes over a stored value that isn't a theme", ...)`.
- **Test the real service.** Register it with `createServices`, and `vi.spyOn` only the calls the test watches or
  that can't run under test. A stand-in is made with `fake(Type, { ... })` on the real prototype, never as a plain
  object cast to the type.
- Never wait a fixed time. Use `waitFor(check)` for something that arrives later, and `settle()` for pending promises.
- The Vitest config restores spies and stubbed globals (`restoreMocks`, `unstubGlobals`), so a test doesn't restore
  its own. Fake timers are switched back in `afterEach`. A test that depends on today's date pins the clock with
  `vi.setSystemTime`.
- A test that writes to storage or sets `data-theme` clears it in `afterEach`.
- A non-null `!` on a query known to match is fine in a test.
- Vitest strips types without checking them, so run `yarn test-types` as well as `yarn test`.

## Before a change is done

- `yarn build`, `yarn test` and `yarn test-types` pass.
- The package's `CLAUDE.md` describes the change.
- A new package starts from a template: `@projects/atom-forms` for a project, `@areas/workspace` for an area. It
  needs:
  - its `CLAUDE.md`, `tsconfig.json`, `test/tsconfig.json` and `vitest.config.ts`
  - the scripts `build`, `clean`, `test`, `test-types` and `test-watch`
  - its bootstrapper added to `packages/web/src/main.tsx`

  A project whose preview is still a placeholder may leave out the test files and scripts until its real preview
  brings its first tests; its `CLAUDE.md` says so.
- New styles are a partial `@use`d from `_main.scss`.
- After atom.forms changes, run `yarn previews` and commit the files it writes.
