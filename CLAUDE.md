# vainavicz.dev

A developer portfolio, front end only for now: React + TypeScript, built the way atom.workbench is — a workbench
shell that each area of the site plugs into as an `@shrub/core` module, wired together with shrub's DI.

## Layout

| Path | What it is |
| --- | --- |
| `packages/app/control-panel` | `@app/control-panel`: the site's control panel, which of the modules `main.tsx` lists are switched on, kept in the visitor's browser; the workbench loads it first, and every project's bootstrapper asks it. |
| `packages/app/workbench` | `@app/workbench`: the shell every area plugs into, with the routes and the explorer. |
| `packages/app/areas/*` | The site's areas, each a shrub module the workbench loads: `workspace`, the IDE the projects open in. |
| `packages/app/projects/*` | The projects, each a shrub module the workspace opens: `atom-forms`, `atom-workbench`, `vainavicz-dev`, `control-panel` (a demo of switching the site's own modules on and off), `records-bot` (a demo of a bot posting what happens to a report, from atom.forms' audit records, to a pretend chat channel), and `shrub-core`, the dependency the site is built on (Jeremy Vainavicz's, not this site's author's). |
| `packages/common/*` | Shared packages, copied from atom.forms: `event-emitter`, `react`, `react-router`, `testing`. |
| `packages/common/ui` | `@common/ui`: the site's look in SCSS — fonts, the light and dark themes, each component's styles. |
| `packages/web` | The Vite app: `index.html` and the `main.tsx` that loads the shrub modules; `public/previews/`, the projects' preview pages. |
| `scripts/previews.mjs` | What `yarn previews` runs: builds atom.forms' preview page and copies it into `packages/web/public/previews/`. |
| `netlify.toml` | How Netlify builds the site: `yarn build && yarn build-web` from the root on Node 24, publishing `packages/web/dist`, with every address that isn't a file answered by `index.html`, as the pages are drawn in the browser. |

## Commands

| Command | What it does |
| --- | --- |
| `yarn install` | Installs and links the workspaces. |
| `yarn build` | Compiles every package to its `dist/`, in dependency order. The web app imports those, so run it before `yarn dev`. |
| `yarn dev` | Serves the web app on port 3003. |
| `yarn build-web` | Type-checks and bundles the web app. |
| `yarn previews` | Builds atom.forms' preview page (`packages/examples/02-preview`, from `ATOM_FORMS_DIR`, else the `atom.forms` folder beside this one), copies it to `packages/web/public/previews/atom-forms/`, and writes its `main.tsx` to `@projects/atom-forms`' `src/source.ts`. atom.forms' packages must be built first (`yarn build` there). Run it when atom.forms changes, and commit what it writes. |
| `yarn test` / `yarn test-types` | Runs every package's tests / type-checks them. |
| `yarn clean` | Removes every package's build output. |

## Conventions

Code follows atom.forms' style:

- 4-space indents and double quotes.
- Interfaces are `I`-prefixed, each member documented with `/** */` (never `//` on a member): `readonly` properties,
  then a blank line and the methods as function properties (`setTheme: (theme: Theme) => void;`). Any member whose
  type is a function is a method, loaders and callbacks included (`preview: () => Promise<IPreviewModule>;`,
  `onSelect: (tab: PanelTab) => void;`).
- An object type in a signature gets an interface of its own (`Promise<IPreviewModule>`), not an inline `{ ... }`.
- Members are alphabetical within a group: properties, then public methods; private and protected last.
- Behaviour lives in DI-registered services (`createService` plus `@Singleton`/`@Transient`), never in module-scope
  state.
- Objects are not mutated: a change builds a new one.
- Broadcasts go through `@common/event-emitter`, not React context.
- Values read from outside the code (storage, later the API) are checked with a zod schema.
- Generic calls name their type argument: `useService<IFooService>(IFooService)`.
- Components are `export default function X(): React.JSX.Element`.
- Tests live in each package's `test/` folder and run on vitest with `@common/testing`.
- Styles are SCSS in `@common/ui`, by BEM class; element ids are for tests.
- New dependencies are kept to a minimum. Every package has a `CLAUDE.md`.
