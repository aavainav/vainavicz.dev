# vainavicz.dev

A developer portfolio, front end only for now: React + TypeScript, built the way atom.workbench is — a workbench
shell that each area of the site plugs into as an `@shrub/core` module, wired together with shrub's DI.

A second site is being built beside it, in `packages/shrub`: a showcase of modules for @shrub/core, on the same loader.

## Layout

| Path | What it is |
| --- | --- |
| `packages/app/devtools` | `@app/devtools`: the dock along the bottom, its status bar and the panel it opens (the services, and the log every module's events go to). The workbench depends on it. |
| `packages/app/workbench` | `@app/workbench`: the shell every area plugs into, with the routes and the explorer. |
| `packages/app/areas/*` | The site's areas, each a shrub module the workbench loads: `workspace`, the IDE the projects open in. |
| `packages/app/projects/*` | The projects, each a shrub module the workspace opens: `atom-forms`, `atom-workbench`, `vainavicz-dev`, `records-bot` (a demo of a bot posting what happens to a report, from atom.forms' audit records, to a pretend chat channel), and `shrub-core`, the dependency the site is built on (Jeremy Vainavicz's, not this site's author's). |
| `packages/common/*` | Shared packages, copied from atom.forms: `event-emitter`, `react`, `react-router`, `testing`; and the site's own `module-loader`, which loads the shrub modules in place of shrub's loader, every area's chunk downloading at once, and records each module's status. |
| `packages/common/ui` | `@common/ui`: the site's look in SCSS — fonts, the light and dark themes, each component's styles. |
| `packages/shrub/*` | The shrub site: `workbench` (`@shrub-app/workbench`), the shell its modules load into; `ui` (`@shrub-app/ui`), its look in SCSS; and `web` (`shrub-web`), its Vite app. Deployed to shrub.vainavicz.dev from its own Netlify site. |
| `packages/web` | The Vite app: `index.html` and the `main.tsx` that loads the shrub modules; `public/previews/`, the projects' preview pages. |
| `scripts/previews.mjs` | What `yarn previews` runs: builds atom.forms' preview page and copies it into `packages/web/public/previews/`. |
| `netlify.toml` | Shared Netlify settings: Node 24, and every address that isn't a file answered by `index.html`, as the pages are drawn in the browser. Each site's build command and publish folder live in its Netlify dashboard: the portfolio runs `yarn build && yarn build-web` and publishes `packages/web/dist`; shrub runs `yarn build && yarn build-shrub` and publishes `packages/shrub/web/dist`. |

## Commands

| Command | What it does |
| --- | --- |
| `yarn install` | Installs and links the workspaces. |
| `yarn build` | Compiles every package to its `dist/`, in dependency order. The web app imports those, so run it before `yarn dev`. |
| `yarn dev` | Serves the web app on port 3003. |
| `yarn dev-shrub` | Serves the shrub site on port 3004; run `yarn build` before it too. |
| `yarn build-web` | Type-checks and bundles the web app. |
| `yarn build-shrub` | Type-checks and bundles the shrub site. |
| `yarn previews` | Builds atom.forms' preview page (`packages/examples/02-preview`, from `ATOM_FORMS_DIR`, else the `atom.forms` folder beside this one), copies it to `packages/web/public/previews/atom-forms/`, and writes its `main.tsx` to `@projects/atom-forms`' `src/source.ts`. atom.forms' packages must be built first (`yarn build` there). Run it when atom.forms changes, and commit what it writes. |
| `yarn test` / `yarn test-types` | Runs every package's tests / type-checks them. |
| `yarn clean` | Removes every package's build output. |

## Conventions

Code follows atom.forms' style, written out in [CODING-STANDARDS.md](CODING-STANDARDS.md). Read it before writing
code here.
